# 八百万図鑑（yaoyorozu-zukan）

神・仏・天使・悪魔・妖怪・神獣・星などを収録した図鑑サイトのデータとソースです。
docs/ の資料（指示文・引き継ぎ・調査・照合結果など）は非公開リポジトリ `yaoyorozu-zukan-docs` に移しました（2026-12-16）。ここにはフォント等のライセンス文だけ残しています。

## フォルダ構成

```
yaoyorozu-zukan/
├── README.md            このファイル
├── rules.md             共通ルール（正本・Ver.1.7）
├── data.json            マスターデータの書き出し（図鑑データ1,893件。サイトは読まない）
├── src/                 サイトのソース（正本。下記「ソースの構成」）
│   ├── amaterasu.html   入口（HTMLの骨組み。各ファイルを /*@include*/ で読み込む）
│   ├── css/  js/
│   ├── pages/       法務ページ（利用規約・プライバシーポリシー・広告・免責事項・お問い合わせ）。ビルドで dist/<名前>.html に書き出す
│   └── data/
│       ├── entries/     図鑑データ（1件1ファイル：<id>.json）
│       ├── shared.json  共有の一覧・注記・辞書
│       └── details.js   詳細情報の項目定義
├── dist/                公開版（scripts/build.py が書き出す。Git 管理外）
├── img/                 リアル画像（<id>_real_l.webp、67点）、タロット画像（tarot-*_l.webp、3点）
│   └── embedded/        デザイン用画像（背景・質感など9点。ビルド時にHTMLへ埋め込む）
├── scripts/             生成・追加・検証・ビルド用スクリプト
├── docs/                プロジェクト指示文・引き継ぎ資料・進捗管理表・作業成果物
│   ├── phase0/          フェーズ0の成果物
│   ├── work_1204/       12/4の照合結果・カテゴリ拡張検討（データ未反映）
│   └── MIGRATION.md     GitHub移行の記録（ファイル対応表・SHA-256）
└── archive/             保管用（現在は使用しないもの）
    ├── img_chibi/       ちびキャラ画像（使用停止、28点）
    ├── rules_2026-12-02.md
    ├── README_2026-12-03.md
    └── BACKUP_2026-12-05.md
```

## 正本

| 対象 | ファイル |
|---|---|
| ルール | `rules.md`（Ver.1.7） |
| データ | `data.json`（図鑑データ） |
| 占い専用データ | `src/amaterasu.html` 内の `FORTUNE_SOURCES`（タロット78件。図鑑番号なし） |
| サイトのソース | `src/`（入口 `src/amaterasu.html`） |
| 図鑑データ（サイトが読むもの） | `src/data/entries/<id>.json`・`src/data/shared.json` |
| 公開版 | `dist/`（ビルドで作る。Git 管理外） |

ルールの詳細（id・図鑑番号を変更しない、データ追加の手順、画像の仕様など）は `rules.md` を参照してください。

## 登録件数（2026-12-10時点・菩薩21件・如来19件・六方段の諸仏35件・調査台帳の未登録候補120件＋133件・関連する存在の未登録25件・追加調査の188件・両界曼荼羅の51件・照合結果の72件・権現・祖師・三十五仏などの96件・天使・悪魔・世界の妖怪などの88件・曼荼羅と関連する存在の21件追加後）

WEB上の登録件数は **2,861件**（図鑑データ2,783件＋占い専用データ〈タロットカード78件：大アルカナ22・小アルカナ56〉）。
件数は固定値ではなく、登録データから自動集計しています（TOP・分類ボタン・一覧・検索結果・データベースで共通）。
詳細は `docs/八百万図鑑_引き継ぎ資料.md` の「2026-12-08 タロット統合・件数の共通集計」を参照してください。

## ソースの構成（2026-12-08 データ・公開版も分離）

HTML・CSS・JavaScript・データ（JSON）・画像を別々のファイルで管理する。公開版も1ファイルにまとめず、
`scripts/build.py` が `dist/` に複数ファイルとして書き出す。公開ページの容量（1ファイル16MiB）に縛られず登録を増やせる。

