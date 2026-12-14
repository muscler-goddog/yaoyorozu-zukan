"""八百万図鑑 参考画像の URL を API から集めるスクリプト（APIキー不要・無料）

各エントリーに「参考画像」（美術品・浮世絵・写真・天体写真など）を紐づけるため、
画像ファイルはダウンロードせず、画像の URL・ライセンス・クレジット（著者・出典）だけを
JSON にまとめる。

使う API:
  - Wikipedia（日本語版）/ Wikimedia Commons
      存在名（見つからなければ別名）で日本語版 Wikipedia の記事を探し、記事のメイン画像の
      サムネイル URL・元画像 URL・ライセンス情報を取る。画像の情報は Commons のメタデータ
      （extmetadata）から取る。
  - NASA Image and Video Library（images-api.nasa.gov）
      惑星・星座・宇宙的存在のカテゴリだけ。Wikipedia の英語版記事名（なければ名前）で検索し、
      NASA の画像 URL を取る。

手作りの画像について:
  img/ にある画像（例: 天照大御神の img/amaterasu_real_l.webp）は手作りの正式な画像として
  そのまま残す。このスクリプトは img/ と src/data/entries/ を読むだけで、一切書き換えない。
  API の画像はすべて「参考画像（role: reference）」として記録し、手作り画像がある項目には
  hand_made 欄にそのパスを書いておく（サイト側では手作り画像を優先する想定）。

使い方:
  python scripts/fetch_api_images.py --limit 20            … 図鑑番号の若い順に最初の20件（テスト用）
  python scripts/fetch_api_images.py --kind 惑星           … カテゴリを指定（複数可: --kind 惑星 星座）
  python scripts/fetch_api_images.py --ids amaterasu mars  … id を指定
  python scripts/fetch_api_images.py                       … 全件（時間がかかります）

  オプション:
    --out ファイル   出力先（既定: src/data/api_images.json）。既存の結果は残し、今回取った項目だけ更新する
    --skip-done      出力先にすでに結果がある項目は飛ばす（全件を何回かに分けて取るとき用）
    --nasa-max N     NASA の画像を1項目あたり何枚まで記録するか（既定: 3）
    --wait 秒        問い合わせの間隔（既定: 1.0）。相手のサーバーに負担をかけないため

出力（src/data/api_images.json）の形:
  {
    "_meta": {...},
    "entries": {
      "<id>": {
        "name", "kind", "no",
        "hand_made": ["img/amaterasu_real_l.webp", ...],   … 手作り画像（あれば。こちらを優先）
        "wikipedia": {"title", "url", "wikidata", "en_title"} | null,
        "images": [
          {
            "source": "wikimedia" | "nasa",
            "role": "reference",
            "title", "page_url",                 … 画像の説明ページ（ライセンス確認用）
            "thumb_url", "thumb_width", "thumb_height",
            "original_url", "width", "height",
            "license": {"code", "name", "url", "attribution_required", "share_alike"},
            "credit": {"author", "source", "text"},   … text はそのまま表示できるクレジット文
            "needs_check": true/false, "check_note"   … 人が確認すべき点
          }
        ],
        "status": "ok" | "no_image" | "not_found" | "error",
        "fetched": "YYYY-MM-DD"
      }
    }
  }

注意:
  - 名前だけで記事を探すため、同名の別の存在の記事が当たることがある。wikipedia.url で確認すること。
  - ライセンスは取得時点の Commons の表示。使う前に page_url で確認すること。
"""
import argparse, datetime, glob, html, json, os, re, sys, time
import urllib.error, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENTRIES = os.path.join(ROOT, "src", "data", "entries")
IMG_DIR = os.path.join(ROOT, "img")
DEFAULT_OUT = os.path.join(ROOT, "src", "data", "api_images.json")

