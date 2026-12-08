"""八百万図鑑 ローカルプレビュー（自分のPCだけで閲覧。公開しない）

  http://127.0.0.1:8000/          一覧（各版のコミットID）
  http://127.0.0.1:8000/main      GitHub main の最新版
  http://127.0.0.1:8000/chatgpt   GitHub chatgpt の最新版
  http://127.0.0.1:8000/local     手元の作業中ファイル（src/ 一式）

ソースの組み立て（assemble.py）と画像の埋め込みは build.py と同じ処理（480x640・WebP品質80、img/ の *_l.webp）。
変更を検知すると自動で再ビルドし、開いているページを自動リロードする。
  local         : src/ の各ファイルと img/embedded/ の保存を2秒ごとに確認
  main/chatgpt  : 60秒ごとに git fetch して更新を確認
ファイルは書き出さない（dist/ は変更しない）。
"""
import argparse
import base64
import io
import json
import subprocess
import threading
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from PIL import Image

from assemble import assemble, sources

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / 'img'
MARKER = 'const U=p=>'
REFS = {'main': 'origin/main', 'chatgpt': 'origin/chatgpt'}
RELOAD = ('<script>(()=>{let v=null;setInterval(async()=>{try{const r=await fetch("/__v/%s",{cache:"no-store"});'
          'const t=await r.text();if(v!==null&&t!==v)location.reload();v=t}catch(_){}},2000)})();</script>')

state = {}  # name -> {'html': str, 'ver': str, 'commit': str, 'error': str}
lock = threading.Lock()
_img = {'sig': None, 'map': None}


def git(*a, raw=False):
    out = subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout
    return out if raw else out.strip()


def git_bytes(*a):
    return subprocess.run(['git', *a], cwd=ROOT, capture_output=True, check=True).stdout


def assemble_at(sha):
    """コミット sha のソースを組み立てる（分割前の版もそのまま扱える）"""
    return assemble(lambda p: git_bytes('show', f'{sha}:{p}').decode('utf-8'),
                    lambda p: git_bytes('show', f'{sha}:{p}'))


def local_sig():
    return str(sorted((str(f), f.stat().st_mtime_ns) for f in sources()))


def images():
    files = sorted(IMG_DIR.glob('*_l.webp'), key=lambda p: p.name)
    sig = tuple((f.name, f.stat().st_mtime_ns) for f in files)
    if sig != _img['sig']:
        m = {}
        for f in files:
            with Image.open(f) as im:
                im.thumbnail((480, 640), Image.LANCZOS)
                b = io.BytesIO()
                im.save(b, 'WEBP', quality=80)
            m['img/' + f.name] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
        _img.update(sig=sig, map=json.dumps(m))
        print(f'画像 {len(m)} 点を読み込みました')
    return _img['map']


def build(name, make_src, ver, commit):
    try:
        src = make_src()
        if src.count(MARKER) != 1:
            raise ValueError(f'埋め込み位置 "{MARKER}" が {src.count(MARKER)} 件')
        html = src.replace(MARKER, 'const IMGS=' + images() + ';\n' + MARKER, 1)
        i = html.rfind('</body>')
        html = html[:i] + RELOAD % name + html[i:] if i >= 0 else html + RELOAD % name
        err = ''
    except Exception as e:  # 失敗しても他の版は表示を続ける
        html, err = f'<meta charset="utf-8"><p>ビルド失敗：{e}</p>' + RELOAD % name, str(e)
    with lock:
        state[name] = {'html': html, 'ver': ver, 'commit': commit, 'error': err}
    print(f'[{time.strftime("%H:%M:%S")}] {name} を更新 {commit} {err}')


def watch(fetch):
    last_fetch = 0
    while True:
        try:
            if fetch and time.time() - last_fetch > 60:
                git('fetch', '-q', 'origin')
                last_fetch = time.time()
            for name, ref in REFS.items():
                sha = git('rev-parse', '--short', ref)
                if sha and state.get(name, {}).get('ver') != sha:
                    build(name, lambda: assemble_at(sha), sha, sha)
            mt = local_sig()
            if state.get('local', {}).get('ver') != mt:
                build('local', assemble, mt, '作業中（' + git('rev-parse', '--abbrev-ref', 'HEAD') + '）')
        except Exception as e:
            print('監視エラー：', e)
        time.sleep(2)


class H(BaseHTTPRequestHandler):
    def send(self, body, ctype='text/html; charset=utf-8'):
        b = body.encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        p = self.path.split('?')[0].strip('/')
        with lock:
            if p.startswith('__v/'):
                return self.send(state.get(p[4:], {}).get('ver', ''), 'text/plain')
            if p in state:
                return self.send(state[p]['html'])
            if p == '':
                rows = ''.join(f'<li><a href="/{n}">{n}</a> … {s["commit"]} {s["error"]}</li>' for n, s in state.items())
                return self.send('<meta charset="utf-8"><title>八百万図鑑 プレビュー</title><h1>八百万図鑑 ローカルプレビュー</h1>'
                                 f'<ul>{rows}</ul><p>変更は自動で反映されます。</p>' + RELOAD % '')
        self.send_response(404)
        self.end_headers()

    def log_message(self, *a):
        pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=8000)
    ap.add_argument('--no-fetch', action='store_true', help='git fetch しない')
    ap.add_argument('--no-browser', action='store_true')
    a = ap.parse_args()
    threading.Thread(target=watch, args=(not a.no_fetch,), daemon=True).start()
    srv = ThreadingHTTPServer(('127.0.0.1', a.port), H)  # 自分のPCからだけ接続できる
    url = f'http://127.0.0.1:{a.port}/'
    print(f'プレビュー：{url}  （終了は Ctrl+C）')
    if not a.no_browser:
        webbrowser.open(url)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
