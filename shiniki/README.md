# 八百万大百科　神域探訪「朝霧の参道」

**Phase 2 の外観・内部の確認用です。**　明神鳥居から石畳を歩き、拝殿、幣殿、本殿を一続きで探索できます。

[改訂後のブラウザ描画23枚をGitHubで見る](review/phase2b/README.md)　／　[社殿の設計と動作検証](REFINEMENT.md)　／　[素材と出典](LICENSES.md)

## Windows ですぐ見る

1. GitHub のブランチ表示を `chatgpt` にして、緑色の **Code → Download ZIP** から最新のデータを入手します。以前の展開フォルダーとは別の場所に全て展開してください。
2. 写真だけなら `shiniki/review/phase2b/index.html` をダブルクリックします。左右の矢印キーで拡大写真を切り替えられます。
3. 歩いて見るには Python 3 を入れた PC で **`shiniki/start.cmd`** をダブルクリックし、ターミナルを開いたままにします。
4. 鳥居から歩くか、右上の歯車から「社殿の前に移動する」を選択します。画面をクリックして前進し、階段を上ると、閉じた拝殿の戸が見えます。**E** で引き戸を開け、賽銭箱の左右を通って中に入ります。
5. 畳を渡り、奥の階段で **E** を押して本殿の御扉を開きます。閉じるには開いた扉から少し離れてもう一度 **E** を押します。

WebGL 2 とハードウェアアクセラレーションを有効にした PC 版 Chrome または Edge を推奨します。

## 起動

ZIP を展開して `shiniki` フォルダーで次を実行します。Python 3.9 以降が必要です。

```sh
python start.py
```

Windows では `py start.py`、macOS や Linux では `python3 start.py` でも起動できます。空いているポートで自分の端末だけに配信し、既定のブラウザを開きます。終了はターミナルで Ctrl+C。自動で開きたくない場合は `--no-browser` を付け、表示された URL を使います。起動ごとにポートが変わると以前の設定は引き継がれません。

固定 URL で使う場合は、同じフォルダーで次を実行して http://127.0.0.1:3100/ を開きます。

```sh
python -m http.server 3100 --bind 127.0.0.1
```

HTML をダブルクリックして file:// で開くとモジュールと GLB の読み込みが制限されます。既存の静的 HTTP サーバーでも動きます。Three.js、GLB、テクスチャは同梱済みです。利用時の npm、外部 CDN、API キー、アカウントは不要です。

## 操作

|操作|動作|
|---|---|
|画面または右下の案内をクリック|マウスを固定し、探索を開始・再開|
|W / A / S / D|前 / 左 / 後 / 右。斜めでも同じ速度|
|Shift ＋ 移動|毎秒 6 m で移動|
|E|近くにある拝殿の引き戸または本殿の御扉を開閉|
|マウス|上下左右を見回す。固定が拒否された場合はドラッグ|
|スペース|地面にいるときだけジャンプ|
|Esc|ポインターを解放し、移動を停止。位置と視点は維持|
|右上のキーボード / 歯車 / 四隅|操作説明 / 描画品質・感度・歩く速さ・音・移動先 / 全画面|
|F3|描画統計の表示切替。環境設定からも切替可能|

既定の目線は地面から 1.60 m、歩行 3.5 m/s（設定範囲 1.4〜5.5 m/s）、重力 9.81 m/s²。道の長さは Z 方向に 50 m、幅は縁石を除いて 3.36 m。中盤で緩やかに曲がり、約 4.31 m 上ります。鳥居の中心を原点とし、左右の柱の芯々は基部で 5.46 m。最高部はおよそ 7 m。道の外に出てからも左右約 22 m まで探索できます。初期位置は参道の入口から 1.2 m 進んだ地点です。体験範囲の端は見えない境界で制限しています。

## 既存サイトへの影響と引き継ぎ

対象は `muscler-goddog/yaoyorozu-zukan` のローカル `chatgpt`。追加対象はリポジトリ直下の `shiniki/` だけです。元の図鑑からのリンクは設けていません。既存の `img/embedded/Visit.html` と本ページは別の体験です。既存ビルドはこのディレクトリを対象にしません。既存サイトに置く際には承認後の別工程で、公開ルート配下の独立ディレクトリに index.html、crest.svg、world.json、app/、assets/、vendor/ とライセンス文書を同じ相対配置で配置できます。既存の dist/ を直接操作する必要はありません。プロジェクト内資産の公開許可は別途確認してください。

