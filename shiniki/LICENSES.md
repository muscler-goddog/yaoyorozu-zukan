# 神域探訪の素材記録

## ランタイムと制作物

* [Three.js r180](https://github.com/mrdoob/three.js/tree/r180) と同梱の GLTFLoader、BufferGeometryUtils は MIT。配布に必要な著作権表示・許諾文は [vendor/three-LICENSE.txt](vendor/three-LICENSE.txt) に同梱。配布物ではローカルにまとめた ESM を使用。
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