WIKI_API = "https://ja.wikipedia.org/w/api.php"
NASA_API = "https://images-api.nasa.gov/search"
UA = "yaoyorozu-zukan-image-ref/1.0 (personal research script; Python urllib)"
WAIT = 1.0
THUMB_W = 640
NASA_PARTS = {"NASA", "JPL", "JPL-CALTECH", "CALTECH", "GSFC", "SDO", "AIA", "HQ", "GRC", "JSC", "KSC",
              "MSFC", "ARC", "LARC", "AFRC", "SSC", "WSTF", "NASA HQ"}  # NASA と NASA の施設・ミッション
NASA_KINDS = {"惑星", "星座", "宇宙的存在"}


# ---------------------------------------------------------------- 通信

def http_json(url, tries=4):
    """GET して JSON を返す。混んでいるとき（429/5xx）は待ってやり直す。"""
    for n in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                body = r.read()
            time.sleep(WAIT)
            return json.loads(body.decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and n < tries - 1:
                wait = int(e.headers.get("Retry-After") or 0) or 10 * (n + 1)
                wait = min(wait, 120)
                print(f"    サーバーが混んでいます（{e.code}）。{wait}秒待ってやり直します…", flush=True)
                time.sleep(wait)
                continue
            raise
        except (urllib.error.URLError, TimeoutError) as e:
            if n < tries - 1:
                print(f"    通信に失敗しました（{e}）。やり直します…", flush=True)
                time.sleep(5 * (n + 1))
                continue
            raise


def wiki(params):
    q = {"format": "json", "formatversion": "2", "maxlag": "5"}
    q.update(params)
    return http_json(WIKI_API + "?" + urllib.parse.urlencode(q))


# ---------------------------------------------------------------- 図鑑データ

def load_entries():
    out = []
    for f in glob.glob(os.path.join(ENTRIES, "*.json")):
        with open(f, encoding="utf-8") as fh:
            out.append(json.load(fh))
    out.sort(key=lambda e: e.get("no", ""))
    return out


def aliases(e):
    """facts / prof の「別名」から候補名を取り出す（括弧の読みは除く）。"""
    names = []
    for k, v in (e.get("facts") or []) + (e.get("prof") or []):
        if k == "別名" and isinstance(v, str):
            for a in re.split(r"[、，,／/・]", v):
                a = re.sub(r"[（(].*?[）)]", "", a).strip()
                if a and a not in names and a != e["name"]:
                    names.append(a)
    return names


def hand_made(e):
    """手作り画像（img/ にあるもの・エントリーに書かれたもの）。読むだけ。"""
    found = []
    for key in ("real", "img"):
        p = e.get(key)
        if p:
            p = p.split("?")[0]
            if p not in found:
                found.append(p)
    for f in sorted(glob.glob(os.path.join(IMG_DIR, f"{glob.escape(e['id'])}_*"))):
        p = "img/" + os.path.basename(f)
        if "_ref_" in p:  # img/<id>_ref_l.webp は API の参考画像で、手作りではない
            continue
        if p not in found:
            found.append(p)
    return found


# ---------------------------------------------------------------- Wikipedia / Commons

def find_article(e):
    """名前 → 別名の順で日本語版 Wikipedia の記事を探す。曖昧さ回避ページは使わない。"""
    cands = [e["name"]]
    m = re.match(r"^(.+?)[（(](.+?)[）)]$", e["name"])  # 「セラフィム（熾天使）」→「セラフィム」「熾天使」
    if m:
        cands += [m.group(1).strip(), m.group(2).strip()]
    cands += [a for a in aliases(e) if a not in cands]
    cands = cands[:20]  # titles は1回50件まで
    hit = lookup(cands, e["name"])
    if hit:
        return hit
    # 記事名で見つからないときは全文検索の1件目（別の存在の記事の可能性があるので要確認とする）
    r = wiki({"action": "query", "list": "search", "srsearch": e["name"], "srlimit": "1",
              "srnamespace": "0"})
    res = r.get("query", {}).get("search", [])
    base = re.sub(r"[（(].*?[）)]", "", e["name"]).strip()
    if res and base and base in res[0]["title"]:  # 記事名に名前を含むものだけ（無関係な記事を避ける）
        hit = lookup([res[0]["title"]], e["name"])
        if hit:
            hit["matched_by"] = "全文検索（要確認）"
            hit["needs_check"] = True
            return hit
    return None


def lookup(cands, name):
    r = wiki({
        "action": "query", "titles": "|".join(cands), "redirects": "1",
        "prop": "pageimages|pageprops|langlinks|info", "inprop": "url",
        "piprop": "name", "ppprop": "wikibase_item|disambiguation",
        "lllang": "en", "lllimit": "max",
    })
    qd = r.get("query", {})
    # 入力名 → 最終的な記事名（正規化・リダイレクトをたどる）
    mp = {}
    for n in qd.get("normalized", []):
        mp[n["from"]] = n["to"]
    redir = {x["from"]: x["to"] for x in qd.get("redirects", [])}
    pages = {p["title"]: p for p in qd.get("pages", [])}
    for c in cands:
        t = mp.get(c, c)
        t = redir.get(t, t)
        p = pages.get(t)
        if not p or p.get("missing") or p.get("invalid"):
            continue
        if "disambiguation" in (p.get("pageprops") or {}):
            continue
        ll = p.get("langlinks") or []
        return {
            "title": p["title"],
            "url": p.get("fullurl") or "https://ja.wikipedia.org/wiki/" + urllib.parse.quote(p["title"]),
            "wikidata": (p.get("pageprops") or {}).get("wikibase_item"),
            "en_title": ll[0].get("title") if ll else None,
            "matched_by": "名前" if c == name else f"別名「{c}」",
            "_image": p.get("pageimage"),
        }
    return None


def strip_html(s):
    if not s:
        return ""
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def clean_url(u):
    """画像 URL に付く計測用の ?utm_... を外す。"""
    return u.split("?")[0] if u else u


def license_code(name, url):
    n = (name or "").lower()
    u = (url or "").lower()
    if "cc0" in n or "publicdomain/zero" in u:
        return "CC0"
    if n.startswith("public domain") or n == "pd" or n.startswith("pd-") or "publicdomain/mark" in u:
        return "PD"
    m = re.match(r"cc[ -](by(?:-sa|-nd|-nc|-nc-sa|-nc-nd)?)", n)
    if m:
        return "CC-" + m.group(1).upper()
    if "gfdl" in n:
        return "GFDL"
    return "OTHER"


def commons_image(filename):
    """ファイル名 → URL・サイズ・ライセンス・クレジット。"""
    r = wiki({
        "action": "query", "titles": "File:" + filename, "prop": "imageinfo",
        "iiprop": "url|size|extmetadata|mime", "iiurlwidth": str(THUMB_W),
        "iiextmetadatafilter": "LicenseShortName|LicenseUrl|Artist|Credit|AttributionRequired|Copyrighted|UsageTerms|Restrictions|ObjectName|NonFree",
    })
    pages = r.get("query", {}).get("pages", [])
    if not pages or not pages[0].get("imageinfo"):
        return None
    ii = pages[0]["imageinfo"][0]
    md = {k: (v or {}).get("value") for k, v in (ii.get("extmetadata") or {}).items()}
    lname = strip_html(md.get("LicenseShortName")) or strip_html(md.get("UsageTerms"))
    lurl = md.get("LicenseUrl") or ""
    code = license_code(lname, lurl)
    attr_req = str(md.get("AttributionRequired", "")).lower() == "true"
    if code.startswith("CC-BY") or code == "GFDL":
        attr_req = True
    author = strip_html(md.get("Artist"))
    credit_src = strip_html(md.get("Credit"))
    notes = []
    if md.get("NonFree") and str(md.get("NonFree")).lower() == "true":
        notes.append("非自由ファイル（フェアユース等）。図鑑では使わないこと")
    if code == "OTHER":
        notes.append("ライセンスが自動判定できない。説明ページで確認")
    if md.get("Restrictions"):
        notes.append("利用制限あり: " + strip_html(md.get("Restrictions")))
    if code in ("PD", "CC0"):
        text = f"{author}（{lname}）, Wikimedia Commons" if author else f"{lname}, Wikimedia Commons"
    else:
        text = f"{author or '作者不明'} / {lname or 'ライセンス不明'} / Wikimedia Commons"
    return {
        "source": "wikimedia",
        "role": "reference",
        "title": strip_html(md.get("ObjectName")) or pages[0]["title"],
        "page_url": ii.get("descriptionurl"),
        "thumb_url": clean_url(ii.get("thumburl")),
        "thumb_width": ii.get("thumbwidth"),
        "thumb_height": ii.get("thumbheight"),
        "original_url": clean_url(ii.get("url")),
        "width": ii.get("width"),
        "height": ii.get("height"),
        "mime": ii.get("mime"),
        "license": {
            "code": code,
            "name": lname,
            "url": lurl or None,
            "attribution_required": attr_req,
            "share_alike": "-SA" in code or code == "GFDL",
        },
        "credit": {"author": author or None, "source": credit_src or None, "text": text},
        "needs_check": bool(notes),
        "check_note": "／".join(notes) or None,
    }


# ---------------------------------------------------------------- NASA

def nasa_images(query, limit):
    url = NASA_API + "?" + urllib.parse.urlencode({"q": query, "media_type": "image", "page_size": "20"})
    r = http_json(url)
    items = (r.get("collection") or {}).get("items") or []
    out = []
    for it in items:
        if len(out) >= limit:
            break
        d = (it.get("data") or [{}])[0]
        links = it.get("links") or []
        thumb = next((l.get("href") for l in links if l.get("rel") == "preview"), None)
        nid = d.get("nasa_id")
        if not nid or not thumb:
            continue
        orig = None
        try:  # 元画像の URL は作品ごとの一覧（collection.json）にある
            assets = http_json(it["href"]) if it.get("href") else []
            orig = next((a for a in assets if "~orig." in a), None) or next((a for a in assets if "~large." in a), None)
            if orig:
                orig = orig.replace("http://", "https://")
        except Exception:
            pass
        author = d.get("photographer") or d.get("secondary_creator") or None
        center = d.get("center")
        notes = []
        others = [x.strip() for x in re.split(r"[/,;]", author or "")
                  if x.strip() and x.strip().upper() not in NASA_PARTS]
        if others:  # 例: 「ISRO/NASA/JPL-Caltech/Brown Univ.」→ ISRO・Brown Univ. は NASA 以外
            notes.append("NASA 以外のクレジットあり（" + "、".join(others) + "）。利用条件を確認")
        if not author:
            notes.append("撮影者不明。説明ページで確認")
        text = "NASA" + (f"/{center}" if center else "") + (f" / {author}" if author else "")
        out.append({
            "source": "nasa",
            "role": "reference",
            "title": d.get("title"),
            "page_url": "https://images.nasa.gov/details/" + urllib.parse.quote(nid),
            "nasa_id": nid,
            "date": (d.get("date_created") or "")[:10] or None,
            "thumb_url": thumb,
            "original_url": orig,
            "license": {
                "code": "PD-NASA",
                "name": "NASA media（原則著作権なし）",
                "url": "https://www.nasa.gov/nasa-brand-center/images-and-media/",
                "attribution_required": False,
                "share_alike": False,
            },
            "credit": {"author": author, "source": text, "text": "画像: " + text},
            "needs_check": bool(notes),
            "check_note": "／".join(notes) or None,
        })
    return out


# ---------------------------------------------------------------- 本体

def fetch_one(e, nasa_max):
    rec = {
        "name": e["name"], "kind": e.get("kind"), "no": e.get("no"),
        "hand_made": hand_made(e),
        "wikipedia": None, "images": [], "status": "not_found",
        "fetched": datetime.date.today().isoformat(),
    }
    art = find_article(e)
    if art:
        fn = art.pop("_image", None)
        rec["wikipedia"] = art
        if fn:
            img = commons_image(fn)
            if img:
                rec["images"].append(img)
    if e.get("kind") in NASA_KINDS and nasa_max > 0:
        q = (art or {}).get("en_title") or e["name"]
        q = re.sub(r"\s*\(.*?\)\s*", " ", q).strip()  # 「Mars (planet)」→「Mars」
        try:
            rec["images"] += nasa_images(q, nasa_max)
            rec["nasa_query"] = q
        except urllib.error.HTTPError as ex:
            rec["nasa_error"] = f"HTTP {ex.code}"
    if rec["images"]:
        rec["status"] = "ok"
    elif art:
        rec["status"] = "no_image"
    return rec


def main():
    global WAIT
    ap = argparse.ArgumentParser(description="参考画像の URL・ライセンスを API から集める")
    ap.add_argument("--limit", type=int, help="図鑑番号の若い順に最初の N 件だけ")
    ap.add_argument("--kind", nargs="+", help="カテゴリ（例: 惑星 星座 妖怪）")
    ap.add_argument("--ids", nargs="+", help="id を指定")
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--skip-done", action="store_true")
    ap.add_argument("--nasa-max", type=int, default=3)
    ap.add_argument("--wait", type=float, default=WAIT)
    a = ap.parse_args()
    WAIT = a.wait

    entries = load_entries()
    if a.kind:
        kinds = set(a.kind)
        unknown = kinds - {e.get("kind") for e in entries}
        if unknown:
            sys.exit("知らないカテゴリ: " + "、".join(sorted(unknown)))
        entries = [e for e in entries if e.get("kind") in kinds]
    if a.ids:
        ids = set(a.ids)
        entries = [e for e in entries if e["id"] in ids]
        missing = ids - {e["id"] for e in entries}
        if missing:
            print("見つからない id: " + "、".join(sorted(missing)))

    data = {"entries": {}}
    if os.path.exists(a.out):
        with open(a.out, encoding="utf-8") as fh:
            data = json.load(fh)
        data.setdefault("entries", {})
    if a.skip_done:
        entries = [e for e in entries if e["id"] not in data["entries"]]
    if a.limit:
        entries = entries[: a.limit]

    print(f"{len(entries)} 件を調べます。", flush=True)
    stats = {}
    for i, e in enumerate(entries, 1):
        try:
            rec = fetch_one(e, a.nasa_max)
        except Exception as ex:  # 1件の失敗で全体を止めない
            rec = {"name": e["name"], "kind": e.get("kind"), "no": e.get("no"),
                   "hand_made": hand_made(e), "wikipedia": None, "images": [],
                   "status": "error", "error": str(ex)[:200],
                   "fetched": datetime.date.today().isoformat()}
        data["entries"][e["id"]] = rec
        stats[rec["status"]] = stats.get(rec["status"], 0) + 1
        lic = "、".join(sorted({im["license"]["code"] for im in rec["images"]})) or "-"
        hm = " ［手作り画像あり・そのまま］" if rec["hand_made"] else ""
        print(f"  [{i}/{len(entries)}] {e['name']}（{e.get('kind')}）: {rec['status']} 画像{len(rec['images'])}枚 {lic}{hm}", flush=True)
        if i % 20 == 0:
            save(a.out, data)
    save(a.out, data)
    print("結果: " + "、".join(f"{k} {v}件" for k, v in sorted(stats.items())))
    print("保存先: " + os.path.relpath(a.out, ROOT))


def save(path, data):
    data["_meta"] = {
        "generated": datetime.datetime.now().isoformat(timespec="seconds"),
        "script": "scripts/fetch_api_images.py",
        "sources": ["Wikipedia（日本語版）/ Wikimedia Commons", "NASA Image and Video Library"],
        "note": "参考画像の URL とライセンス情報のみ。画像ファイルは保存していない。"
                "hand_made がある項目は手作り画像を優先し、API の画像は参考扱い（role: reference）。"
                "attribution_required が true の画像は credit.text を表示すること。",
        "count": len(data["entries"]),
    }
    data = {"_meta": data["_meta"], "entries": dict(sorted(data["entries"].items(), key=lambda kv: kv[1].get("no") or ""))}
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write("\n")
    os.replace(tmp, path)


if __name__ == "__main__":
    main()
