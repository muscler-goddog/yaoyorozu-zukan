# 神域 Phase 3A 大本堂（初回実装差分・承認前）

2026-12-14。参照 main `2151aeae37c5851f7fb788693fb072e87bfdff91`、chatgpt `b6a54bdcb599db159b22c3161b369492eda550f1`。rules.md 1.10。参照時点で chatgpt は main に対し ahead 30 / behind 0。

## 内容
- 旧権現造三棟をランタイムから外し、新規 `app/daido.js` で一棟の大本堂を構築する。旧 `shrine.js` / 建築コード / GLB / Blender 原本を削除しない。
- 外壁の柱芯24×30m、木製床高1.2m、格天井まで9.5m、棟高は地盤から17.25m（棟飾りを除く）。白漆喰・落ち着いた朱塗り・木質内装・灰黒色の入母屋形屋根。位置は (-2.56,4,-58)、正面が +Z。
- 畳は京間の設計値0.955×1.91m、左右各54枚、計108枚。寺院の広間を想定した寄せ敷き案。中央通路1.91m、周囲は板敷き。護摩壇と祭壇は畳の外側。
- 護摩壇、須弥壇、天蓋、幢幡、吊灯籠、燭台、香炉に相当する供物器、五鈷杵・金剛鈴の仮モデル、両界曼荼羅掛け軸の3D形状を独立した名前付きグループで設置。法具の尊容・儀礼配置は未監修。護摩炉は非点火。
- 本尊は図鑑の大日如来画像を掛け軸として仮配置。立体仏像への置換が必要。天蓋も細部の彫刻を追加できる暫定モデル。
- 東側（入口から向かって右）に胎蔵界、左側に金剛界の掛け軸。創作神域の暫定配置で、真言宗の全流派の儀礼配置を再現したものではない。
- Eキーで正面引き戸を開閉、衝突形状を追従させる。旧本殿へのアクセス設定 `hondenAccess` は将来の用途に備え world.json に残す（新しい大本堂の入場制限には未接続）。内陣は見学用に立入不可。
- 参道・鳥居・石灯籠・操作・既存図鑑は保持。社殿周囲のみ整地と植生除外範囲、霧・風の屋内領域、場所名を調整。
- 添付全体配置図の回廊、稲荷神社、多宝塔、神池、滝、中門、石造玉垣、祠、手水舎は今後の段階。現在のマップ範囲は拡張しないため、回廊の敷地は次工程で整備する。

## 参考資料と画像出典
- [JAANUS：入母屋造](https://www.aisf.or.jp/~jaanus/deta/i/irimoyazukuri.htm)
- [東寺：立体曼荼羅](https://toji.or.jp/smp/mandala/)
- [高野山真言宗 弘隆寺：本堂・両部曼荼羅](https://kouryuuji.jp/house/detail_02.php)
- [真言宗の仏具・荘厳](https://www.wakabayashi-jiin.com/c/jiin/shingon)
- 本尊画：プロジェクト提供 `R大日如来.png`。WebP派生画像を同梱し、原本は変更しない。
- [金剛界曼荼羅（Art Gallery of South Australia、17世紀初頭、作者不詳）](https://commons.wikimedia.org/wiki/File:Diamond_World_Mandala_-_Google_Art_Project.jpg)、[胎蔵界曼荼羅（同）](https://commons.wikimedia.org/wiki/File:Womb_World_Mandala_-_Google_Art_Project.jpg)。CommonsではPD-Art / Public Domain Mark。画像原本の再配布に関する地域差に留意。任意の取得処理でローカルに保存。
- 手動保存先： `shiniki/assets/daido_kongokai.jpg`、`shiniki/assets/daido_taizokai.jpg`。取得できなければ空の掛け軸で起動する。別の図版を無断代用しない。

## 検証状態
- Nodeによる構文検査と畳・通路・床高の計算検査は差分作成環境で実施。既存リポジトリはGitHubコネクタ経由で閲覧できたが、作成環境へのclone不可。既存Three.jsと組み合わせたWebGL描画、衝突、開閉、性能は未検証。
- `node authoring/test-daido.mjs` を shiniki 内で実行し、畳・通路・段差の定義を確認。Node v22 以上推奨。
- `start.cmd` で起動後、入口から階段を登り、Eで引き戸を開けて左右の畳、護摩壇の両脇、最奥の本尊画、回廊接続候補の側面を確認する。閉扉時の衝突と、開扉時に中央を通れるか、壁の隙間、屋根の接合、採光、視点高、F3の負荷も確認する。
- 旧Phase 2専用の `authoring/test-shrine.mjs` と `authoring/export.cjs` は新規大本堂には未対応。旧GLBを新規モデルとして扱わない。新規のBlender/GLB出力およびUE/Unity取り込みは別工程。
- 実際の寺院建築の耐力、法規、火気設備、宗教儀礼の正確性を保証する実施設計ではない。プレビューを見て修正する初回差分。


## 外観改訂 Phase 3B
白漆喰の外壁・朱色の柱梁と格子・正面向拝の試作・石段手前の賽銭箱を追加。大広間と畳の寸法は維持。向拝柱と賽銭箱に衝突判定を追加。実ブラウザ描画・操作は未検証。生成した外観イメージの完全再現ではない。
