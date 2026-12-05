"""八百万図鑑 名寄せ辞書の生成スクリプト

使い方:
  python3 build_namedict.py <入力> <出力CSV>
  入力は data.json（マスターデータ）を想定する。
  data.json が手元にないときは、リアル画像進捗管理.xlsx からも生成できる（別名列は空になる）。

方針:
  - 照合キーは「重複の可能性」を見つけるためだけに使う。
    キーが一致しても同一の存在とは判断しない（判断は人とClaudeが出典・系統を見て行う）。
  - マスターデータは読むだけで、変更しない。
"""
import csv, json, re, sys, unicodedata, datetime

SUFFIXES = ["のおおかみ", "のみこと", "のかみ", "おおかみ", "にょらい", "ぼさつ", "みょうおう",
            "大御神", "大神", "命", "尊", "神", "如来", "菩薩", "明王", "天王"]

def kata2hira(s):
    return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)

def norm(s):
    """表記ゆれを吸収した照合キー（かな統一・記号除去・ヴ行など）。"""
    s = unicodedata.normalize("NFKC", s or "").lower()
    s = kata2hira(s)
    s = s.replace("ゔぁ", "ば").replace("ゔぃ", "び").replace("ゔぇ", "べ").replace("ゔぉ", "ぼ").replace("ゔ", "ぶ")
    s = re.sub(r"[\s・=＝ー\-‐–—~〜・·.,、。'’\"“”/／()（）「」『』]", "", s)
    return s

def strip_suffix(k):
    for suf in SUFFIXES:
        if k.endswith(suf) and len(k) > len(suf) + 1:
            return k[: -len(suf)]
    return k

def split_names(s):
    """「狐（稲荷神の使い）」「しゃかにょらい ／ お釈迦さま」などを分けて返す。"""
    s = s or ""
    out = []
    main = re.sub(r"[（(][^）)]*[）)]", "", s)
    for part in re.split(r"[／/、,]", main):
        if part.strip():
            out.append(part.strip())
    for inner in re.findall(r"[（(]([^）)]*)[）)]", s):
        for part in re.split(r"[／/、,]", inner):
            if part.strip():
                out.append(part.strip())
    return out

def from_json(path):
    d = json.load(open(path, encoding="utf-8"))
    entries = d.get("entries", d) if isinstance(d, dict) else d
    rows = []
    for e in entries:
        aliases = []
        for key in ("alias", "aliases", "別名"):
            v = e.get(key)
            if isinstance(v, str): aliases += split_names(v)
            elif isinstance(v, list): aliases += [x for x in v if isinstance(x, str)]
        for f in e.get("facts", []) or []:
            if isinstance(f, (list, tuple)) and len(f) >= 2 and "別名" in str(f[0]):
                aliases += split_names(str(f[1]))
        bunrui = ""
        for f in e.get("facts", []) or []:
            if isinstance(f, (list, tuple)) and len(f) >= 2 and str(f[0]) == "分類":
                bunrui = str(f[1]); break
        rows.append(dict(id=e.get("id", ""), no=e.get("no", ""), name=e.get("name", ""),
                         yomi=e.get("yomi", ""), kind=e.get("kind", ""), bunrui=bunrui,
                         aliases=aliases, src="data.json"))
    return rows

def from_xlsx(path):
    import openpyxl
    wb = openpyxl.load_workbook(path, read_only=True, data_only=True)
    rows = []
    for r in list(wb["画像制作一覧"].iter_rows(values_only=True))[1:]:
        if not r[1]: continue
        rows.append(dict(no=r[0], id=r[1], name=r[2], yomi=r[3], kind=r[4], bunrui=r[5],
                         aliases=[], src="進捗管理表（別名なし）"))
    return rows

def build(rows):
    out = []
    for r in rows:
        names = split_names(r["name"]) + list(r["aliases"])
        yomis = split_names(r["yomi"])
        keys = []
        for n in names + yomis:
            k = norm(n)
            for kk in (k, strip_suffix(k)):
                if kk and kk not in keys: keys.append(kk)
        # 別名・異称：名称のかっこ書き、facts の別名、読みの「／」以降をまとめる
        alias = []
        for n in names[1:] + yomis[1:]:
            if n not in alias and n != names[0]: alias.append(n)
        out.append(dict(r, keys=keys, names=names, aliases=alias, yomis=yomis))
    return out

def main(inp, outp):
    rows = from_json(inp) if inp.endswith(".json") else from_xlsx(inp)
    rows = build(rows)
    today = datetime.date.today().isoformat()
    with open(outp, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["id", "図鑑番号", "名称", "読み", "別名・異称", "原語表記", "カテゴリ", "分類",
                    "照合キー", "生成元", "生成日"])
        for r in rows:
            latin = [a for a in dict.fromkeys(r["names"] + r["yomis"] + r["aliases"]) if re.search(r"[A-Za-z]", a)]
            alias = " ／ ".join(a for a in r["aliases"] if a not in latin)
            w.writerow([r["id"], r["no"], r["name"], r["yomi"], alias, " ／ ".join(latin), r["kind"], r["bunrui"],
                        " ".join(r["keys"]), r["src"], today])
    # 既存データ内で照合キーが重なる組（＝要確認。同一とは限らない）
    idx = {}
    for r in rows:
        for k in r["keys"]:
            if len(k) >= 2: idx.setdefault(k, set()).add(r["id"])
    pairs = sorted({tuple(sorted(v)) for v in idx.values() if len(v) > 1})
    print(f"rows={len(rows)} key_overlaps={len(pairs)}")
    byid = {r["id"]: r for r in rows}
    for p in pairs:
        print(" / ".join(f'{byid[i]["name"]}[{byid[i]["kind"]}]' for i in p))

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
