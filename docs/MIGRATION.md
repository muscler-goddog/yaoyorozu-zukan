# GitHub移行記録

## 移行元

| 項目 | 内容 |
|---|---|
| バックアップ | `yaoyorozu_backup_20261205.zip`（ZIP自体は変更していない） |
| ZIPのSHA-256 | `0581e23acbe93b1f0d15ea5ea87489ffa36c9058d97a0f44dd0831c2a7e5217e` |
| ZIP内のファイル数 | 142 |
| 移行したファイル数 | 140（同一内容の重複 2 件は1つにまとめた） |
| 移行日 | 2026-12-05 |

## 方針

- ファイルの内容は変更しない（id・図鑑番号・データ・画像・HTMLを含む）。変更したのは配置場所と一部のファイル名のみ。
- `rules.md` は `project_files/rules.md`（v1.1）を正本とした。SHA-256はChatGPT側の版と64桁一致を確認済み。旧版（12/2版）は `archive/` に保管。
- 使用停止のちびキャラ画像は削除せず `archive/img_chibi/` に保管。
- `dist/index.html` はGitの管理対象に含める。
- スクリプトのパス修正は別作業とする。

## 配置ルール

| 移行元（ZIP内） | 移行先 |
|---|---|
| `project_files/rules.md` | `rules.md` |
| `rules.md` | `archive/rules_2026-12-02.md` |
| `README.md` | `archive/README_2026-12-03.md` |
| `BACKUP_2026-12-05.md` | `archive/BACKUP_2026-12-05.md` |
| `img_chibi/` | `archive/img_chibi/` |
| 直下の `project_instructions.md`・引き継ぎ資料 | `docs/` |
| `project_files/` の進捗管理表（.xlsx） | `docs/` |
| `phase0/`・`work_1204/` | `docs/phase0/`・`docs/work_1204/` |
| `data.json`・`src/`・`dist/`・`img/`・`scripts/` | 同じ場所 |

## 同一内容の重複（1つにまとめたもの）

| 移行しなかったファイル（ZIP内） | 同一内容の移行先 | SHA-256 |
|---|---|---|
| `project_files/project_instructions.md` | `docs/project_instructions.md` | `520bb4ff7da4d24f64b0db48949c24eb71973d9f3d50787611876aae651939b5` |
| `project_files/八百万図鑑_引き継ぎ資料.md` | `docs/八百万図鑑_引き継ぎ資料.md` | `14d2a0a65e1e5d4d0e6bd453fcb37b4442cf582e1b266f60a9603815494190bf` |

## 未確認事項

以下は移行時点で確認できていない、または対応していない事項。完了扱いにしない。

- [x] GitHubリポジトリが非公開であること（2026-12-05、GitHubのリポジトリ画面で Private を目視確認済み）
- [x] push前に、進捗管理表（.xlsx）に機密情報が含まれていないことを確認する（2026-12-05、検査範囲で問題なし：鍵・トークン・パスワード・ローカルパス・メールアドレス0件、外部リンクなし、作成者情報なし、URLはExcel内部形式の定義のみ）
- [ ] `dist/index.html` が公開中のArtifactと一致すること（バックアップ時の記載のみで、移行時には未確認）
- [ ] `img/`・`archive/img_chibi/` の画像の正しさ（バックアップ時のハッシュ記録がないため、ZIPとの一致のみ確認）
- [ ] `data.json` の `img` 欄（`img/<id>_real.webp`、66件）が指すファイルがリポジトリにない件の表示への影響
- [ ] 参考画像・生成IDなど、リポジトリに含まれない制作資産の管理（別途）
- [ ] `scripts/` のパス修正（別作業）
- [ ] 進捗管理表（.xlsx）が12/2時点のままである件、`data.json` の `exported` が 2026-12-02 のままである件（内容は変更していない）

## ファイル対応表