|ファイル|役割|
|---|---|
|world.json|表示名、再現用シード、開始地点、探索範囲、参道、鳥居と灯籠、身体設定と朝日。portals と entries は空の拡張口。図鑑用 ID なし|
|app/main.js|このページからだけモジュールと資産を読み込み、描画・終了を管理|
|app/space.js、land.js|メートル座標、地形、起伏、敷石の面取り、山稜、接地、インスタンスの範囲分割|
|app/forest.js|杉の幹・根・枝葉、シダと下草。乱数は再現可能。内外で樹冠の密度を調整|
|app/materials.js|PBR、材種別の粗さ・法線・苔、植生の風、接地陰影|
|app/sunrise.js|太陽と間接光、静的な影、深度と影を使う薄霧の散乱、画面上の短距離の遮蔽、色調変換|
|app/walk.js、controls.js|地形追従、衝突と滑り、ジャンプ、復帰、ポインター固定、設定、統計|
|app/plan.js、joinery.js、halls.js、roof.js|社殿の平面・床高、部材生成、三棟の軸組と屋根|
|app/finishes.js、entrance.js、ceremony.js、ritual.js、sanctum.js、shinkyo.js|神紋・塗装・室内の陰影、独立した建具・祭具・反射面|
|app/shrine.js、sound.js|社殿の組み立て、扉、埃、屋内へ入ると弱まる風音|
|assets/|実行用の鳥居・石灯籠の GLB と WebP。編集用の社殿、神鏡の GLB も同梱。GLB は形状・材質名・ベース色・UV を保持。詳細なテクスチャと着色は Web 側で割り当てるため Blender 単体では色味が異なる|
|authoring/|再編集用 .blend、モデル生成、素材再取得と変換、テスト。一式を実行時に配信する必要はありません|

各ワールド固有の情報は定義ファイルに分離しました。地形関数、太陽の投影範囲、樹木の密度、モデルと衝突形状の対応はこの試作向けです。新しい地形・モデルへ交換する場合は、それらも調整します。ワールド間移動や他の世界は未実装です。

### 再編集

通常は authoring/torii.blend と toro.blend を開き、部材ごとに編集します。再生成時は手動編集した .blend を別名で保管し、作業コピー上で実施してください。

* Blender 4.3.2 で `blender -b --factory-startup --python authoring/shrine.py` を実行すると両方の .blend と assets/ の GLB を再生成します。注連縄は braid.json、額の文字は relief.json を使用。字形の再抽出は fontTools と NotoSerifCJK-Bold.ttc がある場合だけ `python authoring/letters.py フォントへのパス` で実施します。
* テクスチャの再制作時は `python authoring/fetch.py ../maps` で原本25点を取得し、`node authoring/textures.cjs ../maps` で加工します。ImageMagick の convert と @napi-rs/canvas 0.1.100 を使用します。素材とライセンスは [LICENSES.md](LICENSES.md) に記録しています。
* 依存モジュールは独立した制作用フォルダーで `npm install three@0.180.0 esbuild@0.25.12 @napi-rs/canvas@0.1.100`。同フォルダーの配下に shiniki を置き、shiniki 内から `npx esbuild authoring/vendor.js --format=esm --bundle --minify --outfile=vendor/three.js` で再生成できます。既存図鑑のビルドに組み込む必要はありません。
* `node authoring/test.mjs` で参道と林内での歩行、柱・灯籠・岩・幹との衝突、ジャンプ、範囲制限、復帰を再検査できます。Node.js 24 で確認しています。

* 社殿全体は [gongenzukuri.glb](assets/gongenzukuri.glb)、神鏡のみは [shinkyo.glb](assets/shinkyo.glb) を Blender にインポートできます。再生成手順と制約は [Phase 2 の記録](REFINEMENT.md) にあります。
* `node authoring/test-shrine.mjs` で両側の階段経路、施錠、開閉、縁側および背面までの回り込みを検査できます。

[Phase 2 の検証結果と残課題](REFINEMENT.md)　／　[Phase 0・1 時点の記録](VERIFY.md)

ブラウザで撮影した16枚と検証結果は、起動したページの URL 末尾に `review/` を付けて確認できます。


## Phase 3A 大本堂（試作）
大本堂の仕様・既知の課題は [DAIDO_PHASE3A.md](DAIDO_PHASE3A.md)。旧権現造コードと旧GLB/Blender原本を保存したまま、起動時は新規大本堂を生成する。旧Phase 2専用の `test-shrine.mjs` と `export.cjs` は新大本堂向けに未移行。寸法検査は `node authoring/test-daido.mjs`。
