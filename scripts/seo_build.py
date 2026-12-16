"""八百万大百科 SEO用ファイルの生成（site_build.build_site が呼ぶ）。

- index.html の <head> に description・canonical・OGP・Twitterカード・JSON-LD を入れる
- 存在ごとの静的ページ e/<id>.html（検索エンジン向けの入口。本文はテキストで、図鑑本体 #<id> へのリンク付き）
- sitemap.xml・robots.txt

公開URLは環境変数 SITE_URL で変える（ドメイン取得後はここだけ変更すればよい）。
"""
import json
import os
import re
from html import escape
from urllib.parse import quote

DEFAULT_SITE_URL = 'https://muscler-goddog.github.io/yaoyorozu-zukan/'
SITE_NAME = '八百万大百科'
TAGS = re.compile(r'<[^>]+>')


GTM_HEAD = '''<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NX3XF6Z9');</script>
<!-- End Google Tag Manager -->
'''
GTM_BODY = '''<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NX3XF6Z9"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
'''


def site_url():
    u = os.environ.get('SITE_URL', '').strip() or DEFAULT_SITE_URL
    return u if u.endswith('/') else u + '/'


def plain(v):
    return re.sub(r'\s+', ' ', TAGS.sub('', v)).strip() if isinstance(v, str) else ''


def clip(s, n):
    return s if len(s) <= n else s[:n - 1] + '…'


def a(s):
    return escape(s, quote=True)


def og_image(e, imgs):
    for k in (f'img/{e["id"]}_card_l.webp', f'img/{e["id"]}_real_l.webp'):
        if k in imgs:
            return k.split('?')[0]
    return None


def head_tags(base, title, desc, canon, image, ld, kind='website'):
    t = [f'<meta name="description" content="{a(desc)}">',
         f'<link rel="canonical" href="{a(canon)}">',
         f'<meta property="og:type" content="{kind}">',
         f'<meta property="og:site_name" content="{SITE_NAME}">',
         '<meta property="og:locale" content="ja_JP">',
         f'<meta property="og:title" content="{a(title)}">',
         f'<meta property="og:description" content="{a(desc)}">',
         f'<meta property="og:url" content="{a(canon)}">',
         f'<meta name="twitter:card" content="{"summary_large_image" if image else "summary"}">',
         f'<meta name="twitter:title" content="{a(title)}">',
         f'<meta name="twitter:description" content="{a(desc)}">']
    if image:
        t += [f'<meta property="og:image" content="{a(base + image)}">',
              f'<meta name="twitter:image" content="{a(base + image)}">']
    t.append('<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<\\/') + '</script>')
    return '\n'.join(t)


def seo_index(html, base, count):
    count = count // 100 * 100  # 件数は概数で書く（登録のたびに文面を変えない）
    title = f'{SITE_NAME}｜日本と世界の神・仏・妖怪・天使・悪魔の事典'
    desc = (f'日本と世界の神々、仏さま、妖怪、天使・悪魔、神獣、星など{count:,}件以上を収録した図鑑。'
            '名前・テーマ・エネルギーから、気になる存在を探せます。')
    ld = {'@context': 'https://schema.org', '@type': 'WebSite', 'name': SITE_NAME,
          'alternateName': ['Find Your Wonder.', 'やおよろずだいひゃっか'], 'url': base, 'inLanguage': 'ja', 'description': desc}
    head = head_tags(base, title, desc, base, 'img/ui/top-shrine.webp', ld)
    new = f'<title>{a(title)}</title>\n{head}'
    if '<title>八百万大百科</title>' not in html:
        raise ValueError('index.html の <title> が想定と違います（seo_build）')
    return html.replace('<title>八百万大百科</title>', new, 1)


STYLE = ('body{margin:0;font:16px/1.8 "Noto Sans JP",sans-serif;background:#14121a;color:#eee}'
         'main{max-width:46rem;margin:0 auto;padding:1.5rem 1rem 4rem}a{color:#e8c070}'
         'h1{font-family:"Shippori Mincho B1",serif;font-size:1.8rem;margin:.2em 0}'
         'h2{font-size:1.1rem;margin-top:1.8em}.yomi{opacity:.7;margin:0}'
         'dt{font-weight:700;float:left;clear:left;margin-right:1em}dd{margin:0 0 .3em 7em}'
         '.open{display:inline-block;margin:1.2em 0;padding:.6em 1.4em;border:1px solid #e8c070;border-radius:2em;text-decoration:none}'
         'nav.crumb{font-size:.85rem;opacity:.8}'
         '@media(prefers-color-scheme:light){body{background:#faf6ee;color:#2a2420}a{color:#8a5a10}.open{border-color:#8a5a10}}')


