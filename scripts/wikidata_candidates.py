"""八百万図鑑 Wikidata から未登録候補を集めるスクリプト（AI 不使用・無料）

Wikidata（誰でも使える無料の百科事典データベース）から、分類ごとに存在の一覧を取り出し、
日本語名・別名・英語名・説明・Wikipedia のリンク（出典）を付けた候補リストを作る。
そのあと scripts/check_candidates.py で登録済みデータと照合し、「新規」「要確認」を分ける。

使い方:
  python scripts/wikidata_candidates.py 妖怪                 … 1つの分類
  python scripts/wikidata_candidates.py 妖怪 天使 悪魔       … 複数の分類
  python scripts/wikidata_candidates.py すべて               … 全分類
  python scripts/wikidata_candidates.py --list               … 使える分類の一覧
  python scripts/wikidata_candidates.py --check 候補.csv     … 手元の候補リストが Wikidata に載っているか確かめる

  オプション:
    --out フォルダ   出力先（省略時は「wikidata_候補_日付」フォルダ）
    --no-ja          日本語名のない項目も出す（英語名だけの項目。既定では出さない）
    --class Q番号 --kind 分類名   Wikidata の分類番号を直接指定する（例: --class Q16513881 --kind 世界の神話）

出力（分類ごと）:
  wikidata_<分類>.csv            … Wikidata から取り出した全件（照合前）
  wikidata_<分類>_照合結果.csv   … 全件に「判定」を付けたもの（check_candidates.py と同じ）
  wikidata_<分類>_新規.csv       … 未登録らしいものだけ。Claude にはこれを渡す
  wikidata_<分類>_要確認.csv     … 似た名前の既存があるもの
  --check のとき: <元の名前>_Wikidata確認.csv（元の列の前に Wikidata の有無とリンクを足す）

マスターデータ（src/data/entries）は読むだけで変更しない。
"""
import argparse, csv, datetime, json, os, re, sys, time, unicodedata
import urllib.error, urllib.parse, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import check_candidates as cc  # noqa: E402

SPARQL = "https://query.wikidata.org/sparql"
API = "https://www.wikidata.org/w/api.php"
UA = "yaoyorozu-zukan-candidate-collector/1.0 (personal research script; Python urllib)"
WAIT = 1.0  # 問い合わせの間隔（秒）。Wikidata に負担をかけないため

# 分類 → (図鑑のカテゴリ, Wikidata の分類番号)。下位分類（例: 鬼 → 妖怪）も自動で含める。
CATEGORIES = {
    "妖怪": ("妖怪", ["Q503186", "Q730052", "Q2784317"]),           # 妖怪・鬼・中国の妖怪
    "日本の神": ("神", ["Q524158"]),                                 # 神道の神（カミ）
    "仏": ("仏", ["Q7055", "Q178149", "Q855113", "Q4089509", "Q65122124"]),  # 仏（如来）・菩薩・明王・天部・仏教の神
    "天使": ("天使", ["Q235113", "Q178342"]),                        # 天使・大天使
    "悪魔": ("悪魔", ["Q177413", "Q6674", "Q581450", "Q3465"]),      # 悪魔（デーモン）・悪魔（デビル）・堕天使・ジン
    "神獣": ("神獣・霊獣", ["Q15914157", "Q7559", "Q1387388", "Q2239243"]),  # 霊獣・ドラゴン・合成獣・伝説の生き物
    "世界の神話": ("世界の神話", ["Q178885", "Q205985", "Q6058157"]),  # 神・女神・男神（世界の神々）
}
ALIASES = {"神": "日本の神", "如来": "仏", "菩薩": "仏", "明王": "仏", "神獣・霊獣": "神獣", "霊獣": "神獣",
           "世界の神": "世界の神話", "yokai": "妖怪", "kami": "日本の神", "buddha": "仏", "angel": "天使",
           "demon": "悪魔", "beast": "神獣", "world": "世界の神話"}

# 創作（ゲーム・アニメ・漫画など）の登場人物、人物、映画、曖昧さ回避などは除く
EXCLUDE_P31 = [
    "Q5", "Q4167410", "Q1569167", "Q80447738", "Q87576284", "Q1114461", "Q15773347", "Q15773317",
    "Q17624054", "Q34315358", "Q97361976", "Q15632617", "Q28020127", "Q30061294", "Q11424",
    "Q7725634", "Q101352", "Q12308941", "Q11879590", "Q3409032", "Q8274", "Q4022", "Q482994",
    "Q13442814", "Q215380", "Q7889", "Q15416", "Q5398426", "Q1004", "Q838795",
]

