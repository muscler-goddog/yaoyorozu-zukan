"""八百万図鑑 未登録候補の照合スクリプト（AI・API不使用）

候補リストを、登録済みの図鑑データ（src/data/entries/*.json）の名前・読み・別名と突き合わせ、
「新規」「登録済み」「要確認」の3つに振り分ける。

使い方:
  python scripts/check_candidates.py <候補ファイル> [<候補ファイル> ...] [--out <出力フォルダ>]

  候補ファイル:
    - CSV / TSV（UTF-8・Shift_JIS どちらでも可）。見出し行に「名前」「名称」などの列があればそれを使い、
      なければ1列目を名前として扱う。「読み」「別名」「原語」などの列があれば照合に加える。
    - テキスト（1行1件）。「#」で始まる行と空行は読み飛ばす。
  出力（候補ファイルと同じフォルダ。--out で変更可）:
    - <元の名前>_照合結果.csv … 全件。先頭に「判定」「一致した既存」「一致の理由」の列を足す。
    - <元の名前>_新規.csv     … 判定が「新規」の行だけ（元の列のまま）。Claude にはこれだけ渡す。
    - <元の名前>_要確認.csv   … 判定が「要確認」の行だけ。
  どれも Excel でそのまま開ける UTF-8（BOM付き）で書き出す。

判定の基準:
  登録済み … 名前・読み・別名のどれかが、表記ゆれを吸収したうえで既存の1件と一致した。
  要確認   … 一致が複数の既存項目にまたがる／語尾だけ違う／よく似た名前がある（似ている度合い85％以上、
              または一方の名前がもう一方に含まれる）。人かClaudeが見て決める。
  新規     … 上のどれにも当たらない。
  ※「登録済み」でも、同名の別の存在（同名異神）の可能性はゼロではない（rules.md 第1章4）。

表記ゆれの吸収:
  全角半角・大文字小文字、カタカナ→ひらがな、ヴ行、づ/ず・ぢ/じ、ゐ/ゑ・を、小書き文字、長音・中黒・空白・記号、
  かっこ書き（読みや別名として別に照合）、旧字体・異体字（國/国・龍/竜 など）、比売/毘売/媛→姫、
  「之・乃・の」の有無、語尾（命・尊・神・大神・大御神・如来・菩薩・明王・天王・のかみ・のみこと など）。

マスターデータは読むだけで変更しない。
"""
import argparse, csv, difflib, glob, io, json, os, re, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENTRIES = os.path.join(ROOT, "src", "data", "entries")

# ---------------------------------------------------------------- 正規化

ITAIJI = str.maketrans({
    "國": "国", "龍": "竜", "眞": "真", "嶋": "島", "嶌": "島", "澤": "沢", "舍": "舎", "髙": "高", "﨑": "崎",
    "邊": "辺", "邉": "辺", "濱": "浜", "廣": "広", "櫻": "桜", "靈": "霊", "氣": "気", "會": "会", "寶": "宝",
    "佛": "仏", "觀": "観", "藥": "薬", "壽": "寿", "彌": "弥", "與": "与", "萬": "万", "豐": "豊", "賣": "売",
    "稻": "稲", "淺": "浅", "釋": "釈", "聲": "声", "德": "徳", "惠": "恵", "經": "経", "傳": "伝", "爲": "為",
    "嚴": "厳", "齋": "斎", "齊": "斉", "體": "体", "權": "権", "應": "応", "鬪": "闘", "鬥": "闘", "竈": "竃",
    "戶": "戸", "户": "戸", "黑": "黒", "髮": "髪", "團": "団", "變": "変", "曉": "暁", "眾": "衆", "總": "総",
    "瀧": "滝", "條": "条", "來": "来", "兒": "児", "樂": "楽", "氷": "氷", "姬": "姫", "冨": "富", "嵜": "崎",
})
SMALL = str.maketrans("ぁぃぅぇぉゃゅょゎっゕゖ", "あいうえおやゆよわつかけ")
KANA_VAR = str.maketrans({"づ": "ず", "ぢ": "じ", "ゐ": "い", "ゑ": "え", "を": "お"})
PUNCT = re.compile(r"[\s・･=＝ー－\-‐‑–—―~〜～·.,，、。'’‘\"“”/／()（）「」『』【】〔〕\[\]<>《》〈〉!?！？:：;；*＊★☆♪]")
SUFFIXES = sorted([
    "のおおかみ", "のおおみかみ", "のみこと", "のかみ", "おおみかみ", "おおかみ", "にょらい", "ぼさつ", "みょうおう", "てんのう",
    "大御神", "大神", "命", "尊", "神", "如来", "菩薩", "明王", "天王", "童子", "権現", "大明神", "明神",
], key=len, reverse=True)


