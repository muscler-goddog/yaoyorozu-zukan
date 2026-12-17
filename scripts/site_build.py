"""八百万大百科 公開用ファイルの組み立て（build.py と preview.py が使う）。

src/（HTML・CSS・JS・データJSON）と img/ から、公開用のファイル一式を作る。

  index.html        HTMLの骨組み（src/amaterasu.html から。CSS と JS は外部ファイルで読む）
  style.css         src/css/style.css（@embed(img/embedded/…) は img/ui/… への参照に置き換え）
  app.js            src/js/*.js を src/amaterasu.html の /*@include*/ の順につないだもの
  data/shared.json  共有の一覧・注記（src/data/shared.json）
  data/index.json   一覧・検索・占いに使う項目（起動時に読む）
  data/d/<区分>.json 詳細ページ用の項目（開いたときに読む。図鑑番号200ごとに1ファイル）
  data/db.json      データベース画面（#data）用の出典と登録日（画面を開いたときに読む）
  img/<名前>_l.webp 図鑑の画像（img/*_l.webp を 480x640・WebP品質80 に縮小。従来と同じ処理）
  img/<id>_card_l.webp / _card_s.webp
                    カード絵（img/<id>_card_l.webp を置くと、一覧カードと詳細ページ上部に出る）。
                    詳細ページ用 _l は 720x960・品質78、一覧カード用 _s は 240x320・品質72 に縮小
  img/<id>_ref_l.webp 参考画像（API で見つけた写真・美術品。エントリーの refimg で指定し、詳細ページにクレジット付きで出す。手作りの画像ではない）
  img/ui/…          デザイン用画像（img/embedded/ をそのまま）

ファイルの読み方は Reader で切り替える（手元のファイル／git のコミット）。
"""
import hashlib
import io
import json
import re
import subprocess
from datetime import datetime, timedelta, timezone
from html import escape
from pathlib import Path

from seo_build import add_pages_to_sitemap, build_seo

ROOT = Path(__file__).resolve().parent.parent
ENTRY = 'src/amaterasu.html'
INCLUDE = re.compile(r'/\*@include ([\w./-]+)\*/')
EMBED = re.compile(r'@embed\(img/embedded/([\w.-]+)\)')
STYLE_BLOCK = re.compile(r'<style>\s*/\*@include ([\w./-]+)\*/\s*</style>')
SCRIPT_BLOCK = re.compile(r'<script>\n\{\n(.*?)\n\}\n</script>', re.S)
NOPFX = 'GBADYMKFUPCSNVWQZHELROTIJX'
# 詳細ページでだけ使う項目（起動時には読まない）
DETAIL = ('gtitle', 'hook', 'gnote', 'lead', 'secs', 'rel', 'src', 'prompt',
          'shingon', 'shnote', 'shtitle', 'shhook', 'kyo', 'ktitle', 'sym', 'prof', 'shocho',
          'msg', 'msgnote', 'refimg')
IMG_SIZE, IMG_QUALITY = (480, 640), 80
CARD_L, CARD_S = ((720, 960), 78), ((240, 320), 72)   # カード絵（img/<id>_card_l.webp）の詳細用・一覧用


class LocalReader:
    """手元の作業中ファイル"""
    def text(self, p):
        with open(ROOT / p, encoding='utf-8', newline='') as fp:
            return fp.read()

    def bytes(self, p):
        return (ROOT / p).read_bytes()

    def list(self, d, suffix=''):
        base = ROOT / d
        return sorted(f'{d}/{f.name}' for f in base.iterdir() if f.is_file() and f.name.endswith(suffix)) if base.is_dir() else []

    def key(self, p):
        st = (ROOT / p).stat()
        return f'{p}:{st.st_size}:{st.st_mtime_ns}'