| ファイル | 内容 | 主な担当 |
|---|---|---|
| `src/amaterasu.html` | 入口。HTMLの骨組みと読み込み順 | — |
| `src/css/style.css` | 見た目（CSS全体） | ChatGPT・Claude Code |
| `src/js/core.js` | 共通処理 | ChatGPT・Claude Code |
| `src/js/data.js` | 図鑑データの読み込み（一覧用・詳細用）、光・影のエネルギー、図鑑番号順の並べ替え | Claude Code |
| `src/js/vocab.js` | テーマ・属性 | Claude Code |
| `src/js/fortune.js` | 占い専用データの登録表 `FORTUNE_SOURCES`、大分類 `GROUPS` | Claude Code |
| `src/js/elements.js` | 科学：元素の一覧データ（118件）、周期表の表示とカーソルで出る説明 | Claude Code |
| `src/js/scenes.js` | 詳細ページの背景（SVG） | ChatGPT・Claude Code |
| `src/js/top.js` | トップ・分類タブ・カード・一覧・お気に入り・家系図 | ChatGPT・Claude Code |
| `src/js/symbols.js` | 図形のシンボル（一覧カードの印・詳細ページの紋章で漢字のかわりに描く） | Claude Code |
| `src/js/heroart.js` | 詳細ページ上部の絵（専用の画像がない項目）：カテゴリごとの背景と中央の紋章 | Claude Code |
| `src/js/entsym.js` | PC一覧カード右上の線画シンボル：名前・タグ・説明の言葉から絵柄を選ぶ（如来などは専用の印） | Claude Code |
| `src/js/mandala.js` | 曼荼羅の地図 | ChatGPT・Claude Code |
| `src/js/entry.js` | 詳細ページ・プロフィール・データベース（#data） | ChatGPT・Claude Code |
| `src/js/tarot.js` | タロット（データ・表示・3枚引き） | ChatGPT・Claude Code |
| `src/js/router.js` | 画面の切り替え（詳細データの読み込み待ちを含む） | ChatGPT・Claude Code |
| `src/js/search.js` | 検索画面・テーマ切替・起動処理 | ChatGPT・Claude Code |
| `src/data/entries/<id>.json` | 図鑑データ（1件1ファイル、2,783件）。`no` は図鑑番号（変更しない） | Claude Code のみ |
| `src/data/shared.json` | 複数の項目で共有する一覧（`RJP` など）・注記（`MNOTE` など）・エネルギーの辞書 | Claude Code のみ |
| `src/data/details.js` | 詳細情報（アコーディオン）の項目定義と振り分け辞書・個別追記用 `DETAILS` | Claude Code のみ |
| `img/<id>_real_l.webp` など | 図鑑の画像（ビルドで 480×640 に縮小して公開） | Claude Code |
| `img/embedded/*` | デザイン用画像。ソースでは `@embed(img/embedded/…)` と書く | ChatGPT・Claude Code |

- 読み込み順は `src/amaterasu.html` の `/*@include …*/` の並び順。JavaScriptは1つのブロックとしてつながるため、ファイルの順番を入れ替えない。
- ソースに画像を Base64 で直接書かない。画像は `img/embedded/` に置き、`@embed(…)` で参照する。
- 図鑑データの値のうち `{"$ref":"RJP"}` は `shared.json` の同名の値、`{"$myth":[[見出し,本文],…]}` は神話の囲み（`myth()`）を表す。

### 図鑑データ1件のファイル（`src/data/entries/<id>.json`）

- ファイル名は id と同じにする。`no`（図鑑番号）・`id`・`name`・`yomi`・`kind` などの項目は従来の entries.js と同じ。
- `energy`（光・影の個別指定）、`sym`（象徴）、`prof`（プロフィールの上書き）は、以前 entries-extra.js にあった辞書を項目ごとに移したもの。
- 旧形式（entries.js・entries-extra.js・numbers.js・core.js の定数）からの変換は `node scripts/convert_entries.mjs` で行った。旧形式が残るブランチを取り込むときにも同じスクリプトで作り直せる（`--check` で変換結果が旧形式と一致するかだけ確かめる）。

### ビルドと公開版（`dist/`）

`python scripts/build.py` で `dist/` に次のファイルを書き出す（`scripts/site_build.py`）。

| ファイル | 内容 | 読み込むとき |
|---|---|---|
| `index.html` | HTMLの骨組み | 最初 |
| `style.css`・`app.js` | CSS・JavaScript（`src/` をつないだもの） | 最初 |
| `data/index.json` | 一覧・検索・占いに使う項目 | 最初 |
| `data/shared.json` | 共有の一覧・注記 | 最初 |
| `data/d/<区分>.json` | 詳細ページ用の項目（図鑑番号200ごとに1ファイル） | 詳細ページを開いたとき |
| `data/db.json` | データベース（#data）用の出典と登録日（登録日は git の履歴から build 時に作る） | データベースを開いたとき |
| `img/…` | 図鑑の画像・デザイン用画像 | 表示するとき |