| 移行先 | 移行元（ZIP内） | SHA-256 |
|---|---|---|
| `archive/BACKUP_2026-12-05.md` | `BACKUP_2026-12-05.md` | `b5eea9f8aefd09381b4e0944a2277d81c1777c158df8abd6552cb814c4baa587` |
| `archive/img_chibi/amaterasu.webp` | `img_chibi/amaterasu.webp` | `75c3512edfced79a533b9ef132b4a5cecbc0b98d2bec9349fb2c66f96df125a6` |
| `archive/img_chibi/amaterasu_l.webp` | `img_chibi/amaterasu_l.webp` | `2ccb17213f639f3c524c93e10541cfa22ab0f47f0f55f17c6716c517eb97fe23` |
| `archive/img_chibi/amaterasu_real_l.webp` | `img_chibi/amaterasu_real_l.webp` | `7f4a78caece5c2f6fe9066955ce5d37202aa1d5644b318f28d82a52e967ea116` |
| `archive/img_chibi/amenominakanushi.webp` | `img_chibi/amenominakanushi.webp` | `0ae76b783b5fe2dcbe06a74cbfc0797cc99b57fc2dc52c51bb5e7cdfb26d455c` |
| `archive/img_chibi/amenominakanushi_l.webp` | `img_chibi/amenominakanushi_l.webp` | `c0b066885a74598bc1c81d5c8830179feab848c2281b9d5b3db00dbc2e9aa8a0` |
| `archive/img_chibi/benzaiten.webp` | `img_chibi/benzaiten.webp` | `25847fa4e06a7a480dcec71796a31ce1b25694e512717ad4428135904c4971a9` |
| `archive/img_chibi/benzaiten_l.webp` | `img_chibi/benzaiten_l.webp` | `6fa66dde683e7c3129b50215de6a510b73413c306234cfbe3d1ceefd1da282e0` |
| `archive/img_chibi/dainichi.webp` | `img_chibi/dainichi.webp` | `5a5287492ee02fe11d26fadfa856173e8a3d45e2cb6f09c49910932443253ff8` |
| `archive/img_chibi/dainichi_l.webp` | `img_chibi/dainichi_l.webp` | `2f3ccd9985e00795ed91fec8a89387e240f42471731f7848dd73e36483d0e665` |
| `archive/img_chibi/dainichi_real_l.webp` | `img_chibi/dainichi_real_l.webp` | `7e36b631fe4b9b90a1569a2220a79dea261cef31f6e3fc387a96c8533b9d15c7` |
| `archive/img_chibi/fudo.webp` | `img_chibi/fudo.webp` | `44f4a98193707d8a5d7e04593015924806b799a6aa417cb290747834dfbbe7ab` |
| `archive/img_chibi/fudo_l.webp` | `img_chibi/fudo_l.webp` | `f095df4dfb8918946f34be0378247b56e035a40630fe36ede6b205fff1939d1b` |
| `archive/img_chibi/ganesha.webp` | `img_chibi/ganesha.webp` | `00955a9b1881905373ffbf01ff2c122ba6dbcd0fcdaeee4789a60d47e718f3c9` |
| `archive/img_chibi/ganesha_l.webp` | `img_chibi/ganesha_l.webp` | `63e336dea03e95cb37c1d4f935f54ec32ecc5e3441a32ff415616213430f164c` |
| `archive/img_chibi/miroku.webp` | `img_chibi/miroku.webp` | `5f4723cc1889e419700148d4ac6aac35e573ccfa4d7396195e7821124af3cfc0` |
| `archive/img_chibi/miroku_l.webp` | `img_chibi/miroku_l.webp` | `6fc57fee755bef89204a3b016057c0a8e4875bb8416f366f92fc2b1101a44a59` |
| `archive/img_chibi/miroku_real_l.webp` | `img_chibi/miroku_real_l.webp` | `52ea2f5fe1becbe152aeda0eb51ebd600908ffd1eda4858d8a14d8dcdefd7aa2` |
| `archive/img_chibi/nurarihyon.webp` | `img_chibi/nurarihyon.webp` | `b44b75ed71d91a679d86e05aa8b3611db19200309efc7e870d24381eacabb7b5` |
| `archive/img_chibi/nurarihyon_l.webp` | `img_chibi/nurarihyon_l.webp` | `a2346abb13c40ca2f9865eb8a9003dc483e4a1a25a2f90512b3d568fd95e8424` |
| `archive/img_chibi/pleiades.webp` | `img_chibi/pleiades.webp` | `cbd41351b39449737094c2e5f6a977ddaa7899efeade935774217eb754c67c96` |
| `archive/img_chibi/pleiades_l.webp` | `img_chibi/pleiades_l.webp` | `61eb6830d99faa2383277dc46852fc65b6d52ebd1e61783ab14abacb6123ab8c` |
| `archive/img_chibi/seoritsu.webp` | `img_chibi/seoritsu.webp` | `7c3f9b117cb4f5aff99effef631470a173d21fff8122d797b60b75bcc10677f0` |
| `archive/img_chibi/seoritsu_l.webp` | `img_chibi/seoritsu_l.webp` | `639610c9fad0f4226a1efc471190c2f8910eb4dca386195522199f6edcbd626e` |
| `archive/img_chibi/suigetsu.webp` | `img_chibi/suigetsu.webp` | `5aa4d6f1aae471a13ca092e3fef6a386c71aa55214c296e36fa2418bc1e25c76` |
| `archive/img_chibi/suigetsu_l.webp` | `img_chibi/suigetsu_l.webp` | `d09e5a2d69e4a069aa4fec6587b3d4f1486a7134972cf7e313762c48a903b4ff` |
| `archive/img_chibi/suigetsu_real_l.webp` | `img_chibi/suigetsu_real_l.webp` | `5d1f10548d181aca0e49e83b35a488cd23c9086ee5455d2ce8e5effbb2f87927` |
| `archive/img_chibi/takamimusubi.webp` | `img_chibi/takamimusubi.webp` | `f507f1dbcabf695c55451960cdb444475ea9ca337c881b2c724ce5c7597456d0` |
| `archive/img_chibi/takamimusubi_l.webp` | `img_chibi/takamimusubi_l.webp` | `ec62c5a144b8cd3655dece9e1c8f583f181e8657edab0e96f8891798a3255875` |
| `archive/README_2026-12-03.md` | `README.md` | `ff62abdc60699b59f772d46ea72f469d50128026308e575b21262fe35ec5c405` |
| `archive/rules_2026-12-02.md` | `rules.md` | `a683ac0734f20f528ccb076ebf7cfd1079e35359482e64896c7ce380a2dcd155` |
| `data.json` | `data.json` | `1fe901045536057d7c80e8344471f7654d26db011319a15b6a022cebff0c3d3b` |
| `dist/index.html` | `dist/index.html` | `76e6e1bb062af1d1ff04ccf15d7b7e2df89377c991ad6ac94100d585a46b2a9c` |
| `docs/phase0/カテゴリ別件数表.csv` | `phase0/カテゴリ別件数表.csv` | `9aa74f13a63b7ab56a1212ca06ffe4363fb8c7fa9fc59fec4cb9cdab4cdf9b6b` |
| `docs/phase0/フェーズ0報告.md` | `phase0/フェーズ0報告.md` | `9ea40d6c8bdd070d7529c4212ca1ee00f2658e9bbaad4062e1b55c8cd433b3ff` |
| `docs/phase0/調査台帳.csv` | `phase0/調査台帳.csv` | `6dbc3b8b1219bcade455a8a146c7d8074a59e98bfd2a346ff90dd0e3a7f39dba` |
| `docs/phase0/追加分登録テンプレート.csv` | `phase0/追加分登録テンプレート.csv` | `4da7817e0a5567c9fdab5f30b1d4ce853fc6db4e935fd1e33ab8b8f08f821067` |
| `docs/phase0/八大童子_照合結果.csv` | `phase0/八大童子_照合結果.csv` | `13248949cf8f5e85ad29168598b6bc9d8127f37011f73e2b7ff4b29f7eca927f` |
| `docs/phase0/名寄せ辞書.csv` | `phase0/名寄せ辞書.csv` | `2af2470be2f4a670f6fee7d7533e9baf270058e97eae9c56dcca6a65755c794d` |
| `docs/project_instructions.md` | `project_instructions.md` | `520bb4ff7da4d24f64b0db48949c24eb71973d9f3d50787611876aae651939b5` |
| `docs/work_1204/カテゴリ拡張_Claude検討結果.md` | `work_1204/カテゴリ拡張_Claude検討結果.md` | `b206c56fe4f05309c6caa282eff76225488f44cf4ed05a5607ca51155aeb5b2a` |
| `docs/work_1204/一次照合リスト_Claude照合結果.csv` | `work_1204/一次照合リスト_Claude照合結果.csv` | `c98aee3e49ec0022cd46da5dc0fdb07c1035ce0fef32e732feda5d1a6a1caa73` |
| `docs/work_1204/第1弾02_二十八部衆_照合結果.csv` | `work_1204/第1弾02_二十八部衆_照合結果.csv` | `491d52c7418e600ede7b79109e0725ddd552f6a84146743d5326c2e84ecc0eea` |
| `docs/work_1204/第1弾03_金剛鬘菩薩_照合結果.csv` | `work_1204/第1弾03_金剛鬘菩薩_照合結果.csv` | `da1fc6e8ad1a242fbb99c0ec3102c18a84db56b761dce23cc71d5b76608edb15` |
| `docs/work_1204/第1弾04_神使_照合結果.csv` | `work_1204/第1弾04_神使_照合結果.csv` | `28b10499f420495c5799ba778fcc66b15289158605be0bc80c812eec0f1d96f4` |
| `docs/八百万図鑑_リアル画像進捗管理.xlsx` | `project_files/八百万図鑑_リアル画像進捗管理.xlsx` | `b95eb43618fea972acbbcbd7c7854de4c59eb09aceac20030d979e673727dcb1` |
| `docs/八百万図鑑_引き継ぎ資料.md` | `八百万図鑑_引き継ぎ資料.md` | `14d2a0a65e1e5d4d0e6bd453fcb37b4442cf582e1b266f60a9603815494190bf` |
| `img/amaterasu_real_l.webp` | `img/amaterasu_real_l.webp` | `645bb64ae3a189038b3cd16dacfd31169da311c36c03e5a37dc0ff44be92c36a` |
| `img/amenominakanushi_real_l.webp` | `img/amenominakanushi_real_l.webp` | `3c3b58b3d8a30c99245d1ccc093d30455d324504f367b0069a6b280a389e1eea` |
| `img/amenotokotachi_real_l.webp` | `img/amenotokotachi_real_l.webp` | `cd24c8656ef7ba9b661129eaee38fd769efba3e64887e31b0a5a4682a3cfb854` |
| `img/amida_real_l.webp` | `img/amida_real_l.webp` | `22244328a8247d43844f4c59be63dbe78041b3ef27411f9a70baaa838467b13d` |
| `img/arcturus_real_l.webp` | `img/arcturus_real_l.webp` | `ce861a1adaf23ff5d8dd89562563161ab0f7652dab61aab62bfb4cbb8afddb06` |
| `img/ashuku_real_l.webp` | `img/ashuku_real_l.webp` | `dc9d1d47993713709063b59a6b7278f8b66bd0721de53260c95849881c890032` |
| `img/batou_real_l.webp` | `img/batou_real_l.webp` | `278883693fac493cd332751763b3ec8bbedc8dad34f21e13f48a6113ddee4570` |
| `img/beelzebub_real_l.webp` | `img/beelzebub_real_l.webp` | `f4f0b5e8b50dc1b5a972364ac7a6b48a41cfe4e1a999fa4192009f69575325ec` |
| `img/benzaiten_real_l.webp` | `img/benzaiten_real_l.webp` | `462a5b29e0e5b6c31ecf2803b3e52391fe276402bf5a281e0a019150337b3788` |
| `img/bishamon_real_l.webp` | `img/bishamon_real_l.webp` | `1a705dc889c21142673c6fbcea0aade60500b389360f10fbc02d6ea2a0e53ed6` |
| `img/daigensui_real_l.webp` | `img/daigensui_real_l.webp` | `6ff628e879cd922277d082113ad4458ed2179d9c1cac3cab39217e75100003e8` |
| `img/daikoku_real_l.webp` | `img/daikoku_real_l.webp` | `b740898a43cf809aa8685bfb87f46aa5efe857a4439c58eadd32fa98f04ff5e6` |
| `img/dainichi_real_l.webp` | `img/dainichi_real_l.webp` | `8d8cdd49f5355a5780623a8c9c6a8d3475266630aac8c0f1f930ede434558949` |
| `img/ebisu_real_l.webp` | `img/ebisu_real_l.webp` | `64ec9c097f996d0a59f2c12cdfad62e5e051151003e3fe6fe681e53bd461b15e` |
| `img/fudo_real_l.webp` | `img/fudo_real_l.webp` | `d1ee6bdf776a5122658dd21da1f9157c39f9383025e0a02624d82de51aaceadc` |
| `img/fukujoju_real_l.webp` | `img/fukujoju_real_l.webp` | `00a4aa37f87a75f17948ad1c2dd236f23e00fc65447f740a8e73f4ba7aaf444c` |
| `img/fukukenjaku_real_l.webp` | `img/fukukenjaku_real_l.webp` | `af74da5623eb9f22f4ef5d54362aaadf3858051d2af9514df907123003b6bdbe` |
| `img/fukurokuju_real_l.webp` | `img/fukurokuju_real_l.webp` | `91400a0c9c9e5a4632fde4a186bd99e47da69dda951edf5234de9abb22663ed7` |
| `img/gabriel_real_l.webp` | `img/gabriel_real_l.webp` | `a5af3a5b1e74163817b29a71a5781a41f7bbea81b2c36d4a66790e0eb746fb1a` |
| `img/ganesha_real_l.webp` | `img/ganesha_real_l.webp` | `1ac0c1ae1bcb550d9f2e6e6d2e715de1db13fa195e4d71152b2611c0d243ce31` |
| `img/gyoran_real_l.webp` | `img/gyoran_real_l.webp` | `d32c62b607656f9af01fb04feffa8bd6c5db83e221b88b329ccdc5f60970f061` |
| `img/hodo_real_l.webp` | `img/hodo_real_l.webp` | `28c9f4602deda0722ff96e7f9e620bd9a748bd1fcf8f89a7225a5b7a323abe07` |
| `img/hosho_real_l.webp` | `img/hosho_real_l.webp` | `4d9106e6e39c3f873c410f6d132da7f4dbd5bde0c2f1d5e1dcbb379e2320cca2` |
| `img/hotei_real_l.webp` | `img/hotei_real_l.webp` | `b8a8c91e3e47e74fc5aeb6b1dd832a7c3b3741292bcac99102faf2b3241479b9` |
| `img/issaichiin_real_l.webp` | `img/issaichiin_real_l.webp` | `ee9a129a2a2d6b1930fb1fdd83ab7adc3aae6ef136b2ec89f1e4bdfa7b995613` |
| `img/iwanaga_real_l.webp` | `img/iwanaga_real_l.webp` | `fb78836e1b6c72c882a764e7608bdfd1a892feb72d1fc4ae6817966dc407281e` |
| `img/izanagi_real_l.webp` | `img/izanagi_real_l.webp` | `1d36a90836931ab44331a48540d2ec68c4df3c0c46a6a3c5f2088467bbf41f05` |
| `img/izanami_real_l.webp` | `img/izanami_real_l.webp` | `fac192c9f30b0927308b2cab23e2cfc58f9f2c337cc0cda32e5b6c7192847479` |
| `img/jofukyo_real_l.webp` | `img/jofukyo_real_l.webp` | `f8251cc345d8bbf75023f8cc198b02cfe7e69a7ca5457221ba7fddc68345f267` |
| `img/juichimen_real_l.webp` | `img/juichimen_real_l.webp` | `602063ce5948ef3230afea5ad9d9dc837adf8c8b9e95d07f8bfc396f2eb2081f` |
| `img/juntei_real_l.webp` | `img/juntei_real_l.webp` | `f131ec8b837d546e5fd947ec1beb8b3f00226c08b571683cfe37fa366b45da82` |
| `img/jurojin_real_l.webp` | `img/jurojin_real_l.webp` | `9d276277ca5fd760e546c2a8d5e06d23793f0651e5a4f0bc8c9c27669e7e678c` |
| `img/kaifuke_real_l.webp` | `img/kaifuke_real_l.webp` | `b4aa97c748bae9e996934ddad020fa6d4b399c1382b945a442c3d5f2f52a46fa` |
| `img/kamimusubi_real_l.webp` | `img/kamimusubi_real_l.webp` | `d58accff97d7d3aab89ff6f23d42a92fefed165473be80caba78e9f9e98f1cd5` |
| `img/kichijoten_real_l.webp` | `img/kichijoten_real_l.webp` | `f1a551e5d4c883be0cc1a88ee85a2eb9e48df82ab4ade390cb5d28ad2bfa58e2` |
| `img/konohana_real_l.webp` | `img/konohana_real_l.webp` | `98f48a0bd23a8229e4cc43789447ecefb06609582486f3f6e6943005560ccd71` |
| `img/kuninotokotachi_real_l.webp` | `img/kuninotokotachi_real_l.webp` | `efc8cc388c0c2a9d9d9d7b3b18a478c111db7f33328339fdf430c4aab07809cd` |
| `img/leviathan_real_l.webp` | `img/leviathan_real_l.webp` | `5ca4f8c15c0a152870824c1a3dd6aa49de97b16e8390dff106fd98c7abe65e49` |
| `img/michael_real_l.webp` | `img/michael_real_l.webp` | `bd198b30841566f9f7447486ed308fb5011167fc7764ff331cb2a0bea2ec3105` |
| `img/miroku_real_l.webp` | `img/miroku_real_l.webp` | `bce2f92d40b0fd22a6e2b00ecf2dcdce682e94e5d1572463e46bdeedae030d49` |
| `img/myoken_real_l.webp` | `img/myoken_real_l.webp` | `9bec38d6200b040d1cf01c0d36ec45721baeec009bfd37906b03c1016834212c` |
| `img/nyoirin_real_l.webp` | `img/nyoirin_real_l.webp` | `0447de5565d9e143fd082cfd0ce8a4a2d70fda37ea17f8ffaf30cfb173242608` |
| `img/parvati_real_l.webp` | `img/parvati_real_l.webp` | `041de0ad8eb56e9331aff39ce63a4861e74b35723d9a37cd06078ba58c5df867` |
| `img/pleiades_real_l.webp` | `img/pleiades_real_l.webp` | `44767cd6ce0e97107968d7b73a458964df5ca491ad6c3b7fb1ccda9842e4027e` |
| `img/rushana_real_l.webp` | `img/rushana_real_l.webp` | `7e5dac1afe7040797b9c940815826d2176f58cef1b2ed5c5b175a975d7af6fb7` |
| `img/ryujin_real_l.webp` | `img/ryujin_real_l.webp` | `688aca74a0267093d46718211e01414d95bc11e28c4e1d9317d6907cd5cf83c4` |
| `img/satan_real_l.webp` | `img/satan_real_l.webp` | `aee2ce79d213f43c510a899110b9b1441f0fcf3ffea50514c10e771091b16eb3` |
| `img/sekhmet_real_l.webp` | `img/sekhmet_real_l.webp` | `6f821689b5bb99da7721ebf82296e85e557b757635aca6ec92b4e8419fe351c2` |
| `img/senju_real_l.webp` | `img/senju_real_l.webp` | `664ecccdb6299dc492e2ed187c4cf024eccf0d61a80ac976c924753a88329a33` |
| `img/seoritsu_real_l.webp` | `img/seoritsu_real_l.webp` | `8d876a0dbd18fea20f795751060873bb07cd10be931114888a45d69eb4d502bd` |
| `img/shaka_real_l.webp` | `img/shaka_real_l.webp` | `42cea3b7edecdb9d842e8465e8751f82102801ae81c6c760fdcde57ce1b0333f` |
| `img/shogunjizo_real_l.webp` | `img/shogunjizo_real_l.webp` | `25f90e96e45be31cafc2fcf125e549cb4864b3f9cb504140ef09433ce3654071` |
| `img/shokannon_real_l.webp` | `img/shokannon_real_l.webp` | `16a5761b7c272fc1a50306f2ee039e3c61e4d1c43420831b0b216d3400d6eb08` |
| `img/sirius_real_l.webp` | `img/sirius_real_l.webp` | `766645524180bb11d86c1374c39123c557130c13ec0bd38a394837e69d3f8361` |
| `img/suigetsu_real_l.webp` | `img/suigetsu_real_l.webp` | `2762727dccd5ad8d8e941225602169a01d7a9450be10604a3e3883d089c60917` |
| `img/taho_real_l.webp` | `img/taho_real_l.webp` | `40a5b65bcca82db1843e1b3d31c8adee1d11b1cc3223da590ed50126037476c3` |
| `img/takamimusubi_real_l.webp` | `img/takamimusubi_real_l.webp` | `6e0856fe2f731f396625025694894b4b209471885fe8521d539eb7a127a47e00` |
| `img/tamayori_real_l.webp` | `img/tamayori_real_l.webp` | `b6a596082ab5a6f0cbc5fc82984cb27d1ab8c946a6f59e1de7648c5ff34da7ae` |
| `img/tenkurai_real_l.webp` | `img/tenkurai_real_l.webp` | `c537572bfc14dbdf50feae3655f371eeaef9b3cff33e26899ea73349b1adb7cc` |
| `img/toyotamahime_real_l.webp` | `img/toyotamahime_real_l.webp` | `991d12179aaac9a2c27ff4c8f20ba30c5557234a106d3bca7791bbc8cc84c63e` |
| `img/umashiashikabi_real_l.webp` | `img/umashiashikabi_real_l.webp` | `9c7ffbbcef4c03ea57b6b8ae2f9fe4e524ccc8c7a6f6c35678f9e3cab4cbe8d7` |
| `img/utsurobune_real_l.webp` | `img/utsurobune_real_l.webp` | `7da17e522307d36bc7c265e3d5ff563a81f278599b82a894a27147632ab0f4dd` |
| `img/watatsumi_real_l.webp` | `img/watatsumi_real_l.webp` | `7d59ebdf8e8f3b392e5e558e13e9ac969d619df44333243a15b363e73cc3cb22` |
| `img/yakuo_real_l.webp` | `img/yakuo_real_l.webp` | `7140b3fbe37d86bca951236a519630a3930a52109be26f974ca02c1e3af89ba7` |
| `img/yakushi_real_l.webp` | `img/yakushi_real_l.webp` | `d369f0f726cb5ce5d666d8499323db241740bff4b880bdca63654ea038f8b931` |
| `img/yoryu_real_l.webp` | `img/yoryu_real_l.webp` | `3595c612e6f77ac58294bb18808ef8765ffa26faf6bfa72c4fc9da583124403c` |
| `rules.md` | `project_files/rules.md` | `a8d2a4d15891249c2a788e3b8f952d572f9a3fcbc5a3bcff0efdab5097e2e6a4` |
| `scripts/add_hachidoji.py` | `scripts/add_hachidoji.py` | `18136bf2a1c1d43fe12470b5a9e31831cd6bdbcc0f53766315df5da996016bf4` |
| `scripts/add10.py` | `scripts/add10.py` | `213af38155c084676647e68b1529f0215342f70b2572816584c1fd3265252890` |
| `scripts/add13.py` | `scripts/add13.py` | `c9108b0244330127e87ee90326248b525b65a049c4d31b5e245b93ae3c99d8e6` |
| `scripts/addlib_head.py` | `scripts/addlib_head.py` | `697035d5141c710c6fc740ca2b45e069f45108c0593ccf2a222f85ddb0c83c42` |
| `scripts/addlib_tail.py` | `scripts/addlib_tail.py` | `48f1f473164cebe6ed3909752bb9ddd2e31b201d7126a6ccfb36ba0aee21389b` |
| `scripts/body_gods.py` | `scripts/body_gods.py` | `9f9d028ed08acca6e6962a53210cd7d4530dd028477d57a76566e09cc6d4963e` |
| `scripts/body_yokai.py` | `scripts/body_yokai.py` | `12c7c2e8f34f86fa3237b5c96116ff2a3a6342f0b5ef2a8a4557733b13e77fb8` |
| `scripts/body4.py` | `scripts/body4.py` | `2985da9dadfa698ad07062fb94cbfc357c41a63b2a4a94afa001dad2b93eb5fa` |
| `scripts/body5.py` | `scripts/body5.py` | `a0be965e16a96426f1de5a6623ea5da5f7801b17eb6a99e19373f0ecfbefd39b` |
| `scripts/build.py` | `scripts/build.py` | `0f9fb415142a2ea26994102561aacb1fcb70a45ab1271a9b6c66f64b34a93d03` |
| `scripts/build_namedict.py` | `scripts/build_namedict.py` | `ab6fa229938a9d2aaee4e6efc8b91e1e9b0226e0e1ae9c525d04b046ed1bf873` |
| `scripts/design.py` | `scripts/design.py` | `3750b59ff4a06b7be5b96b591c7d71e0ffa3dc7f862cdd3f1e9a45297ecfceee` |
| `scripts/dump.js` | `scripts/dump.js` | `4d5eab1facc3813238387fe53450f7ad636b722911608f55c6e34364ead87873` |
| `scripts/e33.py` | `scripts/e33.py` | `397add2679efc12f88da6f2ab08717034c684b59394e7ef30bbfa6d428f1b26c` |
| `scripts/gen32.py` | `scripts/gen32.py` | `9f080efce4ae0d703318a9ebb18a6ef1780b2b71a5dea0e8bd6728f503679f54` |
| `scripts/grp.py` | `scripts/grp.py` | `ddef4427f59defb4d0ee3eec185581978e025b25ac77a675ee863fb92a6ee7f7` |
| `scripts/merge_soma.py` | `scripts/merge_soma.py` | `25ead89ed21c04446c6737cc7a5f24d1c0f073450c371deb662b43bad43d64f7` |
| `scripts/nomap.json` | `scripts/nomap.json` | `b133a9e6717e666f1be6124b3df0de02ab80782bb10211afc8b4f3f1edb4958c` |
| `scripts/ord.js` | `scripts/ord.js` | `845982779f11fe2724b9f306d135f0c2d7e4780901b6c796828ea0b86f17c082` |
| `scripts/run2.js` | `scripts/run2.js` | `5cb2e8742e74729a68a2b1dd567ec5e0a01ead6cd8893bcc9efcc1b5cd6e6168` |
| `scripts/shot.py` | `scripts/shot.py` | `e6ea6c10990d9c1d505237feed4767cdd9004f33814f9cabe7d90a4ade8d9a99` |
| `scripts/shot2.py` | `scripts/shot2.py` | `fdbcd0bee953dd0e4e4722ac5a1603228c742928acb38aaa4d3194aa7cbc8e86` |
| `scripts/sub.js` | `scripts/sub.js` | `189f50be9d31f14429da0b1f59c7621c113db597c221f5afd7f7a9c2fec084c0` |
| `scripts/xlsx_append.py` | `scripts/xlsx_append.py` | `9b38be63faef00969b5a5b111b4299013a4fea9f4617ea11ab0e88d85479beff` |
| `scripts/xlsx_update.py` | `scripts/xlsx_update.py` | `1faa6294808f527c68cf74ea8803f8620d7e4b481fc659651cfcad5c81b54f46` |
| `src/amaterasu.html` | `src/amaterasu.html` | `2223839cdd792cb2f5c93914ca5c0ecc08b338aeb39fca47a8231a2c0dac0b31` |