class GitReader:
    """git のコミット（main・chatgpt などのプレビュー用）"""
    def __init__(self, sha):
        self.sha = sha
        out = subprocess.run(['git', 'ls-tree', '-r', sha], cwd=ROOT, capture_output=True, check=True).stdout.decode('utf-8')
        self.blobs = {}
        for line in out.splitlines():
            meta, path = line.split('\t', 1)
            self.blobs[path.strip('"')] = meta.split()[2]

    def bytes(self, p):
        return subprocess.run(['git', 'cat-file', 'blob', self.blobs[p]], cwd=ROOT, capture_output=True, check=True).stdout

    def text(self, p):
        return self.bytes(p).decode('utf-8')

    def many(self, paths):
        """多数のファイルをまとめて読む"""
        ids = '\n'.join(self.blobs[p] for p in paths) + '\n'
        out = subprocess.run(['git', 'cat-file', '--batch'], cwd=ROOT, input=ids.encode(), capture_output=True, check=True).stdout
        res, i = {}, 0
        for p in paths:
            j = out.index(b'\n', i)
            size = int(out[i:j].split()[2])
            res[p] = out[j + 1:j + 1 + size]
            i = j + 1 + size + 1
        return res

    def list(self, d, suffix=''):
        pre = d + '/'
        return sorted(p for p in self.blobs if p.startswith(pre) and '/' not in p[len(pre):] and p.endswith(suffix))

    def key(self, p):
        return self.blobs[p]

    def exists(self, p):
        return p in self.blobs


def h(b):
    return hashlib.sha256(b).hexdigest()[:10]


def dumps(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))


def shard_key(no):
    """詳細ファイルの区分：図鑑番号の頭文字＋番号を200で割った値（例 B00427 → B002）。番号が増えても既存の区分は変わらない"""
    if not no:
        return '_'
    return f'{no[0]}{int(no[1:]) // 200:03d}'


def sort_key(e):
    no = e.get('no') or ''
    return (NOPFX.index(no[0]) if no and no[0] in NOPFX else 99, no)


JST = timezone(timedelta(hours=9))
# 占い専用データ（タロット）の登録日：その分類のデータが初めて書かれたコミットを、目印の文字列で探す
FORTUNE_MARKS = {'大アルカナ': 'const tarotArcana', '小アルカナ': 'tarotDeckGroups'}
_REG_CACHE = {}


def _git(*a):
    return subprocess.run(['git', *a], cwd=ROOT, capture_output=True, check=True).stdout


def registered_dates(rev):
    """登録日（データベース画面用）：各項目が git の履歴に初めて現れた日（日本時間・YYYY-MM-DD）。

    図鑑データは「src/data/entries/<id>.json が追加されたコミット」と「data.json（分割前の正本）に
    その id が初めて載ったコミット」のうち早いほう。履歴の最初のコミット（移行時・浅い clone の境目）に
    すでにあった項目は、それより前の登録日が分からないので「YYYY-MM-DD以前」とする。
    git が使えない・履歴にない（未コミットの追加など）項目は含めない（画面では「未確認」）。
    戻り値：({id: 日付}, {占いの分類: 日付})
    """
    try:
        sha = _git('rev-parse', rev).decode().strip()
    except (OSError, subprocess.CalledProcessError):
        return {}, {}
    if sha in _REG_CACHE:
        return _REG_CACHE[sha]
    first = {}  # id -> (時刻, コミット)

    def seen(i, t, c):
        if i not in first or t < first[i][0]:
            first[i] = (t, c)

    commit = t = None
    for line in _git('log', '--diff-filter=A', '--format=@%H %at', '--name-only', sha, '--',
                     'src/data/entries/').decode('utf-8').splitlines():
        if line.startswith('@'):
            commit, t = line[1:].split()
            t = int(t)
        elif line.endswith('.json'):
            seen(Path(line.strip('"')).stem, t, commit)
    for line in _git('log', '--format=%H %at', sha, '--', 'data.json').decode().splitlines():
        c, t = line.split()
        key = ('data.json', c)
        if key not in _REG_CACHE:
            try:
                _REG_CACHE[key] = [e['id'] for e in json.loads(_git('show', f'{c}:data.json'))['entries']]
            except (subprocess.CalledProcessError, ValueError, KeyError, TypeError):
                _REG_CACHE[key] = []
        for i in _REG_CACHE[key]:
            seen(i, int(t), c)
    # 履歴の始まり（最初のコミット・浅い clone の境目）
    edge = set(_git('rev-list', '--max-parents=0', sha).decode().split())
    try:
        sh = ROOT / _git('rev-parse', '--git-path', 'shallow').decode().strip()
        if sh.exists():
            edge |= set(sh.read_text().split())
    except (OSError, subprocess.CalledProcessError):
        pass

    def day(t, c):
        d = datetime.fromtimestamp(t, JST).strftime('%Y-%m-%d')
        return d + '以前' if c in edge else d

    dates = {i: day(t, c) for i, (t, c) in first.items()}
    fortune = {}
    for k, mark in FORTUNE_MARKS.items():
        out = _git('log', '--reverse', f'-S{mark}', '--format=%H %at', sha, '--', 'src').decode().split()
        if out:
            fortune[k] = day(int(out[1]), out[0])
    _REG_CACHE[sha] = (dates, fortune)
    return dates, fortune