- ファイル名に付く `?v=…` は内容から作る版番号。変更したファイルだけ新しく読み込まれる。
- 公開は `dist/` の全ファイルを同じ相対パスで Artifact に送る（rules.md 第5章）。データ登録（`src/data/` の更新と GitHub への push）と公開は別工程。
- ローカルプレビュー（`preview.bat`）も同じ組み立て方で表示する。データ分離前のコミット（main・chatgpt が古い場合）は従来の1ファイル方式で表示する。


### データベース画面（#data）の見せ方（2026-12-16）

- 公開版の通常ページ（`index.html`）にはデータベース画面もリンクもない。
- 専用ページ：GitHub の Actions secret `DB_PAGE_NAME` に名前を入れると、公開版に `<名前>.html`（データベースつき）が加わる。見るURLは `https://muscler-goddog.github.io/yaoyorozu-zukan/<名前>.html#data`。リンクなし・sitemapなし・noindex。名前はソースに書かない（このリポジトリは public のため）。secret が空なら専用ページは作らない。
- 手元用：`python scripts/build.py --private`（`dist_private/`）、または `preview.bat`。

### SEO（2026-12-15）

`scripts/seo_build.py` がビルド時に次を作る（`site_build.build_site` から呼ぶ）。

- `index.html` の `<head>`：title・description・canonical・OGP・Twitterカード・JSON-LD（WebSite）
- `e/<id>.html`：存在ごとの静的ページ（全件）。固有のtitle・description・canonical・OGP・JSON-LD（WebPage・BreadcrumbList）、名前・読み・説明・基本情報・ゆかりの存在へのリンク、図鑑本体（`../#<id>`）へのリンク。検索エンジン向けの入口
- `sitemap.xml`（トップ＋全存在）・`robots.txt`
- 図鑑本体（`router.js` の `seoSync`）：画面を切り替えるたびに canonical・description・og を `e/<id>.html` に合わせる
- 公開URLは環境変数 `SITE_URL`（既定 `https://muscler-goddog.github.io/yaoyorozu-zukan/`）。独自ドメインにしたらこれを変えてビルドする

## カード絵（2026-12-10）

背景つきの絵（縦3:4）を、一覧カードと詳細ページ上部に出せる。

- 追加のしかた：`img/<id>_card_l.webp` を置いてビルドするだけ（コードの変更は不要）。原本は縮小せず WebP（品質90前後）で置く。
- ビルドが自動で2種類に縮小する：一覧カード用 `img/<id>_card_s.webp`（240x320・約20KB）、詳細ページ用 `img/<id>_card_l.webp`（720x960）。
- 一覧カード（PC）：絵をカードいっぱいに表示し、名前は下、線画シンボルは右上に小さく。カードの大きさは変えない。画像は遅延読み込み。
- スマートフォンの一覧行：丸い印の中に絵の顔まわりを表示。
- 詳細ページ：PCは右側に額装した絵（背景はその絵をぼかしたもの）、スマートフォンは名前の上に絵。
- カード絵がない項目は従来どおり（線画シンボル・仮イラスト）。
- 登録済み：天照大御神（amaterasu）

## 存在からのメッセージ（2026-12-10）

詳細ページのエネルギー欄の上に「〇〇からのメッセージ」を出せる。

- 追加のしかた：`src/data/entries/<id>.json` に `msg`（段落の配列）と、必要なら `msgnote`（「元にした伝承：…」の形で、元にした伝承・教え）を書く。コードの変更は不要。
- `msg` がない項目には何も表示しない。
- 伝承・教えにもとづいて書き、根拠のない内容を作らない（rules.md 1-6）。画面では `msgnote` を「元にした伝承」の折りたたみで表示する。
- 登録済み：天照大御神（amaterasu）・大日如来（dainichi）・空海（kukai）

## ブランチ

- `main`：共有正本。更新はプルリクエストのマージで行う（rules.md 6章）。
- `chatgpt`：ChatGPTの作業ブランチ（1本に固定）。main へのマージ後は main に同期する。

## 注意事項

- `scripts/` のスクリプトは、以前の作業環境のパスを前提にしているため、このリポジトリ内ではそのまま実行できません。パスの修正は別作業で行います。ただし `scripts/check_candidates.py`（未登録候補の照合。使い方は `docs/未登録候補の照合_使い方.md`）と `scripts/wikidata_candidates.py`（Wikidata から未登録候補を集める。使い方は `docs/Wikidataで候補を集める_使い方.md`）はこのリポジトリ内でそのまま実行できます。
- 参考画像・生成IDなど、このリポジトリに含まれない制作資産は別途管理します。
- 移行元のバックアップ、ファイルの対応表、未確認事項は `docs/MIGRATION.md` に記録しています。
- 改行コードの自動変換は無効にしています（`.gitattributes`）。移行元とファイル内容を一致させるためです。
