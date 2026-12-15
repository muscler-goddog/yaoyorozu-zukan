"""八百万図鑑 ローカルプレビュー（自分のPCだけで閲覧。公開しない）

  http://127.0.0.1:8000/          一覧（各版のコミットID）
  http://127.0.0.1:8000/main      GitHub main の最新版
  http://127.0.0.1:8000/chatgpt   GitHub chatgpt の最新版
  http://127.0.0.1:8000/local     手元の作業中ファイル（src/ 一式）
  http://127.0.0.1:8000/claude-…  Claude の作業ブランチ（claude/…、main に未取り込みのもの）。一覧から開くと組み立てる

公開用ファイルの組み立ては build.py と同じ処理（scripts/site_build.py）。ファイルは書き出さない（dist/ は変更しない）。
データ分離前の版（src/data/entries/ が無いコミット）は、従来どおり1ファイルに組み立てて表示する（assemble.py）。
変更を検知すると自動で再ビルドし、開いているページを自動リロードする。
  local         : src/・img/ の保存を2秒ごとに確認
  main/chatgpt  : 60秒ごとに git fetch して更新を確認
  claude-…      : 一度開いたブランチは、main/chatgpt と同じく更新を確認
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

from assemble import assemble
from site_build import GitReader, LocalReader, build_site, is_split

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / 'img'
MARKER = 'const U=p=>'
REFS = {'main': 'origin/main', 'chatgpt': 'origin/chatgpt'}
RELOAD = ('<script>(()=>{let v=null;setInterval(async()=>{try{const r=await fetch("/__v/%s",{cache:"no-store"});'
          'const t=await r.text();if(v!==null&&t!==v)location.reload();v=t}catch(_){}},2000)})();</script>')

state = {}  # name -> {'files': {パス: bytes}, 'ver': str, 'commit': str, 'error': str}
branches = {}  # 'claude-…' -> {'ref': 'origin/claude/…', 'date': 'YYYY-MM-DD', 'title': 最新コミットの件名}
TYPES = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
         '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg'}
lock = threading.Lock()
_img = {'sig': None, 'map': None}
_cache = {}  # 縮小済み画像（ファイルの版ごと）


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
    files = [p for d in ('src', 'img') for p in (ROOT / d).rglob('*') if p.is_file()]
    return str(sorted((str(f), f.stat().st_mtime_ns) for f in files))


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


def legacy(make_src):
    """データ分離前の版：1ファイルに組み立て、画像を埋め込む"""
    src = make_src()
    if src.count(MARKER) != 1:
        raise ValueError(f'埋め込み位置 "{MARKER}" が {src.count(MARKER)} 件')
    return {'index.html': src.replace(MARKER, 'const IMGS=' + images() + ';\n' + MARKER, 1).encode('utf-8')}


def build(name, reader, make_src, ver, commit):
    try:
        files = build_site(reader, _cache, with_db=True) if is_split(reader) else legacy(make_src)
        html = files['index.html'].decode('utf-8')
        i = html.rfind('</body>')
        html = html[:i] + RELOAD % name + html[i:] if i >= 0 else html + RELOAD % name
        files = dict(files, **{'index.html': html.encode('utf-8')})
        err = ''
    except Exception as e:  # 失敗しても他の版は表示を続ける
        files, err = {'index.html': (f'<meta charset="utf-8"><p>ビルド失敗：{e}</p>' + RELOAD % name).encode('utf-8')}, str(e)
    with lock:
        state[name] = {'files': files, 'ver': ver, 'commit': commit, 'error': err}
    print(f'[{time.strftime("%H:%M:%S")}] {name} を更新 {commit} {err}')


def list_branches():
    """main にまだ取り込まれていない claude/… ブランチ（新しい順）"""
    out = {}
    for line in git('for-each-ref', '--sort=-committerdate', '--format=%(refname:short)\t%(committerdate:short)\t%(subject)',
                    'refs/remotes/origin/claude/', raw=True).splitlines():
        ref, date, title = (line.split('\t') + ['', ''])[:3]
        if not ref:
            continue
        merged = subprocess.run(['git', 'merge-base', '--is-ancestor', ref, 'origin/main'], cwd=ROOT,
                                capture_output=True).returncode == 0
        if not merged:
            out['claude-' + ref[len('origin/claude/'):].replace('/', '-')] = {'ref': ref, 'date': date, 'title': title}
    return out


def build_ref(name, ref):
    sha = git('rev-parse', '--short', ref)
    if sha and state.get(name, {}).get('ver') != sha:
        build(name, GitReader(sha), lambda: assemble_at(sha), sha, sha)


def watch(fetch):
    last_fetch = 0
    while True:
        try:
            if fetch and time.time() - last_fetch > 60:
                git('fetch', '-q', '--prune', 'origin')
                last_fetch = time.time()
                found = list_branches()
                with lock:
                    branches.clear()
                    branches.update(found)
                    for n in [n for n in state if n.startswith('claude-') and n not in found]:
                        del state[n]  # 取り込み済み・削除されたブランチは消す
            for name, ref in REFS.items():
                build_ref(name, ref)
            for name in [n for n in state if n in branches]:  # 一度開いたブランチだけ更新を確認
                build_ref(name, branches[name]['ref'])
            mt = local_sig()
            if state.get('local', {}).get('ver') != mt:
                build('local', LocalReader(), assemble, mt, '作業中（' + git('rev-parse', '--abbrev-ref', 'HEAD') + '）')
        except Exception as e:
            print('監視エラー：', e)
        time.sleep(2)


def html_esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


class H(BaseHTTPRequestHandler):
    def send(self, body, ctype='text/html; charset=utf-8'):
        b = body.encode('utf-8') if isinstance(body, str) else body
        self.send_response(200)
        self.send_header('Content-Type', ctype)
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        p = self.path.split('?')[0].strip('/')
        name = p.partition('/')[0]
        if name in branches and name not in state:  # 初めて開いたブランチはここで組み立てる
            build_ref(name, branches[name]['ref'])
        with lock:
            if p.startswith('__v/'):
                return self.send(state.get(p[4:], {}).get('ver', ''), 'text/plain')
            name, _, rest = p.partition('/')
            if name in state:
                if not self.path.split('?')[0].startswith(f'/{name}/'):  # 相対パスで読むため末尾に / を付ける
                    self.send_response(301)
                    self.send_header('Location', f'/{name}/')
                    self.end_headers()
                    return
                f = state[name]['files'].get(rest or 'index.html')
                if f is not None:
                    return self.send(f, TYPES.get(Path(rest or 'index.html').suffix, 'application/octet-stream'))
            if p == '':
                rows = ''.join(f'<li><a href="/{n}/">{n}</a> … {s["commit"]} {s["error"]}</li>'
                               for n, s in state.items() if not n.startswith('claude-'))
                brs = ''.join(f'<li><a href="/{n}/">{n}</a> … {b["date"]} {html_esc(b["title"])}'
                              f'{"" if n in state else "（開くと組み立てます。少し待ちます）"}</li>' for n, b in branches.items())
                brs = f'<h2>Claude の作業ブランチ（main に未取り込み）</h2><ul>{brs}</ul>' if brs else ''
                return self.send('<meta charset="utf-8"><title>八百万図鑑 プレビュー</title><h1>八百万図鑑 ローカルプレビュー</h1>'
                                 f'<ul>{rows}</ul>{brs}<p>変更は自動で反映されます。</p>' + RELOAD % '')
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