def entry_page(e, base, known, imgs):
    eid = e['id']
    name = plain(e.get('name'))
    yomi = plain(e.get('yomi'))
    kind = plain(e.get('kind'))
    short = plain(e.get('short'))
    lead = plain(e.get('lead'))
    title = f'{name}とは？{("（" + kind + "）") if kind else ""}｜{SITE_NAME}'
    desc = clip(' '.join(x for x in (short, lead) if x), 120) or f'{name}の解説。'
    canon = f'{base}e/{quote(eid)}.html'
    image = og_image(e, imgs)
    ld = [{'@context': 'https://schema.org', '@type': 'WebPage', 'name': title, 'url': canon,
           'description': desc, 'inLanguage': 'ja',
           'isPartOf': {'@type': 'WebSite', 'name': SITE_NAME, 'url': base},
           'about': {'@type': 'Thing', 'name': name, **({'alternateName': yomi} if yomi else {}),
                     **({'description': short} if short else {})},
           **({'image': base + image} if image else {})},
          {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
              {'@type': 'ListItem', 'position': 1, 'name': SITE_NAME, 'item': base},
              {'@type': 'ListItem', 'position': 2, 'name': name, 'item': canon}]}]
    facts = ''.join(f'<dt>{escape(plain(f[0]))}</dt><dd>{escape(plain(f[1]))}</dd>'
                    for f in (e.get('facts') or []) if isinstance(f, list) and len(f) >= 2
                    and isinstance(f[0], str) and isinstance(f[1], str))
    rel = ''
    for g in e.get('rel') or []:
        if not (isinstance(g, list) and len(g) == 2 and isinstance(g[1], list)):
            continue
        items = [f'<li><a href="{quote(x[2])}.html">{escape(plain(x[0]))}</a>'
                 + (f'（{escape(plain(x[1]))}）' if plain(x[1]) else '') + '</li>'
                 for x in g[1] if isinstance(x, list) and len(x) >= 3 and x[2] in known]
        if items:
            rel += f'<h2>{escape(plain(g[0]))}</h2><ul>{"".join(items)}</ul>'
    tags = ' / '.join(escape(plain(t)) for t in e.get('tags') or [] if isinstance(t, str))
    head = head_tags(base, title, desc, canon, image, ld[0], 'article')
    head = head.replace('</script>', '</script>\n<script type="application/ld+json">'
                        + json.dumps(ld[1], ensure_ascii=False).replace('</', '<\\/') + '</script>', 1)
    return f'''<!DOCTYPE html>
<html lang="ja">
<head>
{GTM_HEAD}<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{a(title)}</title>
{head}
<style>{STYLE}</style>
</head>
<body>
{GTM_BODY}<main>
<nav class="crumb"><a href="../">{SITE_NAME}</a> &gt; {escape(name)}</nav>
<h1>{escape(name)}</h1>
{f'<p class="yomi">{escape(yomi)}</p>' if yomi else ''}
{f'<p>{escape(short)}</p>' if short else ''}
{f'<p>{escape(lead)}</p>' if lead else ''}
<p><a class="open" href="../#{quote(eid)}">図鑑で{escape(name)}を開く</a></p>
{f'<h2>基本情報</h2><dl>{facts}</dl>' if facts else ''}
{f'<p>分類：{tags}</p>' if tags else ''}
{rel}
</main>
</body>
</html>
'''


def build_seo(out, html, entries, imgs):
    """out（{パス: bytes}）に SEO 用ファイルを足し、head を整えた index.html の文字列を返す"""
    base = site_url()
    known = {e['id'] for e in entries}
    for e in entries:
        out[f'e/{e["id"]}.html'] = entry_page(e, base, known, imgs).encode('utf-8')
    urls = [base] + [f'{base}e/{quote(e["id"])}.html' for e in entries]
    out['sitemap.xml'] = ('<?xml version="1.0" encoding="UTF-8"?>\n'
                          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                          + ''.join(f'<url><loc>{escape(u)}</loc></url>\n' for u in urls)
                          + '</urlset>\n').encode('utf-8')
    out['robots.txt'] = f'User-agent: *\nAllow: /\n\nSitemap: {base}sitemap.xml\n'.encode()
    return seo_index(html, base, len(entries) + 78)


def add_pages_to_sitemap(out, names):
    """法務ページなど、後から作るページを sitemap.xml に足す"""
    base = site_url()
    extra = ''.join(f'<url><loc>{escape(base + quote(n))}</loc></url>\n' for n in names)
    out['sitemap.xml'] = out['sitemap.xml'].decode('utf-8').replace('</urlset>', extra + '</urlset>').encode('utf-8')
