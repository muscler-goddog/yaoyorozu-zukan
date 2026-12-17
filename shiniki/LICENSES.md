# 神域探訪の素材記録

## ランタイムと制作物

* [Three.js r180](https://github.com/mrdoob/three.js/tree/r180) と同梱の GLTFLoader、BufferGeometryUtils、Reflector、制作用の GLTFExporter は MIT。配布に必要な著作権表示・許諾文は [vendor/three-LICENSE.txt](vendor/three-LICENSE.txt) に同梱。配布物ではローカルにまとめた ESM を使用。
* 鳥居・灯籠・参道・山・杉の幹と根・植生配置・画面の紋・シェーダーは本試作で制作。朱塗りの明神鳥居と「神域」の額は架空の意匠。神社や実在の祭神を特定していない。
* 注連縄と房は、対象リポジトリ内の既存参拝ページ [Visit.html](https://github.com/muscler-goddog/yaoyorozu-zukan/blob/877e006829056ac13e7fd0f9cd34f2e7d05df392/img/embedded/Visit.html) に含まれる Blender GLB の Sacred、Sacred.001、Sacred.002 を抽出し、幅と垂れを調整。形状は authoring/braid.json に保存。プロジェクト内での再利用。第三者に対する再許諾条件は確認できていないので、外部配布時はプロジェクト所有者による権利確認が必要。既存の拝殿や図鑑画像は同梱しない。
* 扁額の彫り文字「神域」は [Noto Serif CJK JP Bold](https://github.com/notofonts/noto-cjk/tree/main/Serif) の字形から作成した二文字の造形。書体は [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/)。フォントファイルは再配布していない。画面本文は端末の明朝体を使用。
* Blender、Python、ImageMagick、fontTools、Node.js、esbuild、@napi-rs/canvas は制作時のみ使用。ツール本体は同梱していない。

## テクスチャ

以下の Poly Haven アセットについて、[利用条件](https://polyhaven.com/license) の Asset License にて [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) と商用利用・改変・再配布の許諾を確認。サイトのサムネイルや解説文を素材として流用していない。取得した 1K の実ファイルを提供元の MD5 と照合。制作時の直接 URL と SHA-256 は [maps.json](authoring/maps.json) に記録した。背景写真やイメージ画像は使っていない。

|入手元と素材名|制作者|加工と用途|
|---|---|---|
|[Japanese Cedar Bark](https://polyhaven.com/a/japanese_cedar_bark)|Charlotte Baglioni|杉の幹と根、cedar|
|[Rough Wood](https://polyhaven.com/a/rough_wood)|Rob Tuytel|柱・横架材・額、wood。繊維方向を部材別に変更|
|[Rock Pitted Mossy](https://polyhaven.com/a/rock_pitted_mossy)|Dimitrios Savva、Rico Cilliers|石畳、stone。彩度と階調を調整|
|[Mossy Rock](https://polyhaven.com/a/mossy_rock)|Rob Tuytel|灯籠・礎石・岩、rock|
|[Concrete Moss](https://polyhaven.com/a/concrete_moss)|Rob Tuytel|苔と経年変化、moss|
|[Forest Ground 04](https://polyhaven.com/a/forest_ground_04)|Rob Tuytel、Rico Cilliers|土と砂利、soil|
|[Forest Leaves 03](https://polyhaven.com/a/forest_leaves_03)|Rob Tuytel、Dimitrios Savva|林床に混合する落葉、humus|
|[Fern 02](https://polyhaven.com/a/fern_02)|Rob Tuytel、Rico Cilliers|葉の色と透過マスク、fern|
|[Grass Medium 01](https://polyhaven.com/a/grass_medium_01)|Rob Tuytel、Rico Cilliers|草の色と透過マスク、grass|
|[Fir Tree 01](https://polyhaven.com/a/fir_tree_01)|Rob Tuytel、Rico Cilliers|小枝の色と透過マスクから針葉の束を合成、needles。モミの枝葉を杉の樹冠表現に使用|

各画像は WebP 化。接尾辞 -n は OpenGL 法線、-r は粗さ。製品コードは外部 API や CDN へ通信しない。CC0 は上記の素材に適用され、プロジェクト全体の利用許諾を意味しない。

## 建築の参考文献

JAANUS（Japanese Architecture and Art Net Users System）の [明神鳥居](https://www.aisf.or.jp/~jaanus/deta/m/myoujintorii.htm) と [鳥居](https://www.aisf.or.jp/~jaanus/deta/t/torii.htm) で笠木・島木の反りと木口、内転び、楔・貫・額束・基礎の関係を確認。[灯籠](https://www.aisf.or.jp/~jaanus/deta/t/tourou.htm) で基壇から宝珠までの部位と火袋を確認。文章・図版の転載なし。

## Phase 2 の制作物と建築調査

拝殿、幣殿、本殿、祭具、八弁と日輪の紋、格天井の色柄、塗装、金具、畳・銅板の反復模様、反射や埃、風音と旧版の足音はこの試作用に設計・生成。旧版では鳥居の注連縄と紙垂を向拝に再配置しました。改訂版の向拝は縄と紙垂を新規造形しています。木・金属・石の下地の一部に上記のテクスチャを再使用しています。GLB の編集用コピーにも同じ素材の扱いが適用されます。追加の外部音源、実在社殿のスキャンや写真の貼り込みはありません。

建築用語・構成の参照先は JAANUS（Japanese Architecture and Art Net Users System）。2026年12月13日に確認。記述・図版は転載していません。

* [権現造](https://www.aisf.or.jp/~jaanus/deta/g/gongenzukuri.htm) — 日光東照宮、北野天満宮、大崎八幡宮の例を参照。拝殿と本殿を平行に置き、間を直交する棟で接続。床高に差を設けられること、向拝の唐破風と千鳥破風の組み合わせを確認。
* [入母屋造](https://www.aisf.or.jp/~jaanus/deta/i/irimoyazukuri.htm)・[唐破風](https://www.aisf.or.jp/~jaanus/deta/k/karahafu.htm) — 四面に軒を回す下部と切妻の上部、向拝の曲線。
* [組物](https://www.aisf.or.jp/~jaanus/deta/t/tokyou.htm)・[懸魚](https://www.aisf.or.jp/~jaanus/deta/g/gegyo.htm)・[蟇股](https://www.aisf.or.jp/~jaanus/deta/k/kaerumata.htm) — 大斗、肘木、巻斗を重ねる配置、棟木端と梁上に置く装飾の位置を参照。
* [格天井](https://www.aisf.or.jp/~jaanus/deta/g/goutenjou.htm) — 格縁で格間を作る構成と格間の寸法感を参照。

寸法、彫刻、神紋、探索用の内陣、神鏡の配置は八百万大百科での創作です。個別の文化財の復元や祭式の解説を意図していません。

## 社殿改訂版

- [大崎八幡宮公式サイト](https://www.oosaki-hachiman.or.jp/) の[正面写真](https://www.oosaki-hachiman.or.jp/common/img/top_main_img.jpg)で、上部破風と向拝の唐破風の重なり、懸魚の納まり、飾り金具と木部の比率を確認しました。前掲の JAANUS の各項目と併せて参照しています。
- [真榊の構成と配置](https://ja.wikipedia.org/wiki/真榊) を参照し、神前の左右に五色絹と榊を配置しました。細部の持物は省略しています。写真、図版、本文は使用していません。
- 新しい幕、真榊、太鼓、撥、紙垂、畳柄、引き戸、彫金と植生配置は独自の制作物です。外部購入素材や音源の追加はありません。Poly Haven の CC0 テクスチャは Web と UE5 での加工・利用が可能です。Three.js のコードを再配布する場合は同梱の MIT 表示を維持してください。鳥居には前掲のプロジェクト内部素材が残るため、プロジェクト外への再配布条件は別途確認が必要です。


## Phase 3A 大本堂の追加素材・参考
- `daido_honzon.webp`：プロジェクト添付の `R大日如来.png` から作成した仮の本尊画。原本は変更していない。
- `daido_kongokai.jpg` / `daido_taizokai.jpg`：Art Gallery of South Australia 所蔵、17世紀初頭、作者不詳の版画。Wikimedia Commons の PD-Art / Public Domain Mark 表示を参照。取得は任意のローカル操作。詳細は DAIDO_PHASE3A.md。
- 既存の木材・石材・畳等の素材は従来の出典とライセンスを継承。
