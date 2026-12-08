# 八百万図鑑（yaoyorozu-zukan）

神・仏・天使・悪魔・妖怪・神獣・星などを収録した図鑑サイトのデータとソースです。
このリポジトリは **非公開** で運用します。

## フォルダ構成

```
yaoyorozu-zukan/
├── README.md            このファイル
├── rules.md             共通ルール（正本・Ver.1.5）
├── data.json            マスターデータ（図鑑データ1,747件）
├── src/                 サイトのソース（正本・分割済み。下記「ソースの構成」）
│   ├── amaterasu.html   入口（HTMLの骨組み。各ファイルを /*@include*/ で読み込む）
│   ├── css/  js/  data/
├── dist/index.html      公開版HTML（画像埋め込み済み）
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
| ルール | `rules.md`（Ver.1.5） |
| データ | `data.json`（図鑑データ） |
| 占い専用データ | `src/amaterasu.html` 内の `FORTUNE_SOURCES`（タロット78件。図鑑番号なし） |
| サイトのソース | `src/`（入口 `src/amaterasu.html`） |
| 公開版 | `dist/index.html` |

ルールの詳細（id・図鑑番号を変更しない、データ追加の手順、画像の仕様など）は `rules.md` を参照してください。

## 登録件数（2026-12-08時点・菩薩21件・如来19件・六方段の諸仏36件・調査台帳の未登録候補120件追加後）

WEB上の登録件数は **1,825件**（図鑑データ1,747件＋占い専用データ〈タロットカード78件：大アルカナ22・小アルカナ56〉）。
件数は固定値ではなく、登録データから自動集計しています（TOP・分類ボタン・一覧・検索結果・登録データ一覧で共通）。
詳細は `docs/八百万図鑑_引き継ぎ資料.md` の「2026-12-08 タロット統合・件数の共通集計」を参照してください。

## ソースの構成（2026-12-08 分割）

以前の1ファイル（約4.2MB）を分割した。ビルド（`scripts/build.py`）とローカルプレビュー（`preview.bat`）が
`scripts/assemble.py` で1ファイルに組み立てるため、公開版（`dist/index.html`）の中身は分割前と同じ。

| ファイル | 内容 | 主な担当 |
|---|---|---|
| `src/amaterasu.html` | 入口。HTMLの骨組みと読み込み順 | — |
| `src/css/style.css` | 見た目（CSS全体） | ChatGPT・Claude Code |
| `src/js/core.js` | 共通処理、ランキング等の小さな一覧 | ChatGPT・Claude Code |
| `src/js/vocab.js` | テーマ・属性 | Claude Code |
| `src/js/fortune.js` | 占い専用データの登録表 `FORTUNE_SOURCES`、大分類 `GROUPS` | Claude Code |
| `src/js/scenes.js` | 詳細ページの背景（SVG） | ChatGPT・Claude Code |
| `src/js/top.js` | トップ・分類タブ・カード・一覧・お気に入り・家系図 | ChatGPT・Claude Code |
| `src/js/mandala.js` | 曼荼羅の地図 | ChatGPT・Claude Code |
| `src/js/entry.js` | 詳細ページ・プロフィール・登録データ一覧 | ChatGPT・Claude Code |
| `src/js/tarot.js` | タロット（データ・表示・3枚引き） | ChatGPT・Claude Code |
| `src/js/router.js` | 画面の切り替え | ChatGPT・Claude Code |
| `src/js/search.js` | 検索画面・テーマ切替・起動処理 | ChatGPT・Claude Code |
| `src/data/entries.js` | 図鑑データ E（1,747件、約3MB） | Claude Code のみ |
| `src/data/entries-extra.js` | 図鑑データの補足（関連・象徴・プロフィール等） | Claude Code のみ |
| `src/data/numbers.js` | 図鑑番号（変更しない） | Claude Code のみ |
| `src/data/details.js` | 詳細情報（アコーディオン）の項目定義と振り分け辞書・個別追記用 `DETAILS` | Claude Code のみ |
| `img/embedded/*` | デザイン用画像。ソースでは `@embed(img/embedded/…)` と書く | ChatGPT・Claude Code |

- 読み込み順は `src/amaterasu.html` の `/*@include …*/` の並び順。JavaScriptは1つのブロックとしてつながるため、ファイルの順番を入れ替えない。
- ソースに画像を Base64 で直接書かない。画像は `img/embedded/` に置き、`@embed(…)` で参照する。

## ブランチ

- `main`：共有正本。更新はプルリクエストのマージで行う（rules.md 6章）。
- `chatgpt`：ChatGPTの作業ブランチ（1本に固定）。main へのマージ後は main に同期する。

## 注意事項

- `scripts/` のスクリプトは、以前の作業環境のパスを前提にしているため、このリポジトリ内ではそのまま実行できません。パスの修正は別作業で行います。
- 参考画像・生成IDなど、このリポジトリに含まれない制作資産は別途管理します。
- 移行元のバックアップ、ファイルの対応表、未確認事項は `docs/MIGRATION.md` に記録しています。
- 改行コードの自動変換は無効にしています（`.gitattributes`）。移行元とファイル内容を一致させるためです。