def read_entries(r):
    paths = r.list('src/data/entries', '.json')
    raw = r.many(paths) if hasattr(r, 'many') else {p: r.bytes(p) for p in paths}
    entries = []
    for p in paths:
        try:
            e = json.loads(raw[p].decode('utf-8'))
        except ValueError as ex:
            raise ValueError(f'{p} の JSON が読めません：{ex}')
        if e.get('id') + '.json' != Path(p).name:
            raise ValueError(f'{p}：ファイル名と id（{e.get("id")}）が違います')
        entries.append(e)
    return entries


def make_image(r, p, cache, size=IMG_SIZE, quality=IMG_QUALITY):
    from PIL import Image
    k = r.key(p)
    if (size, quality) != (IMG_SIZE, IMG_QUALITY):
        k = f'{k}:{size[0]}x{size[1]}q{quality}'
    if cache is not None and k in cache:
        return cache[k]
    with Image.open(io.BytesIO(r.bytes(p))) as im:
        im.thumbnail(size, Image.LANCZOS)
        b = io.BytesIO()
        im.save(b, 'WEBP', quality=quality)
    if cache is not None:
        cache[k] = b.getvalue()
    return b.getvalue()


def build_site(r=None, img_cache=None, with_db=False, secret_page=None):
    """公開用ファイル一式を {パス: bytes} で返す。

    with_db=False（公開版）：データベース画面（#data）と data/db.json を含めない。
    with_db=True（手元用）：データベース画面を含める（build.py --private・preview.py）。
    secret_page：公開版でも、この名前の専用ページ（<名前>.html#data）でだけデータベース画面を見られる。
      リンク・sitemap なし・noindex。名前はソースに書かず、環境変数 DB_PAGE_NAME（Actions の secret）で渡す。
    """
    r = r or LocalReader()
    out = {}
    html = r.text(ENTRY)
    inc = lambda m: (lambda t: t[:-1] if t.endswith('\n') else t)(r.text('src/' + m.group(1)))

    # 画像
    imgs = {}
    for p in r.list('img', '_l.webp'):
        name = Path(p).name
        if name.endswith('_card_l.webp'):
            small = name.replace('_card_l.webp', '_card_s.webp')
            out['img/' + small] = make_image(r, p, img_cache, *CARD_S)
            imgs['img/' + small] = f'img/{small}?v={h(out["img/" + small])}'
            out['img/' + name] = make_image(r, p, img_cache, *CARD_L)
        else:
            out['img/' + name] = make_image(r, p, img_cache)
        imgs['img/' + name] = f'img/{name}?v={h(out["img/" + name])}'
    for p in r.list('img/embedded'):
        out['img/ui/' + Path(p).name] = r.bytes(p)
    ui = lambda m: f'img/ui/{m.group(1)}?v={h(out["img/ui/" + m.group(1)])}'

    # データ
    entries = read_entries(r)
    seen = {}
    for e in entries:
        if e.get('no'):
            if e['no'] in seen:
                raise ValueError(f'図鑑番号が重複しています：{e["no"]}（{seen[e["no"]]}・{e["id"]}）')
            seen[e['no']] = e['id']
    entries.sort(key=sort_key)
    index, energy, where, shards = [], {}, {}, {}
    fact_keys = {}
    for e in entries:
        idx, det = {}, {}
        for k, v in e.items():
            if k == 'energy':
                energy[e['id']] = v
            elif k in DETAIL:
                det[k] = v
            elif k == 'facts':
                idx[k] = [[fact_keys.setdefault(label, len(fact_keys)), value] for label, value in v]
            elif k == 'cards':
                idx['cardText'] = [card[1:3] for card in v]
                det[k] = v
            else:
                idx[k] = v
        index.append(idx)
        sk = shard_key(e.get('no'))
        where[e['id']] = sk
        shards.setdefault(sk, {})[e['id']] = det
    out['data/shared.json'] = r.bytes('src/data/shared.json')
    json.loads(out['data/shared.json'])  # 構文確認
    out['data/index.json'] = dumps({
        'e': index, 'x': energy, 'd': where, 'f': list(fact_keys),
        'm': [e['id'] for e in entries if e.get('msg')],
    }).encode()
    # データベース画面用：出典（src）・象徴（shocho）・シンボル（sym）と登録日（git の履歴から）。起動時には読まない
    if with_db:
        reg, freg = registered_dates(getattr(r, 'sha', 'HEAD'))
        out['data/db.json'] = dumps({
            's': {e['id']: e.get('src') or '' for e in entries},
            'y': {e['id']: e['shocho'] for e in entries if e.get('shocho')},
            'm': {e['id']: e['sym'] for e in entries if e.get('sym')},
            'r': {e['id']: reg[e['id']] for e in entries if e['id'] in reg},
            'f': freg,
        }).encode()
    for sk, d in shards.items():
        out[f'data/d/{sk}.json'] = dumps(d).encode()
    ver = {p: h(b) for p, b in out.items() if p.startswith('data/')}

    # CSS
    m = STYLE_BLOCK.search(html)
    if not m:
        raise ValueError(f'{ENTRY} に <style>/*@include …*/</style> がありません')
    css = EMBED.sub(ui, r.text('src/' + m.group(1)))
    out['style.css'] = css.encode('utf-8')
    html = html[:m.start()] + f'<link rel="stylesheet" href="style.css?v={h(out["style.css"])}">' + html[m.end():]

    # JavaScript
    m = SCRIPT_BLOCK.search(html)
    if not m:
        raise ValueError(f'{ENTRY} にスクリプトの読み込み順（<script>{{ … }}</script>）がありません')
    body = EMBED.sub(ui, INCLUDE.sub(inc, m.group(1)))
    if not with_db:
        # 公開版：データベース画面へのルートとフッターのリンクを外す（データ本体 db.json も書き出さない）
        route = re.search(r' if\(id==="data"\)\{.*?return\}\n', body)
        if not route:
            raise ValueError('router.js にデータベース画面のルートが見つかりません')
        body = body[:route.start()] + body[route.end():]
    startup_data = ('data/shared.json', 'data/index.json')
    app = ('/* 八百万大百科 app.js：scripts/build.py が src/ から作るファイル。直接編集しない */\n'
           '(()=>{\n'
           f'const DATA_VER={dumps(ver)};\n'
           f'const IMGS={dumps(imgs)};\n'
           'const dataFetch=p=>fetch(p+(DATA_VER[p]?"?v="+DATA_VER[p]:""),{priority:"high"}).then(r=>{if(!r.ok)throw new Error(p+" "+r.status);return r.json()});\n'
           f'Promise.all({dumps(startup_data)}.map(dataFetch)).then(([DATA_SHARED_RAW,DATA_INDEX])=>{{\n'
           '{\n' + body + '\n}\n'
           '},err=>{console.error(err);const a=document.getElementById("app");'
           'if(a)a.innerHTML=\'<main class="wrap"><p>データを読み込めませんでした。ページを再読み込みしてください。</p></main>\'});\n'
           '})();\n')
    out['app.js'] = app.encode('utf-8')
    html = html[:m.start()] + f'<script src="app.js?v={h(out["app.js"])}"></script>' + html[m.end():]
    # app.js の取得・実行と並行して起動データを読み、同じバージョン付きURLの fetch で再利用する。
    preload = '\n'.join(
        f'<link rel="preload" as="fetch" href="{path}?v={ver[path]}" crossorigin>'
        for path in startup_data
    )
    html = html.replace('<title>', preload + '\n<title>', 1)
    if not with_db:
        link = '<li><a href="#data">データベース</a></li>'
        if link not in html:
            raise ValueError(f'{ENTRY} にデータベースへのリンクが見つかりません')
        html = html.replace(link, '')
    if '@embed(' in html or '@include' in html:
        raise ValueError(f'{ENTRY} に置き換えられない @embed/@include が残っています')
    cards = '\n'.join(
        f'<a href="#{escape(e["id"])}"><span aria-hidden="true">{escape(e.get("ch") or e["name"][0])}</span>'
        f'<strong>{escape(e["name"])}</strong></a>'
        for e in entries[:6]
    )
    html = html.replace('<!-- catalog-preview-cards -->', cards, 1)
    html = build_seo(out, html, entries, imgs)
    out['index.html'] = html.encode('utf-8')
    out.update(build_pages(r, h(out['style.css'])))
    add_pages_to_sitemap(out, PAGES)
    # Search Console の所有権確認用ファイル（公開ルートに置く）
    out['google8268c24e7651c400.html'] = r.bytes('src/static/google8268c24e7651c400.html')
    # ファビコン一式（公開ルートに置く）
    for fn in ('favicon.ico', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png'):
        out[fn] = r.bytes('src/static/' + fn)
    if secret_page and not with_db:
        out.update(build_secret_page(r, img_cache, secret_page, out))
    return out


def build_secret_page(r, img_cache, name, pub):
    """データベースつきの版を <名前>.html / <名前>.js / data/<名前>.json として書き出す（公開版に足す）"""
    if not re.fullmatch(r'[A-Za-z0-9_\-]{12,}|[^\s/\\.<>"\'?#]{6,}', name):
        raise ValueError('DB_PAGE_NAME は6文字以上で、/ . ? # 空白などを含まない名前にしてください')
    full = build_site(r, img_cache, with_db=True)
    old_js, old_db = 'data/db.json', f'data/{name}.json'
    if full['style.css'] != pub['style.css']:
        raise ValueError('データベース版と公開版で style.css が違います')
    ver = h(full['data/db.json'])
    js = full['app.js'].decode('utf-8').replace('"data/db.json"', f'"{old_db}"').replace("'data/db.json'", f"'{old_db}'")
    js = js.replace('"data/db.json":', f'"{old_db}":')
    if old_db not in js:
        raise ValueError('app.js に db.json の参照が見つかりません')
    jsb = js.encode('utf-8')
    html = full['index.html'].decode('utf-8')
    html, n = re.subn(r'app\.js\?v=[0-9a-f]+', f'{name}.js?v={h(jsb)}', html)
    if n != 1:
        raise ValueError('index.html に app.js の読み込みが見つかりません')
    html = html.replace('<head>', '<head>\n<meta name="robots" content="noindex,nofollow,noarchive">', 1)
    return {f'{name}.html': html.encode('utf-8'), f'{name}.js': jsb, old_db: full['data/db.json']}


# 法務ページ（src/pages/*.html を共通レイアウトに流し込む）：ファイル名 -> (見出し, 説明文)
PAGES = {
    'terms.html': ('利用規約', '八百万大百科の利用規約です。利用条件、禁止事項、著作権・引用の扱いなどを定めています。'),
    'privacy.html': ('プライバシーポリシー', '八百万大百科のプライバシーポリシーです。Cookie、広告配信、アクセス解析、個人情報の取り扱いについて説明します。'),
    'ads.html': ('広告・アフィリエイトについて', '八百万大百科の広告・アフィリエイトの掲載についての説明です。'),
    'disclaimer.html': ('免責事項', '八百万大百科の掲載内容、占い、画像、外部リンクなどに関する免責事項です。'),
    'sources.html': ('出典', '八百万大百科で参考にした資料（Wikipedia・Wikidata・古典・仏典・神社の公式サイトなど）の一覧と、それぞれの利用条件・表示です。'),
    'contact.html': ('お問い合わせ', '八百万大百科へのお問い合わせ方法のご案内です。'),
}


def build_pages(r, css_ver):
    """法務ページ一式と pages.css を {パス: bytes} で返す"""
    out = {'pages.css': r.bytes('src/css/pages.css')}
    layout = r.text('src/pages/_layout.html')
    links = '<ul class="flinks">' + ''.join(
        f'<li><a href="{f}">{t}</a></li>' for f, (t, _) in PAGES.items()) + '</ul>'
    for fname, (title, desc) in PAGES.items():
        body = r.text('src/pages/' + fname)
        page = layout
        for k, v in (('%%TITLE%%', title), ('%%DESC%%', desc), ('%%CSSVER%%', css_ver),
                     ('%%PAGESVER%%', h(out['pages.css'])), ('%%LINKS%%', links), ('%%BODY%%', body)):
            page = page.replace(k, v)
        out[fname] = page.encode('utf-8')
    return out


def is_split(r):
    """データ分離後の構成か（src/data/entries/ がある）"""
    return bool(r.list('src/data/entries', '.json'))