def kata2hira(s):
    return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)


def norm(s):
    """表記ゆれを吸収した照合キー。"""
    s = unicodedata.normalize("NFKC", s or "").lower().translate(ITAIJI)
    s = kata2hira(s)
    s = s.replace("ゔぁ", "ば").replace("ゔぃ", "び").replace("ゔぇ", "べ").replace("ゔぉ", "ぼ").replace("ゔ", "ぶ")
    s = s.translate(SMALL).translate(KANA_VAR)
    s = re.sub(r"(比|毘)売|媛", "姫", s)
    s = PUNCT.sub("", s)
    return s


def loose(k):
    """語尾を落とし、「之・乃・の」を除いたゆるいキー。"""
    for suf in SUFFIXES:
        if k.endswith(suf) and len(k) > len(suf) + 1:
            k = k[: -len(suf)]
            break
    k2 = re.sub(r"[之乃の]", "", k)
    return k2 if len(k2) >= 2 else k


def split_names(s, maxlen=24):
    """「狐（稲荷神の使い）」「しゃかにょらい ／ お釈迦さま」などを名前の候補に分ける。説明文らしい長い断片は捨てる。"""
    s = unicodedata.normalize("NFKC", s or "")
    out = []
    main = re.sub(r"[(（][^)）]*[)）]", "", s)
    inner = re.findall(r"[(（]([^)）]*)[)）]", s)
    for chunk in [main] + inner:
        for part in re.split(r"[/／、,，;；]|\s+or\s+|または", chunk):
            part = part.strip()
            if part and len(part) <= maxlen and part not in out:
                out.append(part)
    return out


# ---------------------------------------------------------------- 既存データ

ALIAS_FACT = re.compile(
    r"^(別名|別の呼び名|別名とされる名|正式名|正式な名|正式な名前|日本名|和名|梵名|サンスクリット名|漢訳名|中国名|"
    r"通称|呼び名|本名|もとの名|古い名前|今の名前|略称|幼名|名前|読み|読み方|学名|鉱物名|"
    r".*での名|.*での名前|.*での呼び名|.*の呼び名|.*としての名|.*としての名前|.*語名|.*語の名|シュメール名|アッカド名)$")


def load_entries(path=ENTRIES):
    rows = []
    for p in sorted(glob.glob(os.path.join(path, "*.json"))):
        with open(p, encoding="utf-8") as f:
            e = json.load(f)
        names = split_names(e.get("name", "")) + split_names(e.get("yomi", ""))
        for fact in e.get("facts", []) or []:
            if isinstance(fact, list) and len(fact) >= 2 and ALIAS_FACT.match(str(fact[0])):
                names += split_names(str(fact[1]))
        # 説明（facts の値・タグ）に出てくる名前。「対の神」「ローマ神話での名」などで既存に含めた存在を拾う
        mentions = []
        for fact in e.get("facts", []) or []:
            if isinstance(fact, list) and len(fact) >= 2 and not ALIAS_FACT.match(str(fact[0])):
                v = str(fact[1])
                mentions += split_names(v) + [x for x in re.split(r"[・･]", re.sub(r"[(（][^)）]*[)）]", "", v)) if x]
        mentions += [t for t in e.get("tags", []) or [] if isinstance(t, str)]
        rows.append(dict(id=e.get("id", ""), no=e.get("no", ""), name=e.get("name", ""), kind=e.get("kind", ""),
                         names=list(dict.fromkeys(names)), mentions=list(dict.fromkeys(mentions))))
    return rows