HEAD = ["優先度", "名称", "読み・原語", "別名", "カテゴリ", "文化圏", "概要", "出典", "WikidataのID", "言語版の数", "照合メモ"]


# ---------------------------------------------------------------- 通信

def http(url, data=None, tries=5):
    """GET（data なし）または POST。混んでいるときは待ってやり直す。"""
    for n in range(tries):
        req = urllib.request.Request(url, data=data, headers={
            "User-Agent": UA, "Accept": "application/sparql-results+json, application/json"})
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                body = r.read()
            time.sleep(WAIT)
            return json.loads(body.decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and n < tries - 1:
                wait = int(e.headers.get("Retry-After") or 0) or 10 * (n + 1)
                print(f"  Wikidata が混んでいます。{wait}秒待ってやり直します…", flush=True)
                time.sleep(wait)
                continue
            raise
        except (urllib.error.URLError, TimeoutError) as e:
            if n < tries - 1:
                print(f"  通信に失敗しました（{e}）。やり直します…", flush=True)
                time.sleep(10 * (n + 1))
                continue
            raise


def sparql(query):
    data = urllib.parse.urlencode({"query": query, "format": "json"}).encode()
    res = http(SPARQL, data)
    return [{k: v["value"] for k, v in b.items()} for b in res["results"]["bindings"]]


def qid(uri):
    return uri.rsplit("/", 1)[-1]


def chunks(xs, n):
    for i in range(0, len(xs), n):
        yield xs[i:i + n]


def values(ids):
    return " ".join("wd:" + q for q in ids)


# ---------------------------------------------------------------- 取り出し

def subclasses(roots):
    rows = sparql(f"SELECT DISTINCT ?c WHERE {{ VALUES ?r {{ {values(roots)} }} ?c wdt:P279* ?r. }}")
    return [qid(r["c"]) for r in rows]


def members(classes):
    """分類（とその下位分類）に属する項目。下位分類そのもの（例:「河童」が妖怪の下位分類）も含める。"""
    found = set()
    ex = values(EXCLUDE_P31)
    for part in chunks(classes, 150):
        rows = sparql(f"""SELECT DISTINCT ?i WHERE {{
  VALUES ?c {{ {values(part)} }}
  {{ ?i wdt:P31 ?c }} UNION {{ ?i wdt:P279 ?c }}
  FILTER NOT EXISTS {{ VALUES ?x {{ {ex} }} ?i wdt:P31 ?x }}
}}""")
        found |= {qid(r["i"]) for r in rows}
    return sorted(found)


def details(ids):
    """名前・別名・説明・Wikipedia のリンク・文化圏をまとめて取る。"""
    out = {}
    for part in chunks(ids, 200):
        rows = sparql(f"""SELECT ?i ?ja ?en ?jad ?end ?jaw ?enw ?n
  (GROUP_CONCAT(DISTINCT ?al; separator="／") AS ?alias)
  (GROUP_CONCAT(DISTINCT ?cul; separator="／") AS ?culture)
WHERE {{
  VALUES ?i {{ {values(part)} }}
  OPTIONAL {{ ?i rdfs:label ?ja FILTER(lang(?ja) = "ja") }}
  OPTIONAL {{ ?i rdfs:label ?en FILTER(lang(?en) = "en") }}
  OPTIONAL {{ ?i schema:description ?jad FILTER(lang(?jad) = "ja") }}
  OPTIONAL {{ ?i schema:description ?end FILTER(lang(?end) = "en") }}
  OPTIONAL {{ ?i skos:altLabel ?al FILTER(lang(?al) = "ja") }}
  OPTIONAL {{ ?jaw schema:about ?i; schema:isPartOf <https://ja.wikipedia.org/> }}
  OPTIONAL {{ ?enw schema:about ?i; schema:isPartOf <https://en.wikipedia.org/> }}
  OPTIONAL {{ ?i wikibase:sitelinks ?n }}
  OPTIONAL {{ ?i wdt:P1080|wdt:P140 ?c2. ?c2 rdfs:label ?cul FILTER(lang(?cul) = "ja") }}
}} GROUP BY ?i ?ja ?en ?jad ?end ?jaw ?enw ?n""")
        for r in rows:
            q = qid(r["i"])
            if q not in out:  # 同じ項目に説明が2つあるときなどは最初の1行
                out[q] = r
    return out


_MYTH_CLASSES = []


def myth_items(ids):
    """ids のうち、神・仏・妖怪・天使・悪魔・神獣などの分類に属する項目。"""
    if not ids:
        return set()
    if not _MYTH_CLASSES:
        _MYTH_CLASSES.extend(subclasses(sorted({q for _, roots in CATEGORIES.values() for q in roots})))
    out = set()
    for part in chunks(sorted(ids), 100):
        for cls in chunks(_MYTH_CLASSES, 400):
            rows = sparql(f"""SELECT DISTINCT ?i WHERE {{
  VALUES ?i {{ {values(part)} }} VALUES ?c {{ {values(cls)} }}
  {{ ?i wdt:P31 ?c }} UNION {{ ?i wdt:P279 ?c }}
}}""")
            out |= {qid(r["i"]) for r in rows}
    return out


def to_row(q, r, kind):
    ja, en = r.get("ja", ""), r.get("en", "")
    jaw, enw = r.get("jaw", ""), r.get("enw", "")
    prio = "A" if jaw else "B" if enw else "C"
    src = " ".join(urllib.parse.unquote(u) for u in (jaw, enw) if u) or f"https://www.wikidata.org/wiki/{q}"
    memo = "" if ja else "日本語名なし（英語名のみ）"
    return [prio, ja or en, en if ja else "", r.get("alias", ""), kind, r.get("culture", ""),
            r.get("jad") or r.get("end", ""), src, q, r.get("n", "0"), memo]


def collect(name, kind, roots, outdir, idx, need_ja=True):
    print(f"\n【{name}】Wikidata から取り出しています…", flush=True)
    classes = subclasses(roots)
    ids = members(classes)
    info = details(ids)
    rows = [to_row(q, info[q], kind) for q in ids if q in info and (info[q].get("ja") or not need_ja)]
    rows = [r for r in rows if r[1]]
    rows.sort(key=lambda r: (r[0], -int(r[9] or 0)))
    path = os.path.join(outdir, f"wikidata_{name}.csv")
    with open(path, "w", encoding="utf-8-sig", newline="") as f:
        csv.writer(f).writerows([HEAD] + rows)
    print(f"  Wikidata: 分類 {len(classes)}種 → 項目 {len(ids)}件 → 日本語名あり {sum(1 for q in ids if info.get(q, {}).get('ja'))}件"
          f"（リストに出したのは {len(rows)}件）")
    c = cc.run(path, idx, outdir)
    return dict(name=name, wikidata=len(rows), **c)


# ---------------------------------------------------------------- 候補リストの確認（--check）

def check_list(path, outdir):
    head, rows, name_col, _ = cc.read_candidates(path)
    names = []
    for r in rows:
        n = re.sub(r"[(（].*?[)）]", "", unicodedata.normalize("NFKC", r[name_col] if name_col < len(r) else "")).strip()
        names.append(n)
    uniq = sorted({n for n in names if n})
    print(f"{os.path.basename(path)}: {len(rows)}件を Wikidata で確かめます…", flush=True)

    # 1) 日本語名・別名・英語名がぴったり一致する項目（同名の地名・元素・人名などより、神話・伝承の項目を優先する）
    cand = {}
    ex = values(EXCLUDE_P31)
    for part in chunks(uniq, 60):
        vals = " ".join(f'"{n.replace(chr(34), "")}"@ja "{n.replace(chr(34), "")}"@en' for n in part)
        res = sparql(f"""SELECT DISTINCT ?name ?i ?n WHERE {{
  VALUES ?name {{ {vals} }}
  ?i rdfs:label|skos:altLabel ?name.
  FILTER NOT EXISTS {{ VALUES ?x {{ {ex} }} ?i wdt:P31 ?x }}
  OPTIONAL {{ ?i wikibase:sitelinks ?n }}
}}""")
        for r in res:
            cand.setdefault(r["name"], []).append((qid(r["i"]), int(r.get("n", 0))))

    # 2) 一致しなかった名前は Wikidata の検索で近い項目を探す（1件ずつなので少し時間がかかる）
    miss = [n for n in uniq if n not in cand]
    if miss:
        print(f"  完全一致しなかった {len(miss)}件を検索しています（1件あたり1～2秒）…", flush=True)
    found = {}
    for n in miss:
        res = http(API + "?" + urllib.parse.urlencode({
            "action": "wbsearchentities", "search": n, "language": "ja", "uselang": "ja",
            "type": "item", "limit": 5, "format": "json"}))
        if res.get("search"):
            found[n] = [(x["id"], 5 - i) for i, x in enumerate(res["search"])]

    myth = myth_items({q for v in list(cand.values()) + list(found.values()) for q, _ in v})

    def best(lst):
        lst = sorted(lst, key=lambda x: (x[0] not in myth, -x[1]))
        return lst[0][0], lst[0][0] in myth

    exact, near = {}, {}
    for n, lst in cand.items():
        exact[n] = best(lst)
    for n, lst in found.items():
        near[n] = best(lst)

    info = details(sorted({q for q, _ in list(exact.values()) + list(near.values())}))
    base = os.path.splitext(os.path.basename(path))[0]
    out = os.path.join(outdir, f"{base}_Wikidata確認.csv")
    add = ["Wikidata", "WikidataのID", "Wikidataの名前", "説明", "Wikipedia（日本語）", "Wikipedia（英語）", "言語版の数"]
    cnt = {"あり": 0, "近い項目あり": 0, "あり（別物かも）": 0, "なし": 0}
    with open(out, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(add + head)
        for n, r in zip(names, rows):
            if n in exact:
                q, ok = exact[n]
                mark = "あり" if ok else "あり（別物かも）"
            elif n in near:
                q, ok = near[n]
                mark = "近い項目あり"
            else:
                q, mark = "", "なし"
            d = info.get(q, {})
            cnt[mark] += 1
            w.writerow([mark, q, d.get("ja") or d.get("en", ""), d.get("jad") or d.get("end", ""),
                        urllib.parse.unquote(d.get("jaw", "")), urllib.parse.unquote(d.get("enw", "")),
                        d.get("n", "")] + r)
    print(f"  → 載っている {cnt['あり']}／近い項目あり {cnt['近い項目あり']}／あり（別物かも） {cnt['あり（別物かも）']}／見つからない {cnt['なし']}")
    print(f"  出力: {out}")


# ---------------------------------------------------------------- 入口

def main():
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(errors="replace")  # Windows のコマンドプロンプトで表示できない文字があっても止まらない
        except AttributeError:
            pass
    ap = argparse.ArgumentParser(description="Wikidata から分類ごとに未登録候補を集め、登録済みデータと照合する")
    ap.add_argument("cats", nargs="*", help="分類（妖怪・日本の神・仏・天使・悪魔・神獣・世界の神話・すべて）")
    ap.add_argument("--list", action="store_true", help="使える分類を表示する")
    ap.add_argument("--check", metavar="候補ファイル", help="手元の候補リストが Wikidata に載っているか確かめる")
    ap.add_argument("--out", help="出力フォルダ")
    ap.add_argument("--no-ja", action="store_true", help="日本語名のない項目も出す")
    ap.add_argument("--class", dest="cls", nargs="+", metavar="Q番号", help="Wikidata の分類番号を直接指定")
    ap.add_argument("--kind", default="世界の神話", help="--class のときの図鑑カテゴリ")
    a = ap.parse_args()

    if a.list or not (a.cats or a.check or a.cls):
        print("使える分類:")
        for k, (kind, roots) in CATEGORIES.items():
            print(f"  {k:<6}（図鑑のカテゴリ: {kind}／Wikidata: {' '.join(roots)}）")
        print("  すべて（上の全部）")
        return

    if a.check:
        outdir = a.out or os.path.dirname(os.path.abspath(a.check))
        os.makedirs(outdir, exist_ok=True)
        check_list(a.check, outdir)
        return

    outdir = a.out or f"wikidata_候補_{datetime.date.today():%Y%m%d}"
    os.makedirs(outdir, exist_ok=True)

    rows = cc.load_entries()
    print(f"登録済みデータ: {len(rows)}件を読み込み")
    idx = cc.Index(rows)

    jobs = []
    if a.cls:
        jobs.append(("_".join(a.cls), a.kind, a.cls))
    names = list(CATEGORIES) if "すべて" in a.cats or "all" in a.cats else a.cats
    for c in names:
        key = c if c in CATEGORIES else ALIASES.get(c) or ALIASES.get(c.lower())
        if not key:
            sys.exit(f"分類「{c}」はありません。--list で一覧を見られます。")
        jobs.append((key, CATEGORIES[key][0], CATEGORIES[key][1]))

    summary = [collect(n, k, r, outdir, idx, need_ja=not a.no_ja) for n, k, r in jobs]
    print("\n===== まとめ =====")
    print(f"{'分類':<8}{'Wikidata':>8}{'新規':>6}{'要確認':>6}{'登録済み':>8}")
    for s in summary:
        print(f"{s['name']:<8}{s['wikidata']:>8}{s['新規']:>6}{s['要確認']:>6}{s['登録済み']:>8}")
    print(f"出力先: {os.path.abspath(outdir)}")


if __name__ == "__main__":
    main()