def bigrams(k):
    return {k[i:i + 2] for i in range(len(k) - 1)} if len(k) >= 2 else {k}


class Index:
    def __init__(self, rows):
        self.rows = rows
        self.strict, self.loose, self.bi, self.keys, self.mention = {}, {}, {}, [], {}
        self.kinds = {r["kind"] for r in rows if r["kind"]}
        for i, r in enumerate(rows):
            for n in r["mentions"]:
                k = norm(n)
                if len(k) >= 3:
                    self.mention.setdefault(k, set()).add(i)
            for n in r["names"]:
                k = norm(n)
                if not k:
                    continue
                self.strict.setdefault(k, set()).add(i)
                self.loose.setdefault(loose(k), set()).add(i)
                if len(k) >= 3:
                    ki = len(self.keys)
                    self.keys.append((k, i))
                    for b in bigrams(k):
                        self.bi.setdefault(b, []).append(ki)

    def fuzzy(self, k, threshold=0.85):
        """似ている名前・含まれる名前（3文字以上）を探す。"""
        if len(k) < 3:
            return {}
        cnt = {}
        for b in bigrams(k):
            for ki in self.bi.get(b, ()):
                cnt[ki] = cnt.get(ki, 0) + 1
        need = max(1, len(bigrams(k)) // 2)
        hits = {}
        for ki, c in cnt.items():
            if c < need and c < 2:
                continue
            ek, i = self.keys[ki]
            short, long_ = (k, ek) if len(k) <= len(ek) else (ek, k)
            if short in long_ and len(short) / len(long_) >= 0.7:
                hits[i] = max(hits.get(i, 0), 0.9)
                continue
            r = difflib.SequenceMatcher(None, k, ek).ratio()
            if r >= threshold:
                hits[i] = max(hits.get(i, 0), r)
        return hits


# ---------------------------------------------------------------- 候補ファイル

NAME_COLS = ["名前", "名称", "候補名", "候補", "name", "Name", "名"]
EXTRA_COLS = re.compile(r"(読み|よみ|原語|別名|異称|英名|英語|reading|alias)", re.I)


def read_text(path):
    raw = open(path, "rb").read()
    for enc in ("utf-8-sig", "cp932", "utf-16"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            pass
    return raw.decode("utf-8", errors="replace")


def read_candidates(path):
    """(見出し, 行のリスト, 名前列, 追加照合列) を返す。"""
    text = read_text(path)
    lines = [l for l in text.splitlines() if l.strip() and not l.lstrip().startswith("#")]
    sample = "\n".join(lines[:20])
    delim = "\t" if sample.count("\t") > sample.count(",") else ","
    if sample.count(delim) == 0:  # 1行1件のテキスト
        return ["名前"], [[l.strip()] for l in lines], 0, []
    rows = [r for r in csv.reader(io.StringIO("\n".join(lines)), delimiter=delim) if any(c.strip() for c in r)]
    head = [c.strip() for c in rows[0]]
    name_col = next((head.index(c) for c in NAME_COLS if c in head), None)
    if name_col is None:
        name_col = next((i for i, c in enumerate(head) if "名前" in c or "名称" in c), None)
    if name_col is None:  # 見出しなし：番号や日付ではない最初の列を名前とみなす
        width = max(len(r) for r in rows)
        def is_name(i):
            vals = [r[i].strip() for r in rows if i < len(r) and r[i].strip()]
            return vals and sum(1 for v in vals if not re.fullmatch(r"[\d\s.\-/:]+", v)) >= len(vals) * 0.8
        name_col = next((i for i in range(width) if is_name(i)), 0)
        head = [f"列{i + 1}" for i in range(width)]
        head[name_col] = "名前"
        return head, rows, name_col, []
    extra = [i for i, c in enumerate(head) if i != name_col and EXTRA_COLS.search(c)]
    return head, rows[1:], name_col, extra


# ---------------------------------------------------------------- 判定

def label(r):
    return f'{r["name"]}［{r["no"]}／{r["id"]}］'


KANA_LATIN = re.compile(r"^[ぁ-ゖァ-ヺー・･A-Za-zÀ-ɏ'’ 　\-]+$")
UNREADABLE = re.compile(r"[?？〓�]")


def candidate_names(cells):
    """候補の名前を3段階に分ける。
    1: かっこの外の名前と、読み・別名の列 ／ 2: かっこの中 ／ 3: 長い名前を「・」で区切った断片"""
    main_cell, extra_cells = cells[0], cells[1:]
    c = unicodedata.normalize("NFKC", main_cell or "")
    t1 = split_names(re.sub(r"[(（][^)）]*[)）]", "", c), maxlen=60)
    for x in extra_cells:
        t1 += split_names(x, maxlen=40)
    t2 = []
    for inner in re.findall(r"[(（]([^)）]*)[)）]", c):
        t2 += split_names(inner, maxlen=40)
    t3 = []
    for n in t1[:1]:
        if len(n) >= 10 and "・" in n:
            t3 += [x for x in n.split("・") if len(norm(x)) >= 3]
    return t1, t2, t3


# カテゴリの近いもの同士（神と仏と世界の神話、神獣と神使）は同じ扱いにする
FAMILY = {"神": "神仏", "仏": "神仏", "世界の神話": "神仏", "神獣・霊獣": "神獣", "神獣": "神獣", "神使": "神獣"}


def family(kind):
    return FAMILY.get(kind, kind)


def lookup(table, names, f=lambda k: k):
    hit = set()
    for n in names:
        k = norm(n)
        if k and not (len(k) == 1 and re.match(r"[ぁ-ゖa-z0-9]", k)):  # かな・英数字1文字（「シー」→「し」など）は照合しない
            hit |= table.get(f(k), set())
    return hit


def classify(idx, cells):
    t1, t2, t3 = candidate_names(cells)
    # 1. かっこの外の名前・読み・別名が完全一致
    s = lookup(idx.strict, t1)
    if len(s) == 1:
        return "登録済み", s, "名前・読み・別名が一致"
    if len(s) > 1:
        return "要確認", s, "同じ名前の既存が複数（同名異神の可能性）"
    # 2. かっこの中が一致（読み・原語なら登録済み、漢字の別名や説明は要確認）
    reading = [n for n in t2 if KANA_LATIN.match(n) and len(norm(n)) >= 3]
    s = lookup(idx.strict, reading)
    if len(s) == 1:
        return "登録済み", s, "かっこ内の読み・原語が一致"
    s |= lookup(idx.strict, [n for n in t2 if n not in reading and len(norm(n)) >= 3])
    if s:
        return "要確認", s, "かっこ内の別名・説明が既存の名前と一致"
    # 3. 語尾や「之・の」だけの違い
    s = lookup(idx.loose, t1 + t2, loose)
    if s:
        return "要確認", s, "語尾や「之・の」の有無だけが違う名前がある"
    # 4. 長い名前を「・」で区切った断片が一致（候補の書き方が崩れている行）
    s = lookup(idx.strict, t3)
    if s:
        return "要確認", s, "名前の一部（「・」で区切った断片）が既存と一致"
    # 5. 文字化け（?）を含む名前は、その文字を何にでも当てはめて探す
    for n in t1 + t2:
        if UNREADABLE.search(n):
            parts = [re.escape(norm(x)) for x in UNREADABLE.split(n)]
            pat = re.compile("^" + ".".join(parts) + "$")
            s = {i for k, v in idx.strict.items() if pat.match(k) for i in v}
            if s:
                return "要確認", s, "文字化けした文字（?）を補うと既存と一致"
    # 6. 既存項目の説明（facts・タグ）に名前が出てくる（対の神・別の神話での名など）
    s = lookup(idx.mention, t1 + reading)
    if s and len(s) <= 5:
        return "要確認", s, "既存項目の説明の中に同じ名前が出てくる"
    # 7. よく似た名前・含まれる名前
    fz = {}
    for n in t1 + reading:
        for i, sc in idx.fuzzy(norm(n)).items():
            fz[i] = max(fz.get(i, 0), sc)
    if fz:
        best = sorted(fz, key=lambda i: -fz[i])[:5]
        return "要確認", best, "よく似た名前がある（" + "・".join(f"{fz[i]:.0%}" for i in best) + "）"
    if any(UNREADABLE.search(n) for n in t1 + t2):
        return "新規", set(), "名前に文字化け（?）あり。元の表記を確かめてください"
    return "新規", set(), ""


def run(path, idx, outdir=None):
    head, rows, name_col, extra = read_candidates(path)
    base = os.path.splitext(os.path.basename(path))[0]
    outdir = outdir or os.path.dirname(os.path.abspath(path))
    os.makedirs(outdir, exist_ok=True)
    seen = {}
    result = []
    for r in rows:
        r = r + [""] * (len(head) - len(r))
        if r[name_col].strip() == head[name_col]:  # 途中に紛れた見出し行
            continue
        kind, hits, why = classify(idx, [r[name_col]] + [r[i] for i in extra])
        # 候補の行にカテゴリ（妖怪・天使など）が書いてあり、一致した既存とカテゴリが違えば同名の別の存在かもしれない
        if kind == "登録済み":
            fams = {family(c.strip()) for c in r if c.strip() in idx.kinds}
            hit = idx.rows[next(iter(hits))]
            if fams and family(hit["kind"]) not in fams:
                kind, why = "要確認", f'名前は一致するがカテゴリが違う（既存は{hit["kind"]}）。同名の別の存在かもしれない'

        k = norm(re.sub(r"[(（].*?[)）]", "", r[name_col]))
        if k in seen:
            why = (why + "／" if why else "") + f"候補リスト内で重複（{seen[k]}行目と同じ）"
            if kind == "新規":
                kind = "要確認"
        else:
            seen[k] = len(result) + 2
        match = " ／ ".join(label(idx.rows[i]) for i in hits)
        result.append([kind, match, why] + r)

    def write(name, data):
        p = os.path.join(outdir, f"{base}_{name}.csv")
        with open(p, "w", encoding="utf-8-sig", newline="") as f:
            w = csv.writer(f)
            w.writerows(data)
        return p

    write("照合結果", [["判定", "一致した既存", "一致の理由"] + head] + result)
    write("新規", [head] + [x[3:] for x in result if x[0] == "新規"])
    write("要確認", [["一致した既存", "一致の理由"] + head] + [x[1:] for x in result if x[0] == "要確認"])
    c = {k: sum(1 for x in result if x[0] == k) for k in ("新規", "登録済み", "要確認")}
    print(f"{os.path.basename(path)}: {len(result)}件 → 新規 {c['新規']}／登録済み {c['登録済み']}／要確認 {c['要確認']}")
    print(f"  出力先: {outdir}（{base}_照合結果.csv ／ {base}_新規.csv ／ {base}_要確認.csv）")
    return c


def main():
    ap = argparse.ArgumentParser(description="未登録候補を登録済みデータと照合して、新規／登録済み／要確認に振り分ける")
    ap.add_argument("files", nargs="+", help="候補ファイル（CSV・TSV・1行1件のテキスト）")
    ap.add_argument("--out", help="出力フォルダ（省略時は候補ファイルと同じフォルダ）")
    ap.add_argument("--entries", default=ENTRIES, help=argparse.SUPPRESS)
    a = ap.parse_args()
    rows = load_entries(a.entries)
    print(f"登録済みデータ: {len(rows)}件を読み込み")
    idx = Index(rows)
    for p in a.files:
        run(p, idx, a.out)


if __name__ == "__main__":
    main()
