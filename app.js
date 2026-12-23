/* 八百万大百科 app.js：scripts/build.py が src/ から作るファイル。直接編集しない */
(()=>{
const DATA_VER={"data/shared.json":"0c82300c8c","data/index.json":"b67bb71372","data/d/G000.json":"cd9bb9b6a4","data/d/G001.json":"6a30103cd8","data/d/G002.json":"814439b66b","data/d/G003.json":"bbf53b2ad5","data/d/G004.json":"5eb8950811","data/d/G005.json":"6176c248b9","data/d/G006.json":"50c3d602e4","data/d/G007.json":"d670b0ae08","data/d/G008.json":"8469d165b6","data/d/G009.json":"81a8091f8f","data/d/G010.json":"d1811180dd","data/d/G011.json":"106333f656","data/d/G012.json":"c750df817d","data/d/G013.json":"63fa0d559c","data/d/G014.json":"3c3c5fa0eb","data/d/G025.json":"8d35332a2e","data/d/G026.json":"02321f45cf","data/d/G027.json":"f417db8a0b","data/d/G028.json":"37adb8f63a","data/d/G029.json":"12d2892594","data/d/G030.json":"52cbead890","data/d/G031.json":"33aa5effbd","data/d/G032.json":"1773fd47e3","data/d/G033.json":"38fe83610f","data/d/G034.json":"e0f5bd4e38","data/d/G035.json":"64cb9570ec","data/d/G036.json":"38f6dc3a75","data/d/G047.json":"0c0e7cb9b1","data/d/G050.json":"33f1d92b89","data/d/G051.json":"d146379193","data/d/G052.json":"81a6e0353e","data/d/G053.json":"90928e9fb8","data/d/G054.json":"024f1fb8b2","data/d/G075.json":"19d549bc9b","data/d/G076.json":"e41b065fd0","data/d/G077.json":"fbbf831b88","data/d/G078.json":"916e77dd38","data/d/G079.json":"4e430228a1","data/d/G100.json":"cb513b6840","data/d/G101.json":"33929911a6","data/d/G102.json":"bc067ed45e","data/d/G103.json":"f8cdbe8e12","data/d/G104.json":"e3bb03fcc0","data/d/G105.json":"e2fe84458e","data/d/G106.json":"d4ecaf2a0b","data/d/G107.json":"64ce77be53","data/d/G108.json":"3908c20020","data/d/G109.json":"e332327576","data/d/G125.json":"8e69ec8fc7","data/d/G126.json":"36d69fd01f","data/d/G127.json":"4a23786abb","data/d/G128.json":"89e365111a","data/d/G150.json":"5af52799a1","data/d/G151.json":"c439fd409c","data/d/G152.json":"53439ed977","data/d/G153.json":"b35bdde6fe","data/d/G154.json":"b278f91cfd","data/d/G175.json":"eb70b14922","data/d/G176.json":"5af726f9ca","data/d/G177.json":"dff5f2ba05","data/d/G178.json":"65a9a4307f","data/d/G179.json":"94edea75c6","data/d/G200.json":"1ecc7c0404","data/d/G201.json":"8fd63361c0","data/d/G202.json":"9cf31b3e32","data/d/G203.json":"39332cda28","data/d/G225.json":"9768dc5672","data/d/G226.json":"4886afd152","data/d/G227.json":"1d2e2a43f6","data/d/G228.json":"42ab68b3c6","data/d/G230.json":"fab351b886","data/d/G231.json":"8d0dad76a3","data/d/G232.json":"74145bead4","data/d/G250.json":"f13011d31f","data/d/G251.json":"be94107b4c","data/d/G255.json":"d4b1288d37","data/d/G275.json":"24472eadf0","data/d/G300.json":"091873d5c7","data/d/G325.json":"26c5bf4783","data/d/G326.json":"9679994986","data/d/G327.json":"0b041149b9","data/d/G350.json":"4d8d8c7329","data/d/G351.json":"857dc29c30","data/d/G352.json":"11fd8d6bb3","data/d/G353.json":"8425ce4cb6","data/d/G354.json":"32bcdc4c7d","data/d/G355.json":"7d6f3c36c2","data/d/G375.json":"53b7644675","data/d/G376.json":"1e966a39e4","data/d/G400.json":"4dbf35e854","data/d/G401.json":"9f6e1bbe0b","data/d/B000.json":"d420219dbc","data/d/B001.json":"61a1f38106","data/d/B002.json":"daa9ce5add","data/d/B003.json":"9e2de9ab6b","data/d/B025.json":"a43279640c","data/d/B026.json":"9738297e6b","data/d/B027.json":"0a9d4662c8","data/d/B028.json":"69d5120776","data/d/B029.json":"ecf01acfbf","data/d/B030.json":"3a98873e43","data/d/B031.json":"e5d82831dd","data/d/B032.json":"d80cb1aac2","data/d/B033.json":"0747518da9","data/d/B050.json":"999cb2b2c4","data/d/B075.json":"43a7f3b8fa","data/d/B076.json":"e618de4198","data/d/B077.json":"c7db9e594c","data/d/B078.json":"64a2d11f35","data/d/B079.json":"d0f748974b","data/d/B100.json":"3386f02a77","data/d/B101.json":"08f2741412","data/d/B125.json":"e667b7cff4","data/d/B126.json":"1ee13f6908","data/d/B150.json":"7d8e7f72d5","data/d/B151.json":"e97bb353cd","data/d/B152.json":"faa2e7b0f6","data/d/B175.json":"64d8d5844b","data/d/A000.json":"d0710c6437","data/d/A001.json":"f8e791e121","data/d/A002.json":"04b806d181","data/d/A003.json":"15e1727b37","data/d/A004.json":"a3a046399b","data/d/A005.json":"f9b2572219","data/d/A006.json":"76fbff73a6","data/d/A007.json":"a9e7b4da12","data/d/D000.json":"f02037c0d3","data/d/D001.json":"0257637737","data/d/D025.json":"9445803dfb","data/d/D026.json":"f56199cbae","data/d/D050.json":"15cc3de9ef","data/d/D051.json":"365e9c1e8e","data/d/D052.json":"702f01b4cc","data/d/D053.json":"33c4d63025","data/d/D075.json":"a07ced0d50","data/d/D100.json":"d9e0af7905","data/d/D101.json":"951b78186a","data/d/D102.json":"7e2f2fb608","data/d/D103.json":"6117091ca3","data/d/D104.json":"fee29684b0","data/d/D150.json":"78ea792e78","data/d/D151.json":"b485d9b40f","data/d/Y000.json":"102d26d2f6","data/d/Y001.json":"a22174c19a","data/d/Y002.json":"f7bbe5f9dd","data/d/Y003.json":"6e8fa6da50","data/d/Y004.json":"b6ac9fab87","data/d/Y005.json":"de2bb4b962","data/d/Y006.json":"2ff0aff01a","data/d/Y007.json":"50fe3dcc06","data/d/Y008.json":"c714bbdcf3","data/d/Y009.json":"e19e753dc0","data/d/Y010.json":"c8e69cb977","data/d/Y011.json":"bd6e749f9e","data/d/Y012.json":"8599c6825c","data/d/Y013.json":"6a68777938","data/d/Y014.json":"3d09ff4ec5","data/d/Y015.json":"6a74123cbb","data/d/Y016.json":"df1e009aed","data/d/Y025.json":"fa936d0bc5","data/d/Y050.json":"682c868604","data/d/Y051.json":"8d49f9a373","data/d/Y052.json":"51a24946dd","data/d/Y075.json":"828d29e12b","data/d/Y100.json":"f14d887deb","data/d/Y101.json":"bcac8bf60f","data/d/Y125.json":"346f461007","data/d/Y126.json":"f8bc68e4d1","data/d/Y127.json":"9a8fc522b5","data/d/Y128.json":"ef596832d3","data/d/M000.json":"e68169753e","data/d/M001.json":"bfc04af486","data/d/M002.json":"e83c941661","data/d/M003.json":"698cffa564","data/d/M004.json":"635fe33b9c","data/d/M005.json":"0644f28ffd","data/d/M006.json":"fc6f10e129","data/d/M007.json":"1d5a30ae44","data/d/K000.json":"b83abbecde","data/d/K001.json":"d55e765f27","data/d/F000.json":"78f7e0c6d2","data/d/F001.json":"9659c68d16","data/d/F002.json":"839f1a1eed","data/d/F003.json":"b485f6e741","data/d/F004.json":"6d68c4f29f","data/d/F005.json":"76b55acc75","data/d/U000.json":"1c935bb202","data/d/U025.json":"54b66d6362","data/d/U050.json":"ac175ec17e","data/d/U051.json":"6fc8485352","data/d/U052.json":"6b4fa72dfe","data/d/U053.json":"8e53800a4b","data/d/U054.json":"b437f17de4","data/d/U055.json":"5348a0c466","data/d/U056.json":"442f31ed23","data/d/U057.json":"b447c36b43","data/d/P000.json":"976c676a61","data/d/P001.json":"a107ce78e0","data/d/P005.json":"b45d5bff79","data/d/P006.json":"d10eeae274","data/d/P007.json":"e5a76d76db","data/d/C000.json":"67255d0967","data/d/C005.json":"a27687dfc7","data/d/C006.json":"eb92486217","data/d/C007.json":"fa7e301c29","data/d/C008.json":"bbd7dec620","data/d/S000.json":"7e98b29343","data/d/S001.json":"c4932e0749","data/d/S002.json":"3958a75377","data/d/S003.json":"99c93cfcd0","data/d/S004.json":"54366b1f14","data/d/S005.json":"16cd8af7ce","data/d/S006.json":"702ec4c50a","data/d/S007.json":"bc018f6ee0","data/d/N000.json":"3c0de24ace","data/d/N001.json":"d55f2bde84","data/d/V000.json":"f087d3cf40","data/d/W000.json":"a356c2b7ee","data/d/Q000.json":"35cd296671","data/d/Z000.json":"5857d4e0c5","data/d/Z001.json":"e8c73c5e97","data/d/H000.json":"cf372b44c3","data/d/H001.json":"bc67bf17ee","data/d/E000.json":"18eabfc2df","data/d/E001.json":"ada4333e16","data/d/L000.json":"9f88cf012a","data/d/L001.json":"a57e11f9e8","data/d/L002.json":"1c01cc4dce","data/d/R000.json":"fd6791ccac","data/d/R001.json":"e65108847b","data/d/O000.json":"4e9d36b0a8","data/d/O001.json":"10fb75edd5","data/d/T000.json":"be86eb04d1","data/d/T001.json":"2719304038","data/d/I000.json":"7098b4e23e","data/d/J000.json":"8fd9a99b35","data/d/J001.json":"439eb6ff3e","data/d/J002.json":"2338d9b588","data/d/X000.json":"c824922e13","data/d/X001.json":"a4402cc84e","data/d/X002.json":"08efb6aa1b"};
const IMGS={"img/amaterasu_card_s.webp":"img/amaterasu_card_s.webp?v=f3564ee0bd","img/amaterasu_card_l.webp":"img/amaterasu_card_l.webp?v=d8de554464","img/amaterasu_normal_card_s.webp":"img/amaterasu_normal_card_s.webp?v=5f4b806b4b","img/amaterasu_normal_card_l.webp":"img/amaterasu_normal_card_l.webp?v=8059d5be11","img/amaterasu_real_l.webp":"img/amaterasu_real_l.webp?v=5aba994e06","img/amenominakanushi_real_l.webp":"img/amenominakanushi_real_l.webp?v=73c3dd8550","img/amenotokotachi_real_l.webp":"img/amenotokotachi_real_l.webp?v=f6b2231637","img/amida_real_l.webp":"img/amida_real_l.webp?v=bd018e5b0b","img/arcturus_real_l.webp":"img/arcturus_real_l.webp?v=c4a657061f","img/ashuku_real_l.webp":"img/ashuku_real_l.webp?v=69cc99551b","img/batou_real_l.webp":"img/batou_real_l.webp?v=aadc9596e7","img/beelzebub_real_l.webp":"img/beelzebub_real_l.webp?v=c9154a668c","img/benzaiten_real_l.webp":"img/benzaiten_real_l.webp?v=77d3964bff","img/bishamon_real_l.webp":"img/bishamon_real_l.webp?v=2a2f1f5f7c","img/daigensui_real_l.webp":"img/daigensui_real_l.webp?v=88f4005123","img/daikoku_real_l.webp":"img/daikoku_real_l.webp?v=1be2707e3f","img/dainichi_real_l.webp":"img/dainichi_real_l.webp?v=8f2f1933fd","img/ebisu_real_l.webp":"img/ebisu_real_l.webp?v=4f394cfbe3","img/fudo_real_l.webp":"img/fudo_real_l.webp?v=474d50cdc8","img/fukujoju_real_l.webp":"img/fukujoju_real_l.webp?v=d8d19ffc1c","img/fukukenjaku_real_l.webp":"img/fukukenjaku_real_l.webp?v=b690c4bbce","img/fukurokuju_real_l.webp":"img/fukurokuju_real_l.webp?v=942bddda1c","img/gabriel_real_l.webp":"img/gabriel_real_l.webp?v=d6a910490a","img/ganesha_real_l.webp":"img/ganesha_real_l.webp?v=ea90b1f45a","img/gyoran_real_l.webp":"img/gyoran_real_l.webp?v=52e75b25c5","img/hodo_real_l.webp":"img/hodo_real_l.webp?v=9d86af9754","img/hosho_real_l.webp":"img/hosho_real_l.webp?v=70338a1b82","img/hotei_real_l.webp":"img/hotei_real_l.webp?v=20717bf20b","img/issaichiin_real_l.webp":"img/issaichiin_real_l.webp?v=077f86c430","img/iwanaga_real_l.webp":"img/iwanaga_real_l.webp?v=984a201c87","img/izanagi_real_l.webp":"img/izanagi_real_l.webp?v=2fdf0348af","img/izanami_real_l.webp":"img/izanami_real_l.webp?v=03ea6896e3","img/jofukyo_real_l.webp":"img/jofukyo_real_l.webp?v=5bb595cc56","img/juichimen_real_l.webp":"img/juichimen_real_l.webp?v=03d745cc9b","img/juntei_real_l.webp":"img/juntei_real_l.webp?v=40632d3342","img/jurojin_real_l.webp":"img/jurojin_real_l.webp?v=19c5485857","img/kaifuke_real_l.webp":"img/kaifuke_real_l.webp?v=f98b4bf51f","img/kamimusubi_real_l.webp":"img/kamimusubi_real_l.webp?v=e95ce232b5","img/kichijoten_real_l.webp":"img/kichijoten_real_l.webp?v=fb336afe64","img/konohana_real_l.webp":"img/konohana_real_l.webp?v=61ff57ff43","img/kuninotokotachi_real_l.webp":"img/kuninotokotachi_real_l.webp?v=8c47ab0edc","img/leviathan_real_l.webp":"img/leviathan_real_l.webp?v=abedcb0b7c","img/michael_real_l.webp":"img/michael_real_l.webp?v=d526171916","img/miroku_real_l.webp":"img/miroku_real_l.webp?v=aca861dc38","img/myoken_real_l.webp":"img/myoken_real_l.webp?v=5cf67142cc","img/nyoirin_real_l.webp":"img/nyoirin_real_l.webp?v=a0ac569c23","img/parvati_real_l.webp":"img/parvati_real_l.webp?v=38d31b4b8b","img/pleiades_real_l.webp":"img/pleiades_real_l.webp?v=84949af039","img/rushana_real_l.webp":"img/rushana_real_l.webp?v=4da5db60b9","img/ryujin_real_l.webp":"img/ryujin_real_l.webp?v=9dfcc40271","img/satan_real_l.webp":"img/satan_real_l.webp?v=d8d61fced3","img/sekhmet_real_l.webp":"img/sekhmet_real_l.webp?v=6e12127041","img/senju_real_l.webp":"img/senju_real_l.webp?v=c75677ebee","img/seoritsu_real_l.webp":"img/seoritsu_real_l.webp?v=0961c413bd","img/seraphim_real_l.webp":"img/seraphim_real_l.webp?v=264d4772e3","img/shaka_real_l.webp":"img/shaka_real_l.webp?v=1efb6ddf4d","img/shogunjizo_real_l.webp":"img/shogunjizo_real_l.webp?v=5792bd19e7","img/shokannon_real_l.webp":"img/shokannon_real_l.webp?v=5466149f72","img/sirius_real_l.webp":"img/sirius_real_l.webp?v=c03c2dd74a","img/suigetsu_real_l.webp":"img/suigetsu_real_l.webp?v=5be78c461c","img/taho_real_l.webp":"img/taho_real_l.webp?v=4047cd9989","img/takamimusubi_real_l.webp":"img/takamimusubi_real_l.webp?v=c8f1b2df4e","img/tamayori_real_l.webp":"img/tamayori_real_l.webp?v=5cf48e7a5a","img/tarot-emperor_l.webp":"img/tarot-emperor_l.webp?v=2c70d3e69d","img/tarot-empress_l.webp":"img/tarot-empress_l.webp?v=38ab0eabd5","img/tarot-fool_l.webp":"img/tarot-fool_l.webp?v=2fcdc10591","img/tarot-hierophant_l.webp":"img/tarot-hierophant_l.webp?v=7ebdbe055a","img/tarot-high-priestess_l.webp":"img/tarot-high-priestess_l.webp?v=b4dfdb0d68","img/tarot-lovers_l.webp":"img/tarot-lovers_l.webp?v=2f7c9a9f5f","img/tarot-magician_l.webp":"img/tarot-magician_l.webp?v=54465de1f3","img/tenkurai_real_l.webp":"img/tenkurai_real_l.webp?v=e910840ae7","img/toyotamahime_real_l.webp":"img/toyotamahime_real_l.webp?v=b741af437c","img/umashiashikabi_real_l.webp":"img/umashiashikabi_real_l.webp?v=26752f5e7a","img/utsurobune_real_l.webp":"img/utsurobune_real_l.webp?v=76b2faee79","img/watatsumi_real_l.webp":"img/watatsumi_real_l.webp?v=d1ed9fff55","img/yakuo_real_l.webp":"img/yakuo_real_l.webp?v=a240d86e95","img/yakushi_real_l.webp":"img/yakushi_real_l.webp?v=ee4537f358","img/yoryu_real_l.webp":"img/yoryu_real_l.webp?v=78192554fa"};
const dataFetch=p=>fetch(p+(DATA_VER[p]?"?v="+DATA_VER[p]:""),{priority:"high"}).then(r=>{if(!r.ok)throw new Error(p+" "+r.status);return r.json()});
Promise.all(["data/shared.json","data/index.json"].map(dataFetch)).then(([DATA_SHARED_RAW,DATA_INDEX])=>{
{
/* サイト名。日本語の環境では「八百万大百科」、それ以外（英語圏など）では「YaoYorozu.wiki」。言語切り替えを入れるまでの暫定で、ブラウザの言語で決める */
const SITE_NAME=/^ja\b/i.test(navigator.language||"ja")?"八百万大百科":"YaoYorozu.wiki";
if(SITE_NAME!=="八百万大百科"){document.querySelectorAll("nav .logo .lt b").forEach(b=>{b.textContent=SITE_NAME});document.querySelectorAll("#app .morning-copy h1").forEach(h=>{h.textContent=SITE_NAME});document.title=SITE_NAME}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const myth=a=>`<div class="myth">${a.map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;

/* ---------- Amazonアソシエイト（関連商品） ----------
   トラッキングIDはここ1か所だけ。変えると、長いURL形式（asin指定）のリンクすべてに反映される。
   短縮リンク（link.amazon）は作成時のアカウントに結び付いているため、url指定の商品はIDを変えても変わらない。
   商品は asin（長い形式：AMZ_TAG が付く）か url（短縮リンクをそのまま使う）のどちらかで書く。
   AMZ_ITEMS は全存在ページに出す共通の商品（今は空）。存在ごとの商品は AMZ_BY_ID[存在ID] に同じ形式の配列で書く。どちらにも無いページには枠を出さない。 */
const AMZ_TAG="yaoyorozu01-22";
const AMZ_ITEMS=[];
const AMZ_BY_ID={manekineko:[{name:"小判猫 招き猫 6号 右手（常滑焼）",asin:"B00DRRRJOS"}]};
const amzUrl=it=>it.url||`https://www.amazon.co.jp/dp/${encodeURIComponent(it.asin)}?tag=${encodeURIComponent(AMZ_TAG)}`;
const amzImg=it=>it.img||(it.asin?`https://ws-fe.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=${encodeURIComponent(it.asin)}&Format=_SL250_&ID=AsinImage&MarketPlace=JP&ServiceVersion=20070822&WS=1&tag=${encodeURIComponent(AMZ_TAG)}&language=ja_JP`:"");
const amzMarkup=e=>{const l=(AMZ_BY_ID[e&&e.id]||AMZ_ITEMS).filter(it=>it&&(it.url||it.asin));if(!l.length)return"";
 return `<section class="band amz"><div class="wrap"><div class="box"><h3><span>関連商品</span></h3><ul>${l.map(it=>{const u=esc(amzUrl(it)),im=amzImg(it),nm=esc(it.name||"Amazonで見る");return `<li class="amz-card">${im?`<a class="amz-img" href="${u}" target="_blank" rel="sponsored noopener"><img src="${esc(im)}" alt="${nm}" loading="lazy" onerror="this.parentNode.remove()"></a>`:""}<a class="amz-name" href="${u}" target="_blank" rel="sponsored noopener">${nm}</a><a class="amz-btn" href="${u}" target="_blank" rel="sponsored noopener">Amazonで見る</a></li>`}).join("")}</ul><p class="note">当サイトはAmazonアソシエイト・プログラムの参加者です。Amazon.co.jpを宣伝しリンクすることによって紹介料を獲得しています。</p></div></div></section>`};

/* ---------- 名前の横の商品画像（楽天アフィリエイト・試験表示） ----------
   詳細ページ上部の名前の横に、商品画像（リンク付き）と「PR」表示を出す。NAME_AFF_BY_ID[存在ID] に書いた存在だけ。今は試験で招き猫の1件だけ。
   url は楽天アフィリエイトの商品リンク、img は同じ広告コードの画像（240x240）。 */
const NAME_AFF_BY_ID={manekineko:{name:"小判猫 招き猫 6号 右手（常滑焼・森茂製）",url:"https://hb.afl.rakuten.co.jp/ichiba/5b0dd6ba.b8b7be22.5b0dd6bb.e40bac6e/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmorisige%2Ft-06koban%2F&link_type=pict&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJwaWN0Iiwic2l6ZSI6IjI0MHgyNDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MSwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",img:"https://hbb.afl.rakuten.co.jp/hgb/5b0dd6ba.b8b7be22.5b0dd6bb.e40bac6e/?me_id=1209137&item_id=10004035&pc=https%3A%2F%2Fthumbnail.image.rakuten.co.jp%2F%400_mall%2Fmorisige%2Fcabinet%2F01256182%2Fimg56885125.jpg%3F_ex%3D240x240&s=240x240&t=pict"}};
const nameAffMarkup=e=>{const a=NAME_AFF_BY_ID[e&&e.id];if(!a)return"";const nm=esc(a.name);
 return `<img class="name-aff-bg" src="${esc(a.img)}" alt="" aria-hidden="true" decoding="async" onerror="this.remove()"><a class="name-aff" href="${esc(a.url)}" target="_blank" rel="nofollow sponsored noopener" aria-label="${nm}（楽天市場・広告）"><img src="${esc(a.img)}" alt="${nm}" width="240" height="240" loading="lazy" decoding="async" onerror="this.parentNode.remove()"><small>PR</small></a>`};

/* ---------- data ---------- */
/* 共有の一覧・注記（RJP・MNOTE など）は src/data/shared.json に移した（js/data.js が読み込む） */
const U=p=>{const k=String(p).split("?")[0];return (typeof IMGS!=="undefined"&&IMGS[k])||p};
/* カード絵：img/<id>_card_l.webp を置くと、一覧カード（_s）と詳細ページ上部（_l）に出る。なければ null */
const cardArt=e=>{const s=e&&typeof IMGS!=="undefined"&&IMGS[`img/${e.id}_card_s.webp`];return s?{s,l:IMGS[`img/${e.id}_card_l.webp`]}:null};
/* スマートフォン版（画面幅767px以下）。CSS の @media(max-width:767px) と同じ境目 */
const SP_MQ=window.matchMedia?matchMedia("(max-width:767px)"):null;
const isSP=()=>!!(SP_MQ&&SP_MQ.matches);
/* ---------- 図鑑データ（data/index.json・data/shared.json・data/d/*.json を読み込んだもの） ----------
 起動時は一覧・検索・占いに使う項目だけ（index.json）を読み、詳細ページを開くときに
 その項目を含む詳細ファイル（data/d/*.json）を読み込んで E の項目に足す（loadDetail）。
 データの正本は src/data/entries/<id>.json と src/data/shared.json（scripts/build.py が公開用に分割する）。 */
const DATA_SHARED={};
const dataRef=v=>Array.isArray(v)?v.map(dataRef):v&&typeof v==="object"?("$ref" in v?DATA_SHARED[v.$ref]:"$myth" in v?myth(v.$myth):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,dataRef(x)]))):v;
for(const k in DATA_SHARED_RAW)DATA_SHARED[k]=dataRef(DATA_SHARED_RAW[k]);
const {LIGHT,SHADOW,KM}=DATA_SHARED;
// 旧分類名と保存済みの選択を同じ表示名に揃える。
const displayKind=k=>k==="哲学"?"思想・智慧":k;
const E=DATA_INDEX.e.map(dataRef);
// 基本情報の見出しは一覧JSON内で共有し、検索や詳細の処理に渡す前に戻す。
if(DATA_INDEX.f)for(const e of E)for(const fact of e.facts)fact[0]=DATA_INDEX.f[fact[0]];
for(const e of E)if(e.kind!==displayKind(e.kind)){
 e.kind=displayKind(e.kind);
 e.tags=e.tags.map(displayKind);
 e.facts=e.facts.map(([key,value])=>[key,key==="分類"?value.replace(/^哲学（/,"思想・智慧（"):value]);
}
const SYM={},PROF={};
/* 存在からのメッセージ（msg）がある項目の id（詳細ファイルを読まずに分かるよう index.json に入れてある） */
const MSG_IDS=new Set(DATA_INDEX.m||[]);
/* 光・影のエネルギー（キーワードと個別指定 energy から） */
{const X=DATA_INDEX.x;for(const e of E){const x=X[e.id]||[[],[]];const l=[...new Set([...e.keys.map(k=>KM[k]).filter(Boolean),...x[0]])];e.en=LIGHT.map(a=>a[0]).filter(n=>l.includes(n));e.sh=SHADOW.map(a=>a[0]).filter(n=>x[1].includes(n))}}
/* 図鑑番号順（若い番号ほど格が高い） */
const NOPFX="GBADYMKFUPCSNVWQZHELROTIJX";
for(const e of E)e.no=e.no||"";
E.sort((a,b)=>{const pa=a.no?NOPFX.indexOf(a.no[0]):99,pb=b.no?NOPFX.indexOf(b.no[0]):99;return pa-pb||(a.no<b.no?-1:a.no>b.no?1:0)});
/* 詳細の読み込み */
const dataById=new Map(E.map(e=>[e.id,e])),dataFull=new Set(),dataShards={};
const detailReady=e=>!e||dataFull.has(e.id);
const loadDetail=e=>{if(detailReady(e))return Promise.resolve(e);const k=DATA_INDEX.d[e.id];
 const p=dataShards[k]||(dataShards[k]=dataFetch("data/d/"+k+".json").catch(err=>{delete dataShards[k];throw err}));
 return p.then(L=>{for(const id in L){const t=dataById.get(id);if(!t||dataFull.has(id))continue;const {sym,prof,...rest}=L[id];Object.assign(t,dataRef(rest));if(sym!==undefined)SYM[id]=sym;if(prof)PROF[id]=prof;dataFull.add(id)}return e})};
/* 詳細の先読み（カードを押してから詳細ファイルを取りに行くと待ちが出るため）
 ・カードやリンクに触れた・指を置いた・フォーカスしたとき：その項目の詳細ファイルをすぐ読む
 ・ページの読み込みが済んだあと、一覧で画面に見えているカードの詳細ファイルを手すきのときに1つずつ読む */
const prefetchDetail=id=>{const e=dataById.get(id);if(e&&!detailReady(e))return loadDetail(e).catch(()=>{});return Promise.resolve()};
const linkEntryId=a=>{const h=a&&a.getAttribute("href");return h&&h[0]==="#"&&dataById.has(h.slice(1))?h.slice(1):""};
for(const t of ["pointerover","pointerdown","touchstart","focusin"])document.addEventListener(t,ev=>{const a=ev.target.closest&&ev.target.closest("a[href^='#']");const id=linkEntryId(a);if(id)prefetchDetail(id)},{passive:true,capture:true});
{let ready=document.readyState==="complete",timer=0,busy=false;
 const idle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:1500}):setTimeout(f,200);
 const run=()=>{timer=0;if(busy||!ready)return;const app=$("cards");if(!app)return;const vh=window.innerHeight,keys=[],ids=[];
  for(const a of app.querySelectorAll("a[href^='#']")){const id=linkEntryId(a);if(!id||dataFull.has(id))continue;const k=DATA_INDEX.d[id];if(!k||dataShards[k]||keys.includes(k))continue;const r=a.getBoundingClientRect();if(r.bottom<-vh*.5||r.top>vh*1.5||!r.width)continue;keys.push(k);ids.push(id)}
  if(!ids.length)return;busy=true;prefetchDetail(ids[0]).then(()=>{busy=false;schedule()})};
 const schedule=()=>{if(!timer)timer=setTimeout(()=>idle(run),250)};
 if(!ready)window.addEventListener("load",()=>{ready=true;schedule()},{once:true});
 window.addEventListener("scroll",()=>{clearTimeout(timer);timer=0;schedule()},{passive:true});
 window.addEventListener("hashchange",schedule);
 document.addEventListener("click",schedule)}
const dataError=retry=>{$("app").innerHTML=`<main class="wrap"><p>データを読み込めませんでした。通信状況を確かめて、<a href="#" id="data-retry">もう一度読み込む</a>か、ページを再読み込みしてください。</p></main>`;const a=$("data-retry");a&&a.addEventListener("click",ev=>{ev.preventDefault();retry()})};
/* ---------- common energy / theme vocabulary ---------- */
const NE=[["愛","愛","#d6489a"],["慈悲","慈","#c87ab0"],["癒やし","癒","#3f9b3a"],["勇気","勇","#d23a1c"],["守護","守","#6a7a9a"],["浄化","浄","#3a9ab0"],["豊かさ","豊","#c99a00"],["調和","和","#3f9b8a"],["智慧","智","#2f6fd6"],["自由","翔","#4aa8d0"],["変容","変","#8e3fa8"],["成長","育","#6aa83a"],["決断力","断","#c0402a"],["生命力","生","#e07a2a"],["直感","感","#6a5ad0"],["幸運","福","#e0a020"]];
const NT=[["恐れ","恐","#4a4a7a"],["不安","憂","#4a5a7a"],["執着","執","#7a3a4a"],["孤独","孤","#4a5a6a"],["自己否定","否","#5a4a6a"],["自己受容","受","#5a7a5a"],["怒り","怒","#a8203a"],["嫉妬","嫉","#7a2a7a"],["欲望","欲","#8a5a1a"],["依存","依","#7a5a3a"],["傲慢","傲","#8a3a2a"],["怠惰","怠","#6a6a4a"],["人間関係","関","#8a4a6a"],["過去","昔","#6a5a3a"],["試練","試","#8a4a1a"],["迷い","迷","#5a5a6a"],["悲しみ","悲","#3a5a7a"]];
NE.push(["感謝","謝","#cc7857"],["希望","望","#d7a533"],["安らぎ","安","#4a9c92"]);
NT.push(["後悔","悔","#88608a"],["焦り","焦","#bc6546"],["無気力","休","#598292"]);
const ENP={"愛":"大切な人とのつながりを深めたいとき","慈悲":"自分や誰かにやさしくなりたいとき","癒やし":"心や体を休めて回復したいとき","勇気":"一歩をふみ出す力がほしいとき","守護":"見守られている安心がほしいとき","浄化":"悪い流れを断ち、気持ちを切りかえたいとき","豊かさ":"仕事や暮らしの実りを願うとき","調和":"心や人との関係をおだやかにととのえたいとき","智慧":"物事の本質を見きわめたいとき","自由":"しがらみから離れて身軽になりたいとき","変容":"生まれ変わるような変化を迎えるとき","成長":"学びや技を伸ばしたいとき","決断力":"迷いを断ち切って決めたいとき","生命力":"元気と活力を取り戻したいとき","直感":"内なる声に耳を傾けたいとき","幸運":"新しいことを始め、運を呼びこみたいとき"};
const THP={"恐れ":"恐れで身動きがとれないとき","不安":"先の見えない不安を抱えているとき","執着":"手放せない思いにとらわれているとき","孤独":"ひとりきりだと感じるとき","自己否定":"自分を責めてしまうとき","自己受容":"ありのままの自分を認めたいとき","怒り":"怒りに振りまわされそうなとき","嫉妬":"人と比べて苦しくなるとき","欲望":"欲に流されそうなとき","依存":"何かに頼りすぎていると感じるとき","傲慢":"おごりや慢心に気づきたいとき","怠惰":"怠け心に負けそうなとき","人間関係":"人との関係に悩んでいるとき","過去":"過去の出来事や別れと向き合いたいとき","試練":"大きな試練の中にいるとき","迷い":"どの道を選ぶべきか迷うとき","悲しみ":"悲しみの中にいるとき"};
;(()=>{const OE={"幸運":"幸運","豊かさ":"豊かさ","愛・ご縁":"愛","知恵":"智慧","勇気":"勇気","癒やし":"癒やし","守護":"守護","浄化":"浄化","変化・再生":"変容","直感":"直感","遊び心":"自由","安らぎ":"調和"};
 const OT={"怒り":"怒り","嫉妬":"嫉妬","欲":"欲望","怠け":"怠惰","おごり":"傲慢","恐れ":"恐れ","執着":"執着","孤独":"孤独","悲しみ":"悲しみ","迷い":"迷い","うそ":"人間関係"};
 for(const e of E){const c=(e.facts[0]&&e.facts[0][1])||"",tg=e.tags.join(" "),k=e.keys,str=[e.name,tg,e.short,c,...e.facts.map(f=>f[1])].join(" ");
  const en=e.en.map(x=>OE[x]).filter(Boolean),sh=e.sh.map(x=>OT[x]).filter(Boolean);
  const A=(a,x,ok)=>{if(ok&&!a.includes(x))a.push(x)};
  const hotoke=e.kind==="仏",holy=["神","仏","天使"].includes(e.kind);
  A(en,"慈悲",(hotoke&&/如来|菩薩|観音|地蔵/.test(c+e.name))||/慈悲|観音|地蔵/.test(e.name+tg));
  A(en,"決断力",/明王/.test(c)||k.includes("勝運")||/剣|決断/.test(tg));
  A(en,"生命力",k.includes("健康")||/太陽|生命|長寿|春|再生|火の神/.test(tg));
  A(en,"成長",k.includes("学業")||/学問|芸能|上達|子育て|五穀|豊作|成長/.test(tg));
  A(en,"調和",/調和|夫婦|和合|平和|バランス/.test(tg+e.short));
  A(en,"自由",/風|翼|旅|自由/.test(tg));
  A(sh,"不安",holy&&en.includes("守護"));
  A(sh,"人間関係",en.includes("愛")||k.includes("縁結び"));
  A(sh,"過去",/冥界|冥府|死者|地獄|黄泉|先祖|祖先|供養|閻魔|輪廻|前世/.test(str));
  A(sh,"試練",/明王|羅漢/.test(c)||/修行|試練|苦行|英雄/.test(tg));
  A(sh,"自己受容",en.includes("慈悲")&&hotoke);
  A(sh,"自己否定",/観音|地蔵/.test(e.name+tg));
  A(sh,"依存",sh.includes("欲望")&&sh.includes("執着"));
  e.en=NE.map(a=>a[0]).filter(x=>en.slice(0,5).includes(x));e.sh=NT.map(a=>a[0]).filter(x=>sh.slice(0,4).includes(x))}})();

/* ---------- attributes ---------- */
const ATTR=[["火","火","#d8401c"],["水","水","#2f7ad0"],["風","風","#5ab0a0"],["土","土","#9a6a2a"],["雷","雷","#c8a800"],["氷","氷","#7ac0e0"],["光","光","#e0b84a"],["闇","闇","#4a3a6a"],["木","木","#3f9b3a"],["金","金","#b8902a"],["月","月","#9aa0d0"],["星","星","#6a5ad0"]];
const ATR={"火":/火|炎|焔|竈|かまど|火山|烈火|燃/,"水":/水|海|川|湖|雨|泉|滝|井戸|河|潮|波|人魚|龍|竜|蛇神|洪水|沼/,"風":/風|嵐|大気|空気|つむじ/,"土":/大地|土地の|土の|土台|山の神|山神|岩|石神|地母|農|豊穣|穀物|稲|五穀|田の神|鉱物|地蔵|^山|大山/,"雷":/雷|稲妻|稲光/,"氷":/氷|雪|冬|霜|吹雪/,"光":/光|太陽|日輪|日の神|陽|暁|夜明け|輝|後光/,"闇":/闇|夜の|冥界|冥府|黄泉|地獄|死者|死の|死神|影|悪霊|怨霊|堕天|呪|魔王|墓/,"木":/木|森|樹|植物|花|草|桑|葉|蓮|林|果実|りんご/,"金":/黄金|金属|鉄|鍛冶|財宝|金運|富|銀|銅|宝物|金の|金色/,"月":/月(?:の|神|光|読|夜|女神|が|を|に)|満月|三日月|新月/,"星":/星|天体|宇宙|銀河|彗星|北斗|天文|惑星|星座/};
function attrs(e,kd){const c=(e.facts[0]&&e.facts[0][1])||"";
 const hi=[e.name,e.tags.join(" "),c].join(" ").replace(/日本|金剛|月曜/g,"");
 const lo=[e.short,...e.facts.slice(1).map(f=>f[1])].join(" ").replace(/日本|金剛|[0-9０-９一二三四五六七八九十]+月|正月|月曜/g,"");
 const sc={};for(const [a,re] of Object.entries(ATR)){const g=new RegExp(re.source,"g");const n=(hi.match(g)||[]).length*3+(lo.match(g)||[]).length;if(n)sc[a]=n}
 const k=kd(e);
 if(k==="悪魔")sc["闇"]=(sc["闇"]||0)+3; if(k==="天使")sc["光"]=(sc["光"]||0)+3;
 if(/如来/.test(c))sc["光"]=(sc["光"]||0)+3; if(/明王/.test(c))sc["火"]=(sc["火"]||0)+3;
 if(["惑星","星座","宇宙的存在"].includes(k))sc["星"]=(sc["星"]||0)+5; if(k==="パワーストーン")sc["土"]=(sc["土"]||0)+2;
 const r=Object.entries(sc).sort((a,b)=>b[1]-a[1]);if(!r.length)return [];
 const out=[r[0][0]];if(r[1]&&r[1][1]>=Math.max(2,r[0][1]*0.5))out.push(r[1][0]);return out}
const ATOV={"天照大御神":["光"],"月読命（ツクヨミ）":["月","闇"],"ハデス":["闇","土"],"オーディン":["風"],"酒呑童子":["闇"],"鬼":["闇"],"九尾の狐":["火","闇"],"天狗":["風"],"一反木綿":["風"],"座敷童子":[],"麒麟":["光","土"],"白虎":["金","風"],"青龍":["木","水"],"玄武":["水"],"朱雀":["火"],"月":["月"],"太陽":["光","火"],"鵺":["闇","雷"],"橋姫":["水","闇"],"八咫烏":["光"],"ユニコーン":["光"],"獏":["月"],"バハムート":["水"],"メドゥーサ":["闇","土"],"ケンタウロス":["風"],"毘沙門天":["光","金"],"大黒天":["金","土"],"白龍神（はくりゅうじん）":["水","光"],"黒龍神（こくりゅうじん）":["水","雷"],"金龍神（きんりゅうじん）":["金","水"],"龍":["水","雷"],"黄龍":["土","光"],"ダイヤモンド":["光"],"ろくろ首":["闇"],"布袋":["金"],"上行菩薩":["火"],"無辺行菩薩":["風"],"浄行菩薩":["水"],"安立行菩薩":["土"],"楊貴妃観音":["光"],"善財童子":["光"],"五字文殊菩薩":["光"],"六字文殊菩薩":["光"],"提婆菩薩":["光"]};
const attrsOf=e=>{if(ATOV[e.name])return ATOV[e.name];const k=e.kind==="世界の神話"?"神":e.kind;const c=(e.facts[0]&&e.facts[0][1])||"";
 const hi=[e.name,e.tags.join(" "),c].join(" ").replace(/日本|金剛|月曜|木綿/g,"");
 const lo=[e.short,...e.facts.slice(1).map(f=>f[1])].join(" ").replace(/日本|金剛|[0-9０-９一二三四五六七八九十]+月|正月|月曜|木綿/g,"");
 const sc={};for(const [a,re] of Object.entries(ATR)){const g=new RegExp(re.source,"g");const n=(hi.match(g)||[]).length*3+(lo.match(g)||[]).length;if(n)sc[a]=n}
 const add=(a,n)=>sc[a]=(sc[a]||0)+n;
 if(k==="悪魔")add("闇",3);if(k==="天使")add("光",3);if(/如来/.test(c))add("光",3);if(/明王/.test(c))add("火",3);
 if(["惑星","星座","宇宙的存在"].includes(k))add("星",5);if(k==="パワーストーン")add("土",2);
 let r=Object.entries(sc).sort((a,b)=>b[1]-a[1]);
 if(!r.length){if(k==="仏")return ["光"];if(k==="妖怪"||k==="悪魔")return ["闇"];return []}
 const out=[r[0][0]];if(r[1]&&r[1][1]>=Math.max(2,r[0][1]*0.5))out.push(r[1][0]);return ATTR.map(a=>a[0]).filter(a=>out.includes(a))};
for(const e of E)e.at=attrsOf(e);

/* ---------- 今の状態・お悩み（辞書は data/shared.json の NAYAMI・NAYAMI_RULE） ----------
 各項目にすでにある御利益（keys）・光のエネルギー（en）・説明文の語句から、タグに当てはまるかを決める（データは書きかえない）。
 ・御利益が当てはまる／エネルギーと語句が両方当てはまる／語句が2つ以上当てはまる、のどれかでヒット
 ・exclude のカテゴリ（悪魔：ご利益の考えがない）は対象外。block の語が説明にある存在（怪物など）も対象外
 ・awe のカテゴリ（神獣・霊獣）は、ng の語や「戒め」の象徴（ngCards）をもつもの（凶兆・怪物の伝承）を対象外
 ・strict のカテゴリ（妖怪）は、畏怖・凶兆の語（ng）や影のテーマ（strictShadow）がなく、名前・説明・タグ・象徴の見出しに語句があるものだけ
 ・占い（fortune：タロットカード）は正位置の意味の語句で判定 */
ATTR.push(["空","空","#bfc9dc"],["魂","魂","#cb7aba"],["音","音","#56a7b8"]);
const topicNames={"感謝":["カーネーション","ミモザ","花水木","付喪神","荒神さま","奥津日子神・奥津比売命","分福茶釜","波小僧"],"希望":["星","パンドラ","レミエル","弥勒菩薩","アイリス","連翹","エメラルド","オパール","トパーズ","アマゾナイト"],"安らぎ":["月光菩薩","白衣観音","涅槃仏","無憂徳仏","ラベンダー","ラリマー","プレナイト","レピドライト","エンジェライト","ハウライト"],"後悔":["三十五仏","ファヌエル","ダクシャ","禍津日神","直毘神","瀬織津姫","油赤子","叢原火","百々目鬼"],"焦り":["ロノ","ロンゴ","節制","スモーキークォーツ","クリソコラ","ブルーレースアゲート","水月観音","能静観音","滝見観音"],"無気力":["宇摩志阿斯訶備比古遅神","カーネリアン","ブラッドストーン","アパタイト","ルビーインゾイサイト","トルマリン","ワンドのエース","太陽","スーリヤ","アポロン","天照大御神","太陽","ベルフェゴール"],"空":["大日如来","普賢王如来","虚空蔵菩薩","五大虚空蔵菩薩","法界虚空蔵菩薩","般若心経","金剛般若経","龍樹菩薩","須菩提","天之御中主神","カオス","ウラノス","アイテール","ディヤウス","アディティ","アヌ","テングリ","オロルン","ニャメ","ワカン・タンカ","モルダバイト","セレスタイト","ギベオン","リビアングラス","第7チャクラ","フラワーオブライフ","メタトロンキューブ"],"魂":["伊邪那美命","ハデス","プシュケ","タナトス","ヘル","オシリス","アヌビス","ヤマ","閻魔大王","十王","地蔵菩薩","六地蔵","ミクトランテクートリ","ミクテカシワトル","孟婆","フラワシ","アズラエル","守護天使","座敷童子","船幽霊","鬼火","ふらり火","遺念火","バンシー","デュラハン","気","プラーナ","マナ","オーラ","鬼灯","曼珠沙華","琥珀","アンモライト","ジェット","死神","審判"],"音":["音叉","倍音","シンギングボウル","鐘","ソルフェジオ周波数","シューマン共振","金剛鈴","第5チャクラ","弁財天","市杵島姫命","天宇受売命","一言主大神","天児屋命","妙音菩薩","天鼓雷音如来","妙音仏","最勝音仏","梵音仏","摩羅伽","緊那羅","乾闥婆","伎芸天","雲中供養菩薩","二十五菩薩","アポロン","ムーサ","エウテルペ","エコー","パン","ブラギ","ヘイムダル","ワイナミョイネン","サラスヴァティー","クリシュナ","ガンダルヴァ","ナーラダ","ダグザ","ココペリ","ガブリエル","イスラーフィール","サンダルフォン","アムドゥスキアス","迦陵頻伽","山彦","小豆洗い","鳴釜","狸囃子","琴古主","琵琶牧々","三味長老","木魚達磨","算盤坊主","ローレライ","ネック"]};
const topicBase=n=>n.replace(/（.*$/,"").trim();
const applyTopics=e=>{
 const name=topicBase(e.name);
 if(e.scriptType)return;
 if(e.kind==="感情"){
  if(NT.some(([n])=>n===name)&&!e.sh.includes(name))e.sh.push(name);
  if(NE.some(([n])=>n===name)&&!e.en.includes(name))e.en.push(name);
 }
 for(const [k,names] of Object.entries(topicNames)){
  if(!(names.includes(name)||names.includes(e.name)||k==="空"&&e.kind==="宇宙的存在"||k==="音"&&e.kind==="音・周波数"))continue;
  if(e.fortune&&e.kind!=="タロットカード")continue;
  if(["星","節制","死神","ワンドのエース"].includes(name)&&e.kind!=="タロットカード")continue;
  const list=["空","魂","音"].includes(k)?e.at:["後悔","焦り","無気力"].includes(k)?e.sh:e.en;
  if(!list.includes(k))list.push(k);
 }
};
E.forEach(applyTopics);
const newNeeds=[{"name":"執着・手放したい思いがある","col":"#b79853","names":["愛染明王","不動明王","水天","瀬織津姫","レピドライト","スモーキークォーツ","死神","悪魔"],"themes":[]},{"name":"迷いを断ち切り、決断したい","col":"#b79853","names":["不動明王","文殊菩薩","タイガーアイ","アテナ","猿田毘古神","ウプウアウト","恋人","正義"],"themes":[]},{"name":"自分らしくありたい・自信を持ちたい","col":"#b79853","names":["アフロディテ","ローズクォーツ","インカローズ","アポロン","天照大御神","スーリヤ","女帝","力"],"themes":[]},{"name":"新しい始まり・転機を迎えたい","col":"#b79853","names":["ガネーシャ","ヤヌス","ヘルメス","シトリン","ラピスラズリ","愚者","運命の輪","魔術師"],"themes":[]},{"name":"漠然とした不安や恐れがある","col":"#a089bf","names":[],"themes":["不安","恐れ"]},{"name":"怒りやイライラが抑えられない","col":"#a089bf","names":[],"themes":["怒り"]},{"name":"過去の失敗や後悔を引きずっている","col":"#a089bf","names":[],"themes":["後悔"]},{"name":"心も体も疲れ果てて動けない","col":"#a089bf","names":[],"themes":["無気力","安らぎ"]},{"name":"選択肢の前で迷い・決められない","col":"#a089bf","names":[],"themes":["迷い","決断力"]},{"name":"人との比較や嫉妬で苦しい","col":"#a089bf","names":[],"themes":["嫉妬"]},{"name":"手放したい執着や未練がある","col":"#a089bf","names":[],"themes":["執着"]},{"name":"自信がなく・自分を責めてしまう","col":"#a089bf","names":[],"themes":["自己否定","自己受容"]},{"name":"孤独感や疎外感を感じている","col":"#a089bf","names":[],"themes":["孤独"]},{"name":"人間関係や言葉の行き違いに疲れた","col":"#a089bf","names":[],"themes":["人間関係"]},{"name":"悪い流れや不運が続いている気がする","col":"#a089bf","names":[],"themes":["浄化","幸運"]},{"name":"モヤモヤして気力が湧かない","col":"#a089bf","names":[],"themes":["無気力"]}];
const NAYAMI=[...DATA_SHARED.NAYAMI,...newNeeds],NYR=DATA_SHARED.NAYAMI_RULE||{};
const NY_FACTS=new Set(NYR.facts||[]);
const nyOf=e=>{if(e.ny)return e.ny;const out=newNeeds.filter(t=>t.names.includes(topicBase(e.name))||t.themes.some(x=>e.sh.includes(x)||e.en.includes(x))).map(t=>t.name),L=k=>NYR[k]||[];
 if(e.fortune){if(L("fortune").includes(e.kind)){const x=e.fortune.item,t=[x.theme,x.upright].filter(Boolean).join(" ");for(const T of DATA_SHARED.NAYAMI)if(T.words.some(w=>t.includes(w)))out.push(T.name)}return e.ny=out}
 const sh=e.short||"";
 if(L("exclude").includes(e.kind)||L("block").some(w=>sh.includes(w)))return e.ny=out;
 const strict=L("strict").includes(e.kind),ng=L("ng").some(w=>(e.name+" "+sh).includes(w));
 if(strict&&(ng||L("strictShadow").some(s=>e.sh.includes(s))))return e.ny=out;
 const t=strict?[sh,...e.tags,...e.cardText.map(([title])=>title)].join(" "):[sh,...e.tags,...e.cardText.map(([title,body])=>title+" "+(body||"")),...(e.facts||[]).filter(f=>NY_FACTS.has(f[0])).map(f=>f[1])].join(" ");
 if(L("awe").includes(e.kind)&&(ng||e.cardText.some(([title])=>L("ngCards").some(w=>title.includes(w)))))return e.ny=out;
 for(const T of DATA_SHARED.NAYAMI){const W=T.words.filter(w=>t.includes(w)&&!(strict&&L("strictSkip").includes(w)));
  const kh=T.keys.some(x=>e.keys.includes(x)),eh=T.en.some(x=>e.en.includes(x));
  const ok=strict?(kh||eh)&&W.length>0:kh||(eh&&W.length>0)||W.length>=2;
  if(ok&&(strict||kh||!ng))out.push(T.name)}
 return e.ny=out};
/* ---------- 占い専用データ ----------
 図鑑データ（E・図鑑番号・id）とは別に管理し、件数は登録データから自動集計する。
 占いコンテンツを追加するときは FORTUNE_SOURCES に1件足す（cat＝中分類名、group＝大分類、subs＝下位分類、sub2＝下位分類の内訳）。 */
const FORTUNE_SOURCES=[
 {cat:"タロットカード",group:"占い",items:()=>tarotCatalog,key:x=>"tarot/"+x.id,
  sub:x=>x.id.startsWith("major-")?"大アルカナ":"小アルカナ",subs:["大アルカナ","小アルカナ"],
  sub2:{"小アルカナ":()=>tarotDeckGroups.filter(g=>g.id!=="major").map(g=>[g.label,x=>x.id.startsWith(g.id+"-")])},
  text:x=>["タロットカード",x.name,x.motif,x.theme,x.upright,x.reversed,x.arcana],
  card:x=>tarotListCard(x)},
 {cat:"元素",group:"科学",hidden:true,/* 一時的に非表示（データは elements.js に残す。表示するときは hidden を消す） */items:()=>elementCatalog,key:x=>"element/"+x.s,
  sub:x=>x.cls,subs:["アルカリ金属","アルカリ土類金属","遷移金属","典型金属","半金属","非金属","ハロゲン","貴ガス","ランタノイド","アクチノイド"],
  text:x=>["元素",x.name,x.s,x.en,x.cls,x.origin,x.note],
  card:x=>elementCard(x)}
].filter(src=>!src.hidden);
let FE_CACHE=null,ALL_CACHE=null;
/* 占いデータを一覧用の項目に変換。key（tarot/…）で重複を除き、図鑑の id とも重ならないことを確かめる */
const fortuneEntries=()=>FE_CACHE||(FE_CACHE=(()=>{const seen=new Set(E.map(e=>e.id)),out=[];
 for(const src of FORTUNE_SOURCES)for(const x of src.items()){const id=src.key(x);if(seen.has(id)){console.warn("重複のため除外:",id);continue}seen.add(id);
  out.push({id,kind:src.cat,name:x.name,yomi:"",short:"",tags:[],keys:[],en:[],sh:[],at:[],cards:[],fsub:src.sub(x),fortune:{src,item:x},text:src.text(x).filter(Boolean).join(" ")})}
 out.forEach(applyTopics);return out})());
const allEntries=()=>ALL_CACHE||(ALL_CACHE=[...E,...fortuneEntries()]);
const fortuneSub2=(cat,s)=>{const src=FORTUNE_SOURCES.find(x=>x.cat===cat),f=src&&src.sub2&&src.sub2[s];return f?f().map(([n,p])=>[n,e=>!!e.fortune&&p(e.fortune.item)]):[]};
const IKAI=["天界・神域", "浄土・仏国土", "冥界・死後世界", "地獄・刑罰世界", "理想郷・楽園", "魔境・精霊界", "狭間・境界領域", "宇宙・世界構造"];
const GROUPS=[["神・仏",["神","仏"],"神","#c98a1a"],["神獣・神使",["神獣・霊獣","神使"],"獣","#2f9a6a"],["霊",["天使","悪魔","妖怪"],"霊","#8a5ab0"],["宇宙",["宇宙的存在","惑星"],"宙","#3a6ad8"],["自然",["花","パワーストーン"],"然","#3f9b3a"],["神秘",["図形","神具・法具","縁起物","文字","曼荼羅"],"秘","#9a6ad0"],["異界",IKAI,"界","#9a8ad8"],["概念",["感情","時間・運命","心・意識","人生・価値"],"概","#ae8957"],["哲学",["思想・智慧","哲学者"],"哲","#558da3"],["エネルギー",["音・周波数","チャクラ","気・オーラ"],"気","#2a9aa0"],["科学",[],"科","#4a8ad8"],["占い",["星座","数字","ルーン文字"],"占","#d07a1a"]].map(([n,cats,ic,col])=>[n,[...cats,...FORTUNE_SOURCES.filter(x=>x.group===n).map(x=>x.cat)],ic,col]).filter(g=>g[1].length);
const isMandala=e=>e.kind==="仏"&&!!e.facts[0]&&e.facts[0][1].startsWith("仏（曼荼羅");
const kindOf=e=>e.kind==="世界の神話"?"神":isMandala(e)?"曼荼羅":e.kind;
const grpOf=c=>(GROUPS.find(g=>g[1].includes(c))||["すべて"])[0];
/* 神・仏は強い順に混ぜる（番号は変えない）：日本の神と仏（如来・菩薩・明王・天部）を、グループのまとまりを保ったまま交互に */
;(()=>{const isJ=e=>e.no&&e.no[0]==="G"&&e.no<"G05000",isB=e=>e.no&&e.no[0]==="B"&&e.no<"B20000"&&!isMandala(e);
 const clus=L=>{const bn=x=>x.name.replace(/（.+?）/g,"");const C=[],home=new Map();
  for(const e of L){const g=(e.facts.find(f=>f[0]==="グループ")||[])[1];let par=null;if(g){for(const p of L){if(p!==e&&home.has(p)&&g.startsWith(bn(p))&&(!par||bn(p).length>bn(par).length))par=p}}
   if(par){const c=home.get(par);c.push(e);home.set(e,c)}else{const c=[e];C.push(c);home.set(e,c)}}return C};
 const LJ=E.filter(isJ),LB=E.filter(isB),CJ=clus(LJ),CB=clus(LB);let i=0,j=0,pj=0,pb=0;const M=[];
 while(i<CJ.length||j<CB.length){if(j>=CB.length||(i<CJ.length&&pj/LJ.length<=pb/LB.length)){M.push(...CJ[i]);pj+=CJ[i].length;i++}else{M.push(...CB[j]);pb+=CB[j].length;j++}}
 const GB=[...M,...E.filter(e=>e.no&&e.no[0]==="G"&&!isJ(e)),...E.filter(e=>e.no&&e.no[0]==="B"&&!isB(e)&&!isMandala(e))];
 const out=[];for(const [g,cats] of GROUPS){if(g==="神・仏")out.push(...clus(GB).flat());else for(const c of cats)out.push(...clus(E.filter(e=>kindOf(e)===c)).flat())}
 const rest=E.filter(e=>!out.includes(e));E.length=0;E.push(...out,...rest)})();
const REALONLY=true;
;(()=>{const R={"amenominakanushi": 0.75, "dainichi": 0.75, "amaterasu": 0.743, "pleiades": 0.74, "suigetsu": 0.75, "benzaiten": 0.75, "miroku": 0.75, "arcturus": 0.75, "utsurobune": 0.72, "ganesha": 0.749, "satan": 0.75, "parvati": 0.749, "michael": 0.75, "amida": 0.702, "ashuku": 0.75, "ebisu": 0.75, "shaka": 0.75, "jurojin": 0.747, "seoritsu": 0.749, "daikoku": 0.75, "bishamon": 0.746, "fukujoju": 0.75, "fudo": 0.75, "hotei": 0.75, "fukurokuju": 0.727, "hosho": 0.75, "yakushi": 0.749, "rushana": 0.75, "takamimusubi": 0.75, "shokannon": 0.75, "juichimen": 0.75, "nyoirin": 0.75, "senju": 0.75, "batou": 0.75, "juntei": 0.75, "fukukenjaku": 0.75, "yakuo": 0.75, "jofukyo": 0.75, "myoken": 0.6667, "yoryu": 0.75, "gyoran": 0.75, "shogunjizo": 0.6667, "daigensui": 0.6667, "kamimusubi": 0.75, "umashiashikabi": 0.75, "amenotokotachi": 0.75, "kuninotokotachi": 0.75, "taho": 0.75, "izanagi": 0.75, "hodo": 0.75, "kaifuke": 0.75, "izanami": 0.75, "tenkurai": 0.75, "issaichiin": 0.75, "konohana": 0.75, "iwanaga": 0.75, "toyotamahime": 0.75, "tamayori": 0.75, "kichijoten": 0.75, "sekhmet": 0.75, "beelzebub": 0.75, "leviathan": 0.75, "ryujin": 0.75, "watatsumi": 0.75, "sirius": 0.75, "gabriel": 0.75, "seraphim": 0.75};for(const e of E){if(R[e.id]){e.img=`img/${e.id}_real.webp`;e.ar=R[e.id];e.real=`img/${e.id}_real_l.webp`;e.rar=R[e.id]}else{delete e.img;delete e.real}}})();
;(()=>{for(const i of ["tenjin","kanu","maso","yamatotakeru"]){const e=E.find(x=>x.id===i);if(e&&!e.tags.includes("人神"))e.tags.push("人神")}})();
const byId=Object.fromEntries(E.map(e=>[e.id,e]));

/* ---------- 科学：元素（周期表） ----------
 図鑑データ（E）とは別に管理する一覧データ。FORTUNE_SOURCES の「元素」から読み、件数は自動集計する。
 ELEMENT_DATA：[原子番号, 記号, 名前, 英語名, 種類, 名前の由来, ゆかり] */
const ELEMENT_DATA=[[1,"H","水素","Hydrogen","nm","ギリシャ語で「水を生むもの」","宇宙でいちばん多い元素。恒星を光らせる核融合の燃料"],[2,"He","ヘリウム","Helium","ng","ギリシャ神話の太陽神ヘリオス（太陽の光の観測から見つかった）","地球より先に太陽で見つかった元素"],[3,"Li","リチウム","Lithium","alk","ギリシャ語で「石」",""],[4,"Be","ベリリウム","Beryllium","ae","鉱物の緑柱石（ベリル）","エメラルドやアクアマリンは緑柱石の仲間"],[5,"B","ホウ素","Boron","md","鉱物のホウ砂（ボラックス）",""],[6,"C","炭素","Carbon","nm","ラテン語で「炭」","ダイヤモンドも黒鉛も炭素。すべての生き物の体の骨組み"],[7,"N","窒素","Nitrogen","nm","「硝石を生むもの」（和名は「窒息させる元素」の意味）","空気の約78％をしめる"],[8,"O","酸素","Oxygen","nm","ギリシャ語で「酸を生むもの」","生き物の呼吸に欠かせない"],[9,"F","フッ素","Fluorine","hal","鉱物の蛍石（フローライト）。ラテン語で「流れる」",""],[10,"Ne","ネオン","Neon","ng","ギリシャ語で「新しい」","ネオンサインの赤い光"],[11,"Na","ナトリウム","Sodium","alk","炭酸ソーダの古い名「ナトロン」（英語名は「ソーダ」から）","食塩（塩化ナトリウム）のもと"],[12,"Mg","マグネシウム","Magnesium","ae","ギリシャの地名マグネシア",""],[13,"Al","アルミニウム","Aluminium","pt","ミョウバン（ラテン語でアルメン）",""],[14,"Si","ケイ素","Silicon","md","ラテン語で「火打ち石」","水晶（石英）は酸素とケイ素でできている"],[15,"P","リン","Phosphorus","nm","ギリシャ語で「光を運ぶもの」（暗いところで光る）",""],[16,"S","硫黄","Sulfur","nm","ラテン語の「硫黄」","錬金術の三原質（硫黄・水銀・塩）の一つ。聖書では地獄の火と硫黄"],[17,"Cl","塩素","Chlorine","hal","ギリシャ語で「黄緑色」",""],[18,"Ar","アルゴン","Argon","ng","ギリシャ語で「なまけ者」（ほかの物質と反応しにくい）",""],[19,"K","カリウム","Potassium","alk","アラビア語で「植物の灰」（英語名は「つぼの灰」）",""],[20,"Ca","カルシウム","Calcium","ae","ラテン語で「石灰」","骨や歯、貝がらのもと"],[21,"Sc","スカンジウム","Scandium","tm","スカンジナビア",""],[22,"Ti","チタン","Titanium","tm","ギリシャ神話の巨神族ティタン",""],[23,"V","バナジウム","Vanadium","tm","北欧神話の女神ヴァナディース（フレイヤの別名）",""],[24,"Cr","クロム","Chromium","tm","ギリシャ語で「色」（化合物の色が多彩）","ルビーの赤はクロムの色"],[25,"Mn","マンガン","Manganese","tm","ギリシャの地名マグネシアの黒い鉱物",""],[26,"Fe","鉄","Iron","tm","ラテン語の「鉄」（フェルム）","錬金術では火星と軍神マルスの金属。赤い血の色も鉄"],[27,"Co","コバルト","Cobalt","tm","ドイツの鉱山にすむとされた小鬼コーボルト",""],[28,"Ni","ニッケル","Nickel","tm","ドイツ語の「ニッケルの銅」（ニッケルは鉱山の小鬼）",""],[29,"Cu","銅","Copper","tm","キプロス島（ラテン語でクプルム）","錬金術では金星と女神ウェヌスの金属"],[30,"Zn","亜鉛","Zinc","tm","ドイツ語の「ツィンク」（とがったもの）",""],[31,"Ga","ガリウム","Gallium","pt","フランスの古い名ガリア","手のひらの温度でとける金属"],[32,"Ge","ゲルマニウム","Germanium","md","ドイツの古い名ゲルマニア",""],[33,"As","ヒ素","Arsenic","md","鉱物の雄黄（ギリシャ語でアルセニコン）",""],[34,"Se","セレン","Selenium","nm","ギリシャ神話の月の女神セレネ",""],[35,"Br","臭素","Bromine","hal","ギリシャ語で「悪臭」","常温で液体の、数少ない元素の一つ"],[36,"Kr","クリプトン","Krypton","ng","ギリシャ語で「隠れたもの」",""],[37,"Rb","ルビジウム","Rubidium","alk","ラテン語で「深い赤」（光の線の色）",""],[38,"Sr","ストロンチウム","Strontium","ae","スコットランドの村ストロンチアン","花火の赤い色"],[39,"Y","イットリウム","Yttrium","tm","スウェーデンの村イッテルビー",""],[40,"Zr","ジルコニウム","Zirconium","tm","鉱物のジルコン",""],[41,"Nb","ニオブ","Niobium","tm","ギリシャ神話のニオベ（タンタロスの娘）",""],[42,"Mo","モリブデン","Molybdenum","tm","ギリシャ語で「鉛」",""],[43,"Tc","テクネチウム","Technetium","tm","ギリシャ語で「人工の」","初めて人工的に作られた元素"],[44,"Ru","ルテニウム","Ruthenium","tm","ロシアのラテン語名ルテニア",""],[45,"Rh","ロジウム","Rhodium","tm","ギリシャ語で「バラ色」",""],[46,"Pd","パラジウム","Palladium","tm","小惑星パラス（女神パラス・アテナ）",""],[47,"Ag","銀","Silver","tm","ラテン語の「銀」（アルゲントゥム、輝くもの）","錬金術では月と女神ルナ（ディアナ）の金属。魔除けの銀の伝承"],[48,"Cd","カドミウム","Cadmium","tm","亜鉛の鉱石の古い名カドメイア（英雄カドモス）",""],[49,"In","インジウム","Indium","pt","光の線の藍色（インディゴ）",""],[50,"Sn","スズ","Tin","pt","ラテン語の「スズ」（スタンヌム）","錬金術では木星と神ユピテルの金属"],[51,"Sb","アンチモン","Antimony","md","由来は諸説（記号はラテン語のスティビウム）","古代エジプトでアイシャドーに使われた"],[52,"Te","テルル","Tellurium","md","ラテン語で「大地」（大地の女神テルス）",""],[53,"I","ヨウ素","Iodine","hal","ギリシャ語で「すみれ色」",""],[54,"Xe","キセノン","Xenon","ng","ギリシャ語で「見知らぬもの」",""],[55,"Cs","セシウム","Caesium","alk","ラテン語で「空色」（光の線の色）","原子時計の「1秒」の基準"],[56,"Ba","バリウム","Barium","ae","ギリシャ語で「重い」",""],[57,"La","ランタン","Lanthanum","ln","ギリシャ語で「隠れている」",""],[58,"Ce","セリウム","Cerium","ln","小惑星ケレス（ローマ神話の豊穣の女神ケレス）",""],[59,"Pr","プラセオジム","Praseodymium","ln","ギリシャ語で「緑の双子」",""],[60,"Nd","ネオジム","Neodymium","ln","ギリシャ語で「新しい双子」","強力な磁石の材料"],[61,"Pm","プロメチウム","Promethium","ln","ギリシャ神話のプロメテウス（人間に火を与えた神）",""],[62,"Sm","サマリウム","Samarium","ln","鉱物のサマルスキー石（人名サマルスキー）",""],[63,"Eu","ユウロピウム","Europium","ln","ヨーロッパ",""],[64,"Gd","ガドリニウム","Gadolinium","ln","化学者ガドリン",""],[65,"Tb","テルビウム","Terbium","ln","スウェーデンの村イッテルビー",""],[66,"Dy","ジスプロシウム","Dysprosium","ln","ギリシャ語で「近づきがたい」",""],[67,"Ho","ホルミウム","Holmium","ln","ストックホルムのラテン語名ホルミア",""],[68,"Er","エルビウム","Erbium","ln","スウェーデンの村イッテルビー",""],[69,"Tm","ツリウム","Thulium","ln","伝説の北の果ての地トゥーレ",""],[70,"Yb","イッテルビウム","Ytterbium","ln","スウェーデンの村イッテルビー",""],[71,"Lu","ルテチウム","Lutetium","ln","パリの古い名ルテティア",""],[72,"Hf","ハフニウム","Hafnium","tm","コペンハーゲンのラテン語名ハフニア",""],[73,"Ta","タンタル","Tantalum","tm","ギリシャ神話のタンタロス",""],[74,"W","タングステン","Tungsten","tm","スウェーデン語で「重い石」（記号Wはウォルフラムから）",""],[75,"Re","レニウム","Rhenium","tm","ライン川のラテン語名レヌス",""],[76,"Os","オスミウム","Osmium","tm","ギリシャ語で「におい」","いちばん密度の大きい元素の一つ"],[77,"Ir","イリジウム","Iridium","tm","ギリシャ神話の虹の女神イリス（化合物の色が多彩）",""],[78,"Pt","白金","Platinum","tm","スペイン語で「小さな銀」（プラティナ）",""],[79,"Au","金","Gold","tm","ラテン語の「金」（アウルム、輝く夜明け）","錬金術では太陽の金属。多くの文化で神々と太陽の輝きの象徴"],[80,"Hg","水銀","Mercury","tm","記号はギリシャ語で「液体の銀」。英語名は水星と神メルクリウス","錬金術では水星の金属で、三原質の一つ。常温で液体の金属"],[81,"Tl","タリウム","Thallium","pt","ギリシャ語で「若い緑の芽」（光の線の色）",""],[82,"Pb","鉛","Lead","pt","ラテン語の「鉛」（プルンブム）","錬金術では土星と神サトゥルヌスの金属。金に変えようとされた"],[83,"Bi","ビスマス","Bismuth","pt","ドイツ語（由来は諸説）","虹色の階段状の結晶"],[84,"Po","ポロニウム","Polonium","pt","マリ・キュリーの祖国ポーランド",""],[85,"At","アスタチン","Astatine","hal","ギリシャ語で「不安定な」",""],[86,"Rn","ラドン","Radon","ng","ラジウムから生まれる気体",""],[87,"Fr","フランシウム","Francium","alk","フランス",""],[88,"Ra","ラジウム","Radium","ae","ラテン語で「光線」","キュリー夫妻が発見"],[89,"Ac","アクチニウム","Actinium","an","ギリシャ語で「光線」",""],[90,"Th","トリウム","Thorium","an","北欧神話の雷神トール",""],[91,"Pa","プロトアクチニウム","Protactinium","an","「アクチニウムの前のもの」",""],[92,"U","ウラン","Uranium","an","天王星（ギリシャ神話の天空神ウラノス）",""],[93,"Np","ネプツニウム","Neptunium","an","海王星（ローマ神話の海神ネプトゥヌス）",""],[94,"Pu","プルトニウム","Plutonium","an","冥王星（ローマ神話の冥界の神プルート）",""],[95,"Am","アメリシウム","Americium","an","アメリカ大陸",""],[96,"Cm","キュリウム","Curium","an","キュリー夫妻",""],[97,"Bk","バークリウム","Berkelium","an","アメリカの都市バークレー",""],[98,"Cf","カリホルニウム","Californium","an","アメリカのカリフォルニア",""],[99,"Es","アインスタイニウム","Einsteinium","an","物理学者アインシュタイン",""],[100,"Fm","フェルミウム","Fermium","an","物理学者フェルミ",""],[101,"Md","メンデレビウム","Mendelevium","an","周期表を作ったメンデレーエフ",""],[102,"No","ノーベリウム","Nobelium","an","ノーベル賞のノーベル",""],[103,"Lr","ローレンシウム","Lawrencium","an","物理学者ローレンス",""],[104,"Rf","ラザホージウム","Rutherfordium","tm","物理学者ラザフォード",""],[105,"Db","ドブニウム","Dubnium","tm","ロシアの研究都市ドゥブナ",""],[106,"Sg","シーボーギウム","Seaborgium","tm","化学者シーボーグ",""],[107,"Bh","ボーリウム","Bohrium","tm","物理学者ボーア",""],[108,"Hs","ハッシウム","Hassium","tm","ドイツのヘッセン州のラテン語名ハッシア",""],[109,"Mt","マイトネリウム","Meitnerium","tm","物理学者マイトナー",""],[110,"Ds","ダームスタチウム","Darmstadtium","tm","ドイツの都市ダルムシュタット",""],[111,"Rg","レントゲニウム","Roentgenium","tm","X線を発見したレントゲン",""],[112,"Cn","コペルニシウム","Copernicium","tm","天文学者コペルニクス",""],[113,"Nh","ニホニウム","Nihonium","pt","日本","日本（理化学研究所）で発見された、アジア初の元素"],[114,"Fl","フレロビウム","Flerovium","pt","ロシアのフリョロフ研究所（物理学者フリョロフ）",""],[115,"Mc","モスコビウム","Moscovium","pt","ロシアのモスクワ州",""],[116,"Lv","リバモリウム","Livermorium","pt","アメリカのローレンス・リバモア研究所",""],[117,"Ts","テネシン","Tennessine","hal","アメリカのテネシー州",""],[118,"Og","オガネソン","Oganesson","ng","物理学者オガネシアン",""]];
const ELEMENT_CLASS={alk:["アルカリ金属","#ff7a6b"],ae:["アルカリ土類金属","#ffb35c"],tm:["遷移金属","#e8cf6a"],pt:["典型金属","#9ec3d1"],md:["半金属","#5fd0a8"],nm:["非金属","#6fb2ff"],hal:["ハロゲン","#c6e46a"],ng:["貴ガス","#b894f0"],ln:["ランタノイド","#ff9fd0"],an:["アクチノイド","#d79a7a"]};
const ELEMENT_GAS=new Set([1,2,7,8,9,10,17,18,36,54,86]),ELEMENT_LIQUID=new Set([35,80]);
const ELEMENT_ASTRO={79:"sun",47:"moon",80:"mercury",29:"venus",26:"mars",50:"jupiter",82:"saturn"};
const ELEMENT_PLANET={sun:"太陽",moon:"月",mercury:"水星",venus:"金星",mars:"火星",jupiter:"木星",saturn:"土星"};
const elementPos=z=>{if(z>=57&&z<=71)return [9,z-54];if(z>=89&&z<=103)return [10,z-86];
 const st=[0,2,10,18,36,54,86,118];let p=1;while(z>st[p])p++;const i=z-st[p-1];
 if(p===1)return [1,z===1?1:18];if(p<=3)return [p,i<=2?i:i+10];if(p<=5)return [p,i];return [p,i<=2?i:i-14]};
const elementCatalog=ELEMENT_DATA.map(([z,s,name,en,c,origin,note])=>{const [row,col]=elementPos(z);
 const state=z>=100?"不明":ELEMENT_GAS.has(z)?"気体":ELEMENT_LIQUID.has(z)?"液体":"固体";
 const metal=["alk","ae","tm","pt","ln","an"].includes(c);
 const attr=state==="気体"?"風":state==="液体"?"水":metal?"金":"土";
 return {id:"e"+z,z,s,name,en,c,cls:ELEMENT_CLASS[c][0],color:ELEMENT_CLASS[c][1],origin,note,row,col,state,attr,astro:ELEMENT_ASTRO[z]||""}});
const elementByZ=Object.fromEntries(elementCatalog.map(x=>[x.z,x]));
const elementCard=x=>`<div class="el-card" data-el="${x.z}" tabindex="0" role="button" aria-label="${esc(x.name)}（${x.s}）" style="--ec:${x.color}"><small>${x.z}</small><b>${x.s}</b><span>${esc(x.name)}</span><em>${esc(x.cls)}</em></div>`;
const periodicTable=hit=>{let o="";
 for(const x of elementCatalog)o+=`<div class="el${hit.has(x.z)?"":" dim"}" data-el="${x.z}" tabindex="0" role="button" aria-label="${esc(x.name)}（${x.s}）" style="grid-row:${x.row};grid-column:${x.col};--ec:${x.color}"><small>${x.z}</small><b>${x.s}</b><span>${esc(x.name)}</span></div>`;
 o+=`<div class="el ph" style="grid-row:6;grid-column:3" aria-hidden="true"><span>57–71</span></div><div class="el ph" style="grid-row:7;grid-column:3" aria-hidden="true"><span>89–103</span></div>`;
 const leg=Object.entries(ELEMENT_CLASS).map(([,[n,c]])=>`<span style="--ec:${c}"><i></i>${n}</span>`).join("");
 return `<div class="ptab-wrap"><div class="ptab" role="group" aria-label="元素の周期表">${o}<div class="ptab-info"><div class="ptab-leg">${leg}</div><p class="ptab-note">元素にカーソルを当てる（スマホではタップする）と、くわしい情報が出ます。属性はこの図鑑の分け方（気体は風、液体は水、金属は金、そのほかは土）です。</p></div></div></div>`};
/* 周期表を画面の横幅いっぱい・縦は1画面に収める */
const fitPtab=()=>{const w=document.querySelector(".ptab-wrap"),g=w&&w.querySelector(".ptab");if(!g)return;
 const cw=document.documentElement.clientWidth,pad=cw<700?6:16;w.style.width=(cw-pad*2)+"px";w.style.marginLeft="0";
 const left=w.getBoundingClientRect().left;w.style.marginLeft=(pad-left)+"px";
 const tb=document.querySelector(".tabbar"),top=tb?(parseFloat(getComputedStyle(tb).top)||0)+tb.offsetHeight:0,c=$("count"),ch=c?c.offsetHeight+16:0;
 const cellW=(cw-pad*2)/18,minH=cw<700?cellW*1.15:44;
 const cellH=Math.max(minH,Math.min((innerHeight-top-ch-12)/9.25,cellW*1.05));
 g.style.height=cellH*9.25+"px";g.style.setProperty("--ch",cellH+"px");g.style.setProperty("--cs",Math.min(cellW*.9,cellH*1.2)+"px")};
addEventListener("resize",()=>{clearTimeout(window._pt);window._pt=setTimeout(fitPtab,100)});
const elementTip=x=>{const a=x.astro;
 const rows=[["原子番号",x.z],["種類",x.cls],["常温での状態",x.state],["属性",`<span class="el-at">${x.attr}</span>`],["名前の由来",esc(x.origin)],x.note?["ゆかり",esc(x.note)]:null,a?["占星術上の象徴",esc(ELEMENT_PLANET[a]+"："+(typeof ASTRO!=="undefined"?ASTRO[a]:""))]:null,x.z>=104?["ひとこと","ごく短い時間しか存在せず、性質の多くは予測です"]:null].filter(Boolean);
 return `<div class="el-tip-h" style="--ec:${x.color}"><b>${x.s}</b><div><strong>${esc(x.name)}</strong><small>${esc(x.en)}</small></div></div><dl>${rows.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`};
/* ツールチップ：PCはカーソル・フォーカス、スマホはタップで表示 */
;(()=>{let tip=null,pinned=null;
 const get=()=>{if(!tip){tip=document.createElement("div");tip.id="el-tip";tip.setAttribute("role","tooltip");tip.hidden=true;document.body.appendChild(tip)}return tip};
 const show=el=>{const x=elementByZ[el.dataset.el];if(!x)return;const t=get();t.innerHTML=elementTip(x);t.hidden=false;
  const narrow=innerWidth<700;t.classList.toggle("bottom",narrow);if(narrow){t.style.left=t.style.top="";return}
  const r=el.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight;let left=r.left+r.width/2-w/2,top=r.bottom+8;
  left=Math.max(8,Math.min(left,innerWidth-w-8));if(top+h>innerHeight-8)top=r.top-h-8;t.style.left=left+"px";t.style.top=Math.max(8,top)+"px"};
 const hide=()=>{if(tip&&!pinned)tip.hidden=true};
 document.addEventListener("mouseover",ev=>{const el=ev.target.closest&&ev.target.closest("[data-el]");if(el&&!pinned)show(el)});
 document.addEventListener("mouseout",ev=>{const el=ev.target.closest&&ev.target.closest("[data-el]");if(el&&!(ev.relatedTarget&&el.contains(ev.relatedTarget)))hide()});
 document.addEventListener("focusin",ev=>{const el=ev.target.closest&&ev.target.closest("[data-el]");if(el)show(el)});
 document.addEventListener("focusout",()=>{pinned=null;hide()});
 document.addEventListener("click",ev=>{const el=ev.target.closest&&ev.target.closest("[data-el]");if(el){pinned=pinned===el?null:el;if(pinned)show(el);else hide();return}if(pinned&&!(tip&&tip.contains(ev.target))){pinned=null;hide()}});
 document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&tip){pinned=null;tip.hidden=true}});
 addEventListener("scroll",()=>{if(tip&&!tip.hidden&&!tip.classList.contains("bottom")){pinned=null;tip.hidden=true}},{passive:true});
 addEventListener("hashchange",()=>{pinned=null;if(tip)tip.hidden=true});})();
/* ---------- scenes ---------- */
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const rays=(n,a,b,w,c,op)=>{let s="";for(let i=0;i<n;i++)s+=`<polygon points="0,-${a} ${i%2?w*.6:w},-${b} ${i%2?-w*.6:-w},-${b}" transform="rotate(${i*360/n})" fill="${c}" opacity="${i%2?op*.55:op}"/>`;return s};

const sky=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="560" fill="url(#${id})"/>`;
const halo=(c,o=.3)=>`<g transform="translate(820 250)"><g class="rays">${rays(32,150,560,14,c,o)}</g><circle r="205" fill="${c}" opacity=".12"/><circle r="168" fill="none" stroke="${c}" stroke-width="4" opacity=".7"/></g>`;
const seat=(c1,c2)=>{let p="";for(let i=-4;i<=4;i++)p+=`<path d="M0 0 Q-26 -40 0 -78 Q26 -40 0 0Z" transform="translate(${820+i*30} 500) rotate(${i*11})" fill="${Math.abs(i)%2?c1:c2}" stroke="#fff" stroke-width="2"/>`;return `<ellipse cx="820" cy="506" rx="175" ry="22" fill="${c1}"/>${p}`};
const clouds=(o=.85)=>`<g fill="#fff" opacity="${o}"><ellipse cx="160" cy="530" rx="210" ry="50"/><ellipse cx="430" cy="552" rx="220" ry="42"/><ellipse cx="1090" cy="535" rx="220" ry="52"/><ellipse cx="820" cy="572" rx="260" ry="40"/></g>`;
const sea=(a,b,y=410)=>{let r="";for(let i=0;i<30;i++){const x=rnd()*1200,yy=y+10+rnd()*(540-y);r+=`<path d="M${x|0} ${yy|0} q22 -7 44 0" stroke="#fff" stroke-width="2" fill="none" opacity=".45"/>`}return `<rect y="${y}" width="1200" height="${560-y}" fill="${a}"/><rect y="${y+70}" width="1200" height="${490-y}" fill="${b}" opacity=".6"/>${r}`};
const vaj=(L,c="#f2c14e",k="#b07a22")=>`<g><rect x="-16" y="-46" width="32" height="92" rx="10" fill="${c}" stroke="${k}" stroke-width="3"/>${[-30,0,30].map(y=>`<rect x="-22" y="${y-5}" width="44" height="10" rx="5" fill="${k}"/>`).join("")}${[1,-1].map(s=>`<path d="M-16 ${-46*s} Q-36 ${-100*s} 0 ${-L*s} Q36 ${-100*s} 16 ${-46*s}Z" fill="${c}" stroke="${k}" stroke-width="3"/><line x1="0" y1="${-50*s}" x2="0" y2="${-(L-14)*s}" stroke="${k}" stroke-width="3"/>`).join("")}</g>`;

const lot=(x,y,s=1,c1="#f7b6cf",c2="#fdd7e6")=>`<g transform="translate(${x} ${y}) scale(${s})">${[-3,-2,-1,0,1,2,3].map(i=>`<path d="M0 0 Q-20 -36 0 -70 Q20 -36 0 0Z" transform="rotate(${i*20})" fill="${Math.abs(i)%2?c1:c2}" stroke="#fff" stroke-width="2"/>`).join("")}</g>`;

const flm=(cx,cy,r0,cs)=>{let o="";cs.forEach((c,k)=>{const n=24,lmin=170-k*45,lmax=260-k*50,w=44-k*9;for(let i=0;i<n;i++){const a=i*360/n+k*5,L=lmin+rnd()*(lmax-lmin);o+=`<path d="M${-w} 0 Q${-w*.7} ${-L*.55} ${(rnd()*20-10)|0} ${-L} Q${w*.7} ${-L*.55} ${w} 0Z" transform="translate(${cx} ${cy}) rotate(${a.toFixed(1)}) translate(0 ${-r0})" fill="${c}"/>`}});return o};
const myo=(bg,core,sym,cs=["#9e130b","#e0401a","#ff9a1f","#ffd36b"])=>`<rect width="1200" height="560" fill="${bg}"/>${flm(820,260,120,cs)}${String(sym).trim()?`<circle cx="820" cy="260" r="122" fill="${core}"/>`:`<circle cx="820" cy="260" r="124" fill="${cs[2]}" opacity=".55"/>`}<g transform="translate(820 260)">${sym}</g><path d="M560 560 L600 480 L700 465 L780 490 L880 470 L980 492 L1060 560Z" fill="#2a2222"/>`;
const bell=`<g transform="translate(0 -10)"><path d="M-46 60 Q-50 -10 0 -24 Q50 -10 46 60Z" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/><rect x="-56" y="56" width="112" height="12" rx="6" fill="#b07a22"/><g transform="translate(0 -70) scale(.55)">${vaj(110)}</g></g>`;
const fiveV=`<g>${vaj(110)}${[-1,1].map(s=>`<path d="M${s*16} -46 Q${s*56} -80 ${s*30} -112 M${s*16} 46 Q${s*56} 80 ${s*30} 112" stroke="#b07a22" stroke-width="7" fill="none"/>`).join("")}</g>`;
const tenno=(bg1,bg2,c,sym)=>`${sky("tn"+c.slice(1),bg1,bg2)}${halo(c,.3)}<g transform="translate(820 260)">${sym}</g><path d="M600 560 Q700 470 820 490 Q940 470 1040 560Z" fill="#3a2a2a"/><g transform="translate(820 500)"><ellipse rx="90" ry="26" fill="#5a3a3a"/><circle cx="-60" cy="-10" r="22" fill="#5a3a3a"/><circle cx="-66" cy="-14" r="4" fill="#ffd36b"/></g>`;
const swd=(L=300)=>`<path d="M0 ${-L/2-30} L14 ${-L/2} L14 ${L/2} L-14 ${L/2} L-14 ${-L/2}Z" fill="#eef3fb" stroke="#8fa3c7" stroke-width="4"/><rect x="-48" y="${L/2}" width="96" height="16" rx="8" fill="#f2c14e"/><rect x="-9" y="${L/2+16}" width="18" height="60" rx="4" fill="#5a3a22"/>`;

const wings=(tint,edge)=>{let w="";for(let r=0;r<3;r++)for(let k=0;k<=10;k++){const th=150+k*9,L=300-Math.abs(k-4)*16-r*70,rad=th*Math.PI/180,cx=790+Math.cos(rad)*L/2,cy=250+Math.sin(rad)*L/2;w+=`<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="${(L/2).toFixed(0)}" ry="${18-r*4}" transform="rotate(${th} ${cx.toFixed(0)} ${cy.toFixed(0)})" fill="${r==2?"#fff":tint}" stroke="${edge}" stroke-width="1.5"/>`}return `<g>${w}</g><g transform="translate(1640 0) scale(-1 1)">${w}</g>`};
const angel=(id,a,b,tint,edge,sym,cl=.85)=>`${sky(id,a,b)}<circle cx="820" cy="250" r="150" fill="#fff" opacity=".1"/>${wings(tint,edge)}<g transform="translate(820 260)">${sym}</g>${clouds(cl)}`;

const dark=(id,a,b,glow,sym)=>{let st="";for(let i=0;i<50;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*400)|0}" r="${(rnd()*1.3+.4).toFixed(1)}" fill="#fff" opacity="${(rnd()*.5+.2).toFixed(2)}"/>`;return `${sky(id,a,b)}${st}<circle cx="820" cy="260" r="210" fill="${glow}" opacity=".18"/><circle cx="820" cy="260" r="150" fill="${glow}" opacity=".14"/><g transform="translate(820 260)">${sym}</g><path d="M0 560 L0 490 Q200 450 420 490 Q640 520 860 480 Q1040 450 1200 490 L1200 560Z" fill="#0a0810"/>`};
const bwing=(c)=>{let w="";for(let k=0;k<7;k++){const th=160+k*10,L=220-Math.abs(k-3)*20,rad=th*Math.PI/180,cx=Math.cos(rad)*L/2,cy=Math.sin(rad)*L/2;w+=`<path d="M0 0 L${(Math.cos(rad)*L).toFixed(0)} ${(Math.sin(rad)*L).toFixed(0)} L${(Math.cos(rad+.12)*L*.8).toFixed(0)} ${(Math.sin(rad+.12)*L*.8).toFixed(0)}Z" fill="${c}" stroke="#000" stroke-width="2" opacity=".9"/>`}return `<g transform="translate(-30 -20)">${w}</g><g transform="translate(30 -20) scale(-1 1)">${w}</g>`};

const cosmos=(id,a,b,n=140)=>{let st="";for(let i=0;i<n;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*560)|0}" r="${(rnd()*1.6+.3).toFixed(1)}" fill="#fff" opacity="${(rnd()*.6+.2).toFixed(2)}"/>`;return sky(id,a,b)+st};
const star=(x,y,r,c)=>`<g transform="translate(${x} ${y})"><circle r="${r*5}" fill="${c}" opacity=".12"/><circle r="${r*2.6}" fill="${c}" opacity=".3"/><path d="M0 ${-r*7} L${r*.4} 0 L0 ${r*7} L${-r*.4} 0Z M${-r*7} 0 L0 ${r*.4} L${r*7} 0 L0 ${-r*.4}Z" fill="#fff" opacity=".85"/><circle r="${r}" fill="#fff"/></g>`;
const ground=(c)=>`<path d="M0 560 L0 480 Q200 450 420 480 Q640 510 860 470 Q1040 450 1200 480 L1200 560Z" fill="${c}"/>`;

const washi=(id,a,b)=>`${sky(id,a,b)}<circle cx="1040" cy="110" r="60" fill="#fff6dc" opacity=".9"/><g fill="#fff" opacity=".12"><ellipse cx="300" cy="120" rx="220" ry="30"/><ellipse cx="900" cy="80" rx="180" ry="24"/></g>`;
const ygr=c=>`<path d="M0 560 L0 470 Q300 440 600 470 Q900 500 1200 460 L1200 560Z" fill="${c}"/>`;
const velvet=(id,c)=>{let sp="";for(let i=0;i<24;i++){const x=480+rnd()*700,y=rnd()*480;sp+=`<path d="M${x|0} ${(y-8)|0} L${(x+2)|0} ${y|0} L${x|0} ${(y+8)|0} L${(x-2)|0} ${y|0}Z M${(x-8)|0} ${y|0} L${x|0} ${(y-2)|0} L${(x+8)|0} ${y|0} L${x|0} ${(y+2)|0}Z" fill="#fff" opacity="${(rnd()*.6+.3).toFixed(2)}"/>`}return `<defs><radialGradient id="${id}" cx="68%" cy="45%" r="70%"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#0a0a10"/></radialGradient></defs><rect width="1200" height="560" fill="url(#${id})"/>${sp}<ellipse cx="820" cy="470" rx="260" ry="40" fill="#000" opacity=".35"/>`};
const pointC=(c1,c2,c3)=>`<g><path d="M-70 120 L-70 -60 L0 -170 L70 -60 L70 120Z" fill="${c1}"/><path d="M0 -170 L70 -60 L70 120 L20 140 L20 -40Z" fill="${c2}"/><path d="M-70 -60 L0 -170 L20 -40 L-30 -50Z" fill="${c3}" opacity=".8"/><path d="M-40 -60 L-40 100" stroke="#fff" stroke-width="6" opacity=".5"/></g>`;
const cab=(c1,c2,extra="")=>`<defs><radialGradient id="cb${c1.slice(1)}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient></defs><ellipse rx="150" ry="110" fill="url(#cb${c1.slice(1)})"/>${extra}<ellipse cx="-50" cy="-50" rx="40" ry="18" fill="#fff" opacity=".45" transform="rotate(-25 -50 -50)"/>`;
const numS=(id,a,b,txt,c,size=260,deco="")=>`${sky(id,a,b)}<g transform="translate(820 260)"><circle r="210" fill="none" stroke="${c}" stroke-width="3" opacity=".5"/><circle r="230" fill="none" stroke="${c}" stroke-width="1" opacity=".35" stroke-dasharray="4 8"/>${deco}<text x="0" y="${size*.34}" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="${size}" fill="${c}">${txt}</text></g>`;
const planetS=(id,body)=>`${cosmos(id,"#020210","#0a0a2a",180)}<g transform="translate(820 270)">${body}</g>`;
const pball=(r,c1,c2,id)=>`<defs><radialGradient id="pb${id}" cx="35%" cy="35%" r="75%"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient><clipPath id="pc${id}"><circle r="${r}"/></clipPath></defs><circle r="${r}" fill="url(#pb${id})"/>`;

const bsky=(id,a,b)=>`${sky(id,a,b)}${clouds(.35)}`;
const quad=o=>`<g transform="translate(800 ${o.low?330:340}) scale(${o.low?1:.82})">${o.wing?`<g>${[0,1,2,3,4].map(i=>`<path d="M-10 -50 Q${-80+i*14} ${-250+i*26} ${50+i*36} ${-230+i*32} Q${20+i*12} -110 50 -50Z" fill="${o.wc||"#fff"}" opacity="${(.95-i*.12).toFixed(2)}"/>`).join("")}</g>`:""}<path d="M-140 -10 Q-210 -40 -230 50" stroke="${o.tc||o.c}" stroke-width="${o.tw||16}" fill="none" stroke-linecap="round"/>${[-110,-60,60,110].map(x=>`<rect x="${x-15}" y="10" width="30" height="130" rx="12" fill="${o.c2}"/>`).join("")}<ellipse rx="155" ry="78" fill="${o.c}"/>${o.stripe?[...Array(7)].map((_,i)=>`<path d="M${-110+i*34} -70 Q${-96+i*34} -20 ${-110+i*34} 20" stroke="${o.stripe}" stroke-width="10" fill="none"/>`).join(""):""}${o.scale?[...Array(14)].map((_,i)=>`<path d="M${-120+(i%7)*36} ${-30+Math.floor(i/7)*40} q18 22 36 0" stroke="${o.scale}" stroke-width="4" fill="none"/>`).join(""):""}${o.low?"":`<path d="M100 -30 L170 -160 L230 -130 L160 10Z" fill="${o.c}"/>`}${o.mane?[...Array(6)].map((_,i)=>o.low?`<circle cx="${120+(i%3)*16}" cy="${-90+Math.floor(i/3)*60+(i%3)*10}" r="26" fill="${o.mane}"/>`:`<circle cx="${150+i*10}" cy="${-140+i*24}" r="20" fill="${o.mane}"/>`).join(""):""}<g transform="translate(${o.low?"185 -40":"210 -160"})"><ellipse rx="62" ry="40" fill="${o.c}" transform="rotate(25)"/>${o.horn?`<path d="M-6 -30 L24 -150 L22 -26Z" fill="${o.horn}"/>`:""}${o.trunk?`<path d="M44 20 Q100 60 70 120" stroke="${o.c}" stroke-width="24" fill="none" stroke-linecap="round"/>`:""}<path d="M-20 -30 L-30 -66 L0 -36Z" fill="${o.c}"/><circle cx="12" cy="-8" r="8" fill="#111"/></g></g>`;
const drg=(c1,c2,x=0,y=0,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M520 470 C620 300 700 480 800 340 C880 230 960 380 1050 250" stroke="${c1}" stroke-width="64" fill="none" stroke-linecap="round"/><path d="M520 470 C620 300 700 480 800 340 C880 230 960 380 1050 250" stroke="${c2}" stroke-width="34" fill="none" stroke-dasharray="14 10" opacity=".6"/><g transform="translate(1070 230)"><ellipse rx="74" ry="50" fill="${c1}"/><path d="M-20 -40 L-50 -120 M14 -42 L6 -122" stroke="#f2c14e" stroke-width="10" stroke-linecap="round"/><circle cx="24" cy="-12" r="11" fill="#ffd36b"/><path d="M60 16 Q140 40 180 0 M60 6 Q130 -16 170 -56" stroke="#f4ead8" stroke-width="4" fill="none"/><path d="M40 30 L80 40 L40 46Z" fill="#fff"/></g></g>`;
const bird=(c1,c2,c3,x=860,y=350)=>`<g transform="translate(${x} ${y}) scale(.75)">${[...Array(5)].map((_,i)=>`<path d="M20 40 C${120+i*30} ${80+i*30} ${240+i*20} ${120+i*50} ${300} ${180+i*40}" stroke="${i%2?c2:c3}" stroke-width="${14-i}" fill="none" stroke-linecap="round"/><circle cx="300" cy="${180+i*40}" r="12" fill="${c3}"/>`).join("")}${[...Array(7)].map((_,i)=>`<path d="M0 0 Q${-150+i*20} ${-220+i*10} ${-260+i*45} ${-170+i*30} Q${-120+i*15} -60 0 20Z" fill="${i%2?c1:c2}" opacity=".95"/>`).join("")}<ellipse rx="70" ry="44" fill="${c1}"/><circle cx="-70" cy="-60" r="34" fill="${c1}"/><path d="M-100 -60 L-130 -50 L-100 -46Z" fill="#f2c14e"/><circle cx="-78" cy="-66" r="6" fill="#111"/>${[0,1,2].map(i=>`<path d="M-70 -90 Q${-60+i*14} -140 ${-40+i*16} -130" stroke="${c3}" stroke-width="5" fill="none"/>`).join("")}</g>`;
const temple=(id,a,b)=>`${sky(id,a,b)}<g opacity=".28" fill="#fff8e8"><path d="M500 140 L830 60 L1160 140Z"/><rect x="500" y="140" width="660" height="22"/>${[0,1,2,3,4,5].map(i=>`<rect x="${525+i*122}" y="162" width="44" height="300"/>`).join("")}<rect x="480" y="462" width="700" height="20"/><rect x="460" y="482" width="740" height="20"/></g>`;
const nord=(id,a,b)=>`${sky(id,a,b)}${[...Array(50)].map(()=>`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*300)|0}" r="${(rnd()*1.6+.4).toFixed(1)}" fill="#fff" opacity=".8"/>`).join("")}<path d="M380 160 Q600 40 820 150 T1240 120" stroke="#5af0a0" stroke-width="60" fill="none" opacity=".22"/><path d="M420 210 Q640 110 860 200 T1240 170" stroke="#a07aff" stroke-width="40" fill="none" opacity=".18"/><path d="M0 560 L0 450 L160 360 L300 440 L460 330 L640 450 L800 360 L980 450 L1120 370 L1200 420 L1200 560Z" fill="#141c2a"/><path d="M460 330 L500 360 L470 370Z M800 360 L840 390 L810 395Z" fill="#e8f0fa"/>`;

const torii=(x,y,s,c="#d23a1c")=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-70" y="-10" width="12" height="140" fill="${c}"/><rect x="58" y="-10" width="12" height="140" fill="${c}"/><rect x="-80" y="10" width="160" height="10" fill="${c}"/><path d="M-100 -22 Q0 -36 100 -22 L96 -10 Q0 -22 -96 -10Z" fill="#2a1a1a"/><rect x="-90" y="-14" width="180" height="8" fill="${c}"/></g>`;
const celt=(id,a,b)=>`${sky(id,a,b)}<path d="M0 560 L0 420 Q200 360 420 400 Q700 450 900 380 Q1080 330 1200 380 L1200 560Z" fill="#2a4a2a"/><path d="M0 560 L0 470 Q300 430 600 460 Q900 490 1200 450 L1200 560Z" fill="#1a3a1a"/>${[560,640,720,1000,1080].map((x,i)=>`<rect x="${x}" y="${390-(i%2)*20}" width="26" height="${70+(i%2)*20}" fill="#6a6a6a"/>`).join("")}<g fill="#fff" opacity=".12"><ellipse cx="400" cy="300" rx="400" ry="40"/><ellipse cx="900" cy="240" rx="300" ry="30"/></g>`;
const meso=(id,a,b)=>`${sky(id,a,b)}<rect y="470" width="1200" height="90" fill="#c8a060"/><g fill="#a8804a" opacity=".55"><rect x="560" y="400" width="520" height="70"/><rect x="620" y="340" width="400" height="60"/><rect x="680" y="290" width="280" height="50"/><rect x="740" y="250" width="160" height="40"/></g>`;
const kz=(id,a,b,g,ch)=>`<g data-generic-scene="">${illus(id,a,b,g,ch)}</g>`;/* 絵は heroart.js の illus（カテゴリ・地域ごとの仮イラスト。図形はシンボルの紋章） */
/* 星座の線画（主な星座だけ実際の星の並びを簡略化して描く。座標は 0〜100 の箱。ほかは星の並びを模した抽象図） */
const CONLINES={
 orion_con:{p:[[52,5],[30,15],[72,18],[42,50],[52,48],[62,46],[30,88],[78,85]],l:[[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[5,7]]},
 ursamajor_con:{p:[[78,30],[82,50],[58,58],[52,38],[32,35],[18,38],[4,52]],l:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]},
 ursaminor_con:{p:[[8,48],[25,42],[38,38],[48,45],[52,28],[78,24],[82,50]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]},
 cassiopeia_con:{p:[[5,35],[25,72],[50,40],[75,76],[95,30]],l:[[0,1],[1,2],[2,3],[3,4]]},
 crux_con:{p:[[50,8],[50,92],[14,46],[84,56]],l:[[0,1],[2,3]]},
 cygnus_con:{p:[[50,6],[50,94],[50,46],[14,30],[86,34]],l:[[0,2],[2,1],[3,2],[2,4]]},
 lyra_con:{p:[[50,8],[36,55],[64,50],[70,86],[40,90]],l:[[0,1],[0,2],[1,2],[2,3],[3,4],[4,1]]},
 scorpio:{p:[[22,12],[30,28],[22,40],[45,46],[55,60],[60,72],[66,84],[78,92],[92,84],[97,72]],l:[[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]},
 pegasus_con:{p:[[28,30],[74,28],[78,72],[30,76],[6,12],[96,94]],l:[[0,1],[1,2],[2,3],[3,0],[0,4],[2,5]]},
 gemini:{p:[[30,12],[48,16],[32,42],[35,66],[22,88],[54,42],[56,68],[66,90]],l:[[0,2],[2,3],[3,4],[1,5],[5,6],[6,7],[2,5]]},
 coronaborealis_con:{p:[[8,72],[24,50],[44,36],[64,38],[80,52],[92,74]],l:[[0,1],[1,2],[2,3],[3,4],[4,5]]},
 triangulum_con:{p:[[16,74],[56,8],[86,82]],l:[[0,1],[1,2],[2,0]]},
 leo:{p:[[20,76],[22,58],[28,42],[24,26],[36,12],[48,10],[70,38],[74,56],[94,46]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[2,6],[6,8],[6,7],[7,0],[7,8]]},
 aquila_con:{p:[[50,46],[44,30],[56,62],[18,14],[88,10],[34,92]],l:[[0,1],[0,2],[1,3],[2,4],[2,5]]},
 libra:{p:[[18,52],[48,18],[82,46],[54,78]],l:[[0,1],[1,2],[2,3],[3,0]]},
 sagitta_con:{p:[[8,50],[92,50],[78,34],[78,66]],l:[[0,1],[1,2],[1,3]]},
 corvus_con:{p:[[18,18],[80,24],[74,78],[28,72]],l:[[0,1],[1,2],[2,3],[3,0],[0,2]]}
};
const BIGMOON=new Set(["io_moon","europa_moon","ganymede_moon","callisto_moon","titan_moon","enceladus_moon","mimas_moon","tethys_moon","dione_moon","rhea_moon","iapetus_moon","charon_moon","miranda_moon","ariel_moon","umbriel_moon","titania_moon","oberon_moon","ceres","eris","haumea","makemake"]);
const MOONCOL={io_moon:["#f0d05a","#b0601a"],europa_moon:["#efe8dc","#b09a86"],titan_moon:["#e8a858","#8a5420"],enceladus_moon:["#f6faff","#a6b6cc"],ganymede_moon:["#a8988a","#5e5046"],callisto_moon:["#7a6a5a","#3a3028"],mimas_moon:["#c4c0bc","#6e6a66"],charon_moon:["#a8a4a8","#5a565c"],ceres:["#9a948c","#4c4640"],eris:["#e8e8ee","#9a9aa8"],makemake:["#c88a6a","#7a4630"],haumea:["#eef0f4","#a0a4b0"]};
const PARENTCOL={"火星":["#a8806a","#5a3a2c"],"木星":["#b49a70","#5a4630"],"土星":["#c4b48c","#645a44"],"天王星":["#98c0c8","#46666e"],"海王星":["#8aa0d0","#3a4a78"],"冥王星":["#a8968a","#5a4a42"],"ハウメア":["#dcdee6","#8a8e9c"]};
const zd=(id,ch)=>{
 const e=(typeof byId!=="undefined"&&byId[id])||{tags:[]},T=e.tags||[],hs=[...id].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);let sd=hs%2147483646+1;const Rn=()=>(sd=sd*16807%2147483647)/2147483647,fx=n=>+n.toFixed(1);
 const wm=``;
 /* 衛星・準惑星：球または不整形の天体 */
 if(/_moon$/.test(id)||["ceres","eris","haumea","makemake"].includes(id)){
  const par=(T.map(t=>t.match(/^(.+)の衛星$/)).find(Boolean)||[])[1]||"",pc=PARENTCOL[par]||["#8a8a98","#40404a"],mc=MOONCOL[id]||pc,big=BIGMOON.has(id),u="mb"+id.replace(/[^\w]/g,"");
  let body;
  if(big){const r=id==="haumea"?[170,110]:[142,142],ang=id==="haumea"?-18:0;
   let cr="";for(let i=0;i<(id==="europa_moon"?0:14);i++){const a=Rn()*6.28,d=Math.sqrt(Rn())*r[0]*.82,cx=Math.cos(a)*d,cy=Math.sin(a)*d*(r[1]/r[0]),rr=(id==="mimas_moon"&&i===0)?44:Rn()*14+4;if(id==="mimas_moon"&&i===0){cr+=`<circle cx="-48" cy="-30" r="${rr}" fill="${mc[1]}" opacity=".5"/><circle cx="-48" cy="-30" r="${rr*.2}" fill="${mc[0]}" opacity=".7"/>`;continue}cr+=`<circle cx="${fx(cx)}" cy="${fx(cy)}" r="${fx(rr)}" fill="${mc[1]}" opacity="${fx(Rn()*.25+.2)}"/><circle cx="${fx(cx-rr*.2)}" cy="${fx(cy-rr*.2)}" r="${fx(rr*.8)}" fill="none" stroke="${mc[0]}" stroke-width="1.2" opacity=".4"/>`}
   if(id==="europa_moon")for(let i=0;i<9;i++){const x1=Rn()*260-130,y1=Rn()*260-130;cr+=`<path d="M${fx(x1)} ${fx(y1)}Q${fx(x1+Rn()*90-45)} ${fx(y1+Rn()*90-45)} ${fx(x1+Rn()*160-80)} ${fx(y1+Rn()*160-80)}" stroke="#a05a3a" stroke-width="${fx(Rn()*2+1)}" fill="none" opacity=".55"/>`}
   if(id==="io_moon")for(let i=0;i<7;i++)cr+=`<circle cx="${fx(Rn()*200-100)}" cy="${fx(Rn()*200-100)}" r="${fx(Rn()*10+5)}" fill="#3a2410" opacity=".7"/>`;
   if(id==="titan_moon")cr=`<circle r="${r[0]+14}" fill="${mc[0]}" opacity=".22"/>`;
   body=`<g transform="translate(820 272) rotate(${ang})"><clipPath id="${u}c"><ellipse rx="${r[0]}" ry="${r[1]}"/></clipPath><ellipse rx="${r[0]+26}" ry="${r[1]+26}" fill="${mc[0]}" opacity=".08"/><ellipse rx="${r[0]}" ry="${r[1]}" fill="url(#${u}g)"/><g clip-path="url(#${u}c)">${cr}<ellipse rx="${r[0]}" ry="${r[1]}" fill="url(#${u}s)"/></g></g>`}
  else{const pts=[...Array(11)].map((_,i)=>{const a=i*Math.PI*2/11,rx=(98+Rn()*34)*(1.18),ry=(98+Rn()*34)*.88;return [fx(Math.cos(a)*rx),fx(Math.sin(a)*ry)]});
   body=`<g transform="translate(820 272) rotate(${fx(Rn()*60-30)})"><clipPath id="${u}c"><path d="M${pts.map(p=>p.join(" ")).join("L")}Z" /></clipPath><path d="M${pts.map(p=>p.join(" ")).join("L")}Z" fill="url(#${u}g)" stroke="${mc[0]}" stroke-opacity=".3" stroke-width="2" stroke-linejoin="round"/><g clip-path="url(#${u}c)">${[...Array(10)].map(()=>`<circle cx="${fx(Rn()*220-110)}" cy="${fx(Rn()*160-80)}" r="${fx(Rn()*16+4)}" fill="${mc[1]}" opacity="${fx(Rn()*.3+.2)}"/>`).join("")}<rect x="-170" y="-130" width="340" height="260" fill="url(#${u}s)"/></g></g>`}
  return `<g class="ha">${cosmos("z"+id,"#020414","#0c1230",170)}<defs><radialGradient id="${u}g" cx="38%" cy="34%" r="80%"><stop offset="0" stop-color="${mc[0]}"/><stop offset="1" stop-color="${mc[1]}"/></radialGradient><radialGradient id="${u}s" cx="30%" cy="28%" r="95%"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".78"/></radialGradient></defs>${par&&par!=="ハウメア"?`<circle cx="1180" cy="640" r="300" fill="${pc[0]}" opacity=".28"/><circle cx="1180" cy="640" r="300" fill="none" stroke="${pc[0]}" stroke-width="2" opacity=".35"/>`:""}${wm}${body}</g>`}
 /* 恒星：光の十字と光芒 */
 if(["vega","altair","polaris"].includes(id)){const c={vega:"#cfe0ff",altair:"#f4f6ff",polaris:"#fff0c0"}[id],u="st"+id;
  return `<g class="ha">${cosmos("z"+id,"#020414","#0c1230",190)}<defs><radialGradient id="${u}"><stop offset="0" stop-color="${c}" stop-opacity=".9"/><stop offset=".25" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs>${wm}<circle cx="820" cy="272" r="260" fill="url(#${u})"/><path d="M820 12L832 262L820 532L808 262ZM540 272L820 260L1100 272L820 284Z" fill="${c}" opacity=".55"/><path d="M640 92L826 266L1000 452L814 278ZM1000 92L826 278L640 452L814 266Z" fill="${c}" opacity=".22"/><circle cx="820" cy="272" r="22" fill="#fff"/><circle cx="820" cy="272" r="40" fill="none" stroke="${c}" stroke-width="1.5" opacity=".5"/></g>`}
 /* 星座 */
 const cl=CONLINES[id];let p="",l="";
 if(cl){const sx=360,sy=300,ox=640,oy=122,P=cl.p.map(([x,y])=>[fx(ox+x*sx/100),fx(oy+y*sy/100)]);
  l=cl.l.map(([a,b])=>`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="#c9a85a" stroke-width="2" opacity=".75"/>`).join("");
  p=P.map(([x,y],i)=>star(x,y,i%3?5:7,"#fff6dc")).join("")}
 else{const n=6+(id.length%3),pts=[];for(let i=0;i<n;i++)pts.push([560+i*(560/n)+((i*37)%50),140+((i*71+id.length*13)%220)]);pts.forEach(([x,y],i)=>{p+=star(x,y,6,"#fff6dc");if(i)l+=`<line x1="${pts[i-1][0]}" y1="${pts[i-1][1]}" x2="${x}" y2="${y}" stroke="#c9a85a" stroke-width="2" opacity=".7"/>`})}
 return `<g class="ha">${cosmos("z"+id,"#020414","#141a3a",200)}<circle cx="820" cy="280" r="230" fill="none" stroke="#c9a85a" stroke-width="2" opacity=".5"/><circle cx="820" cy="280" r="250" fill="none" stroke="#c9a85a" stroke-width="1" opacity=".35" stroke-dasharray="2 10"/>${l}${p}</g>`};
const gm=(id,c1,c2,sh)=>`${velvet("gm"+id,c1)}<g transform="translate(820 280)">${sh==="cab"?cab(c1,c2,`<ellipse cx="20" cy="20" rx="110" ry="70" fill="${c2}" opacity=".25"/>`):`<polygon points="0,-150 110,-60 80,120 -80,120 -110,-60" fill="${c1}"/><polygon points="0,-150 110,-60 0,-20" fill="${c2}" opacity=".9"/><polygon points="0,-150 -110,-60 0,-20" fill="${c2}" opacity=".55"/><polygon points="-110,-60 0,-20 -80,120" fill="${c1}" opacity=".8"/><polygon points="110,-60 0,-20 80,120" fill="${c2}" opacity=".4"/><polygon points="0,-20 80,120 -80,120" fill="${c2}" opacity=".3"/><path d="M-40 -100 L-20 -70" stroke="#fff" stroke-width="8" opacity=".7" stroke-linecap="round"/>`}</g>`;
const SC={bishaja:()=>kz("bishaja","#0c0a08","#3a2c1c","#f8ecd8","闍"),
manzenshahatsu:()=>kz("manzenshahatsu","#0c0a08","#3a2c1c","#f8ecd8","満"),
manibadara:()=>kz("manibadara","#0c0a08","#3a2c1c","#f8ecd8","尼"),
ihatsura:()=>kz("ihatsura","#0c0a08","#3a2c1c","#f8ecd8","鉢"),
datsueba:()=>kz("datsueba","#0c0a08","#3a2c1c","#f8ecd8","衣"),
umihebi_shinshi:()=>kz("umihebi_shinshi","#0a0c08","#2c3a1c","#f0f4d8","蛇"),
shirasagi_shinshi:()=>kz("shirasagi_shinshi","#0a0c08","#2c3a1c","#f0f4d8","鷺"),
inu_shinshi:()=>kz("inu_shinshi","#0a0c08","#2c3a1c","#f0f4d8","犬"),
kuma_shinshi:()=>kz("kuma_shinshi","#0a0c08","#2c3a1c","#f0f4d8","熊"),
taka_shinshi:()=>kz("taka_shinshi","#0a0c08","#2c3a1c","#f0f4d8","鷹"),
kawasemi_shinshi:()=>kz("kawasemi_shinshi","#0a0c08","#2c3a1c","#f0f4d8","翠"),
koi_shinshi:()=>kz("koi_shinshi","#0a0c08","#2c3a1c","#f0f4d8","鯉"),
tanuki_shinshi:()=>kz("tanuki_shinshi","#0a0c08","#2c3a1c","#f0f4d8","狸"),
kiji_shinshi:()=>kz("kiji_shinshi","#0a0c08","#2c3a1c","#f0f4d8","雉"),
fukuro_shinshi:()=>kz("fukuro_shinshi","#0a0c08","#2c3a1c","#f0f4d8","梟"),
namazu_shinshi:()=>kz("namazu_shinshi","#0a0c08","#2c3a1c","#f0f4d8","鯰"),
seraphiel:()=>kz("seraphiel","#0a0a14","#2a2a4a","#f0f0ff","熾"),
kerubiel:()=>kz("kerubiel","#0a0a14","#2a2a4a","#f0f0ff","智"),
ophanniel:()=>kz("ophanniel","#0a0a14","#2a2a4a","#f0f0ff","月"),
radweriel:()=>kz("radweriel","#0a0a14","#2a2a4a","#f0f0ff","記"),
sopheriel_life:()=>kz("sopheriel_life","#0a0a14","#2a2a4a","#f0f0ff","命"),
sopheriel_death:()=>kz("sopheriel_death","#0a0a14","#2a2a4a","#f0f0ff","終"),
matariel:()=>kz("matariel","#0a0a14","#2a2a4a","#f0f0ff","雨"),
lailah:()=>kz("lailah","#0a0a14","#2a2a4a","#f0f0ff","夜"),
armaros:()=>kz("armaros","#060406","#2a1a2a","#e8d0e8","解"),
kokabiel:()=>kz("kokabiel","#060406","#2a1a2a","#e8d0e8","星"),
ezeqeel:()=>kz("ezeqeel","#060406","#2a1a2a","#e8d0e8","雲"),
araqiel:()=>kz("araqiel","#060406","#2a1a2a","#e8d0e8","地"),
shamsiel:()=>kz("shamsiel","#060406","#2a1a2a","#e8d0e8","陽"),
yeqon:()=>kz("yeqon","#060406","#2a1a2a","#e8d0e8","誘"),
asbeel:()=>kz("asbeel","#060406","#2a1a2a","#e8d0e8","惑"),
gadreel:()=>kz("gadreel","#060406","#2a1a2a","#e8d0e8","剣"),
kasdeya:()=>kz("kasdeya","#060406","#2a1a2a","#e8d0e8","祓"),
amefurionna:()=>kz("amefurionna","#060a0a","#1a2a2a","#e0ece8","雨"),
onmoraki:()=>kz("onmoraki","#060a0a","#1a2a2a","#e0ece8","陰"),
ouni:()=>kz("ouni","#060a0a","#1a2a2a","#e0ece8","苧"),
ohaguro_bettari:()=>kz("ohaguro_bettari","#060a0a","#1a2a2a","#e0ece8","歯"),
kosenjobi:()=>kz("kosenjobi","#060a0a","#1a2a2a","#e0ece8","戦"),
gotokuneko:()=>kz("gotokuneko","#060a0a","#1a2a2a","#e0ece8","猫"),
shokera:()=>kz("shokera","#060a0a","#1a2a2a","#e0ece8","螻"),
takaonna:()=>kz("takaonna","#060a0a","#1a2a2a","#e0ece8","高"),
dorotabo:()=>kz("dorotabo","#060a0a","#1a2a2a","#e0ece8","田"),
kazenbo:()=>kz("kazenbo","#060a0a","#1a2a2a","#e0ece8","焔"),
yamaoroshi:()=>kz("yamaoroshi","#060a0a","#1a2a2a","#e0ece8","颪"),
abumiguchi:()=>kz("abumiguchi","#060a0a","#1a2a2a","#e0ece8","鐙"),
ozato:()=>kz("ozato","#060a0a","#1a2a2a","#e0ece8","座"),
kotofurunushi:()=>kz("kotofurunushi","#060a0a","#1a2a2a","#e0ece8","琴"),
chirizukakaio:()=>kz("chirizukakaio","#060a0a","#1a2a2a","#e0ece8","塵"),
kameosa:()=>kz("kameosa","#060a0a","#1a2a2a","#e0ece8","瓶"),
hahakigami:()=>kz("hahakigami","#060a0a","#1a2a2a","#e0ece8","箒"),
honekarakasa:()=>kz("honekarakasa","#060a0a","#1a2a2a","#e0ece8","傘"),
yarikecho:()=>kz("yarikecho","#060a0a","#1a2a2a","#e0ece8","槍"),
boroboroton:()=>kz("boroboroton","#060a0a","#1a2a2a","#e0ece8","布"),
dorou:()=>kz("dorou","#0c0a08","#3a2c1c","#f8ecd8","螻"),
kingen:()=>kz("kingen","#0c0a08","#3a2c1c","#f8ecd8","蜂"),
bin:()=>kz("bin","#0c0a08","#3a2c1c","#f8ecd8","鴖"),
hii:()=>kz("hii","#0c0a08","#3a2c1c","#f8ecd8","遺"),
shuen:()=>kz("shuen","#0c0a08","#3a2c1c","#f8ecd8","厭"),
haku:()=>kz("haku","#0c0a08","#3a2c1c","#f8ecd8","駮"),
seisei:()=>kz("seisei","#0c0a08","#3a2c1c","#f8ecd8","狌"),
riku:()=>kz("riku","#0c0a08","#3a2c1c","#f8ecd8","鯥"),
hakui:()=>kz("hakui","#0c0a08","#3a2c1c","#f8ecd8","訑"),
kankan:()=>kz("kankan","#0c0a08","#3a2c1c","#f8ecd8","灌"),
senki:()=>kz("senki","#0c0a08","#3a2c1c","#f8ecd8","亀"),
choyu:()=>kz("choyu","#0c0a08","#3a2c1c","#f8ecd8","右"),
shu_sankaikyo:()=>kz("shu_sankaikyo","#0c0a08","#3a2c1c","#f8ecd8","鴸"),
kokou:()=>kz("kokou","#0c0a08","#3a2c1c","#f8ecd8","蛟"),
amphitrite:()=>kz("amphitrite","#0c0a08","#3a2c1c","#f8ecd8","潮"),
galatea:()=>kz("galatea","#0c0a08","#3a2c1c","#f8ecd8","泡"),
psamathe:()=>kz("psamathe","#0c0a08","#3a2c1c","#f8ecd8","砂"),
moros:()=>kz("moros","#0c0a08","#3a2c1c","#f8ecd8","定"),
minos:()=>kz("minos","#0c0a08","#3a2c1c","#f8ecd8","裁"),
rhadamanthys:()=>kz("rhadamanthys","#0c0a08","#3a2c1c","#f8ecd8","正"),
clotho:()=>kz("clotho","#0c0a08","#3a2c1c","#f8ecd8","紡"),
lachesis:()=>kz("lachesis","#0c0a08","#3a2c1c","#f8ecd8","測"),
atropos:()=>kz("atropos","#0c0a08","#3a2c1c","#f8ecd8","断"),
adrasteia:()=>kz("adrasteia","#0c0a08","#3a2c1c","#f8ecd8","避"),
phanes:()=>kz("phanes","#0c0a08","#3a2c1c","#f8ecd8","卵"),
garm:()=>kz("garm","#0c0a08","#3a2c1c","#f8ecd8","吠"),
modgud:()=>kz("modgud","#0c0a08","#3a2c1c","#f8ecd8","橋"),
nidhogg:()=>kz("nidhogg","#0c0a08","#3a2c1c","#f8ecd8","竜"),
urd:()=>kz("urd","#0c0a08","#3a2c1c","#f8ecd8","過"),
verdandi:()=>kz("verdandi","#0c0a08","#3a2c1c","#f8ecd8","今"),
skuld:()=>kz("skuld","#0c0a08","#3a2c1c","#f8ecd8","未"),
nun:()=>kz("nun","#0c0a08","#3a2c1c","#f8ecd8","水"),
shai:()=>kz("shai","#0c0a08","#3a2c1c","#f8ecd8","命"),
apsu:()=>kz("apsu","#0c0a08","#3a2c1c","#f8ecd8","淡"),
anshar:()=>kz("anshar","#0c0a08","#3a2c1c","#f8ecd8","天"),
kishar:()=>kz("kishar","#0c0a08","#3a2c1c","#f8ecd8","地"),
prajapati:()=>kz("prajapati","#0c0a08","#3a2c1c","#f8ecd8","生"),
hiranyagarbha:()=>kz("hiranyagarbha","#0c0a08","#3a2c1c","#f8ecd8","胎"),
adiparashakti:()=>kz("adiparashakti","#0c0a08","#3a2c1c","#f8ecd8","力"),
houji:()=>kz("houji","#0c0a08","#3a2c1c","#f8ecd8","稷"),
soketsu:()=>kz("soketsu","#0c0a08","#3a2c1c","#f8ecd8","字"),
aine:()=>kz("aine","#0c0a08","#3a2c1c","#f8ecd8","夏"),
cailleach:()=>kz("cailleach","#0c0a08","#3a2c1c","#f8ecd8","冬"),
ladyofthelake:()=>kz("ladyofthelake","#0c0a08","#3a2c1c","#f8ecd8","湖"),
zurvan:()=>kz("zurvan","#0c0a08","#3a2c1c","#f8ecd8","時"),
ausrine:()=>kz("ausrine","#0c0a08","#3a2c1c","#f8ecd8","暁"),
gabija:()=>kz("gabija","#0c0a08","#3a2c1c","#f8ecd8","炉"),
tinia:()=>kz("tinia","#0c0a08","#3a2c1c","#f8ecd8","雷"),
uni:()=>kz("uni","#0c0a08","#3a2c1c","#f8ecd8","后"),
menrva:()=>kz("menrva","#0c0a08","#3a2c1c","#f8ecd8","智"),
turan:()=>kz("turan","#0c0a08","#3a2c1c","#f8ecd8","愛"),
nortia:()=>kz("nortia","#0c0a08","#3a2c1c","#f8ecd8","釘"),
selvans:()=>kz("selvans","#0c0a08","#3a2c1c","#f8ecd8","森"),
sethlans:()=>kz("sethlans","#0c0a08","#3a2c1c","#f8ecd8","鍛"),
mielikki:()=>kz("mielikki","#0c0a08","#3a2c1c","#f8ecd8","狩"),
babayaga:()=>kz("babayaga","#0c0a08","#3a2c1c","#f8ecd8","臼"),
koschei:()=>kz("koschei","#0c0a08","#3a2c1c","#f8ecd8","針"),
sirin:()=>kz("sirin","#0c0a08","#3a2c1c","#f8ecd8","歌"),
gamayun:()=>kz("gamayun","#0c0a08","#3a2c1c","#f8ecd8","予"),
aganju:()=>kz("aganju","#0c0a08","#3a2c1c","#f8ecd8","山"),
mictlantecuhtli:()=>kz("mictlantecuhtli","#0c0a08","#3a2c1c","#f8ecd8","冥"),
hunkame:()=>kz("hunkame","#0c0a08","#3a2c1c","#f8ecd8","一"),
vucubkame:()=>kz("vucubkame","#0c0a08","#3a2c1c","#f8ecd8","七"),
pachacamac:()=>kz("pachacamac","#0c0a08","#3a2c1c","#f8ecd8","地"),
hinenuitepo:()=>kz("hinenuitepo","#0c0a08","#3a2c1c","#f8ecd8","夜"),
raven:()=>kz("raven","#0c0a08","#3a2c1c","#f8ecd8","烏"),
glooscap:()=>kz("glooscap","#0c0a08","#3a2c1c","#f8ecd8","英"),
roppodan:()=>kz("roppodan","#100a04","#4a3418","#ffe8c0","六"),
shumiso:()=>kz("shumiso","#04101a","#1a3a5a","#d8ecff","相"),
daishumi:()=>kz("daishumi","#04101a","#1a3a5a","#d8ecff","須"),
shumiko:()=>kz("shumiko","#04101a","#1a3a5a","#d8ecff","弥"),
myoonbutsu:()=>kz("myoonbutsu","#04101a","#1a3a5a","#d8ecff","音"),
myomonko:()=>kz("myomonko","#140804","#5a2a1a","#ffe0c8","聞"),
daienken:()=>kz("daienken","#140804","#5a2a1a","#ffe0c8","焔"),
shumito:()=>kz("shumito","#140804","#5a2a1a","#ffe0c8","燈"),
muryoshojin:()=>kz("muryoshojin","#140804","#5a2a1a","#ffe0c8","進"),
muryoso:()=>kz("muryoso","#120a04","#5a3a1a","#ffe8c0","量"),
muryodo:()=>kz("muryodo","#120a04","#5a3a1a","#ffe8c0","幢"),
daikobutsu:()=>kz("daikobutsu","#120a04","#5a3a1a","#ffe8c0","大"),
daimyobutsu:()=>kz("daimyobutsu","#120a04","#5a3a1a","#ffe8c0","明"),
jokobutsu:()=>kz("jokobutsu","#120a04","#5a3a1a","#ffe8c0","浄"),
enken:()=>kz("enken","#06080c","#2a3040","#e0e8f4","肩"),
saishoon:()=>kz("saishoon","#06080c","#2a3040","#e0e8f4","勝"),
nanso:()=>kz("nanso","#06080c","#2a3040","#e0e8f4","沮"),
nissho:()=>kz("nissho","#06080c","#2a3040","#e0e8f4","日"),
momyo:()=>kz("momyo","#06080c","#2a3040","#e0e8f4","網"),
shishibutsu:()=>kz("shishibutsu","#0a0806","#3a3020","#f0e4cc","獅"),
myomon:()=>kz("myomon","#0a0806","#3a3020","#f0e4cc","名"),
myoko:()=>kz("myoko","#0a0806","#3a3020","#f0e4cc","光"),
datsuma:()=>kz("datsuma","#0a0806","#3a3020","#f0e4cc","達"),
hodobutsu:()=>kz("hodobutsu","#0a0806","#3a3020","#f0e4cc","法"),
jiho:()=>kz("jiho","#0a0806","#3a3020","#f0e4cc","持"),
bonnon:()=>kz("bonnon","#0a0814","#3a3060","#ece4ff","梵"),
shukuo:()=>kz("shukuo","#0a0814","#3a3060","#ece4ff","宿"),
kojo:()=>kz("kojo","#0a0814","#3a3060","#ece4ff","香"),
kokobutsu:()=>kz("kokobutsu","#0a0814","#3a3060","#ece4ff","薫"),
zasshiki:()=>kz("zasshiki","#0a0814","#3a3060","#ece4ff","彩"),
sharajuo:()=>kz("sharajuo","#0a0814","#3a3060","#ece4ff","樹"),
hoketoku:()=>kz("hoketoku","#0a0814","#3a3060","#ece4ff","華"),
kenissaigi:()=>kz("kenissaigi","#0a0814","#3a3060","#ece4ff","見"),
nyoshumisen:()=>kz("nyoshumisen","#0a0814","#3a3060","#ece4ff","山"),
zenmyosho:()=>kz("zenmyosho","#020c14","#1a3a5a","#c0e8ff","善"),
hogatchigon:()=>kz("hogatchigon","#020c14","#1a3a5a","#c0e8ff","月"),
konjikihoko:()=>kz("konjikihoko","#020c14","#1a3a5a","#c0e8ff","金"),
muusaisho:()=>kz("muusaisho","#020c14","#1a3a5a","#c0e8ff","憂"),
hokairaion:()=>kz("hokairaion","#020c14","#1a3a5a","#c0e8ff","雷"),
hokaishoe:()=>kz("hokaishoe","#020c14","#1a3a5a","#c0e8ff","遊"),
nichigatsutomyo:()=>kz("nichigatsutomyo","#0c0a08","#3a2c1c","#f8ecd8","明"),
kekonyorai:()=>kz("kekonyorai","#0c0a08","#3a2c1c","#f8ecd8","華"),
komyonyorai:()=>kz("komyonyorai","#0c0a08","#3a2c1c","#f8ecd8","光"),
myosonyorai:()=>kz("myosonyorai","#0c0a08","#3a2c1c","#f8ecd8","相"),
enbunadaikonko:()=>kz("enbunadaikonko","#0c0a08","#3a2c1c","#f8ecd8","金"),
tamarabasendanko:()=>kz("tamarabasendanko","#0c0a08","#3a2c1c","#f8ecd8","香"),
kesokuangyo:()=>kz("kesokuangyo","#0c0a08","#3a2c1c","#f8ecd8","足"),
homyonyorai:()=>kz("homyonyorai","#0c0a08","#3a2c1c","#f8ecd8","法"),
fumyonyorai:()=>kz("fumyonyorai","#0c0a08","#3a2c1c","#f8ecd8","普"),
sankaienyorai:()=>kz("sankaienyorai","#0c0a08","#3a2c1c","#f8ecd8","海"),
toshippokenyorai:()=>kz("toshippokenyorai","#0c0a08","#3a2c1c","#f8ecd8","蹈"),
hosonyorai:()=>kz("hosonyorai","#0c0a08","#3a2c1c","#f8ecd8","宝"),
tennonyorai:()=>kz("tennonyorai","#0c0a08","#3a2c1c","#f8ecd8","天"),
issaishujokiken:()=>kz("issaishujokiken","#0c0a08","#3a2c1c","#f8ecd8","喜"),
gusokusenmanko:()=>kz("gusokusenmanko","#0c0a08","#3a2c1c","#f8ecd8","光"),
daitsuchisho:()=>kz("daitsuchisho","#0c0a08","#3a2c1c","#f8ecd8","通"),
ionno:()=>kz("ionno","#0c0a08","#3a2c1c","#f8ecd8","威"),
nichigatsujomyotoku:()=>kz("nichigatsujomyotoku","#0c0a08","#3a2c1c","#f8ecd8","浄"),
jokeshukuochi:()=>kz("jokeshukuochi","#0c0a08","#3a2c1c","#f8ecd8","華"),
unraionshukuoke:()=>kz("unraionshukuoke","#0c0a08","#3a2c1c","#f8ecd8","雲"),
sejizaio:()=>kz("sejizaio","#0c0a08","#3a2c1c","#f8ecd8","師"),
gonyorai:()=>kz("gonyorai","#0a0c10","#2a3a4a","#e8eef8","五"),
myoshikishin:()=>kz("myoshikishin","#0a0c10","#2a3a4a","#e8eef8","妙"),
kobakushin:()=>kz("kobakushin","#0a0c10","#2a3a4a","#e8eef8","博"),
rifui:()=>kz("rifui","#0a0c10","#2a3a4a","#e8eef8","畏"),
zenkojinyorai:()=>kz("zenkojinyorai","#100a04","#4a3418","#ffe8c0","光"),
nehanbutsu:()=>kz("nehanbutsu","#0a0810","#2a2440","#e8e0f8","寝"),
kongoman:()=>kz("kongoman","#0c0a08","#3a2c1c","#f8ecd8","鬘"),
jogyo:()=>kz("jogyo","#0c0a08","#3a2c1c","#f8ecd8","上"),
muhengyo:()=>kz("muhengyo","#0c0a08","#3a2c1c","#f8ecd8","辺"),
jogyo2:()=>kz("jogyo2","#04101a","#1a4a6a","#d8f0ff","浄"),
anryugyo:()=>kz("anryugyo","#0c0a08","#3a2c1c","#f8ecd8","立"),
myoon:()=>kz("myoon","#0c0a08","#3a2c1c","#f8ecd8","音"),
mujini:()=>kz("mujini","#0c0a08","#3a2c1c","#f8ecd8","尽"),
batsudabara:()=>kz("batsudabara","#04101a","#1a4a5a","#d8f4ff","浴"),
kongozo:()=>kz("kongozo","#0c0a08","#3a2c1c","#f8ecd8","蔵"),
hachidaibosatsu:()=>kz("hachidaibosatsu","#0c0a08","#3a2c1c","#f8ecd8","八"),
unchukuyo:()=>kz("unchukuyo","#0c0a08","#3a2c1c","#f8ecd8","雲"),
yokihi:()=>kz("yokihi","#0c0a08","#3a2c1c","#f8ecd8","妃"),
zenzai:()=>kz("zenzai","#100c08","#4a3a2a","#fff4e0","財"),
monjuhenge:()=>kz("monjuhenge","#0c0a08","#3a2c1c","#f8ecd8","文"),
ichijimonju:()=>kz("ichijimonju","#0c0a08","#3a2c1c","#f8ecd8","一"),
gojimonju:()=>kz("gojimonju","#0c0a08","#3a2c1c","#f8ecd8","五"),
rokujimonju:()=>kz("rokujimonju","#0c0a08","#3a2c1c","#f8ecd8","六"),
hachijimonju:()=>kz("hachijimonju","#0c0a08","#3a2c1c","#f8ecd8","八"),
daiba:()=>kz("daiba","#0c0a08","#3a2c1c","#f8ecd8","提"),
mujaku:()=>kz("mujaku","#0c0a08","#3a2c1c","#f8ecd8","著"),
seshin:()=>kz("seshin","#0c0a08","#3a2c1c","#f8ecd8","親"),
ekodoji:()=>kz("ekodoji","#100c08","#4a3a2a","#fff4e0","慧"),
ekidoji:()=>kz("ekidoji","#100c08","#4a3a2a","#fff4e0","喜"),
anokutatsudoji:()=>kz("anokutatsudoji","#100c08","#4a3a2a","#fff4e0","耨"),
shitokudoji:()=>kz("shitokudoji","#100c08","#4a3a2a","#fff4e0","指"),
ugubagadoji:()=>kz("ugubagadoji","#100c08","#4a3a2a","#fff4e0","烏"),
shojobiku:()=>kz("shojobiku","#100c08","#4a3a2a","#fff4e0","浄"),
fukujuso:()=>kz("fukujuso","#0c0a08","#3a2028","#fbe8ee","福"),
momo:()=>kz("momo","#0c0a08","#3a2028","#fbe8ee","桃"),
kobushi:()=>kz("kobushi","#0c0a08","#3a2028","#fbe8ee","辛"),
mokurenka:()=>kz("mokurenka","#0c0a08","#3a2028","#fbe8ee","蓮"),
jinchoge:()=>kz("jinchoge","#0c0a08","#3a2028","#fbe8ee","沈"),
tanpopo:()=>kz("tanpopo","#0c0a08","#3a2028","#fbe8ee","蒲"),
yamabuki:()=>kz("yamabuki","#0c0a08","#3a2028","#fbe8ee","吹"),
sazanka:()=>kz("sazanka","#0c0a08","#3a2028","#fbe8ee","茶"),
hagi:()=>kz("hagi","#0c0a08","#3a2028","#fbe8ee","萩"),
ominaeshi:()=>kz("ominaeshi","#0c0a08","#3a2028","#fbe8ee","女"),
fujibakama:()=>kz("fujibakama","#0c0a08","#3a2028","#fbe8ee","袴"),
kuzu:()=>kz("kuzu","#0c0a08","#3a2028","#fbe8ee","葛"),
susuki:()=>kz("susuki","#0c0a08","#3a2028","#fbe8ee","薄"),
kakitsubata:()=>kz("kakitsubata","#0c0a08","#3a2028","#fbe8ee","杜"),
kuchinashi:()=>kz("kuchinashi","#0c0a08","#3a2028","#fbe8ee","梔"),
asagao:()=>kz("asagao","#0c0a08","#3a2028","#fbe8ee","朝"),
hozuki:()=>kz("hozuki","#0c0a08","#3a2028","#fbe8ee","灯"),
mandarage:()=>kz("mandarage","#0c0a08","#3a2028","#fbe8ee","曼"),
bodaiju:()=>kz("bodaiju","#0c0a08","#3a2028","#fbe8ee","菩"),
shakuyaku:()=>kz("shakuyaku","#0c0a08","#3a2028","#fbe8ee","芍"),
tulip:()=>kz("tulip","#0c0a08","#3a2028","#fbe8ee","鬱"),
carnation:()=>kz("carnation","#0c0a08","#3a2028","#fbe8ee","母"),
cosmos:()=>kz("cosmos","#0c0a08","#3a2028","#fbe8ee","秋"),
dahlia:()=>kz("dahlia","#0c0a08","#3a2028","#fbe8ee","麗"),
irisflower:()=>kz("irisflower","#0c0a08","#3a2028","#fbe8ee","虹"),
poppy:()=>kz("poppy","#0c0a08","#3a2028","#fbe8ee","虞"),
wasurenagusa:()=>kz("wasurenagusa","#0c0a08","#3a2028","#fbe8ee","勿"),
kochoran:()=>kz("kochoran","#0c0a08","#3a2028","#fbe8ee","蝶"),
jasmine:()=>kz("jasmine","#0c0a08","#3a2028","#fbe8ee","茉"),
gekkabijin:()=>kz("gekkabijin","#0c0a08","#3a2028","#fbe8ee","月"),
olive:()=>kz("olive","#0c0a08","#3a2028","#fbe8ee","橄"),
gekkeiju:()=>kz("gekkeiju","#0c0a08","#3a2028","#fbe8ee","桂"),
mimosa:()=>kz("mimosa","#0c0a08","#3a2028","#fbe8ee","黄"),
chamomile:()=>kz("chamomile","#0c0a08","#3a2028","#fbe8ee","和"),
rosemary:()=>kz("rosemary","#0c0a08","#3a2028","#fbe8ee","憶"),
suzuran:()=>kz("suzuran","#0c0a08","#3a2028","#fbe8ee","鈴"),
amazonite:()=>kz("amazonite","#0a0a0c","#2a2a3a","#e0e8f0","河"),
apatite:()=>kz("apatite","#0a0a0c","#2a2a3a","#e0e8f0","燐"),
kyanite:()=>kz("kyanite","#0a0a0c","#2a2a3a","#e0e8f0","藍"),
prehnite:()=>kz("prehnite","#0a0a0c","#2a2a3a","#e0e8f0","葡"),
sodalite:()=>kz("sodalite","#0a0a0c","#2a2a3a","#e0e8f0","ソ"),
tanzanite:()=>kz("tanzanite","#0a0a0c","#2a2a3a","#e0e8f0","紫"),
spinel:()=>kz("spinel","#0a0a0c","#2a2a3a","#e0e8f0","晶"),
zircon:()=>kz("zircon","#0a0a0c","#2a2a3a","#e0e8f0","鋯"),
rhodonite:()=>kz("rhodonite","#0a0a0c","#2a2a3a","#e0e8f0","薔"),
mossagate:()=>kz("mossagate","#0a0a0c","#2a2a3a","#e0e8f0","苔"),
jasper:()=>kz("jasper","#0a0a0c","#2a2a3a","#e0e8f0","碧"),
smokyquartz:()=>kz("smokyquartz","#0a0a0c","#2a2a3a","#e0e8f0","煙"),
lepidolite:()=>kz("lepidolite","#0a0a0c","#2a2a3a","#e0e8f0","鱗"),
apophyllite:()=>kz("apophyllite","#0a0a0c","#2a2a3a","#e0e8f0","魚"),
ammolite:()=>kz("ammolite","#0a0a0c","#2a2a3a","#e0e8f0","螺"),
shungite:()=>kz("shungite","#0a0a0c","#2a2a3a","#e0e8f0","炭"),
unakite:()=>kz("unakite","#0a0a0c","#2a2a3a","#e0e8f0","緑"),
rubyzoisite:()=>kz("rubyzoisite","#0a0a0c","#2a2a3a","#e0e8f0","紅"),
deneb:()=>kz("deneb","#020210","#0a0a3a","#e8f0ff","尾"),
hokuto:()=>kz("hokuto","#020210","#0a0a3a","#e8f0ff","斗"),
betelgeuse:()=>kz("betelgeuse","#020210","#0a0a3a","#e8f0ff","赤"),
rigel:()=>kz("rigel","#020210","#0a0a3a","#e8f0ff","白"),
antares:()=>kz("antares","#020210","#0a0a3a","#e8f0ff","蠍"),
spica:()=>kz("spica","#020210","#0a0a3a","#e8f0ff","麦"),
aldebaran:()=>kz("aldebaran","#020210","#0a0a3a","#e8f0ff","牛"),
canopus:()=>kz("canopus","#020210","#0a0a3a","#e8f0ff","寿"),
regulus:()=>kz("regulus","#020210","#0a0a3a","#e8f0ff","獅"),
pollux:()=>kz("pollux","#020210","#0a0a3a","#e8f0ff","兄"),
castor:()=>kz("castor","#020210","#0a0a3a","#e8f0ff","弟"),
fomalhaut:()=>kz("fomalhaut","#020210","#0a0a3a","#e8f0ff","魚"),
procyon:()=>kz("procyon","#020210","#0a0a3a","#e8f0ff","犬"),
earth:()=>kz("earth","#020210","#0a0a3a","#e8f0ff","地"),
sphinx:()=>kz("sphinx","#0c0a08","#3a2c1c","#f8ecd8","謎"),
chimera:()=>kz("chimera","#0c0a08","#3a2c1c","#f8ecd8","合"),
harpuia:()=>kz("harpuia","#0c0a08","#3a2c1c","#f8ecd8","掠"),
cockatrice:()=>kz("cockatrice","#0c0a08","#3a2c1c","#f8ecd8","鶏"),
hippogriff:()=>kz("hippogriff","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
simurgh:()=>kz("simurgh","#0c0a08","#3a2c1c","#f8ecd8","霊"),
rukh:()=>kz("rukh","#0c0a08","#3a2c1c","#f8ecd8","鵬"),
makara:()=>kz("makara","#0c0a08","#3a2c1c","#f8ecd8","摩"),
kamadhenu:()=>kz("kamadhenu","#0c0a08","#3a2c1c","#f8ecd8","牛"),
shisa:()=>kz("shisa","#0c0a08","#3a2c1c","#f8ecd8","獅"),
shachihoko:()=>kz("shachihoko","#0c0a08","#3a2c1c","#f8ecd8","鯱"),
kaichi:()=>kz("kaichi","#0c0a08","#3a2c1c","#f8ecd8","獬"),
luan:()=>kz("luan","#0c0a08","#3a2c1c","#f8ecd8","鸞"),
hippo:()=>kz("hippo","#0c0a08","#3a2c1c","#f8ecd8","畢"),
hekija:()=>kz("hekija","#0c0a08","#3a2c1c","#f8ecd8","辟"),
kaimeiju:()=>kz("kaimeiju","#0c0a08","#3a2c1c","#f8ecd8","開"),
rikugo:()=>kz("rikugo","#0c0a08","#3a2c1c","#f8ecd8","陸"),
eisho:()=>kz("eisho","#0c0a08","#3a2c1c","#f8ecd8","英"),
hiki:()=>kz("hiki","#0c0a08","#3a2c1c","#f8ecd8","贔"),
n0:()=>kz("n0","#05050a","#2a2a3a","#e8e0c8","0"),
n11:()=>kz("n11","#05050a","#2a2a3a","#e8e0c8","11"),
n12:()=>kz("n12","#05050a","#2a2a3a","#e8e0c8","12"),
n22:()=>kz("n22","#05050a","#2a2a3a","#e8e0c8","22"),
n33:()=>kz("n33","#05050a","#2a2a3a","#e8e0c8","33"),
hoderi:()=>kz("hoderi","#140408","#5a3a1a","#ffe0b0","照"),
ashinazuchi:()=>kz("ashinazuchi","#140408","#5a3a1a","#ffe0b0","足"),
tenazuchi:()=>kz("tenazuchi","#140408","#5a3a1a","#ffe0b0","手"),
ototachibana:()=>kz("ototachibana","#140408","#5a3a1a","#ffe0b0","橘"),
chaos:()=>kz("chaos","#0a0a14","#3a3a5a","#e8e0ff","混"),
psyche:()=>kz("psyche","#0a0a14","#3a3a5a","#e8e0ff","魂"),
koutei:()=>kz("koutei","#041a14","#2a5a4a","#e0f0d0","黄"),
shinnou:()=>kz("shinnou","#041a14","#2a5a4a","#e0f0d0","農"),
shiyu:()=>kz("shiyu","#041a14","#2a5a4a","#e0f0d0","蚩"),
keiten:()=>kz("keiten","#041a14","#2a5a4a","#e0f0d0","刑"),
kofu:()=>kz("kofu","#041a14","#2a5a4a","#e0f0d0","夸"),
seiei:()=>kz("seiei","#041a14","#2a5a4a","#e0f0d0","衛"),
shukuyu:()=>kz("shukuyu","#041a14","#2a5a4a","#e0f0d0","融"),
kyoukou:()=>kz("kyoukou","#041a14","#2a5a4a","#e0f0d0","共"),
koudo:()=>kz("koudo","#041a14","#2a5a4a","#e0f0d0","土"),
zaishin:()=>kz("zaishin","#041a14","#2a5a4a","#e0f0d0","財"),
tlaloc:()=>kz("tlaloc","#140a04","#5a3a1a","#ffd890","雨"),
xochiquetzal:()=>kz("xochiquetzal","#140a04","#5a3a1a","#ffd890","花"),
phanuel:()=>kz("phanuel","#0c0a10","#3a3458","#f4f0ff","悔"),
sabnock:()=>kz("sabnock","#08060a","#2a1a2a","#e8d8e8","築"),
aobozu:()=>kz("aobozu","#06080a","#1a2a3a","#d8e4f0","青"),
akashita:()=>kz("akashita","#06080a","#1a2a3a","#d8e4f0","舌"),
akaei:()=>kz("akaei","#06080a","#1a2a3a","#d8e4f0","鱏"),
ashiaraiyashiki:()=>kz("ashiaraiyashiki","#06080a","#1a2a3a","#d8e4f0","足"),
aburaakago:()=>kz("aburaakago","#06080a","#1a2a3a","#d8e4f0","油"),
amikiri:()=>kz("amikiri","#06080a","#1a2a3a","#d8e4f0","剪"),
ibarakidoji:()=>kz("ibarakidoji","#06080a","#1a2a3a","#d8e4f0","茨"),
ubagabi:()=>kz("ubagabi","#06080a","#1a2a3a","#d8e4f0","姥"),
kainanhoshi:()=>kz("kainanhoshi","#06080a","#1a2a3a","#d8e4f0","法"),
otakemaru:()=>kz("otakemaru","#06080a","#1a2a3a","#d8e4f0","嶽"),
osakabe:()=>kz("osakabe","#06080a","#1a2a3a","#d8e4f0","壁"),
otoroshi:()=>kz("otoroshi","#06080a","#1a2a3a","#d8e4f0","恐"),
onihitokuchi:()=>kz("onihitokuchi","#06080a","#1a2a3a","#d8e4f0","口"),
onibi:()=>kz("onibi","#06080a","#1a2a3a","#d8e4f0","鬼"),
katawaguruma:()=>kz("katawaguruma","#06080a","#1a2a3a","#d8e4f0","輪"),
katakirauwa:()=>kz("katakirauwa","#06080a","#1a2a3a","#d8e4f0","豚"),
kakushigami:()=>kz("kakushigami","#06080a","#1a2a3a","#d8e4f0","隠"),
ganbarinyudo:()=>kz("ganbarinyudo","#06080a","#1a2a3a","#d8e4f0","厠"),
kanibozu:()=>kz("kanibozu","#06080a","#1a2a3a","#d8e4f0","蟹"),
kawaakago:()=>kz("kawaakago","#06080a","#1a2a3a","#d8e4f0","川"),
gyobudanuki:()=>kz("gyobudanuki","#06080a","#1a2a3a","#d8e4f0","刑"),
kejoro:()=>kz("kejoro","#06080a","#1a2a3a","#d8e4f0","毛"),
kekeogen:()=>kz("kekeogen","#06080a","#1a2a3a","#d8e4f0","毛"),
kerakeraonna:()=>kz("kerakeraonna","#06080a","#1a2a3a","#d8e4f0","笑"),
korouka:()=>kz("korouka","#06080a","#1a2a3a","#d8e4f0","籠"),
kosodenote:()=>kz("kosodenote","#06080a","#1a2a3a","#d8e4f0","袖"),
kokuribaba:()=>kz("kokuribaba","#06080a","#1a2a3a","#d8e4f0","婆"),
sakabashira:()=>kz("sakabashira","#06080a","#1a2a3a","#d8e4f0","柱"),
shibaemon:()=>kz("shibaemon","#06080a","#1a2a3a","#d8e4f0","芝"),
oshiroibaba:()=>kz("oshiroibaba","#06080a","#1a2a3a","#d8e4f0","粉"),
jatai:()=>kz("jatai","#06080a","#1a2a3a","#d8e4f0","帯"),
jinmenju:()=>kz("jinmenju","#06080a","#1a2a3a","#d8e4f0","樹"),
jinmenso:()=>kz("jinmenso","#06080a","#1a2a3a","#d8e4f0","瘡"),
sodehikikozo:()=>kz("sodehikikozo","#06080a","#1a2a3a","#d8e4f0","袖"),
sogenbi:()=>kz("sogenbi","#06080a","#1a2a3a","#d8e4f0","叢"),
tanukibayashi:()=>kz("tanukibayashi","#06080a","#1a2a3a","#d8e4f0","囃"),
danzaburo:()=>kz("danzaburo","#06080a","#1a2a3a","#d8e4f0","団"),
tsurubebi:()=>kz("tsurubebi","#06080a","#1a2a3a","#d8e4f0","釣"),
tenagaashinaga:()=>kz("tenagaashinaga","#06080a","#1a2a3a","#d8e4f0","長"),
tengudaoshi:()=>kz("tengudaoshi","#06080a","#1a2a3a","#d8e4f0","倒"),
todaiki:()=>kz("todaiki","#06080a","#1a2a3a","#d8e4f0","灯"),
dodomeki:()=>kz("dodomeki","#06080a","#1a2a3a","#d8e4f0","目"),
hakuzosu:()=>kz("hakuzosu","#06080a","#1a2a3a","#d8e4f0","蔵"),
hatahiro:()=>kz("hatahiro","#06080a","#1a2a3a","#d8e4f0","機"),
basan:()=>kz("basan","#06080a","#1a2a3a","#d8e4f0","波"),
hikeshibaba:()=>kz("hikeshibaba","#06080a","#1a2a3a","#d8e4f0","消"),
hinoenma:()=>kz("hinoenma","#06080a","#1a2a3a","#d8e4f0","魔"),
binbogami:()=>kz("binbogami","#06080a","#1a2a3a","#d8e4f0","貧"),
fuguruma:()=>kz("fuguruma","#06080a","#1a2a3a","#d8e4f0","文"),
bunbukuchagama:()=>kz("bunbukuchagama","#06080a","#1a2a3a","#d8e4f0","釜"),
maikubi:()=>kz("maikubi","#06080a","#1a2a3a","#d8e4f0","舞"),
minobi:()=>kz("minobi","#06080a","#1a2a3a","#d8e4f0","蓑"),
yamaotoko:()=>kz("yamaotoko","#06080a","#1a2a3a","#d8e4f0","山"),
yamaonna:()=>kz("yamaonna","#06080a","#1a2a3a","#d8e4f0","女"),
yamachichi:()=>kz("yamachichi","#06080a","#1a2a3a","#d8e4f0","乳"),
yakubyogami:()=>kz("yakubyogami","#06080a","#1a2a3a","#d8e4f0","疫"),
yonakiishi:()=>kz("yonakiishi","#06080a","#1a2a3a","#d8e4f0","石"),
yosuzume:()=>kz("yosuzume","#06080a","#1a2a3a","#d8e4f0","雀"),
ikio:()=>kz("ikio","#06080a","#1a2a3a","#d8e4f0","縊"),
ryomensukuna:()=>kz("ryomensukuna","#06080a","#1a2a3a","#d8e4f0","儺"),
waira:()=>kz("waira","#06080a","#1a2a3a","#d8e4f0","わ"),
byobunozoki:()=>kz("byobunozoki","#06080a","#1a2a3a","#d8e4f0","屏"),
kyuki:()=>kz("kyuki","#0c0a08","#3a2c1c","#f8ecd8","窮"),
togotsu:()=>kz("togotsu","#0c0a08","#3a2c1c","#f8ecd8","檮"),
konton:()=>kz("konton","#0c0a08","#3a2c1c","#f8ecd8","渾"),
mizuchi:()=>kz("mizuchi","#0c0a08","#3a2c1c","#f8ecd8","蛟"),
ho:()=>kz("ho","#0c0a08","#3a2c1c","#f8ecd8","鵬"),
shin:()=>kz("shin","#0c0a08","#3a2c1c","#f8ecd8","蜃"),
zennyoryuo:()=>kz("zennyoryuo","#140c02","#7a5a0a","#fff0a0","雨"),
sonsho:()=>kz("sonsho","#140c02","#7a5a0a","#fff0a0","尊"),
byakusangai:()=>kz("byakusangai","#140c02","#7a5a0a","#fff0a0","傘"),
sanjubanjin:()=>kz("sanjubanjin","#0a0804","#3a3a1a","#fff0c0","番"),
nakagami:()=>kz("nakagami","#0a0804","#3a3a1a","#fff0c0","天"),
osaki:()=>kz("osaki","#060a0a","#1a2a2a","#e0ece8","尾"),
tsurara:()=>kz("tsurara","#060a0a","#1a2a2a","#e0ece8","氷"),
reiki:()=>kz("reiki","#0c0a08","#3a2c1c","#f8ecd8","亀"),
hikyu:()=>kz("hikyu","#0c0a08","#3a2c1c","#f8ecd8","貅"),
karyobinga:()=>kz("karyobinga","#0c0a08","#3a2c1c","#f8ecd8","迦"),
pyrite:()=>gm("pyrite","#3a3018","#e0c060",""),
sakaki:()=>kz("sakaki","#0c0a08","#3a2028","#fbe8ee","榊"),
rindo:()=>kz("rindo","#0c0a08","#3a2028","#fbe8ee","竜"),
kinmokusei:()=>kz("kinmokusei","#0c0a08","#3a2028","#fbe8ee","犀"),
nanten:()=>kz("nanten","#0c0a08","#3a2028","#fbe8ee","南"),
hiiragi:()=>kz("hiiragi","#0c0a08","#3a2028","#fbe8ee","柊"),
lavender:()=>kz("lavender","#0c0a08","#3a2028","#fbe8ee","香"),
kitsune_shinshi:()=>kz("kitsune_shinshi","#0c0a06","#3a2c18","#f8ecd8","狐"),
hebi_shinshi:()=>kz("hebi_shinshi","#0c0a06","#3a2c18","#f8ecd8","蛇"),
shika_shinshi:()=>kz("shika_shinshi","#0c0a06","#3a2c18","#f8ecd8","鹿"),
saru_shinshi:()=>kz("saru_shinshi","#0c0a06","#3a2c18","#f8ecd8","猿"),
hato_shinshi:()=>kz("hato_shinshi","#0c0a06","#3a2c18","#f8ecd8","鳩"),
ushi_shinshi:()=>kz("ushi_shinshi","#0c0a06","#3a2c18","#f8ecd8","牛"),
usagi_shinshi:()=>kz("usagi_shinshi","#0c0a06","#3a2c18","#f8ecd8","兎"),
tori_shinshi:()=>kz("tori_shinshi","#0c0a06","#3a2c18","#f8ecd8","鶏"),
inoshishi_shinshi:()=>kz("inoshishi_shinshi","#0c0a06","#3a2c18","#f8ecd8","猪"),
kame_shinshi:()=>kz("kame_shinshi","#0c0a06","#3a2c18","#f8ecd8","亀"),
nezumi_shinshi:()=>kz("nezumi_shinshi","#0c0a06","#3a2c18","#f8ecd8","鼠"),
unagi_shinshi:()=>kz("unagi_shinshi","#0c0a06","#3a2c18","#f8ecd8","鰻"),
tora_shinshi:()=>kz("tora_shinshi","#0c0a06","#3a2c18","#f8ecd8","虎"),
shinme:()=>kz("shinme","#0c0a06","#3a2c18","#f8ecd8","馬"),
kaeru_shinshi:()=>kz("kaeru_shinshi","#0c0a06","#3a2c18","#f8ecd8","蛙"),
sekirei:()=>kz("sekirei","#0c0a06","#3a2c18","#f8ecd8","鶺"),
ookami_shinshi:()=>kz("ookami_shinshi","#0c0a06","#3a2c18","#f8ecd8","狼"),
sakura:()=>kz("sakura","#0c0a08","#3a2028","#fbe8ee","桜"),
ume:()=>kz("ume","#0c0a08","#3a2028","#fbe8ee","梅"),
kiku:()=>kz("kiku","#0c0a08","#3a2028","#fbe8ee","菊"),
tsubaki:()=>kz("tsubaki","#0c0a08","#3a2028","#fbe8ee","椿"),
fuji:()=>kz("fuji","#0c0a08","#3a2028","#fbe8ee","藤"),
tachibana:()=>kz("tachibana","#0c0a08","#3a2028","#fbe8ee","橘"),
kikyo:()=>kz("kikyo","#0c0a08","#3a2028","#fbe8ee","桔"),
shobu:()=>kz("shobu","#0c0a08","#3a2028","#fbe8ee","菖"),
nadeshiko:()=>kz("nadeshiko","#0c0a08","#3a2028","#fbe8ee","撫"),
ajisai:()=>kz("ajisai","#0c0a08","#3a2028","#fbe8ee","紫"),
botan:()=>kz("botan","#0c0a08","#3a2028","#fbe8ee","牡"),
hasu:()=>kz("hasu","#0c0a08","#3a2028","#fbe8ee","蓮"),
manjushage:()=>kz("manjushage","#0c0a08","#3a2028","#fbe8ee","曼"),
sarasoju:()=>kz("sarasoju","#0c0a08","#3a2028","#fbe8ee","沙"),
udonge:()=>kz("udonge","#0c0a08","#3a2028","#fbe8ee","曇"),
muyuju:()=>kz("muyuju","#0c0a08","#3a2028","#fbe8ee","憂"),
bara:()=>kz("bara","#0c0a08","#3a2028","#fbe8ee","薔"),
yuri:()=>kz("yuri","#0c0a08","#3a2028","#fbe8ee","百"),
suisen:()=>kz("suisen","#0c0a08","#3a2028","#fbe8ee","仙"),
anemone:()=>kz("anemone","#0c0a08","#3a2028","#fbe8ee","風"),
hyacinth:()=>kz("hyacinth","#0c0a08","#3a2028","#fbe8ee","風"),
bluelotus:()=>kz("bluelotus","#0c0a08","#3a2028","#fbe8ee","睡"),
himawari:()=>kz("himawari","#0c0a08","#3a2028","#fbe8ee","陽"),
marigold:()=>kz("marigold","#0c0a08","#3a2028","#fbe8ee","祭"),
bibashi:()=>kz("bibashi","#0c0a08","#3a2c1c","#f8ecd8","毘"),
shiki:()=>kz("shiki","#0c0a08","#3a2c1c","#f8ecd8","尸"),
bishafu:()=>kz("bishafu","#0c0a08","#3a2c1c","#f8ecd8","舎"),
kuruson:()=>kz("kuruson","#0c0a08","#3a2c1c","#f8ecd8","孫"),
kunagon:()=>kz("kunagon","#0c0a08","#3a2c1c","#f8ecd8","含"),
kashobutsu:()=>kz("kashobutsu","#0c0a08","#3a2c1c","#f8ecd8","迦"),
hokkaikokuzo:()=>kz("hokkaikokuzo","#0c0a08","#3a2c1c","#f8ecd8","法"),
kongokokuzo:()=>kz("kongokokuzo","#0c0a08","#3a2c1c","#f8ecd8","剛"),
hokokokuzo:()=>kz("hokokokuzo","#0c0a08","#3a2c1c","#f8ecd8","宝"),
rengekokuzo:()=>kz("rengekokuzo","#0c0a08","#3a2c1c","#f8ecd8","蓮"),
goyokokuzo:()=>kz("goyokokuzo","#0c0a08","#3a2c1c","#f8ecd8","業"),
kongoo:()=>kz("kongoo","#0c0a08","#3a2c1c","#f8ecd8","王"),
kongoki2:()=>kz("kongoki2","#0c0a08","#3a2c1c","#f8ecd8","喜"),
kongori:()=>kz("kongori","#0c0a08","#3a2c1c","#f8ecd8","利"),
kongoin:()=>kz("kongoin","#0c0a08","#3a2c1c","#f8ecd8","因"),
kongogo2:()=>kz("kongogo2","#0c0a08","#3a2c1c","#f8ecd8","語"),
kongogo3:()=>kz("kongogo3","#0c0a08","#3a2c1c","#f8ecd8","護"),
kongoge:()=>kz("kongoge","#0c0a08","#3a2c1c","#f8ecd8","牙"),
kongoken:()=>kz("kongoken","#0c0a08","#3a2c1c","#f8ecd8","拳"),
kongoharamitsu:()=>kz("kongoharamitsu","#0c0a08","#3a2c1c","#f8ecd8","剛"),
hoharamitsu:()=>kz("hoharamitsu","#0c0a08","#3a2c1c","#f8ecd8","宝"),
hoharamitsu2:()=>kz("hoharamitsu2","#0c0a08","#3a2c1c","#f8ecd8","法"),
goharamitsu:()=>kz("goharamitsu","#0c0a08","#3a2c1c","#f8ecd8","業"),
kongoko3:()=>kz("kongoko3","#0c0a08","#3a2c1c","#f8ecd8","鉤"),
kongosaku:()=>kz("kongosaku","#0c0a08","#3a2c1c","#f8ecd8","索"),
kongosa:()=>kz("kongosa","#0c0a08","#3a2c1c","#f8ecd8","鎖"),
kongorei:()=>kz("kongorei","#0c0a08","#3a2c1c","#f8ecd8","鈴"),
koyasujizo:()=>kz("koyasujizo","#0c0a08","#3a2c1c","#f8ecd8","子"),
shichikannon:()=>kz("shichikannon","#0c0a08","#3a2c1c","#f8ecd8","七"),
bochakumyoo:()=>kz("bochakumyoo","#0c0a08","#3a2c1c","#f8ecd8","歩"),
daishomyoo:()=>kz("daishomyoo","#0c0a08","#3a2c1c","#f8ecd8","笑"),
batsunanda:()=>kz("batsunanda","#0c0a08","#3a2c1c","#f8ecd8","跋"),
washukitsu:()=>kz("washukitsu","#0c0a08","#3a2c1c","#f8ecd8","和"),
tokushaka:()=>kz("tokushaka","#0c0a08","#3a2c1c","#f8ecd8","徳"),
anabadatta:()=>kz("anabadatta","#0c0a08","#3a2c1c","#f8ecd8","阿"),
manashi:()=>kz("manashi","#0c0a08","#3a2c1c","#f8ecd8","摩"),
upara:()=>kz("upara","#0c0a08","#3a2c1c","#f8ecd8","優"),
sekiryu:()=>kz("sekiryu","#0c0a08","#3a2c1c","#f8ecd8","赤"),
koryu:()=>kz("koryu","#0c0a08","#3a2c1c","#f8ecd8","黄"),
oryu:()=>kz("oryu","#0c0a08","#3a2c1c","#f8ecd8","翼"),
kinryu:()=>kz("kinryu","#0c0a08","#3a2c1c","#f8ecd8","金"),
padmasambhava:()=>kz("padmasambhava","#0c0a08","#3a2c1c","#f8ecd8","蓮"),
paldenlhamo:()=>kz("paldenlhamo","#0c0a08","#3a2c1c","#f8ecd8","騾"),
gesar:()=>kz("gesar","#0c0a08","#3a2c1c","#f8ecd8","雄"),
shenrab:()=>kz("shenrab","#0c0a08","#3a2c1c","#f8ecd8","卍"),
apefuchi:()=>kz("apefuchi","#0c0a08","#3a2c1c","#f8ecd8","火"),
kotankorkamuy:()=>kz("kotankorkamuy","#0c0a08","#3a2c1c","#f8ecd8","梟"),
kimunkamuy:()=>kz("kimunkamuy","#0c0a08","#3a2c1c","#f8ecd8","熊"),
repunkamuy:()=>kz("repunkamuy","#0c0a08","#3a2c1c","#f8ecd8","鯱"),
okikurmi:()=>kz("okikurmi","#0c0a08","#3a2c1c","#f8ecd8","文"),
wakkauskamuy:()=>kz("wakkauskamuy","#0c0a08","#3a2c1c","#f8ecd8","水"),
chupkamuy:()=>kz("chupkamuy","#0c0a08","#3a2c1c","#f8ecd8","陽"),
korpokkur:()=>kz("korpokkur","#0c0a08","#3a2c1c","#f8ecd8","蕗"),
ukko:()=>kz("ukko","#0c0a08","#3a2c1c","#f8ecd8","雷"),
vainamoinen:()=>kz("vainamoinen","#0c0a08","#3a2c1c","#f8ecd8","詠"),
ilmarinen:()=>kz("ilmarinen","#0c0a08","#3a2c1c","#f8ecd8","鍛"),
lemminkainen:()=>kz("lemminkainen","#0c0a08","#3a2c1c","#f8ecd8","英"),
louhi:()=>kz("louhi","#0c0a08","#3a2c1c","#f8ecd8","北"),
tapio:()=>kz("tapio","#0c0a08","#3a2c1c","#f8ecd8","森"),
ahti:()=>kz("ahti","#0c0a08","#3a2c1c","#f8ecd8","湖"),
aramazd:()=>kz("aramazd","#0c0a08","#3a2c1c","#f8ecd8","主"),
anahit:()=>kz("anahit","#0c0a08","#3a2c1c","#f8ecd8","母"),
vahagn:()=>kz("vahagn","#0c0a08","#3a2c1c","#f8ecd8","竜"),
astghik:()=>kz("astghik","#0c0a08","#3a2c1c","#f8ecd8","星"),
tir:()=>kz("tir","#0c0a08","#3a2c1c","#f8ecd8","書"),
teshub:()=>kz("teshub","#0c0a08","#3a2c1c","#f8ecd8","嵐"),
hebat:()=>kz("hebat","#0c0a08","#3a2c1c","#f8ecd8","后"),
telipinu:()=>kz("telipinu","#0c0a08","#3a2c1c","#f8ecd8","隠"),
kumarbi:()=>kz("kumarbi","#0c0a08","#3a2c1c","#f8ecd8","父"),
arinna:()=>kz("arinna","#0c0a08","#3a2c1c","#f8ecd8","陽"),
illuyanka:()=>kz("illuyanka","#0c0a08","#3a2c1c","#f8ecd8","竜"),
melqart:()=>kz("melqart","#0c0a08","#3a2c1c","#f8ecd8","都"),
astarte:()=>kz("astarte","#0c0a08","#3a2c1c","#f8ecd8","星"),
eshmun:()=>kz("eshmun","#0c0a08","#3a2c1c","#f8ecd8","医"),
tanit:()=>kz("tanit","#0c0a08","#3a2c1c","#f8ecd8","月"),
baalhammon:()=>kz("baalhammon","#0c0a08","#3a2c1c","#f8ecd8","冠"),
hwanin:()=>kz("hwanin","#0c0a08","#3a2c1c","#f8ecd8","天"),
hwanung:()=>kz("hwanung","#0c0a08","#3a2c1c","#f8ecd8","雄"),
ungnyeo:()=>kz("ungnyeo","#0c0a08","#3a2c1c","#f8ecd8","熊"),
dangun:()=>kz("dangun","#0c0a08","#3a2c1c","#f8ecd8","檀"),
yuhwa:()=>kz("yuhwa","#0c0a08","#3a2c1c","#f8ecd8","柳"),
sanshin:()=>kz("sanshin","#0c0a08","#3a2c1c","#f8ecd8","山"),
rainbowserpent:()=>kz("rainbowserpent","#0c0a08","#3a2c1c","#f8ecd8","虹"),
baiame:()=>kz("baiame","#0c0a08","#3a2c1c","#f8ecd8","創"),
bunjil:()=>kz("bunjil","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
wandjina:()=>kz("wandjina","#0c0a08","#3a2c1c","#f8ecd8","雲"),
mimi:()=>kz("mimi","#0c0a08","#3a2c1c","#f8ecd8","細"),
sila:()=>kz("sila","#0c0a08","#3a2c1c","#f8ecd8","気"),
malina:()=>kz("malina","#0c0a08","#3a2c1c","#f8ecd8","陽"),
amarok:()=>kz("amarok","#0c0a08","#3a2c1c","#f8ecd8","狼"),
wakantanka:()=>kz("wakantanka","#0c0a08","#3a2c1c","#f8ecd8","聖"),
thunderbird:()=>kz("thunderbird","#0c0a08","#3a2c1c","#f8ecd8","雷"),
coyote:()=>kz("coyote","#0c0a08","#3a2c1c","#f8ecd8","狡"),
whitebuffalo:()=>kz("whitebuffalo","#0c0a08","#3a2c1c","#f8ecd8","白"),
spiderwoman:()=>kz("spiderwoman","#0c0a08","#3a2c1c","#f8ecd8","糸"),
kachina:()=>kz("kachina","#0c0a08","#3a2c1c","#f8ecd8","踊"),
wendigo:()=>kz("wendigo","#0c0a08","#3a2c1c","#f8ecd8","飢"),
eshu:()=>kz("eshu","#0c0a08","#3a2c1c","#f8ecd8","岐"),
orunmila:()=>kz("orunmila","#0c0a08","#3a2c1c","#f8ecd8","占"),
oya:()=>kz("oya","#0c0a08","#3a2c1c","#f8ecd8","嵐"),
nyame:()=>kz("nyame","#0c0a08","#3a2c1c","#f8ecd8","空"),
mamiwata:()=>kz("mamiwata","#0c0a08","#3a2c1c","#f8ecd8","水"),
nommo:()=>kz("nommo","#0c0a08","#3a2c1c","#f8ecd8","双"),
mawulisa:()=>kz("mawulisa","#0c0a08","#3a2c1c","#f8ecd8","月"),
dewisri:()=>kz("dewisri","#0c0a08","#3a2c1c","#f8ecd8","稲"),
barong:()=>kz("barong","#0c0a08","#3a2c1c","#f8ecd8","獅"),
rangda:()=>kz("rangda","#0c0a08","#3a2c1c","#f8ecd8","魔"),
maeposop:()=>kz("maeposop","#0c0a08","#3a2c1c","#f8ecd8","穂"),
bathala:()=>kz("bathala","#0c0a08","#3a2c1c","#f8ecd8","主"),
mayari:()=>kz("mayari","#0c0a08","#3a2c1c","#f8ecd8","月"),
laclongquan:()=>kz("laclongquan","#0c0a08","#3a2c1c","#f8ecd8","龍"),
auco:()=>kz("auco","#0c0a08","#3a2c1c","#f8ecd8","仙"),
rangi:()=>kz("rangi","#0c0a08","#3a2c1c","#f8ecd8","天"),
hina:()=>kz("hina","#0c0a08","#3a2c1c","#f8ecd8","月"),
laka:()=>kz("laka","#0c0a08","#3a2c1c","#f8ecd8","舞"),
hiiaka:()=>kz("hiiaka","#0c0a08","#3a2c1c","#f8ecd8","花"),
poliahu:()=>kz("poliahu","#0c0a08","#3a2c1c","#f8ecd8","雪"),
dievas:()=>kz("dievas","#0c0a08","#3a2c1c","#f8ecd8","天"),
perkunas:()=>kz("perkunas","#0c0a08","#3a2c1c","#f8ecd8","雷"),
saule:()=>kz("saule","#0c0a08","#3a2c1c","#f8ecd8","陽"),
menuo:()=>kz("menuo","#0c0a08","#3a2c1c","#f8ecd8","月"),
laima:()=>kz("laima","#0c0a08","#3a2c1c","#f8ecd8","運"),
zemyna:()=>kz("zemyna","#0c0a08","#3a2c1c","#f8ecd8","地"),
jiyu:()=>kz("jiyu","#0c0a08","#3a2c1c","#f8ecd8","涌"),
dau:()=>kz("dau","#0c0a08","#3a2c1c","#f8ecd8","禹"),
ahuramazda:()=>kz("ahuramazda","#0c0a08","#3a2c1c","#f8ecd8","光"),
tishtrya:()=>kz("tishtrya","#0c0a08","#3a2c1c","#f8ecd8","星"),
sraosha:()=>kz("sraosha","#0c0a08","#3a2c1c","#f8ecd8","聴"),
asha:()=>kz("asha","#0c0a08","#3a2c1c","#f8ecd8","真"),
anat:()=>kz("anat","#0c0a08","#3a2c1c","#f8ecd8","戦"),
asherah:()=>kz("asherah","#0c0a08","#3a2c1c","#f8ecd8","樹"),
el:()=>kz("el","#0c0a08","#3a2c1c","#f8ecd8","主"),
mot:()=>kz("mot","#0c0a08","#3a2c1c","#f8ecd8","死"),
baal:()=>kz("baal","#0c0a08","#3a2c1c","#f8ecd8","嵐"),
dazhbog:()=>kz("dazhbog","#0c0a08","#3a2c1c","#f8ecd8","陽"),
stribog:()=>kz("stribog","#0c0a08","#3a2c1c","#f8ecd8","風"),
chernobog:()=>kz("chernobog","#0c0a08","#3a2c1c","#f8ecd8","黒"),
yarilo:()=>kz("yarilo","#0c0a08","#3a2c1c","#f8ecd8","春"),
lada:()=>kz("lada","#0c0a08","#3a2c1c","#f8ecd8","愛"),
marzanna:()=>kz("marzanna","#0c0a08","#3a2c1c","#f8ecd8","冬"),
sedna:()=>kz("sedna","#0c0a08","#3a2c1c","#f8ecd8","海"),
nanabozho:()=>kz("nanabozho","#0c0a08","#3a2c1c","#f8ecd8","兎"),
manawydan:()=>kz("manawydan","#0c0a08","#3a2c1c","#f8ecd8","海"),
enkidu:()=>kz("enkidu","#0c0a08","#3a2c1c","#f8ecd8","友"),
ninlil:()=>kz("ninlil","#0c0a08","#3a2c1c","#f8ecd8","風"),
aten:()=>kz("aten","#0c0a08","#3a2c1c","#f8ecd8","円"),
amenooshio:()=>kz("amenooshio","#0c0a08","#3a2c1c","#f8ecd8","忍"),
amenofuyukinu:()=>kz("amenofuyukinu","#0c0a08","#3a2c1c","#f8ecd8","衣"),
okunitama:()=>kz("okunitama","#0c0a08","#3a2c1c","#f8ecd8","魂"),
yamatohime:()=>kz("yamatohime","#0c0a08","#3a2c1c","#f8ecd8","倭"),
toyosukiirihime:()=>kz("toyosukiirihime","#0c0a08","#3a2c1c","#f8ecd8","鍬"),
amenomurakumo:()=>kz("amenomurakumo","#0c0a08","#3a2c1c","#f8ecd8","雲"),
amenohoakari:()=>kz("amenohoakari","#0c0a08","#3a2c1c","#f8ecd8","明"),
akiba:()=>kz("akiba","#0c0a08","#3a2c1c","#f8ecd8","秋"),
takimatsuri:()=>kz("takimatsuri","#0c0a08","#3a2c1c","#f8ecd8","瀧"),
yakujo:()=>kz("yakujo","#0c0a08","#3a2c1c","#f8ecd8","上"),
daishogon:()=>kz("daishogon","#0c0a08","#3a2c1c","#f8ecd8","荘"),
kongoho:()=>kz("kongoho","#0c0a08","#3a2c1c","#f8ecd8","法"),
kongogo:()=>kz("kongogo","#0c0a08","#3a2c1c","#f8ecd8","業"),
kongoai:()=>kz("kongoai","#0c0a08","#3a2c1c","#f8ecd8","愛"),
kongoho2:()=>kz("kongoho2","#0c0a08","#3a2c1c","#f8ecd8","宝"),
kongoko:()=>kz("kongoko","#0c0a08","#3a2c1c","#f8ecd8","光"),
kongosho:()=>kz("kongosho","#0c0a08","#3a2c1c","#f8ecd8","笑"),
kongodo:()=>kz("kongodo","#0c0a08","#3a2c1c","#f8ecd8","幢"),
kongoka:()=>kz("kongoka","#0c0a08","#3a2c1c","#f8ecd8","歌"),
kongobu:()=>kz("kongobu","#0c0a08","#3a2c1c","#f8ecd8","舞"),
kongoko2:()=>kz("kongoko2","#0c0a08","#3a2c1c","#f8ecd8","香"),
kongoke:()=>kz("kongoke","#0c0a08","#3a2c1c","#f8ecd8","華"),
kongoto:()=>kz("kongoto","#0c0a08","#3a2c1c","#f8ecd8","灯"),
kongozu:()=>kz("kongozu","#0c0a08","#3a2c1c","#f8ecd8","塗"),
kongoki:()=>kz("kongoki","#0c0a08","#3a2c1c","#f8ecd8","嬉"),
garuda:()=>kz("garuda","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
nandi:()=>kz("nandi","#0c0a08","#3a2c1c","#f8ecd8","牛"),
yamuna:()=>kz("yamuna","#0c0a08","#3a2c1c","#f8ecd8","川"),
aditi:()=>kz("aditi","#0c0a08","#3a2c1c","#f8ecd8","母"),
diti:()=>kz("diti","#0c0a08","#3a2c1c","#f8ecd8","阿"),
shesha:()=>kz("shesha","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
vasuki:()=>kz("vasuki","#0c0a08","#3a2c1c","#f8ecd8","綱"),
bali:()=>kz("bali","#0c0a08","#3a2c1c","#f8ecd8","王"),
indrani:()=>kz("indrani","#0c0a08","#3a2c1c","#f8ecd8","妃"),
chitragupta:()=>kz("chitragupta","#0c0a08","#3a2c1c","#f8ecd8","記"),
narasimha:()=>kz("narasimha","#0c0a08","#3a2c1c","#f8ecd8","獅"),
vamana:()=>kz("vamana","#0c0a08","#3a2c1c","#f8ecd8","歩"),
parashurama:()=>kz("parashurama","#0c0a08","#3a2c1c","#f8ecd8","斧"),
kalki:()=>kz("kalki","#0c0a08","#3a2c1c","#f8ecd8","騎"),
ardhanarishvara:()=>kz("ardhanarishvara","#0c0a08","#3a2c1c","#f8ecd8","半"),
daksha:()=>kz("daksha","#0c0a08","#3a2c1c","#f8ecd8","祭"),
sati:()=>kz("sati","#0c0a08","#3a2c1c","#f8ecd8","貞"),
hecatoncheires:()=>kz("hecatoncheires","#0c0a08","#3a2c1c","#f8ecd8","百"),
cyclops:()=>kz("cyclops","#0c0a08","#3a2c1c","#f8ecd8","眼"),
aeolus:()=>kz("aeolus","#0c0a08","#3a2c1c","#f8ecd8","風"),
charis:()=>kz("charis","#0c0a08","#3a2c1c","#f8ecd8","美"),
hyperion:()=>kz("hyperion","#0c0a08","#3a2c1c","#f8ecd8","光"),
theia:()=>kz("theia","#0c0a08","#3a2c1c","#f8ecd8","輝"),
coeus:()=>kz("coeus","#0c0a08","#3a2c1c","#f8ecd8","知"),
phoebe:()=>kz("phoebe","#0c0a08","#3a2c1c","#f8ecd8","聖"),
iapetus:()=>kz("iapetus","#0c0a08","#3a2c1c","#f8ecd8","継"),
thetis:()=>kz("thetis","#0c0a08","#3a2c1c","#f8ecd8","海"),
metis:()=>kz("metis","#0c0a08","#3a2c1c","#f8ecd8","慧"),
astraea:()=>kz("astraea","#0c0a08","#3a2c1c","#f8ecd8","正"),
hygieia:()=>kz("hygieia","#0c0a08","#3a2c1c","#f8ecd8","健"),
janus:()=>kz("janus","#0c0a08","#3a2c1c","#f8ecd8","門"),
hoenir:()=>kz("hoenir","#0c0a08","#3a2c1c","#f8ecd8","沈"),
odr:()=>kz("odr","#0c0a08","#3a2c1c","#f8ecd8","旅"),
eir:()=>kz("eir","#0c0a08","#3a2c1c","#f8ecd8","癒"),
sigyn:()=>kz("sigyn","#0c0a08","#3a2c1c","#f8ecd8","杯"),
angrboda:()=>kz("angrboda","#0c0a08","#3a2c1c","#f8ecd8","苦"),
gullveig:()=>kz("gullveig","#0c0a08","#3a2c1c","#f8ecd8","金"),
huginn:()=>kz("huginn","#0c0a08","#3a2c1c","#f8ecd8","思"),
muninn:()=>kz("muninn","#0c0a08","#3a2c1c","#f8ecd8","記"),
khnum:()=>kz("khnum","#0c0a08","#3a2c1c","#f8ecd8","轆"),
montu:()=>kz("montu","#0c0a08","#3a2c1c","#f8ecd8","戦"),
serket:()=>kz("serket","#0c0a08","#3a2c1c","#f8ecd8","蠍"),
wadjet:()=>kz("wadjet","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
nekhbet:()=>kz("nekhbet","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
anuket:()=>kz("anuket","#0c0a08","#3a2c1c","#f8ecd8","滝"),
menhit:()=>kz("menhit","#0c0a08","#3a2c1c","#f8ecd8","獅"),
tatenen:()=>kz("tatenen","#0c0a08","#3a2c1c","#f8ecd8","丘"),
ammit:()=>kz("ammit","#0c0a08","#3a2c1c","#f8ecd8","喰"),
genshitenson:()=>kz("genshitenson","#0c0a08","#3a2c1c","#f8ecd8","元"),
reihotenson:()=>kz("reihotenson","#0c0a08","#3a2c1c","#f8ecd8","霊"),
tobogenkun:()=>kz("tobogenkun","#0c0a08","#3a2c1c","#f8ecd8","斗"),
gentenjotei:()=>kz("gentenjotei","#0c0a08","#3a2c1c","#f8ecd8","玄"),
bunshoteikun:()=>kz("bunshoteikun","#0c0a08","#3a2c1c","#f8ecd8","文"),
johkojin:()=>kz("johkojin","#0c0a08","#3a2c1c","#f8ecd8","城"),
gekkaroujin:()=>kz("gekkaroujin","#0c0a08","#3a2c1c","#f8ecd8","縁"),
toukou:()=>kz("toukou","#0c0a08","#3a2c1c","#f8ecd8","東"),
hekikagenkun:()=>kz("hekikagenkun","#0c0a08","#3a2c1c","#f8ecd8","泰"),
kyutengennyo:()=>kz("kyutengennyo","#0c0a08","#3a2c1c","#f8ecd8","玄"),
sankantaitei:()=>kz("sankantaitei","#0c0a08","#3a2c1c","#f8ecd8","三"),
raiko:()=>kz("raiko","#0c0a08","#3a2c1c","#f8ecd8","雷"),
denbo:()=>kz("denbo","#0c0a08","#3a2c1c","#f8ecd8","電"),
fuhaku:()=>kz("fuhaku","#0c0a08","#3a2c1c","#f8ecd8","風"),
ushi:()=>kz("ushi","#0c0a08","#3a2c1c","#f8ecd8","雨"),
shoriken:()=>kz("shoriken","#0c0a08","#3a2c1c","#f8ecd8","扇"),
ryodohin:()=>kz("ryodohin","#0c0a08","#3a2c1c","#f8ecd8","剣"),
chokaro:()=>kz("chokaro","#0c0a08","#3a2c1c","#f8ecd8","驢"),
kanshoshi:()=>kz("kanshoshi","#0c0a08","#3a2c1c","#f8ecd8","笛"),
sokokukyu:()=>kz("sokokukyu","#0c0a08","#3a2c1c","#f8ecd8","板"),
ransaiwa:()=>kz("ransaiwa","#0c0a08","#3a2c1c","#f8ecd8","籃"),
ritekkai:()=>kz("ritekkai","#0c0a08","#3a2c1c","#f8ecd8","瓢"),
kasenko:()=>kz("kasenko","#0c0a08","#3a2c1c","#f8ecd8","蓮"),
malchidael:()=>kz("malchidael","#0c0a08","#3a2c1c","#f8ecd8","羊"),
ambriel:()=>kz("ambriel","#0c0a08","#3a2c1c","#f8ecd8","双"),
muriel:()=>kz("muriel","#0c0a08","#3a2c1c","#f8ecd8","蟹"),
itzamna:()=>kz("itzamna","#0c0a08","#3a2c1c","#f8ecd8","創"),
chaac:()=>kz("chaac","#0c0a08","#3a2c1c","#f8ecd8","雨"),
kukulkan:()=>kz("kukulkan","#0c0a08","#3a2c1c","#f8ecd8","羽"),
huracan:()=>kz("huracan","#0c0a08","#3a2c1c","#f8ecd8","嵐"),
huitzilopochtli:()=>kz("huitzilopochtli","#0c0a08","#3a2c1c","#f8ecd8","陽"),
xipetotec:()=>kz("xipetotec","#0c0a08","#3a2c1c","#f8ecd8","皮"),
coatlicue:()=>kz("coatlicue","#0c0a08","#3a2c1c","#f8ecd8","母"),
mamakilla:()=>kz("mamakilla","#0c0a08","#3a2c1c","#f8ecd8","月"),
olorun:()=>kz("olorun","#0c0a08","#3a2c1c","#f8ecd8","天"),
shango:()=>kz("shango","#0c0a08","#3a2c1c","#f8ecd8","雷"),
oshun:()=>kz("oshun","#0c0a08","#3a2c1c","#f8ecd8","泉"),
obatala:()=>kz("obatala","#0c0a08","#3a2c1c","#f8ecd8","白"),
taranis:()=>kz("taranis","#0c0a08","#3a2c1c","#f8ecd8","輪"),
tangaroa:()=>kz("tangaroa","#0c0a08","#3a2c1c","#f8ecd8","海"),
tane:()=>kz("tane","#0c0a08","#3a2c1c","#f8ecd8","森"),
tu:()=>kz("tu","#0c0a08","#3a2c1c","#f8ecd8","戦"),
lono:()=>kz("lono","#0c0a08","#3a2c1c","#f8ecd8","豊"),
perun:()=>kz("perun","#0c0a08","#3a2c1c","#f8ecd8","雷"),
veles:()=>kz("veles","#0c0a08","#3a2c1c","#f8ecd8","家"),
mokosh:()=>kz("mokosh","#0c0a08","#3a2c1c","#f8ecd8","糸"),
svarog:()=>kz("svarog","#0c0a08","#3a2c1c","#f8ecd8","鍛"),
mithra:()=>kz("mithra","#0c0a08","#3a2c1c","#f8ecd8","契"),
anahita:()=>kz("anahita","#0c0a08","#3a2c1c","#f8ecd8","水"),
nuribotoke:()=>kz("nuribotoke","#0c0a08","#3a2c1c","#f8ecd8","塗"),
kamikiri:()=>kz("kamikiri","#0c0a08","#3a2c1c","#f8ecd8","髪"),
shirime:()=>kz("shirime","#0c0a08","#3a2c1c","#f8ecd8","目"),
shiranui:()=>kz("shiranui","#0c0a08","#3a2c1c","#f8ecd8","炎"),
yamatanoorochi:()=>kz("yamatanoorochi","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
omukade:()=>kz("omukade","#0c0a08","#3a2c1c","#f8ecd8","蜈"),
setotaisho:()=>kz("setotaisho","#0c0a08","#3a2c1c","#f8ecd8","瀬"),
kageonna:()=>kz("kageonna","#0c0a08","#3a2c1c","#f8ecd8","影"),
zokuzoku:()=>kz("zokuzoku","#0c0a08","#3a2c1c","#f8ecd8","震"),
shiraneri:()=>kz("shiraneri","#0c0a08","#3a2c1c","#f8ecd8","布"),
aosagibi:()=>kz("aosagibi","#0c0a08","#3a2c1c","#f8ecd8","鷺"),
noderabo:()=>kz("noderabo","#0c0a08","#3a2c1c","#f8ecd8","寺"),
tenjosagari:()=>kz("tenjosagari","#0c0a08","#3a2c1c","#f8ecd8","下"),
narikama:()=>kz("narikama","#0c0a08","#3a2c1c","#f8ecd8","釜"),
shirachigo:()=>kz("shirachigo","#0c0a08","#3a2c1c","#f8ecd8","児"),
nozuchi:()=>kz("nozuchi","#0c0a08","#3a2c1c","#f8ecd8","槌"),
okurichochin:()=>kz("okurichochin","#0c0a08","#3a2c1c","#f8ecd8","提"),
mnemosyne:()=>kz("mnemosyne","#0c0a08","#3a2c1c","#f8ecd8","憶"),
ushas:()=>kz("ushas","#0c0a08","#3a2c1c","#f8ecd8","暁"),
nammu:()=>kz("nammu","#0c0a08","#3a2c1c","#f8ecd8","海"),
pangu:()=>kz("pangu","#0c0a08","#3a2c1c","#f8ecd8","盤"),
houyi:()=>kz("houyi","#0c0a08","#3a2c1c","#f8ecd8","羿"),
tudigong:()=>kz("tudigong","#0c0a08","#3a2c1c","#f8ecd8","土"),
inti:()=>kz("inti","#0c0a08","#3a2c1c","#f8ecd8","陽"),
pachamama:()=>kz("pachamama","#0c0a08","#3a2c1c","#f8ecd8","母"),
viracocha:()=>kz("viracocha","#0c0a08","#3a2c1c","#f8ecd8","創"),
oduduwa:()=>kz("oduduwa","#0c0a08","#3a2c1c","#f8ecd8","祖"),
ogun:()=>kz("ogun","#0c0a08","#3a2c1c","#f8ecd8","鉄"),
yemaya:()=>kz("yemaya","#0c0a08","#3a2c1c","#f8ecd8","海"),
anansi:()=>kz("anansi","#0c0a08","#3a2c1c","#f8ecd8","蛛"),
shingen:()=>kz("shingen","#0c0a06","#3a2a18","#f8ecd0","風"),
toshiie:()=>kz("toshiie","#0c0a06","#3a2a18","#f8ecd0","利"),
masamune:()=>kz("masamune","#0c0a06","#3a2a18","#f8ecd0","竜"),
motonari:()=>kz("motonari","#0c0a06","#3a2a18","#f8ecd0","矢"),
kanbei:()=>kz("kanbei","#0c0a06","#3a2a18","#f8ecd0","官"),
yoshitsune:()=>kz("yoshitsune","#0c0a06","#3a2a18","#f8ecd0","義"),
shoin:()=>kz("shoin","#0c0a06","#3a2a18","#f8ecd0","塾"),
taniguku:()=>kz("taniguku","#060a04","#2a3a1a","#e8f0d8","蟇"),
kuramitsuha:()=>kz("kuramitsuha","#020608","#12283a","#c8e0f0","闇"),
nunakawahime:()=>kz("nunakawahime","#04100a","#1a4a3a","#d8f8e8","翠"),
sashikuniwakahime:()=>kz("sashikuniwakahime","#100608","#4a1a2a","#ffe0e8","母"),
kamuyatatehime:()=>kz("kamuyatatehime","#0c0806","#3a2a1a","#f8e8d8","楯"),
hitokotonushi:()=>kz("hitokotonushi","#08060c","#2a2a4a","#e8e4f8","言"),
niutsuhime:()=>kz("niutsuhime","#120604","#4a1a0a","#ffe0d0","丹"),
kariba:()=>kz("kariba","#0c0a04","#3a3418","#f0e8c8","狩"),
mii:()=>kz("mii","#04080c","#1a3a4a","#e0f0f8","井"),
dandajizo:()=>kz("dandajizo","#0c0a06","#3a3020","#f4ecd8","檀"),
hojujizo:()=>kz("hojujizo","#0c0a06","#3a3020","#f4ecd8","珠"),
hoinjizo:()=>kz("hoinjizo","#0c0a06","#3a3020","#f4ecd8","印"),
jijijizo:()=>kz("jijijizo","#0c0a06","#3a3020","#f4ecd8","持"),
jogaishojizo:()=>kz("jogaishojizo","#0c0a06","#3a3020","#f4ecd8","除"),
nikkojizo:()=>kz("nikkojizo","#0c0a06","#3a3020","#f4ecd8","日"),
jotai:()=>kz("jotai","#0a0810","#2a2448","#ece8ff","啼"),
hoyu:()=>kz("hoyu","#0a0810","#2a2448","#ece8ff","涌"),
ieyasu:()=>kz("ieyasu","#0c0a06","#3a2a18","#f8ecd0","東"),
hideyoshi:()=>kz("hideyoshi","#0c0a06","#3a2a18","#f8ecd0","豊"),
nobunaga:()=>kz("nobunaga","#0c0a06","#3a2a18","#f8ecd0","信"),
masakado:()=>kz("masakado","#0c0a06","#3a2a18","#f8ecd0","将"),
sutoku:()=>kz("sutoku","#0c0a06","#3a2a18","#f8ecd0","崇"),
seimei:()=>kz("seimei","#0c0a06","#3a2a18","#f8ecd0","晴"),
kakinomoto:()=>kz("kakinomoto","#0c0a06","#3a2a18","#f8ecd0","歌"),
kusunoki:()=>kz("kusunoki","#0c0a06","#3a2a18","#f8ecd0","楠"),
ninomiya:()=>kz("ninomiya","#0c0a06","#3a2a18","#f8ecd0","徳"),
kenshin:()=>kz("kenshin","#0c0a06","#3a2a18","#f8ecd0","毘"),
kiyomasa:()=>kz("kiyomasa","#0c0a06","#3a2a18","#f8ecd0","虎"),
tamuramaro:()=>kz("tamuramaro","#0c0a06","#3a2a18","#f8ecd0","田"),
kiyomaro:()=>kz("kiyomaro","#0c0a06","#3a2a18","#f8ecd0","猪"),
takenouchi:()=>kz("takenouchi","#0c0a06","#3a2a18","#f8ecd0","寿"),
jingu:()=>kz("jingu","#0c0a06","#3a2a18","#f8ecd0","后"),
meiji:()=>kz("meiji","#0c0a06","#3a2a18","#f8ecd0","明"),
shotoku:()=>kz("shotoku","#0c0a06","#3a2a18","#f8ecd0","聖"),
kukai:()=>kz("kukai","#0c0a06","#3a2a18","#f8ecd0","弘"),
saicho:()=>kz("saicho","#0c0a06","#3a2a18","#f8ecd0","澄"),
ennogyoja:()=>kz("ennogyoja","#0c0a06","#3a2a18","#f8ecd0","役"),
gyoki:()=>kz("gyoki","#0c0a06","#3a2a18","#f8ecd0","基"),
nagarjuna:()=>kz("nagarjuna","#0c0a06","#3a2a18","#f8ecd0","龍"),
memyo:()=>kz("memyo","#0c0a06","#3a2a18","#f8ecd0","馬"),
koshi:()=>kz("koshi","#0c0a06","#3a2a18","#f8ecd0","孔"),
shoki:()=>kz("shoki","#0c0a06","#3a2a18","#f8ecd0","馗"),
gamigin:()=>kz("gamigin","#08060a","#2a1a2a","#e8d8e8","驢"),
valefor:()=>kz("valefor","#08060a","#2a1a2a","#e8d8e8","盗"),
buer:()=>kz("buer","#08060a","#2a1a2a","#e8d8e8","輪"),
morax:()=>kz("morax","#08060a","#2a1a2a","#e8d8e8","牛"),
ipos:()=>kz("ipos","#08060a","#2a1a2a","#e8d8e8","獅"),
ronove:()=>kz("ronove","#08060a","#2a1a2a","#e8d8e8","語"),
foras:()=>kz("foras","#08060a","#2a1a2a","#e8d8e8","薬"),
gaap:()=>kz("gaap","#08060a","#2a1a2a","#e8d8e8","導"),
bifrons:()=>kz("bifrons","#08060a","#2a1a2a","#e8d8e8","燭"),
vual:()=>kz("vual","#08060a","#2a1a2a","#e8d8e8","駝"),
haagenti:()=>kz("haagenti","#08060a","#2a1a2a","#e8d8e8","翼"),
crocell:()=>kz("crocell","#08060a","#2a1a2a","#e8d8e8","泉"),
furcas:()=>kz("furcas","#08060a","#2a1a2a","#e8d8e8","老"),
alloces:()=>kz("alloces","#08060a","#2a1a2a","#e8d8e8","騎"),
caim:()=>kz("caim","#08060a","#2a1a2a","#e8d8e8","鶫"),
murmur:()=>kz("murmur","#08060a","#2a1a2a","#e8d8e8","霊"),
amy:()=>kz("amy","#08060a","#2a1a2a","#e8d8e8","炎"),
vapula:()=>kz("vapula","#08060a","#2a1a2a","#e8d8e8","工"),
valac:()=>kz("valac","#08060a","#2a1a2a","#e8d8e8","竜"),
haures:()=>kz("haures","#08060a","#2a1a2a","#e8d8e8","豹"),
andrealphus:()=>kz("andrealphus","#08060a","#2a1a2a","#e8d8e8","雀"),
dumah:()=>kz("dumah","#0c0a10","#3a3458","#f4f0ff","黙"),
pravuil:()=>kz("pravuil","#0c0a10","#3a3458","#f4f0ff","書"),
malik:()=>kz("malik","#0c0a10","#3a3458","#f4f0ff","獄"),
harutmarut:()=>kz("harutmarut","#0c0a10","#3a3458","#f4f0ff","双"),
munkarnakir:()=>kz("munkarnakir","#0c0a10","#3a3458","#f4f0ff","問"),
kijimuna:()=>kz("kijimuna","#060a0a","#1a2a2a","#e0ece8","樹"),
kenmun:()=>kz("kenmun","#060a0a","#1a2a2a","#e0ece8","奄"),
yamawaro:()=>kz("yamawaro","#060a0a","#1a2a2a","#e0ece8","童"),
shichininmisaki:()=>kz("shichininmisaki","#060a0a","#1a2a2a","#e0ece8","七"),
hidarugami:()=>kz("hidarugami","#060a0a","#1a2a2a","#e0ece8","餓"),
yagyosan:()=>kz("yagyosan","#060a0a","#1a2a2a","#e0ece8","夜"),
isonade:()=>kz("isonade","#060a0a","#1a2a2a","#e0ece8","撫"),
tomokazuki:()=>kz("tomokazuki","#060a0a","#1a2a2a","#e0ece8","潜"),
tesso:()=>kz("tesso","#060a0a","#1a2a2a","#e0ece8","鼠"),
itsumade:()=>kz("itsumade","#060a0a","#1a2a2a","#e0ece8","鳥"),
enenra:()=>kz("enenra","#060a0a","#1a2a2a","#e0ece8","煙"),
kyokotsu:()=>kz("kyokotsu","#060a0a","#1a2a2a","#e0ece8","井"),
aoandon:()=>kz("aoandon","#060a0a","#1a2a2a","#e0ece8","灯"),
ungaikyo:()=>kz("ungaikyo","#060a0a","#1a2a2a","#e0ece8","鏡"),
jakotsubaba:()=>kz("jakotsubaba","#060a0a","#1a2a2a","#e0ece8","蛇"),
yamajiji:()=>kz("yamajiji","#060a0a","#1a2a2a","#e0ece8","爺"),
archangel:()=>kz("archangel","#0c0a10","#3a3458","#f4f0ff","大"),
angel:()=>kz("angel","#0c0a10","#3a3458","#f4f0ff","天"),
ariel:()=>kz("ariel","#0c0a10","#3a3458","#f4f0ff","獅"),
barachiel:()=>kz("barachiel","#0c0a10","#3a3458","#f4f0ff","祝"),
jehudiel:()=>kz("jehudiel","#0c0a10","#3a3458","#f4f0ff","讃"),
israfil:()=>kz("israfil","#0c0a10","#3a3458","#f4f0ff","笛"),
sitri:()=>kz("sitri","#08060a","#2a1a2a","#e8d8e8","豹"),
leraje:()=>kz("leraje","#08060a","#2a1a2a","#e8d8e8","弓"),
eligos:()=>kz("eligos","#08060a","#2a1a2a","#e8d8e8","槍"),
zepar:()=>kz("zepar","#08060a","#2a1a2a","#e8d8e8","紅"),
botis:()=>kz("botis","#08060a","#2a1a2a","#e8d8e8","蛇"),
bathin:()=>kz("bathin","#08060a","#2a1a2a","#e8d8e8","駿"),
aim:()=>kz("aim","#08060a","#2a1a2a","#e8d8e8","焔"),
naberius:()=>kz("naberius","#08060a","#2a1a2a","#e8d8e8","弁"),
berith:()=>kz("berith","#08060a","#2a1a2a","#e8d8e8","金"),
phenex:()=>kz("phenex","#08060a","#2a1a2a","#e8d8e8","鳳"),
halphas:()=>kz("halphas","#08060a","#2a1a2a","#e8d8e8","塔"),
raum:()=>kz("raum","#08060a","#2a1a2a","#e8d8e8","鴉"),
vepar:()=>kz("vepar","#08060a","#2a1a2a","#e8d8e8","潮"),
shax:()=>kz("shax","#08060a","#2a1a2a","#e8d8e8","鸛"),
balam:()=>kz("balam","#08060a","#2a1a2a","#e8d8e8","熊"),
gremory:()=>kz("gremory","#08060a","#2a1a2a","#e8d8e8","駱"),
orias:()=>kz("orias","#08060a","#2a1a2a","#e8d8e8","獅"),
zagan:()=>kz("zagan","#08060a","#2a1a2a","#e8d8e8","酒"),
andras:()=>kz("andras","#08060a","#2a1a2a","#e8d8e8","梟"),
cimeies:()=>kz("cimeies","#08060a","#2a1a2a","#e8d8e8","騎"),
amdusias:()=>kz("amdusias","#08060a","#2a1a2a","#e8d8e8","楽"),
decarabia:()=>kz("decarabia","#08060a","#2a1a2a","#e8d8e8","星"),
seere:()=>kz("seere","#08060a","#2a1a2a","#e8d8e8","翔"),
dantalion:()=>kz("dantalion","#08060a","#2a1a2a","#e8d8e8","面"),
adramelech:()=>kz("adramelech","#0a0606","#3a1a1a","#f0d8d0","孔"),
nisroch:()=>kz("nisroch","#0a0606","#3a1a1a","#f0d8d0","膳"),
mastema:()=>kz("mastema","#0a0606","#3a1a1a","#f0d8d0","試"),
azidahaka:()=>kz("azidahaka","#0a0606","#3a1a1a","#f0d8d0","蛇"),
lamashtu:()=>kz("lamashtu","#0a0606","#3a1a1a","#f0d8d0","夜"),
ravana:()=>kz("ravana","#0a0606","#3a1a1a","#f0d8d0","十"),
bakeneko:()=>kz("bakeneko","#060a0a","#1a2a2a","#e0ece8","猫"),
inugami:()=>kz("inugami","#060a0a","#1a2a2a","#e0ece8","犬"),
kudagitsune:()=>kz("kudagitsune","#060a0a","#1a2a2a","#e0ece8","管"),
ubume:()=>kz("ubume","#060a0a","#1a2a2a","#e0ece8","産"),
nureonna:()=>kz("nureonna","#060a0a","#1a2a2a","#e0ece8","濡"),
hyakume:()=>kz("hyakume","#060a0a","#1a2a2a","#e0ece8","目"),
tenome:()=>kz("tenome","#060a0a","#1a2a2a","#e0ece8","掌"),
onyudo:()=>kz("onyudo","#060a0a","#1a2a2a","#e0ece8","巨"),
tofukozo:()=>kz("tofukozo","#060a0a","#1a2a2a","#e0ece8","豆"),
konakijiji:()=>kz("konakijiji","#060a0a","#1a2a2a","#e0ece8","泣"),
sunakakebaba:()=>kz("sunakakebaba","#060a0a","#1a2a2a","#e0ece8","砂"),
oboroguruma:()=>kz("oboroguruma","#060a0a","#1a2a2a","#e0ece8","朧"),
kasha:()=>kz("kasha","#060a0a","#1a2a2a","#e0ece8","火"),
honeonna:()=>kz("honeonna","#060a0a","#1a2a2a","#e0ece8","骨"),
kiyohime:()=>kz("kiyohime","#060a0a","#1a2a2a","#e0ece8","清"),
tsurubeotoshi:()=>kz("tsurubeotoshi","#060a0a","#1a2a2a","#e0ece8","釣"),
makuragaeshi:()=>kz("makuragaeshi","#060a0a","#1a2a2a","#e0ece8","枕"),
tenjoname:()=>kz("tenjoname","#060a0a","#1a2a2a","#e0ece8","嘗"),
sunekosuri:()=>kz("sunekosuri","#060a0a","#1a2a2a","#e0ece8","擦"),
aburasumashi:()=>kz("aburasumashi","#060a0a","#1a2a2a","#e0ece8","油"),
kesaranpasaran:()=>kz("kesaranpasaran","#060a0a","#1a2a2a","#e0ece8","毛"),
kelpie:()=>kz("kelpie","#060a0a","#1a2a2a","#e0ece8","馬"),
brownie:()=>kz("brownie","#060a0a","#1a2a2a","#e0ece8","家"),
pixie:()=>kz("pixie","#060a0a","#1a2a2a","#e0ece8","悪"),
boggart:()=>kz("boggart","#060a0a","#1a2a2a","#e0ece8","騒"),
jikyo:()=>kz("jikyo","#0c0a08","#3a3028","#fff4e0","経"),
enko:()=>kz("enko","#0c0a08","#3a3028","#fff4e0","円"),
yuge:()=>kz("yuge","#0c0a08","#3a3028","#fff4e0","遊"),
rengwa:()=>kz("rengwa","#0c0a08","#3a3028","#fff4e0","蓮"),
seyaku:()=>kz("seyaku","#0c0a08","#3a3028","#fff4e0","薬"),
tokuo:()=>kz("tokuo","#0c0a08","#3a3028","#fff4e0","徳"),
itoku:()=>kz("itoku","#0c0a08","#3a3028","#fff4e0","威"),
enmeikan:()=>kz("enmeikan","#0c0a08","#3a3028","#fff4e0","延"),
shuho:()=>kz("shuho","#0c0a08","#3a3028","#fff4e0","宝"),
iwato:()=>kz("iwato","#0c0a08","#3a3028","#fff4e0","岩"),
nojo:()=>kz("nojo","#0c0a08","#3a3028","#fff4e0","静"),
anoku:()=>kz("anoku","#0c0a08","#3a3028","#fff4e0","耨"),
amadai:()=>kz("amadai","#0c0a08","#3a3028","#fff4e0","獅"),
ruri:()=>kz("ruri","#0c0a08","#3a3028","#fff4e0","瑠"),
kori:()=>kz("kori","#0c0a08","#3a3028","#fff4e0","蛤"),
rokuji:()=>kz("rokuji","#0c0a08","#3a3028","#fff4e0","時"),
fuhi:()=>kz("fuhi","#0c0a08","#3a3028","#fff4e0","悲"),
merofu:()=>kz("merofu","#0c0a08","#3a3028","#fff4e0","婦"),
gassho:()=>kz("gassho","#0c0a08","#3a3028","#fff4e0","合"),
ichinyo:()=>kz("ichinyo","#0c0a08","#3a3028","#fff4e0","如"),
funi:()=>kz("funi","#0c0a08","#3a3028","#fff4e0","二"),
jiren:()=>kz("jiren","#0c0a08","#3a3028","#fff4e0","持"),
shasui:()=>kz("shasui","#0c0a08","#3a3028","#fff4e0","灑"),
kanakabassa:()=>kz("kanakabassa","#0c0a06","#3a3020","#f4ecd8","喜"),
kanakabaridaja:()=>kz("kanakabaridaja","#0c0a06","#3a3020","#f4ecd8","鉢"),
sobinda:()=>kz("sobinda","#0c0a06","#3a3020","#f4ecd8","塔"),
nakura:()=>kz("nakura","#0c0a06","#3a3020","#f4ecd8","静"),
badara:()=>kz("badara","#0c0a06","#3a3020","#f4ecd8","渡"),
karika:()=>kz("karika","#0c0a06","#3a3020","#f4ecd8","象"),
bajarahottara:()=>kz("bajarahottara","#0c0a06","#3a3020","#f4ecd8","笑"),
jubaka:()=>kz("jubaka","#0c0a06","#3a3020","#f4ecd8","心"),
handaka:()=>kz("handaka","#0c0a06","#3a3020","#f4ecd8","探"),
nagasena:()=>kz("nagasena","#0c0a06","#3a3020","#f4ecd8","耳"),
ingada:()=>kz("ingada","#0c0a06","#3a3020","#f4ecd8","袋"),
banabasa:()=>kz("banabasa","#0c0a06","#3a3020","#f4ecd8","蕉"),
ajita:()=>kz("ajita","#0c0a06","#3a3020","#f4ecd8","眉"),
misshaku:()=>kz("misshaku","#0c0806","#3a2418","#f8e4d0","密"),
basusennin:()=>kz("basusennin","#0c0806","#3a2418","#f8e4d0","仙"),
mawaranyo:()=>kz("mawaranyo","#0c0806","#3a2418","#f8e4d0","女"),
gobujo:()=>kz("gobujo","#0c0806","#3a2418","#f8e4d0","浄"),
nandaryuo:()=>kz("nandaryuo","#0c0806","#3a2418","#f8e4d0","難"),
shakararyuo:()=>kz("shakararyuo","#0c0806","#3a2418","#f8e4d0","沙"),
magoraga:()=>kz("magoraga","#0c0806","#3a2418","#f8e4d0","睺"),
kubanda:()=>kz("kubanda","#0c0806","#3a2418","#f8e4d0","鳩"),
konjikikujaku:()=>kz("konjikikujaku","#0c0806","#3a2418","#f8e4d0","孔"),
awanagi:()=>kz("awanagi","#04101a","#1a4a6a","#e0f4ff","泡"),
tsuranagi:()=>kz("tsuranagi","#04101a","#1a3a5a","#e8f4ff","面"),
kuhizamochi:()=>kz("kuhizamochi","#06100a","#2a4a2a","#e8f8e0","瓢"),
ookotooshio:()=>kz("ookotooshio","#0e0a04","#4a3418","#f8e8c8","事"),
iwatsuchibiko:()=>kz("iwatsuchibiko","#0c0a06","#3a3428","#f0e8d8","礎"),
ootohiwake:()=>kz("ootohiwake","#0a0806","#3a2a1a","#f0e0c8","戸"),
amenofukio:()=>kz("amenofukio","#060a06","#2a3a2a","#e8f0e0","葺"),
ooyabiko:()=>kz("ooyabiko","#040c04","#1a3a1a","#e0f4d8","屋"),
kazamotsuwake:()=>kz("kazamotsuwake","#06080c","#2a3a4a","#e8f0f8","風"),
kurado:()=>kz("kurado","#020604","#1a2a1a","#d0e0d0","谷"),
otomatoiko:()=>kz("otomatoiko","#06040a","#2a1a3a","#e8e0f8","惑"),
amatsuhikone:()=>kz("amatsuhikone","#100a04","#4a2a10","#ffe8c8","津"),
ikutsuhikone:()=>kz("ikutsuhikone","#100a04","#4a2a10","#ffe8c8","活"),
kumanokusubi:()=>kz("kumanokusubi","#100a04","#4a2a10","#ffe8c8","熊"),
wakaukanome:()=>kz("wakaukanome","#080c02","#3a4a1a","#f4f8d8","若"),
jusanbutsu:()=>kz("jusanbutsu","#0e0a04","#4a3418","#fff0c8","十"),
kubira:()=>kz("kubira","#100604","#4a1a0a","#ffd8c0","宮"),
meikira:()=>kz("meikira","#100604","#4a1a0a","#ffd8c0","迷"),
anchira:()=>kz("anchira","#100604","#4a1a0a","#ffd8c0","安"),
anira:()=>kz("anira","#100604","#4a1a0a","#ffd8c0","頞"),
sanchira:()=>kz("sanchira","#100604","#4a1a0a","#ffd8c0","珊"),
indara:()=>kz("indara","#100604","#4a1a0a","#ffd8c0","因"),
haira:()=>kz("haira","#100604","#4a1a0a","#ffd8c0","波"),
makora:()=>kz("makora","#100604","#4a1a0a","#ffd8c0","摩"),
shindara:()=>kz("shindara","#100604","#4a1a0a","#ffd8c0","真"),
shotora:()=>kz("shotora","#100604","#4a1a0a","#ffd8c0","招"),
bikara:()=>kz("bikara","#100604","#4a1a0a","#ffd8c0","毘"),
sazuchi:()=>kz("sazuchi","#0e0a04","#4a3418","#f0dcb0","土"),
sagiri:()=>kz("sagiri","#0a0e12","#3a4a5a","#e8f0f8","霧"),
kayanohime:()=>kz("kayanohime","#081004","#2a4a1a","#e8f8c8","萱"),
awashima:()=>kz("awashima","#140a0e","#5a2a3a","#ffe0ea","淡"),
amenokaguyama:()=>kz("amenokaguyama","#04100a","#1a4a3a","#d8f0e0","香"),
yashimajinumi:()=>kz("yashimajinumi","#0e0804","#4a2a1a","#f8e0c8","八"),
ubusuna:()=>kz("ubusuna","#100a02","#4a3a1a","#fff0c8","産"),
kawayagami:()=>kz("kawayagami","#04100e","#1a4a4a","#d8f8f0","厠"),
hosogami:()=>kz("hosogami","#140404","#5a1a1a","#ffd8c8","疱"),
oshirasama:()=>kz("oshirasama","#100a04","#4a3418","#f8e8d0","桑"),
hakuryu:()=>kz("hakuryu","#06101a","#2a4a6a","#f0f8ff","白"),
kokuryu:()=>kz("kokuryu","#020408","#1a2a3a","#c8d8e8","黒"),
kuzuryu:()=>kz("kuzuryu","#04080c","#1a3a4a","#d0f0f0","九"),
izuna:()=>kz("izuna","#08060e","#3a2a4a","#f0e0ff","飯"),
matarajin:()=>kz("matarajin","#10040a","#4a1a3a","#ffd8ec","摩"),
shiragimyojin:()=>kz("shiragimyojin","#0c0a04","#3a3018","#f0e8d0","新"),
sekizanmyojin:()=>kz("sekizanmyojin","#140604","#5a1a12","#ffe0d0","赤"),
maouson:()=>kz("maouson","#04040e","#1a1a4a","#e0e0ff","魔"),
jurokuzenjin:()=>kz("jurokuzenjin","#0e0804","#4a2a12","#ffe8c8","護"),
nentobutsu:()=>kz("nentobutsu","#120a02","#5a3a0a","#fff0c0","灯"),
gohodoji:()=>kz("gohodoji","#04081a","#1a3a6a","#e0f0ff","護"),
sanshi:()=>kz("sanshi","#0e0804","#3a2a18","#f0e0c8","散"),
gohimitsu:()=>kz("gohimitsu","#140610","#5a1a3a","#ffe0f0","秘"),
rokujimyoo:()=>kz("rokujimyoo","#04061a","#1a2a5a","#e0e8ff","六"),
dairinmyoo:()=>kz("dairinmyoo","#0c0414","#3a1a5a","#f0e0ff","輪"),
iris:()=>kz("iris","#08061a","#3a2a6a","#f0e8ff","虹"),
hebe:()=>kz("hebe","#14060a","#6a2a3a","#ffe0e8","若"),
themis:()=>kz("themis","#06081a","#2a3a5a","#e0e8ff","律"),
rhea:()=>kz("rhea","#100a06","#4a3a2a","#ffe8d0","母"),
ouranos:()=>kz("ouranos","#02041a","#1a2a6a","#d0d8ff","天"),
thanatos:()=>kz("thanatos","#06060a","#2a2a3a","#e0e0f0","死"),
morpheus:()=>kz("morpheus","#06041a","#2a1a5a","#e0d8ff","夢"),
triton:()=>kz("triton","#021014","#1a4a5a","#c8f8ff","貝"),
tyche:()=>kz("tyche","#140c02","#6a5a1a","#fff0b0","運"),
erinyes:()=>kz("erinyes","#0a0406","#3a1a2a","#f0c8d0","讐"),
oceanus:()=>kz("oceanus","#020a14","#1a3a6a","#c8e8ff","洋"),
vidar:()=>kz("vidar","#060a06","#2a3a2a","#e0f0e0","黙"),
vali:()=>kz("vali","#100804","#4a2a1a","#ffd8b0","讐"),
ullr:()=>kz("ullr","#040a14","#1a3a5a","#e0f0ff","弓"),
gefjon:()=>kz("gefjon","#100c04","#4a3a1a","#fff0c8","鋤"),
aegir:()=>kz("aegir","#020a10","#1a3a4a","#c8f0ff","宴"),
ran:()=>kz("ran","#020810","#1a2a4a","#c0d8f0","網"),
forseti:()=>kz("forseti","#100c04","#4a4a2a","#fff4c8","裁"),
atum:()=>kz("atum","#120a02","#5a4a1a","#ffe8a0","創"),
shu:()=>kz("shu","#040c14","#2a4a6a","#e0f4ff","気"),
tefnut:()=>kz("tefnut","#140804","#6a2a1a","#ffd0a0","雫"),
geb:()=>kz("geb","#061004","#2a4a1a","#e0ffd0","地"),
taweret:()=>kz("taweret","#04100c","#1a4a3a","#c8f0e0","産"),
hapi:()=>kz("hapi","#021014","#1a4a5a","#c8f8ff","溢"),
neith:()=>kz("neith","#08061a","#2a2a5a","#e0d8ff","織"),
khonsu:()=>kz("khonsu","#04061a","#1a2a5a","#e8eeff","旅"),
diancecht:()=>kz("diancecht","#041008","#1a4a3a","#d0ffe8","医"),
goibniu:()=>kz("goibniu","#100604","#4a2a1a","#ffd0a0","鍛"),
lir:()=>kz("lir","#040a14","#1a3a5a","#e0f0ff","白"),
dashavatara:()=>kz("dashavatara","#04081a","#1a2a6a","#c8d8ff","化"),
rati:()=>kz("rati","#14060c","#6a2a4a","#ffd8ec","恋"),
vishvakarma:()=>kz("vishvakarma","#120a04","#5a3a1a","#ffe0b0","匠"),
adad:()=>kz("adad","#04081a","#1a2a5a","#c8d8ff","嵐"),
ashur:()=>kz("ashur","#100c02","#4a3a1a","#fff0b0","翼"),
iwamado:()=>kz("iwamado","#08080a","#3a3a3a","#f0f0e8","門"),
omiyanome:()=>kz("omiyanome","#14060c","#5a1a3a","#ffd8ec","宮"),
futsunomitama:()=>kz("futsunomitama","#040814","#1a2a4a","#d0e0ff","剣"),
izasawake:()=>kz("izasawake","#040c10","#1a3a4a","#d8f0ff","気"),
ikushima:()=>kz("ikushima","#061004","#2a4a2a","#e0ffd8","島"),
yafune:()=>kz("yafune","#100a04","#4a3a1a","#ffe8c8","屋"),
toshitoku:()=>kz("toshitoku","#140c02","#6a4a0a","#fff0b0","恵"),
konjin:()=>kz("konjin","#0a0804","#3a3a1a","#fff0c0","金"),
daishogun:()=>kz("daishogun","#100406","#4a1a2a","#ffd0d8","将"),
mikaeri:()=>kz("mikaeri","#120a02","#5a3a1a","#ffe8b0","返"),
seiryojishaka:()=>kz("seiryojishaka","#0e0a06","#3a3028","#f8f0e0","生"),
shichibutsuyakushi:()=>kz("shichibutsuyakushi","#020c14","#1a3a5a","#c0e8ff","七"),
guze:()=>kz("guze","#100c04","#4a3a1a","#fff0c8","救"),
yumechigai:()=>kz("yumechigai","#06061a","#2a2a5a","#e8e4ff","夢"),
kudara:()=>kz("kudara","#0a0c0e","#2a3a4a","#e8f0f8","百"),
ichiyo:()=>kz("ichiyo","#041008","#1a4a2a","#d8ffe0","葉"),
basara:()=>kz("basara","#140402","#6a1a0a","#ffc0a0","伐"),
zennishi:()=>kz("zennishi","#140a04","#5a3a1a","#ffe8c8","善"),
koryufukko:()=>kz("koryufukko","#060c04","#2a3a1a","#e8f8d8","虎"),
daruma:()=>kz("daruma","#140202","#5a0a0a","#ffd0c0","達"),
yasakatome:()=>kz("yasakatome","#040a14","#2a4a6a","#e0f0ff","諏"),
ajisuki:()=>kz("ajisuki","#04081a","#1a2a5a","#c8d8ff","鉏"),
takehazuchi:()=>kz("takehazuchi","#0a060c","#3a2a3a","#f0e0f0","倭"),
amenomikage:()=>kz("amenomikage","#080a04","#3a4a2a","#f0f8d8","影"),
torifune:()=>kz("torifune","#040a14","#1a3a5a","#d0f0ff","船"),
oyamakui:()=>kz("oyamakui","#060c04","#2a4a1a","#e8f8d0","咋"),
wakeikazuchi:()=>kz("wakeikazuchi","#04061a","#1a2a6a","#d8e0ff","雷"),
taketsunumi:()=>kz("taketsunumi","#04060a","#1a2a2a","#e0e8e8","烏"),
kumano:()=>kz("kumano","#140604","#5a1a1a","#ffd0b0","熊"),
itsunoohabari:()=>kz("itsunoohabari","#04080e","#1a2a4a","#d8e8ff","刃"),
tanabatahime:()=>kz("tanabatahime","#0c0610","#4a2a4a","#ffe0f0","機"),
mikumari:()=>kz("mikumari","#021014","#1a4a5a","#d0f8ff","分"),
magatsuhi:()=>kz("magatsuhi","#08040a","#2a1a2a","#e0c8e0","禍"),
naobi:()=>kz("naobi","#041008","#1a4a3a","#d8fff0","直"),
nakisawame:()=>kz("nakisawame","#04061a","#1a2a5a","#d8e4ff","涙"),
yaikazuchi:()=>kz("yaikazuchi","#04040e","#1a1a3a","#c8c8ff","八"),
chigaeshi:()=>kz("chigaeshi","#060606","#2a2a2a","#e8e8e8","塞"),
okamuzumi:()=>kz("okamuzumi","#140608","#6a2a3a","#ffd0d8","桃"),
mitoshi:()=>kz("mitoshi","#120c02","#5a4a1a","#fff0b0","稔"),
tanokami:()=>kz("tanokami","#061004","#2a4a1a","#e8ffd8","田"),
okitsuhiko:()=>kz("okitsuhiko","#140804","#5a2a1a","#ffd0a0","竈"),
kamuoichi:()=>kz("kamuoichi","#120a04","#5a3a1a","#ffe0b8","市"),
kisagai:()=>kz("kisagai","#140a08","#5a3a3a","#ffe0d8","貝"),
hakuto:()=>kz("hakuto","#0c0c10","#3a3a4a","#ffffff","兎"),
amatsumara:()=>kz("amatsumara","#100806","#4a2a1a","#ffd8b8","鉄"),
shijoko:()=>kz("shijoko","#140602","#7a2a0a","#ffd080","熾"),
gokoshiyui:()=>kz("gokoshiyui","#0e0a04","#4a3a1a","#fff0d0","髪"),
shakasanzon:()=>kz("shakasanzon","#100c04","#4a3a1a","#fff0c0","尊"),
tanjobutsu:()=>kz("tanjobutsu","#140c02","#6a5a1a","#fff4b0","誕"),
ryuzu:()=>kz("ryuzu","#04100e","#1a4a4a","#d0fff0","龍"),
takimi:()=>kz("takimi","#040a14","#1a3a5a","#d8f0ff","滝"),
shokyo:()=>kz("shokyo","#04081a","#1a2a5a","#c8d8ff","頸"),
koyasu:()=>kz("koyasu","#14080e","#5a2a3a","#ffe0ec","安"),
mariakannon:()=>kz("mariakannon","#0c0c10","#3a3a4a","#ffffff","慈"),
togenuki:()=>kz("togenuki","#0a0a0c","#3a3a40","#f0f0f8","棘"),
enmeijizo:()=>kz("enmeijizo","#0c0a08","#3a3028","#f8f0e0","寿"),
tokaimonju:()=>kz("tokaimonju","#040a14","#1a3a5a","#d0e8ff","海"),
fugenenmei:()=>kz("fugenenmei","#0e0c08","#4a4a3a","#ffffff","延"),
hachidaimyoo:()=>kz("hachidaimyoo","#140402","#6a1a0a","#ffc080","八"),
munosho:()=>kz("munosho","#04100c","#1a4a3a","#c8f0e0","勝"),
kongodoji:()=>kz("kongodoji","#04081a","#1a2a6a","#c0d0ff","童"),
nijuhachibushu:()=>kz("nijuhachibushu","#0e0a06","#4a3a1a","#fff0d0","廿"),
kongara:()=>kz("kongara","#100c08","#4a3a2a","#fff4e0","矜"),
seitaka:()=>kz("seitaka","#140402","#6a1a0a","#ffc0a0","吒"),
sanmendaikoku:()=>kz("sanmendaikoku","#0a0806","#3a3028","#ffe8c0","三"),
tobatsu:()=>kz("tobatsu","#06060e","#2a2a4a","#e0e0ff","兜"),
daijizaiten:()=>kz("daijizaiten","#04061a","#1a2a5a","#d0d8ff","自"),
naraenten:()=>kz("naraenten","#04081a","#1a2a6a","#c8d8ff","那"),
shubodai:()=>kz("shubodai","#06080c","#2a3a4a","#e8f0ff","解"),
furuna:()=>kz("furuna","#100a04","#4a3a1a","#ffe8c0","説"),
kasennen:()=>kz("kasennen","#080a04","#3a4a2a","#f0f8e0","論"),
anaritsu:()=>kz("anaritsu","#04061a","#1a2a5a","#d8e0ff","眼"),
upari:()=>kz("upari","#0a0806","#3a3028","#f8f0e0","律"),
ragora:()=>kz("ragora","#08061a","#2a2a4a","#e0d8ff","密"),
helios:()=>kz("helios","#140c02","#7a5a0a","#ffe880","陽"),
selene:()=>kz("selene","#06081a","#2a3a6a","#e8eeff","月"),
eos:()=>kz("eos","#140608","#6a2a3a","#ffd0d8","暁"),
nyx:()=>kz("nyx","#020210","#1a1a4a","#c8c8ff","夜"),
hypnos:()=>kz("hypnos","#04061a","#1a2a5a","#d0d8ff","眠"),
asclepius:()=>kz("asclepius","#041008","#1a4a3a","#d0ffe8","医"),
nemesis:()=>kz("nemesis","#08060c","#2a2a3a","#e0d8f0","罰"),
muses:()=>kz("muses","#120610","#5a2a4a","#ffd8f0","詩"),
moirai:()=>kz("moirai","#08060e","#2a2a4a","#e8e0ff","糸"),
atlas:()=>kz("atlas","#0a0804","#3a2a1a","#f0e0c0","支"),
bragi:()=>kz("bragi","#100a04","#4a3a1a","#ffe8c0","吟"),
mimir:()=>kz("mimir","#040a0c","#1a3a4a","#c8f0ff","泉"),
ymir:()=>kz("ymir","#060a10","#2a3a4a","#e0f0ff","巨"),
surtr:()=>kz("surtr","#140402","#7a1a0a","#ffb060","炎"),
norns:()=>kz("norns","#06080c","#2a3a4a","#e0e8ff","運"),
sif:()=>kz("sif","#100c02","#5a4a1a","#fff0a0","麦"),
ptah:()=>kz("ptah","#04100c","#1a4a3a","#c8f0e0","匠"),
nephthys:()=>kz("nephthys","#08061a","#2a2a5a","#d8d0ff","護"),
maat:()=>kz("maat","#120e02","#5a4a1a","#fff0b0","理"),
bes:()=>kz("bes","#100804","#4a2a1a","#ffd8b0","笑"),
sobek:()=>kz("sobek","#04100a","#1a4a2a","#c8f0d0","鰐"),
nut:()=>kz("nut","#02041a","#1a1a5a","#d0d8ff","天"),
khepri:()=>kz("khepri","#040a1a","#1a3a6a","#ffe080","甲"),
apep:()=>kz("apep","#06020a","#2a1a3a","#e0c0ff","蛇"),
ogma:()=>kz("ogma","#060a0c","#2a3a4a","#e0f0f8","文"),
epona:()=>kz("epona","#0c0a06","#3a3a2a","#f8f0d8","馬"),
belenus:()=>kz("belenus","#140a02","#6a4a0a","#ffe090","光"),
aengus:()=>kz("aengus","#140610","#5a2a4a","#ffd8ec","恋"),
ceridwen:()=>kz("ceridwen","#08061a","#2a1a4a","#e0d0ff","釜"),
ereshkigal:()=>kz("ereshkigal","#06040a","#2a1a3a","#d8c8f0","冥"),
nanna:()=>kz("nanna","#04061a","#1a2a5a","#e0e8ff","月"),
nergal:()=>kz("nergal","#140402","#6a1a0a","#ffc080","疫"),
ninhursag:()=>kz("ninhursag","#080c04","#3a4a1a","#f0f8d0","母"),
dumuzi:()=>kz("dumuzi","#060c04","#2a4a1a","#e8f8d0","羊"),
nabu:()=>kz("nabu","#040814","#1a2a5a","#d0e0ff","書"),
kama:()=>kz("kama","#14060c","#6a2a4a","#ffd0e8","愛"),
chandra:()=>kz("chandra","#06081a","#2a3a6a","#eef2ff","月"),
vayu:()=>kz("vayu","#040c10","#1a4a5a","#d8f8ff","息"),
juroku_rakan:()=>kz("juroku_rakan","#0e0a04","#4a3a1a","#ffe8c0","十"),
gohyaku:()=>kz("gohyaku","#0a0a06","#3a3a2a","#f0f0d8","五"),
binzuru:()=>kz("binzuru","#140804","#5a2a1a","#ffd0b0","撫"),
kasho:()=>kz("kasho","#0c0a06","#3a3a2a","#f8f0d8","葉"),
anan:()=>kz("anan","#060a10","#2a3a4a","#e0ecff","聞"),
mokuren:()=>kz("mokuren","#06061a","#2a2a4a","#e0e0ff","通"),
sharihotsu:()=>kz("sharihotsu","#100c02","#4a4a1a","#fff4c0","智"),
handoku:()=>kz("handoku","#061004","#2a4a1a","#e8ffd8","掃"),
lucifuge:()=>kz("lucifuge","#060404","#2a1a1a","#e0c8b0","避"),
satanachia:()=>kz("satanachia","#100406","#4a1a2a","#f0c0c8","将"),
agaliarept:()=>kz("agaliarept","#04060a","#1a2a3a","#d0e0f0","秘"),
fleurety:()=>kz("fleurety","#02020a","#1a1a3a","#c8c8f0","夜"),
sargatanas:()=>kz("sargatanas","#080604","#3a2a1a","#f0d8c0","隠"),
nebiros:()=>kz("nebiros","#060406","#2a1a2a","#e8d0e8","監"),
shemhazai:()=>kz("shemhazai","#08060e","#2a2a4a","#e0d8ff","誓"),
penemue:()=>kz("penemue","#04060c","#1a2a4a","#d8e4ff","筆"),
kyonshi:()=>kz("kyonshi","#040a08","#1a3a2a","#d0f0e0","殭"),
nenju:()=>kz("nenju","#140402","#6a1a0a","#ffc080","年"),
gahi:()=>kz("gahi","#0a0404","#3a1a1a","#f0d0d0","皮"),
sanso:()=>kz("sanso","#0a0804","#3a2a1a","#f0e0c0","魈"),
chimimoryo:()=>kz("chimimoryo","#060806","#2a3a2a","#e0f0e0","魍"),
hakujashi:()=>kz("hakujashi","#08080c","#3a3a4a","#ffffff","蛇"),
jinmenken:()=>kz("jinmenken","#0a0806","#3a2a1a","#f0d8c0","犬"),
teketeke:()=>kz("teketeke","#08040a","#2a1a2a","#e8d0e8","テ"),
merisan:()=>kz("merisan","#100608","#4a1a2a","#ffd8e8","電"),
turbobaba:()=>kz("turbobaba","#0a0a04","#3a3a1a","#f8f8d0","速"),
akamanto:()=>kz("akamanto","#100204","#4a0a1a","#ffc0c8","赤"),
kunekune:()=>kz("kunekune","#0c0c08","#4a4a3a","#ffffff","揺"),
hasshakusama:()=>kz("hasshakusama","#0c0c10","#3a3a4a","#ffffff","八"),
chiisaioji:()=>kz("chiisaioji","#0c0a06","#3a3a2a","#f8f0e0","小"),
salamander:()=>kz("salamander","#140402","#7a2a0a","#ffc080","焔"),
undine:()=>kz("undine","#020a14","#1a3a6a","#c8e8ff","泉"),
sylph:()=>kz("sylph","#040c14","#2a4a6a","#e8f8ff","翔"),
dryad:()=>kz("dryad","#041004","#1a4a1a","#d8ffc8","樹"),
nymph:()=>kz("nymph","#041010","#1a4a4a","#d8fff0","精"),
wisp:()=>kz("wisp","#040a06","#1a3a2a","#d0ffd8","灯"),
hayaakitsu:()=>kz("hayaakitsu","#020a14","#1a3a6a","#c0e0ff","潮"),
ibukidonushi:()=>kz("ibukidonushi","#040c10","#1a4a5a","#d8f8ff","吹"),
hayasasura:()=>kz("hayasasura","#08060e","#2a2a4a","#e0d8ff","須"),
amatsumika:()=>kz("amatsumika","#04041a","#1a1a5a","#d8d8ff","星"),
kuebiko:()=>kz("kuebiko","#100c04","#4a3a1a","#ffe8b0","知"),
takaokami:()=>kz("takaokami","#020a14","#1a3a5a","#b0d8ff","龗"),
wakumusubi:()=>kz("wakumusubi","#061004","#2a4a1a","#e0ffc8","産"),
amenomahitotsu:()=>kz("amenomahitotsu","#100602","#5a2a0a","#ffc080","鍛"),
amanosagume:()=>kz("amanosagume","#08040a","#3a1a3a","#e8c8e8","探"),
shitateru:()=>kz("shitateru","#140804","#6a3a1a","#ffd8b0","照"),
yagamihime:()=>kz("yagamihime","#140810","#5a2a3a","#ffe0ec","兎"),
isotakeru:()=>kz("isotakeru","#041004","#1a4a1a","#d8ffc8","林"),
kamiyonanayo:()=>kz("kamiyonanayo","#0c0a04","#4a3a1a","#ffe8c0","七"),
surya:()=>kz("surya","#140c02","#7a5a0a","#ffe880","陽"),
yama:()=>kz("yama","#04060e","#1a2a3a","#c0d0e8","閻"),
kubera:()=>kz("kubera","#120a02","#5a4a1a","#ffe8a0","財"),
varuna:()=>kz("varuna","#020814","#1a2a5a","#b0d0ff","律"),
ganga:()=>kz("ganga","#021014","#1a4a5a","#c8f8ff","河"),
taho:()=>kz("taho","#120a02","#5a4a1a","#ffe8a0","塔"),
kakoshichibutsu:()=>kz("kakoshichibutsu","#0c0a06","#3a3a2a","#fff0d0","七"),
ichijikinrin:()=>kz("ichijikinrin","#140c02","#7a5a0a","#fff0a0","輪"),
godaikokuzo:()=>kz("godaikokuzo","#04081a","#1a2a5a","#d0e0ff","五"),
yakuo:()=>kz("yakuo","#041008","#1a4a3a","#c8ffe8","薬"),
jofukyo:()=>kz("jofukyo","#081004","#3a4a1a","#f0ffc8","礼"),
myoken:()=>kz("myoken","#04041a","#1a1a5a","#e0e0ff","妙"),
godairiki:()=>kz("godairiki","#140602","#6a2a0a","#ffc890","力"),
nijugobosatsu:()=>kz("nijugobosatsu","#140810","#5a2a4a","#ffe0f0","迎"),
sanjusankannon:()=>kz("sanjusankannon","#12060e","#5a2a4a","#ffd8ec","卅"),
yoryu:()=>kz("yoryu","#061006","#2a4a2a","#e0ffe0","柳"),
gyoran:()=>kz("gyoran","#020a12","#1a3a5a","#c8e8ff","魚"),
rokujizo:()=>kz("rokujizo","#0a0a0c","#3a3a40","#f0f0f8","六"),
shogunjizo:()=>kz("shogunjizo","#140604","#5a2a1a","#ffc8a0","勝"),
daigensui:()=>kz("daigensui","#08040e","#2a1a4a","#e0c8ff","帥"),
shomenkongo:()=>kz("shomenkongo","#020a1a","#1a2a5a","#b0d0ff","庚"),
hachibushu:()=>kz("hachibushu","#0a0806","#3a2a1a","#f0d8b8","八"),
karura:()=>kz("karura","#140a02","#6a4a0a","#ffe080","迦"),
kinnara:()=>kz("kinnara","#08061a","#2a2a5a","#e0d8ff","歌"),
kendatsuba:()=>kz("kendatsuba","#041010","#1a4a4a","#d0fff0","香"),
yasha:()=>kz("yasha","#0a0404","#3a1a1a","#f0c8c8","夜"),
jinja:()=>kz("jinja","#100a04","#4a3a1a","#ffe0b0","沙"),
shukongoshin:()=>kz("shukongoshin","#0a0604","#3a2a1a","#f0d0b0","執"),
jurasetsunyo:()=>kz("jurasetsunyo","#14060c","#5a1a3a","#ffd0e0","刹"),
hannyashingyo:()=>kz("hannyashingyo","#100c04","#5a4a1a","#fff0c0","空"),
enmeijukku:()=>kz("enmeijukku","#14080e","#5a2a3a","#ffd8e8","延"),
kannongyo:()=>kz("kannongyo","#14060c","#5a1a3a","#ffd0e0","観"),
amidakyo:()=>kz("amidakyo","#120c02","#5a4a1a","#ffe8a0","陀"),
hokekyo:()=>kz("hokekyo","#140404","#6a1a1a","#ffd0c0","華"),
kongokyo:()=>kz("kongokyo","#06080c","#2a3a4a","#e8f0ff","剛"),
yuimakyo:()=>kz("yuimakyo","#04100c","#1a4a3a","#c8f0e0","維"),
muryojukyo:()=>kz("muryojukyo","#120a02","#5a3a1a","#ffe0a0","願"),
kanmuryojukyo:()=>kz("kanmuryojukyo","#140802","#6a3a1a","#ffc890","観"),
kegonkyo:()=>kz("kegonkyo","#0c0614","#3a2a5a","#e8d8ff","厳"),
yakushikyo:()=>kz("yakushikyo","#020c14","#1a3a5a","#a8e0ff","薬"),
dainichikyo:()=>kz("dainichikyo","#140602","#6a2a1a","#ffd0a0","因"),
kongochokyo:()=>kz("kongochokyo","#04081a","#1a2a6a","#c8d8ff","頂"),
rishukyo:()=>kz("rishukyo","#12060e","#5a2a4a","#ffd0ec","趣"),
nehangyo:()=>kz("nehangyo","#06060e","#2a2a4a","#e0e0ff","涅"),
jizokyo:()=>kz("jizokyo","#0a0806","#3a3028","#f0e0c8","願"),
kushinada:()=>kz("kushinada","#140408","#5a1a2a","#ffd0dc","櫛"),
suseri:()=>kz("suseri","#10040c","#4a1a3a","#ffc8e8","勢"),
kotoshironushi:()=>kz("kotoshironushi","#04100e","#1a4a4a","#c8f0ff","託"),
oshihomimi:()=>kz("oshihomimi","#100c02","#5a4a1a","#fff0b0","穂"),
ugaya:()=>kz("ugaya","#040a10","#1a3a4a","#d8f0ff","鵜"),
tamayori:()=>kz("tamayori","#040c14","#1a3a5a","#c8e8ff","依"),
iwanaga:()=>kz("iwanaga","#08080a","#3a3a4a","#e8e8f0","岩"),
futsunushi:()=>kz("futsunushi","#040814","#1a2a4a","#c8d8ff","剣"),
amenohohi:()=>kz("amenohohi","#080c04","#3a4a1a","#e8f8c0","穂"),
amenowakahiko:()=>kz("amenowakahiko","#04060e","#1a2a4a","#d8e0ff","矢"),
futodama:()=>kz("futodama","#0e0a04","#4a3a1a","#fff0c8","幣"),
amenohiwashi:()=>kz("amenohiwashi","#0e0804","#4a2a1a","#ffd8a8","鷲"),
shinatsuhiko:()=>kz("shinatsuhiko","#040c10","#1a4a5a","#d8f8ff","風"),
kukunochi:()=>kz("kukunochi","#040e04","#1a4a1a","#d8ffc8","木"),
mizuhanome:()=>kz("mizuhanome","#020a14","#1a3a6a","#c8e8ff","水"),
haniyasu:()=>kz("haniyasu","#100804","#5a3a1a","#ffd8a8","土"),
kanayama:()=>kz("kanayama","#100a02","#5a3a0a","#ffd880","金"),
ogetsuhime:()=>kz("ogetsuhime","#100a04","#5a3a1a","#ffe0a0","粟"),
ukemochi:()=>kz("ukemochi","#0a0804","#3a3a2a","#fff0c8","保"),
otoshi:()=>kz("otoshi","#140604","#6a2a0a","#ffd8a0","年"),
shiotsuchi:()=>kz("shiotsuchi","#040a10","#1a3a5a","#d0f0ff","塩"),
gozutenno:()=>kz("gozutenno","#140404","#5a1a1a","#ffc8a0","牛"),
zaogongen:()=>kz("zaogongen","#04081a","#1a2a6a","#a0c0ff","蔵"),
konpira:()=>kz("konpira","#100a02","#4a3a1a","#ffe8a0","金"),
sanbokojin:()=>kz("sanbokojin","#140402","#6a1a0a","#ffc080","荒"),
ugajin:()=>kz("ugajin","#0e0c06","#4a4a2a","#fff8d8","宇"),
dosojin:()=>kz("dosojin","#080a04","#3a4a2a","#f0f8d0","道"),
indra:()=>kz("indra","#04081a","#1a2a6a","#c8d8ff","雷"),
agni:()=>kz("agni","#140402","#7a2a0a","#ffc080","火"),
krishna:()=>kz("krishna","#040a1a","#1a3a6a","#c8e0ff","笛"),
rama:()=>kz("rama","#040e08","#1a4a2a","#c8f0d8","弓"),
sarasvati:()=>kz("sarasvati","#0c0c14","#3a3a5a","#ffffff","琵"),
kali:()=>kz("kali","#04040e","#1a1a3a","#c0c8ff","黒"),
durga:()=>kz("durga","#140602","#6a2a0a","#ffd080","虎"),
skanda:()=>kz("skanda","#140802","#6a3a0a","#ffe0a0","孔"),
kongokai:()=>kz("kongokai","#0e0a04","#5a4a1a","#ffe8a0","剛"),
taizokai:()=>kz("taizokai","#140604","#6a2a1a","#ffd0a0","胎"),
kongosatta:()=>kz("kongosatta","#0e0a04","#5a4a1a","#ffe8a0","薩"),
juroku:()=>kz("juroku","#0e0a04","#5a4a1a","#ffe8a0","十"),
shiharamitsu:()=>kz("shiharamitsu","#100a10","#4a2a4a","#ffd8f0","蜜"),
hachikuyo:()=>kz("hachikuyo","#120610","#5a2a4a","#ffd0e8","供"),
shisho:()=>kz("shisho","#060a10","#2a3a5a","#d8e8ff","鉤"),
kengo16:()=>kz("kengo16","#080a04","#3a4a2a","#e8f0c8","賢"),
nijutten:()=>kz("nijutten","#0a0804","#3a2a1a","#f0d8b0","廿"),
hodo:()=>kz("hodo","#140604","#6a1a1a","#ffc0a0","幢"),
kaifuke:()=>kz("kaifuke","#140e02","#6a5a1a","#fff0a0","華"),
tenkurai:()=>kz("tenkurai","#040814","#1a2a4a","#c8d8ff","鼓"),
issaichiin:()=>kz("issaichiin","#140602","#7a2a0a","#ffe0a0","印"),
butsugen:()=>kz("butsugen","#0e0c08","#4a4030","#fff8e8","眼"),
juntei:()=>kz("juntei","#140810","#5a2a4a","#ffd8ec","准"),
hannya:()=>kz("hannya","#0e0a04","#5a4a1a","#ffe8a0","般"),
fukukenjaku:()=>kz("fukukenjaku","#0a0810","#3a2a4a","#f0e0ff","索"),
byakue:()=>kz("byakue","#0c0c10","#3a3a4a","#ffffff","白"),
tara:()=>kz("tara","#04100a","#1a4a3a","#c8ffe0","多"),
bikuchi:()=>kz("bikuchi","#140604","#5a2a1a","#ffc8a0","眉"),
hae:()=>kz("hae","#061004","#2a4a1a","#e0ffc8","葉"),
daizuiku:()=>kz("daizuiku","#120a04","#5a3a1a","#ffe0b0","随"),
jogaisho:()=>kz("jogaisho","#04081a","#1a2a5a","#d8e8ff","除"),
katen:()=>kz("katen","#140402","#7a1a0a","#ffc080","火"),
rasetsuten:()=>kz("rasetsuten","#0a0408","#3a1a2a","#f0c0d0","刹"),
futen:()=>kz("futen","#040a10","#1a3a4a","#d0f0ff","嵐"),
ishanaten:()=>kz("ishanaten","#04061a","#1a2a5a","#c8d0ff","伊"),
chiten:()=>kz("chiten","#100a04","#4a3a1a","#ffe0b0","地"),
kuyo:()=>kz("kuyo","#04061a","#1a2a5a","#ffe8a0","曜"),
nijuhasshuku:()=>kz("nijuhasshuku","#04061a","#1a1a4a","#d8e0ff","宿"),
kuninotokotachi:()=>kz("kuninotokotachi","#0e0a04","#4a3a1a","#f0e0b0","国"),
nigihayahi:()=>kz("nigihayahi","#040a14","#2a3a5a","#c8d8ff","磐"),
omoikane:()=>kz("omoikane","#040a14","#1a3a6a","#c0d8ff","思"),
tamanoya:()=>kz("tamanoya","#040e0a","#1a4a3a","#bff0d8","勾"),
ishikoridome:()=>kz("ishikoridome","#0a0a0e","#3a3a4a","#f0f0ff","鏡"),
juudaideshi:()=>kz("juudaideshi","#0e0a04","#4a3a1a","#f0e0c0","弟"),
suiten:()=>kz("suiten","#040a1a","#1a3a6a","#a0d0ff","水"),
nitten:()=>kz("nitten","#140c04","#7a5a1a","#ffe08a","陽"),
gatten:()=>kz("gatten","#06081a","#2a3a6a","#e8eeff","朧"),
amun:()=>kz("amun","#040a1a","#1a3a6a","#c0d0ff","隠"),
hathor:()=>kz("hathor","#14040a","#5a1a3a","#ffc0d8","愛"),
sekhmet:()=>kz("sekhmet","#140602","#6a2a0a","#ffb060","獅"),
idun:()=>kz("idun","#040e04","#2a5a2a","#e8ffb0","林"),
njord:()=>kz("njord","#040a10","#1a3a4a","#bfe8ff","港"),
skadi:()=>kz("skadi","#060a14","#3a4a6a","#e8f4ff","雪"),
nuada:()=>kz("nuada","#08080c","#3a3a4a","#e8ecff","銀"),
arianrhod:()=>kz("arianrhod","#04061a","#2a2a5a","#e0e4ff","輪"),
nata:()=>kz("nata","#140404","#6a1a1a","#ffb080","輪"),
jirou:()=>kz("jirou","#04080e","#1a3a4a","#c0e0ff","眼"),
kamadogami:()=>kz("kamadogami","#140a04","#5a3a1a","#ffd0a0","竈"),
samael:()=>kz("samael","#06040a","#2a1a2a","#e0c0e8","毒"),
agares:()=>kz("agares","#060a04","#2a3a1a","#d8e8b0","鰐"),
vassago:()=>kz("vassago","#08060c","#2a2a3a","#e0d8ff","眼"),
barbatos:()=>kz("barbatos","#040a04","#1a3a1a","#c8f0c0","鳥"),
focalor:()=>kz("focalor","#020812","#1a2a4a","#b0d0ff","嵐"),
malphas:()=>kz("malphas","#06060a","#2a2a3a","#d0d0e8","烏"),
ose:()=>kz("ose","#0e0a04","#3a2a1a","#f0d8a0","豹"),
behemoth:()=>kz("behemoth","#0a0804","#3a2a1a","#e8d0b0","獣"),
yukinko:()=>kz("yukinko","#060a14","#2a3a5a","#f0f8ff","雪"),
nuppeppo:()=>kz("nuppeppo","#0e0806","#4a3a2a","#f0d8c8","肉"),
ipponndatara:()=>kz("ipponndatara","#0a0a0a","#3a3a3a","#f0e8e0","踏"),
hihi:()=>kz("hihi","#0e0804","#4a2a1a","#f0c8a0","猿"),
hyosube:()=>kz("hyosube","#060a04","#2a3a1a","#d8f0b0","笑"),
akashaguma:()=>kz("akashaguma","#140604","#5a1a1a","#ffb0a0","赤"),
troll:()=>kz("troll","#060a06","#2a3a2a","#e0f0d0","岩"),
leprechaun:()=>kz("leprechaun","#041004","#1a4a1a","#ffe08a","靴"),
banshee:()=>kz("banshee","#06080c","#2a3a4a","#e0e8f0","泣"),
gnome:()=>kz("gnome","#0a0804","#3a2a1a","#ffc8a0","土"),
hakutaku:()=>kz("hakutaku","#0e0c08","#4a4a3a","#fff8e8","澤"),
toutetsu:()=>kz("toutetsu","#0a0804","#3a2a1a","#e0c080","饕"),
bahamut:()=>kz("bahamut","#020812","#1a2a4a","#a0d0ff","魚"),
wyvern:()=>kz("wyvern","#040a04","#2a3a1a","#d8f0b0","翼"),
sleipnir:()=>kz("sleipnir","#060810","#2a3040","#e0e8ff","駿"),
azurite:()=>gm("azurite","#0a1a5a","#5a8aff","cab"),
chrysocolla:()=>gm("chrysocolla","#0a4a5a","#7ae0e0","cab"),
larimar:()=>gm("larimar","#2a7aa0","#d0f4ff","cab"),
sugilite:()=>gm("sugilite","#3a0a5a","#d08aff","cab"),
charoite:()=>gm("charoite","#4a1a6a","#e0b0ff","cab"),
hematite:()=>gm("hematite","#1a1a2a","#b0b0c0","cab"),
bluelace:()=>gm("bluelace","#4a7ab0","#e0f0ff","cab"),
ceres:()=>zd("ceres","穀"),
eris:()=>zd("eris","争"),
vega:()=>zd("vega","織"),
altair:()=>zd("altair","彦"),
polaris:()=>zd("polaris","極"),
sumiyoshi:()=>kz("sumiyoshi","#04101a","#1f4a7a","#bfe0ff","住"),
tagorihime:()=>kz("tagorihime","#040e14","#1a4a5a","#cfeaff","沖"),
tagitsuhime:()=>kz("tagitsuhime","#040a1a","#2a4a7a","#d0e8ff","湍"),
ususama:()=>kz("ususama","#140402","#5a1a0a","#ffb060","浄"),
hachidairyuo:()=>kz("hachidairyuo","#041414","#1a4a4a","#a0f0e0","龍"),
eros:()=>kz("eros","#1a0410","#7a2a4a","#ffc0d8","矢"),
nike:()=>kz("nike","#140c04","#6a5a2a","#fff0c0","勝"),
hecate:()=>kz("hecate","#0a0414","#3a2a5a","#e0c8ff","炬"),
gaia:()=>kz("gaia","#0a1404","#3a5a2a","#e0f0c0","地"),
cronus:()=>kz("cronus","#0e0c06","#4a4a2a","#e8e0b0","鎌"),
shikairyuo:()=>kz("shikairyuo","#020a14","#1a3a5a","#a0d8ff","海"),
hassen:()=>kz("hassen","#140c04","#6a4a1a","#ffe0a0","仙"),
taijoroukun:()=>kz("taijoroukun","#0a0a0e","#3a3a4a","#f0f0ff","老"),
dragon:()=>kz("dragon","#140202","#5a0a0a","#ff8a5a","竜"),
hydra:()=>kz("hydra","#040a04","#1a3a1a","#c0f0a0","九"),
minotaur:()=>kz("minotaur","#0e0604","#4a2a1a","#ffb080","牛"),
medusa:()=>kz("medusa","#040a06","#1a3a2a","#b0f0c8","蛇"),
siren:()=>kz("siren","#040a14","#1a3a5a","#c8e0ff","歌"),
centaur:()=>kz("centaur","#0e0a04","#4a3a1a","#f0d8a8","馬"),
mikoshinyudo:()=>kz("mikoshinyudo","#06060c","#2a2a3a","#d8d8f0","越"),
futakuchionna:()=>kz("futakuchionna","#0e0406","#3a1a2a","#f0c0d0","口"),
kuchisakeonna:()=>kz("kuchisakeonna","#0a0406","#3a1a1a","#f0c8c8","裂"),
hanakosan:()=>kz("hanakosan","#0a0408","#3a1a2a","#ffc0c8","花"),
vampire:()=>kz("vampire","#0a0204","#3a0a14","#ff8a9a","吸"),
werewolf:()=>kz("werewolf","#06060a","#2a2a3a","#f0e8c8","狼"),
vine:()=>kz("vine","#08040c","#2a1a3a","#d0b0ff","塔"),
glasyalabolas:()=>kz("glasyalabolas","#0a0404","#3a1a1a","#ffb0a0","翼"),
saleos:()=>kz("saleos","#040a06","#1a3a2a","#c0f0d0","鰐"),
furfur:()=>kz("furfur","#140604","#4a1a0a","#ffc090","鹿"),
marchosias:()=>kz("marchosias","#06060a","#2a2a3a","#e0e0ff","忠"),
orobas:()=>kz("orobas","#0a0804","#3a2a1a","#f0e0c0","誠"),
bloodstone:()=>gm("bloodstone","#0a2a1a","#3a7a4a","cab"),
iolite:()=>gm("iolite","#1a1a5a","#a0b0ff","cut"),
moldavite:()=>gm("moldavite","#1a3a0a","#b0e070","cab"),
selenite:()=>gm("selenite","#a8a8b8","#ffffff","cab"),
tengan:()=>gm("tengan","#1a1a1a","#e8e0d0","cab"),
daidarabotchi:()=>kz("daidarabotchi","#0a140a","#3a5a3a","#d8f0c8","巨"),
amanojaku:()=>kz("amanojaku","#140a04","#4a2a1a","#ffb08a","邪"),
hitotsume:()=>kz("hitotsume","#0a0a14","#3a3a5a","#e0e8ff","目"),
okuriookami:()=>kz("okuriookami","#04060a","#2a3040","#c8d0e0","狼"),
chochinobake:()=>kz("chochinobake","#140a04","#4a2a1a","#ffd36b","灯"),
karakasa:()=>kz("karakasa","#140404","#5a1a1a","#ff9a8a","傘"),
betobetosan:()=>kz("betobetosan","#0a0a10","#3a3a4a","#e8e0d0","足"),
funayurei:()=>kz("funayurei","#04080e","#1a2a3a","#bfd8e8","舟"),
isoonna:()=>kz("isoonna","#040c0c","#1a3a3a","#cfe8e8","磯"),
shutendoji:()=>kz("shutendoji","#140204","#5a1a1a","#ff8a8a","酒"),
hashihime:()=>kz("hashihime","#0a0814","#3a2a4a","#e0d0ff","橋"),
satori:()=>kz("satori","#0a0804","#3a3020","#e8d8b0","覚"),
kitsunebi:()=>kz("kitsunebi","#040814","#1a2a4a","#ffb060","狐"),
mokumokuren:()=>kz("mokumokuren","#0a0a0a","#2a2a2a","#e8e8d0","瞳"),
akaname:()=>kz("akaname","#0a0604","#3a2a1a","#e0c8b0","垢"),
kodama:()=>kz("kodama","#041008","#1a4a2a","#d8ffd8","樹"),
beleth:()=>kz("beleth","#0a0610","#3a2a4a","#e0d0ff","馬"),
purson:()=>kz("purson","#140c04","#4a3a1a","#ffd38a","獅"),
marbas:()=>kz("marbas","#140c04","#4a3a1a","#f0d0a0","工"),
bune:()=>kz("bune","#040c0a","#1a3a30","#a0e0c0","竜"),
forneus:()=>kz("forneus","#020812","#1a2a4a","#a0c0ff","海"),
andromalius:()=>kz("andromalius","#0a0604","#3a2a1a","#e8c8a0","盗"),
azazel:()=>kz("azazel","#0a0804","#3a2a1a","#e8d0a0","堕"),
jinn:()=>kz("jinn","#04080e","#1a3a5a","#9fe0ff","焔"),
rakshasa:()=>kz("rakshasa","#140404","#4a1a1a","#ff9a7a","羅"),
krampus:()=>kz("krampus","#0a0404","#3a1a14","#ffc0a0","角"),
ahriman:()=>kz("ahriman","#020204","#1a1a2a","#c8c8ff","闇"),
garnet:()=>gm("garnet","#5a0a14","#e04a4a","cut"),
aquamarine:()=>gm("aquamarine","#2a6a8a","#bfeaff","cut"),
coral:()=>gm("coral","#a8202a","#ffb0a0","cab"),
diamond:()=>gm("diamond","#8a9ab0","#ffffff","cut"),
emerald:()=>gm("emerald","#0a4a2a","#7ae0a0","cut"),
pearl:()=>gm("pearl","#a8a098","#ffffff","cab"),
ruby:()=>gm("ruby","#6a0414","#ff6a7a","cut"),
peridot:()=>gm("peridot","#4a6a0a","#d8ff7a","cut"),
sardonyx:()=>gm("sardonyx","#5a2a1a","#f0b080","cab"),
sapphire:()=>gm("sapphire","#0a1a6a","#7a9aff","cut"),
opal:()=>gm("opal","#4a6a8a","#ffe0f0","cab"),
tourmaline:()=>gm("tourmaline","#c04a6a","#7ae0b0","cut"),
topaz:()=>gm("topaz","#8a5a1a","#ffd890","cut"),
citrine:()=>gm("citrine","#a86a0a","#fff0a0","cut"),
carnelian:()=>gm("carnelian","#8a2a0a","#ffb080","cab"),
onyx:()=>gm("onyx","#0a0a0a","#5a5a5a","cab"),
rutile:()=>gm("rutile","#8a7a3a","#fff0b0","cut"),
malachite:()=>gm("malachite","#0a3a2a","#5ad0a0","cab"),
aventurine:()=>gm("aventurine","#1a5a2a","#9ae0b0","cab"),
amber:()=>gm("amber","#8a4a0a","#ffd890","cab"),
rhodochrosite:()=>gm("rhodochrosite","#8a2a4a","#ffb0c8","cab"),
fluorite:()=>gm("fluorite","#3a2a8a","#b0f0e0","cut"),
hoori:()=>kz("hoori","#140a04","#2a6a5a","#bfe8d0","幸"),
toyotamahime:()=>kz("toyotamahime","#140a04","#1a5a7a","#cfeaff","玉"),
kagutsuchi:()=>kz("kagutsuchi","#140a04","#a8301a","#ffb060","火"),
hiruko:()=>kz("hiruko","#140a04","#1a4a6a","#bfe0ff","蛭"),
jimmu:()=>kz("jimmu","#140a04","#2a1a4a","#d8c8ff","武"),
yatagarasu:()=>kz("yatagarasu","#0a0a14","#3a3a5a","#ffd36b","烏"),
juunishinsho:()=>kz("juunishinsho","#1a0604","#7a3a1a","#ffb060","将"),
hestia:()=>kz("hestia","#1a0a04","#8a4a1a","#ffb060","炉"),
hephaestus:()=>kz("hephaestus","#1a0804","#6a3a1a","#ff8a3a","鍛"),
persephone:()=>kz("persephone","#1a0a14","#6a2a4a","#ffb0d0","柘"),
prometheus:()=>kz("prometheus","#1a0804","#6a2a1a","#ff9a3a","火"),
pan:()=>kz("pan","#0a1a0a","#4a6a2a","#e8f0b0","笛"),
heracles:()=>kz("heracles","#1a1004","#7a5a2a","#ffd36b","雄"),
tyr:()=>kz("tyr","#0a0a14","#3a4a6a","#cfe0ff","剣"),
hel:()=>kz("hel","#04040a","#2a2a3a","#c8c8e0","冥"),
fenrir:()=>kz("fenrir","#04060a","#2a3a4a","#c8d8e8","狼"),
jormungandr:()=>kz("jormungandr","#020a0a","#1a4a4a","#9fe0c8","蛇"),
valkyrie:()=>kz("valkyrie","#04081a","#3a4a7a","#e8e8ff","乙"),
seioubo:()=>kz("seioubo","#2a0a14","#a84a6a","#ffd0e0","桃"),
gyokkotei:()=>kz("gyokkotei","#1a1004","#7a5a1a","#ffe08a","帝"),
kanu:()=>kz("kanu","#1a0404","#6a1a1a","#ff8a6a","義"),
maso:()=>kz("maso","#04101a","#2a4a6a","#ffc0d0","媽"),
joka:()=>kz("joka","#041a14","#2a6a5a","#cfeae0","媧"),
fukki:()=>kz("fukki","#040a1a","#2a3a6a","#cfe0ff","卦"),
songoku:()=>kz("songoku","#1a0a04","#a8601a","#ffd36b","猿"),
joga:()=>kz("joga","#040820","#2a3a6a","#f4f1e1","娥"),
quetzalcoatl:()=>kz("quetzalcoatl","#041a10","#2a6a4a","#bfffd0","羽"),
tezcatlipoca:()=>kz("tezcatlipoca","#040404","#2a2a2a","#c8c8c8","鏡"),
pele:()=>kz("pele","#1a0404","#6a1a0a","#ff8a3a","火"),
maui:()=>kz("maui","#04141a","#2a6a7a","#bfeaff","島"),
dominions:()=>kz("dominions","#0a1430","#4a6aa8","#e8eeff","主"),
virtues:()=>kz("virtues","#2a1a04","#a8803a","#fff3c4","徳"),
powers:()=>kz("powers","#1a0404","#6a2a2a","#ffc0b0","能"),
principalities:()=>kz("principalities","#04140a","#2a5a4a","#d0f0e0","権"),
paimon:()=>kz("paimon","#1a1004","#4a3a1a","#e0c080","王"),
amon:()=>kz("amon","#140404","#4a1a0a","#ff8a6a","狼"),
stolas:()=>kz("stolas","#0a0814","#3a2a4a","#d8c8ff","梟"),
gusion:()=>kz("gusion","#040a0a","#2a3a3a","#c0e0e0","知"),
muma:()=>kz("muma","#0a040a","#3a1a3a","#d8a8e8","夢"),
raiju:()=>kz("raiju","#04081a","#2a3a6a","#ffe36b","雷"),
kudan:()=>kz("kudan","#140a04","#5a4a2a","#ffe0b0","件"),
ningyo:()=>kz("ningyo","#04141a","#2a5a6a","#cfeaff","魚"),
wanyudo:()=>kz("wanyudo","#140402","#5a1a0a","#ff8a3a","輪"),
gashadokuro:()=>kz("gashadokuro","#04040a","#2a2a3a","#e8e0d0","骨"),
yamabiko:()=>kz("yamabiko","#041a0a","#2a5a3a","#d0f0d8","響"),
kamaitachi:()=>kz("kamaitachi","#0a0e14","#3a4a5a","#e8f0f8","鎌"),
fairy:()=>kz("fairy","#0a0a1a","#3a3a6a","#f0d8ff","妖"),
elf:()=>kz("elf","#041a0a","#2a5a3a","#d8ffe0","森"),
dwarf:()=>kz("dwarf","#140a04","#4a2a1a","#ffb060","鎚"),
goblin:()=>kz("goblin","#0a1404","#2a4a1a","#d8ffb0","鬼"),
griffin:()=>kz("griffin","#140a04","#7a5a2a","#ffd36b","鷲"),
cerberus:()=>kz("cerberus","#0a0404","#3a1a1a","#ff8a6a","番"),
kraken:()=>kz("kraken","#020a10","#1a3a4a","#9fd0e0","蛸"),
basilisk:()=>kz("basilisk","#0a1004","#3a4a1a","#e0ff9a","蛇"),
aries:()=>zd("aries","羊"),
taurus:()=>zd("taurus","牛"),
gemini:()=>zd("gemini","双"),
cancer:()=>zd("cancer","蟹"),
leo:()=>zd("leo","獅"),
virgo:()=>zd("virgo","乙"),
libra:()=>zd("libra","秤"),
scorpio:()=>zd("scorpio","蠍"),
sagittarius:()=>zd("sagittarius","矢"),
capricorn:()=>zd("capricorn","山"),
aquarius:()=>zd("aquarius","瓶"),
pisces:()=>zd("pisces","魚"),
dagda:()=>`${celt("c1","#1a2a14","#7a9a5a")}<g transform="translate(820 270)"><path d="M-110 -20 Q-110 90 0 90 Q110 90 110 -20Z" fill="#3a3a3a"/><ellipse cy="-20" rx="114" ry="26" fill="#5a5a5a"/><ellipse cy="-20" rx="96" ry="18" fill="#c99a40"/>${[0,1,2].map(i=>`<path d="M${-40+i*40} -40 q14 -30 0 -60 q-14 -30 0 -60" stroke="#e8e8e0" stroke-width="5" fill="none" opacity=".5"/>`).join("")}</g>`,
brigid:()=>`${celt("c2","#2a1004","#c86a3a")}<g transform="translate(820 270)"><path d="M0 100 Q-60 40 -20 -40 Q-10 10 0 -10 Q10 -80 30 -120 Q40 -40 60 -20 Q80 40 0 100Z" fill="#ff8a3a"/><path d="M0 90 Q-30 50 -6 0 Q4 30 10 10 Q30 50 0 90Z" fill="#ffd36b"/>${[0,90].map(a=>`<rect x="-90" y="-6" width="180" height="12" fill="#c8b070" transform="translate(0 150) rotate(${a}) scale(.5)"/>`).join("")}</g>`,
lugh:()=>`${celt("c3","#1a1a04","#c8b060")}<g transform="translate(820 270)">${rays(24,40,320,6,"#fff3c4",.4)}<path d="M-140 120 L140 -120" stroke="#fff6dc" stroke-width="10"/><path d="M140 -120 L110 -100 L126 -86Z" fill="#fff6dc"/><circle cx="140" cy="-120" r="30" fill="#ffd36b" opacity=".5"/></g>`,
morrigan:()=>`${celt("c4","#0a0a14","#3a3a5a")}<g transform="translate(820 270)">${[[-80,-80,1],[60,-120,-1],[120,-30,1],[-130,10,-1]].map(([x,y,f])=>`<g transform="translate(${x} ${y}) scale(${f*.8} .8)"><ellipse rx="34" ry="14" fill="#111"/><circle cx="30" cy="-8" r="12" fill="#111"/><path d="M40 -8 L60 -4 L40 0Z" fill="#333"/><path d="M-10 -6 Q-40 -60 -90 -40 Q-50 -20 -16 8Z" fill="#1a1a1a"/></g>`).join("")}<circle cy="60" r="40" fill="#8a7ab0" opacity=".3"/></g>`,
cernunnos:()=>`${celt("c5","#0a140a","#3a5a2a")}<g transform="translate(820 270)">${[-1,1].map(s=>`<path d="M${s*20} 0 Q${s*60} -80 ${s*50} -160 M${s*42} -70 Q${s*90} -90 ${s*110} -130 M${s*52} -120 Q${s*90} -150 ${s*80} -190 M${s*48} -40 Q${s*100} -40 ${s*130} -70" stroke="#c8a870" stroke-width="12" fill="none" stroke-linecap="round"/>`).join("")}<circle cy="40" r="44" fill="none" stroke="#f2c14e" stroke-width="10"/></g>`,
danu:()=>`${celt("c6","#0a1a1a","#4a8a7a")}<g transform="translate(820 270)"><path d="M-200 120 Q-100 60 0 100 T200 80" stroke="#9fe0d8" stroke-width="18" fill="none" opacity=".6"/><circle cy="-40" r="70" fill="#e8f6f0" opacity=".3"/><circle cy="-40" r="40" fill="#e8f6f0" opacity=".5"/></g>`,
manannan:()=>`${celt("c7","#04101a","#2a5a7a")}<g transform="translate(820 270)">${sea("#1f4a6a","#0a2030",130)}<g transform="translate(0 40)"><ellipse rx="90" ry="34" fill="#f4f4f8"/><path d="M60 -20 L110 -70 L130 -40 L90 0Z" fill="#f4f4f8"/><path d="M100 -60 Q60 -80 70 -30" stroke="#dfe8f0" stroke-width="10" fill="none"/>${[-60,-20,20,60].map(x=>`<rect x="${x}" y="20" width="12" height="50" fill="#f4f4f8" transform="rotate(${x/4} ${x} 20)"/>`).join("")}</g></g>`,
anu:()=>`${meso("m1","#04081a","#2a3a7a")}<g transform="translate(820 250)">${[0,45,90,135].map(a=>`<path d="M0 -90 L10 0 L0 90 L-10 0Z" fill="#f2c14e" transform="rotate(${a})"/>`).join("")}<circle r="24" fill="#fff6dc"/></g>`,
enlil:()=>`${meso("m2","#0a1020","#4a5a7a")}<g transform="translate(820 250)">${[...Array(5)].map((_,i)=>`<path d="M-200 ${-80+i*36} Q-60 ${-120+i*36} 60 ${-80+i*36} T220 ${-90+i*36}" stroke="#cfe0ff" stroke-width="6" fill="none" opacity="${.2+i*.1}"/>`).join("")}<rect x="-40" y="-20" width="80" height="110" rx="10" fill="#c8a870"/>${[0,1,2,3].map(i=>`<path d="M-24 ${0+i*22} l8 6 l8 -6 l8 6 l8 -6 l8 6" stroke="#5a4a2a" stroke-width="3" fill="none"/>`).join("")}</g>`,
enki:()=>`${meso("m3","#041a1a","#2a6a7a")}<g transform="translate(820 250)">${[-1,1].map(s=>`<path d="M${s*30} -40 Q${s*120} 20 ${s*80} 140" stroke="#5ac0e0" stroke-width="26" fill="none" opacity=".8"/>${[0,1,2].map(i=>`<ellipse cx="${s*(60+i*12)}" cy="${20+i*40}" rx="12" ry="6" fill="#f2c14e"/>`).join("")}`).join("")}<circle cy="-70" r="40" fill="#c8a870"/></g>`,
inanna:()=>`${meso("m4","#14041a","#6a2a6a")}<g transform="translate(820 250)">${[...Array(8)].map((_,i)=>`<path d="M0 0 L12 -110 L-12 -110Z" fill="#f2c14e" transform="rotate(${i*45})"/>`).join("")}<circle r="40" fill="#fff6dc"/></g>`,
marduk:()=>`${meso("m5","#1a0a04","#a8601a")}<g transform="translate(820 250)"><path d="M-60 -80 L60 -80 M0 -80 L0 100" stroke="#f2c14e" stroke-width="8"/><path d="M-80 -60 Q0 40 80 -60" stroke="#e8d0a0" stroke-width="8" fill="none"/>${[-1,1].map(s=>`<path d="M${s*30} -160 L${s*10} -110 L${s*40} -110 L${s*14} -50" stroke="#ffe36b" stroke-width="7" fill="none"/>`).join("")}</g>`,
tiamat:()=>`${meso("m6","#020a10","#1a4a5a")}${sea("#1a4a5a","#0a1a24",330)}<path d="M560 520 C640 300 760 460 860 300 C940 170 1040 260 1100 160" stroke="#2a6a6a" stroke-width="70" fill="none" stroke-linecap="round"/><path d="M560 520 C640 300 760 460 860 300 C940 170 1040 260 1100 160" stroke="#5ab0a0" stroke-width="30" fill="none" stroke-dasharray="14 12" opacity=".6"/><circle cx="1110" cy="150" r="50" fill="#2a6a6a"/><circle cx="1124" cy="140" r="10" fill="#ffd36b"/>`,
shamash:()=>`${meso("m7","#2a1004","#e0a040")}<g transform="translate(820 250)">${rays(32,60,380,8,"#fff3c4",.4)}<circle r="56" fill="#ffd36b"/>${[...Array(8)].map((_,i)=>`<path d="M0 -60 Q14 -80 0 -100 Q-14 -80 0 -60" fill="#ffd36b" transform="rotate(${i*45})"/>`).join("")}</g>`,
gilgamesh:()=>`${meso("m8","#1a1004","#a8803a")}<g transform="translate(820 250)"><g transform="translate(0 20)"><circle r="70" fill="#c8a060"/>${[...Array(10)].map((_,i)=>`<circle cx="${Math.cos(i/10*6.28)*70}" cy="${Math.sin(i/10*6.28)*70}" r="22" fill="#8a5a2a"/>`).join("")}<circle cx="-22" cy="-6" r="7" fill="#3a2a1a"/><circle cx="22" cy="-6" r="7" fill="#3a2a1a"/><path d="M-20 30 Q0 44 20 30" stroke="#3a2a1a" stroke-width="5" fill="none"/></g></g>`,
tajikarao:()=>`${sky("t1","#1a0a04","#a8601a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ffd36b",.22)}<circle r="150" fill="#ffd36b" opacity=".14"/><circle r="100" fill="#ffd36b" opacity=".18"/><rect x="-90" y="-120" width="180" height="240" rx="20" fill="#5a4a3a" transform="rotate(-14)"/><rect x="-100" y="-130" width="40" height="260" fill="#fff3c4" opacity=".8"/></g>`,
oyamatsumi:()=>`${sky("t2","#0a1a0a","#5a8a5a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#cfe8c8",.22)}<circle r="150" fill="#cfe8c8" opacity=".14"/><circle r="100" fill="#cfe8c8" opacity=".18"/><path d="M-200 130 L-80 -60 L20 130Z M-40 130 L90 -110 L220 130Z" fill="#2f5a2f"/><path d="M60 -80 L90 -110 L120 -80Z" fill="#fff"/></g>`,
watatsumi:()=>`${sky("t3","#020a1a","#1f4a7a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#9fe0ff",.22)}<circle r="150" fill="#9fe0ff" opacity=".14"/><circle r="100" fill="#9fe0ff" opacity=".18"/>${[...Array(10)].map((_,i)=>`<circle cx="${(i*47%300)-150}" cy="${(i*83%260)-130}" r="${4+i%3*3}" fill="none" stroke="#bfe8ff" stroke-width="2" opacity=".6"/>`).join("")}<circle cx="-40" r="26" fill="#9fe0ff"/><circle cx="40" r="26" fill="#ffe0f0"/></g>`,
ichikishima:()=>`${sky("t4","#2a0a1a","#e88a8a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ffd3e0",.22)}<circle r="150" fill="#ffd3e0" opacity=".14"/><circle r="100" fill="#ffd3e0" opacity=".18"/>${torii(0,40,1.1)}</g>`,
kukurihime:()=>`${sky("t5","#1a1020","#c8a8c8")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ffe0ea",.22)}<circle r="150" fill="#ffe0ea" opacity=".14"/><circle r="100" fill="#ffe0ea" opacity=".18"/><path d="M-150 0 C-60 -80 60 80 150 0" stroke="#e04a6a" stroke-width="6" fill="none"/><path d="M-150 20 C-60 100 60 -60 150 20" stroke="#e04a6a" stroke-width="6" fill="none"/><circle r="18" fill="#e04a6a"/></g>`,
takeminakata:()=>`${sky("t6","#0a1420","#7a8a9a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#e8f0f8",.22)}<circle r="150" fill="#e8f0f8" opacity=".14"/><circle r="100" fill="#e8f0f8" opacity=".18"/>${[-80,0,80].map(x=>`<rect x="${x-14}" y="-150" width="28" height="300" fill="#a8885a"/><path d="M${x-14} -150 L${x} -180 L${x+14} -150Z" fill="#a8885a"/>`).join("")}</g>`,
amenokoyane:()=>`${sky("t7","#1a1030","#8a7ab0")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#f0e8ff",.22)}<circle r="150" fill="#f0e8ff" opacity=".14"/><circle r="100" fill="#f0e8ff" opacity=".18"/><rect x="-120" y="-50" width="240" height="100" rx="8" fill="#f4ead8"/><rect x="-130" y="-50" width="20" height="100" fill="#8a6a3a"/><rect x="110" y="-50" width="20" height="100" fill="#8a6a3a"/>${[-80,-50,-20,10,40,70].map(x=>`<line x1="${x}" y1="-30" x2="${x}" y2="30" stroke="#3a2a4a" stroke-width="3"/>`).join("")}</g>`,
omononushi:()=>`${sky("t8","#0a140a","#3a5a3a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#e8f0c8",.22)}<circle r="150" fill="#e8f0c8" opacity=".14"/><circle r="100" fill="#e8f0c8" opacity=".18"/><path d="M-160 140 L0 -120 L160 140Z" fill="#2a4a2a"/><path d="M-60 120 C-140 60 120 40 40 -20 C-40 -60 80 -100 20 -130" stroke="#f4f4f0" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="20" cy="-130" r="12" fill="#f4f4f0"/></g>`,
enma:()=>`${sky("b1","#1a0204","#6a1a1a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ff8a6a",.22)}<circle r="150" fill="#ff8a6a" opacity=".14"/><circle r="100" fill="#ff8a6a" opacity=".18"/><circle r="90" fill="#c8d8e8" stroke="#c99a40" stroke-width="12"/><circle r="70" fill="#e8f4ff" opacity=".7"/><rect x="-14" y="90" width="28" height="70" fill="#c99a40"/></g>`,
nio:()=>`${sky("b2","#1a0a04","#7a3a1a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ffb060",.22)}<circle r="150" fill="#ffb060" opacity=".14"/><circle r="100" fill="#ffb060" opacity=".18"/><rect x="-170" y="-150" width="340" height="300" fill="#6a2a1a" opacity=".6"/><rect x="-180" y="-170" width="360" height="30" fill="#3a1a0a"/>${[-1,1].map(s=>`<g transform="translate(${s*90} 20)"><circle cy="-80" r="30" fill="#c86a3a"/><path d="M-40 -50 L40 -50 L50 60 L-50 60Z" fill="#c86a3a"/><path d="M-50 60 L50 60 L40 130 L-40 130Z" fill="#e0a040"/></g>`).join("")}</g>`,
kishimojin:()=>`${sky("b3","#2a0a14","#e08aa8")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ffe0ea",.22)}<circle r="150" fill="#ffe0ea" opacity=".14"/><circle r="100" fill="#ffe0ea" opacity=".18"/><circle r="60" fill="#c0303a"/><circle cx="-20" cy="-10" r="10" fill="#ff8aa8"/><circle cx="10" cy="10" r="10" fill="#ff8aa8"/><circle cx="20" cy="-20" r="8" fill="#ff8aa8"/><path d="M-10 -60 L0 -80 L10 -60" fill="#3a8a3a"/></g>`,
marishiten:()=>`${sky("b4","#2a1004","#e0a040")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#fff0c0",.22)}<circle r="150" fill="#fff0c0" opacity=".14"/><circle r="100" fill="#fff0c0" opacity=".18"/>${[...Array(8)].map((_,i)=>`<path d="M-160 ${-90+i*26} Q-80 ${-110+i*26} 0 ${-90+i*26} T160 ${-90+i*26}" stroke="#fff3c4" stroke-width="5" fill="none" opacity="${.15+i*.06}"/>`).join("")}</g>`,
kangiten:()=>`${sky("b5","#2a1404","#c98a3a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ffe0a0",.22)}<circle r="150" fill="#ffe0a0" opacity=".14"/><circle r="100" fill="#ffe0a0" opacity=".18"/><g><path d="M-70 120 L-50 -30 L50 -30 L70 120Z" fill="#c9a060"/><circle cy="-70" r="50" fill="#e0b880"/><path d="M0 -40 Q-10 20 20 60" stroke="#e0b880" stroke-width="22" fill="none" stroke-linecap="round"/></g><g transform="translate(-130 80)"><ellipse rx="16" ry="50" fill="#fff"/><path d="M0 -50 L-14 -80 M0 -50 L14 -80" stroke="#3f9b3a" stroke-width="6"/></g><g transform="translate(130 90)"><path d="M-30 -20 Q0 -40 30 -20 L36 40 Q0 50 -36 40Z" fill="#c0302a"/><circle cy="-26" r="8" fill="#c99a40"/></g></g>`,
dakiniten:()=>`${sky("b6","#1a1004","#c9a060")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#fff3d0",.22)}<circle r="150" fill="#fff3d0" opacity=".14"/><circle r="100" fill="#fff3d0" opacity=".18"/><g transform="translate(0 40)"><ellipse rx="110" ry="50" fill="#fff"/><path d="M90 -20 L140 -70 L150 -20Z" fill="#fff"/><path d="M110 -60 L120 -100 L130 -60Z" fill="#fff"/><path d="M-100 0 Q-180 -60 -140 -120 Q-130 -60 -80 -20Z" fill="#fff"/><circle cx="128" cy="-36" r="5" fill="#d23a1c"/></g><circle cy="-80" r="24" fill="#ffd36b"/></g>`,
shiva:()=>`${sky("h1","#04081a","#2a3a6a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#bfd0ff",.22)}<circle r="150" fill="#bfd0ff" opacity=".14"/><circle r="100" fill="#bfd0ff" opacity=".18"/><circle r="130" fill="none" stroke="#ff8a3a" stroke-width="10"/>${[...Array(16)].map((_,i)=>`<path d="M0 -130 q8 -20 0 -34 q-8 14 0 34" fill="#ff8a3a" transform="rotate(${i*22.5})"/>`).join("")}<path d="M0 100 L0 -90 M-30 -90 Q-30 -60 0 -60 Q30 -60 30 -90 M0 -90 L0 -110" stroke="#e0e8f0" stroke-width="8" fill="none"/><path d="M-26 -10 A26 26 0 1 0 0 -36 A20 20 0 1 1 -26 -10Z" fill="#fff6dc"/></g>`,
vishnu:()=>`${sky("h2","#020a20","#1a3a6a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#9fc3ff",.22)}<circle r="150" fill="#9fc3ff" opacity=".14"/><circle r="100" fill="#9fc3ff" opacity=".18"/><circle r="44" fill="none" stroke="#f2c14e" stroke-width="10"/>${[...Array(12)].map((_,i)=>`<path d="M0 -44 L8 -66 L-8 -66Z" fill="#f2c14e" transform="rotate(${i*30})"/>`).join("")}<g transform="translate(-120 60)"><path d="M-20 20 Q-30 -20 0 -30 Q30 -20 20 20 Q0 30 -20 20Z" fill="#fff6dc"/></g><g transform="translate(120 60)">${[0,60,120,180,240,300].map(a=>`<ellipse rx="10" ry="26" fill="#f6b8c8" transform="rotate(${a}) translate(0 -16)"/>`).join("")}</g></g>`,
brahma:()=>`${sky("h3","#1a1004","#c98a3a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#fff0c0",.22)}<circle r="150" fill="#fff0c0" opacity=".14"/><circle r="100" fill="#fff0c0" opacity=".18"/>${[...Array(8)].map((_,i)=>`<ellipse rx="22" ry="70" fill="#f6c8d6" transform="rotate(${i*45}) translate(0 -50)"/>`).join("")}<circle r="36" fill="#f2c14e"/></g>`,
lakshmi:()=>`${sky("h4","#2a0414","#e05a8a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#ffe0a0",.22)}<circle r="150" fill="#ffe0a0" opacity=".14"/><circle r="100" fill="#ffe0a0" opacity=".18"/>${[...Array(8)].map((_,i)=>`<ellipse rx="24" ry="70" fill="#f6b8c8" transform="rotate(${i*45}) translate(0 -50)"/>`).join("")}<circle r="34" fill="#f2c14e"/>${[...Array(10)].map((_,i)=>`<circle cx="${-60+i*14}" cy="${100+(i%3)*14}" r="10" fill="#f2c14e" stroke="#a87a20" stroke-width="2"/>`).join("")}</g>`,
hanuman:()=>`${sky("h5","#2a1004","#e08a3a")}${clouds(.4)}<g transform="translate(820 270)">${rays(28,90,560,9,"#fff0c0",.22)}<circle r="150" fill="#fff0c0" opacity=".14"/><circle r="100" fill="#fff0c0" opacity=".18"/><path d="M-120 60 L-20 -100 L80 60Z" fill="#3f7a3a"/>${[...Array(8)].map((_,i)=>`<circle cx="${-90+i*22}" cy="${30-(i%3)*30}" r="6" fill="#bfffb0"/>`).join("")}<g transform="translate(110 -40) rotate(30)"><rect x="-8" y="0" width="16" height="140" fill="#c99a40"/><circle r="30" fill="#f2c14e"/></g></g>`,
demeter:()=>`${temple("w1","#3a2a0a","#e0b060")}<rect y="450" width="1200" height="110" fill="#c9a040"/>${[...Array(20)].map((_,i)=>`<path d="M${540+i*30} 470 L${544+i*30} 380" stroke="#a87a20" stroke-width="3"/><ellipse cx="${544+i*30}" cy="372" rx="7" ry="16" fill="#f2c14e"/>`).join("")}`,
dionysus:()=>`${temple("w2","#1a0a2a","#8a5ab0")}<g transform="translate(820 260)">${[...Array(12)].map((_,i)=>`<circle cx="${(i%4)*28-42}" cy="${Math.floor(i/4)*26}" r="16" fill="#7a2a9a"/>`).join("")}<path d="M0 -20 Q-40 -60 -10 -90" stroke="#3f8a3a" stroke-width="6" fill="none"/><ellipse cx="-50" cy="-60" rx="30" ry="18" fill="#4aa04a"/></g>`,
frigg:()=>`${nord("w3","#0a1020","#3a4a7a")}<g transform="translate(820 240)"><circle r="70" fill="#fff6dc" opacity=".3"/>${[...Array(6)].map((_,i)=>`<path d="M0 0 Q${60+i*10} ${-40+i*16} ${120} ${-20+i*14}" stroke="#fff6dc" stroke-width="3" fill="none" opacity=".7"/>`).join("")}<rect x="-6" y="-60" width="12" height="160" fill="#c99a40"/></g>`,
heimdall:()=>`${nord("w4","#05081a","#2a3a6a")}${["#e0402a","#e86a10","#f2c14e","#3f9b3a","#2f6fd6","#8e3fa8"].map((c,i)=>`<path d="M520 480 Q820 ${80+i*14} 1180 480" stroke="${c}" stroke-width="12" fill="none" opacity=".75"/>`).join("")}<path d="M780 300 Q840 260 900 300 L880 320 Q840 290 800 320Z" fill="#f2c14e"/>`,
osiris:()=>`${sky("w5","#0a1a14","#3a6a4a")}<g transform="translate(820 260)"><path d="M-40 160 L-50 -40 Q0 -70 50 -40 L40 160Z" fill="#f4f4e8"/><circle cy="-80" r="40" fill="#3f9b6a"/><path d="M-26 -110 Q0 -220 26 -110Z" fill="#fff"/><path d="M-60 0 L-20 40 M60 0 L20 40" stroke="#c99a40" stroke-width="10"/></g><rect y="470" width="1200" height="90" fill="#2a4a3a"/>`,
set:()=>`${sky("w6","#2a0a04","#c86a2a")}${[...Array(6)].map((_,i)=>`<path d="M500 ${200+i*50} Q820 ${150+i*50} 1200 ${210+i*50}" stroke="#e0a060" stroke-width="16" fill="none" opacity="${.15+i*.06}"/>`).join("")}<g transform="translate(820 270)"><path d="M-30 -40 Q40 -80 90 -40 L80 -30 Q30 -50 -10 -20Z" fill="#6a3a1a"/><rect x="-30" y="-110" width="16" height="70" fill="#6a3a1a"/><rect x="0" y="-110" width="16" height="70" fill="#6a3a1a"/><circle cx="-10" cy="-20" r="40" fill="#6a3a1a"/></g>`,
thoth:()=>`${sky("w7","#04081a","#1a3a6a")}<path d="M780 70 A90 90 0 1 0 870 230 A70 70 0 1 1 780 70Z" fill="#f4f1e1"/><g transform="translate(820 330)"><rect x="-90" y="-50" width="180" height="110" fill="#e8d8a8"/>${[...Array(5)].map((_,i)=>`<line x1="-70" y1="${-30+i*20}" x2="70" y2="${-30+i*20}" stroke="#5a4a2a" stroke-width="3" stroke-dasharray="10 6"/>`).join("")}<path d="M100 -80 L60 50" stroke="#5a3a1a" stroke-width="6"/></g>`,
bastet:()=>`${sky("w8","#1a1004","#c98a3a")}<g transform="translate(820 280)"><ellipse cy="60" rx="70" ry="100" fill="#2a2a2a"/><circle cy="-70" r="56" fill="#2a2a2a"/><path d="M-46 -100 L-40 -160 L-10 -116Z M46 -100 L40 -160 L10 -116Z" fill="#2a2a2a"/><ellipse cx="-20" cy="-74" rx="9" ry="12" fill="#3f9b3a"/><ellipse cx="20" cy="-74" rx="9" ry="12" fill="#3f9b3a"/><circle cx="34" cy="-50" r="8" fill="#f2c14e"/></g><path d="M500 470 L680 250 L860 470Z" fill="#c9a060" opacity=".6"/>`,
ryujin:()=>{let rn="";for(let i=0;i<40;i++){const x=rnd()*1300,y=rnd()*420;rn+=`<line x1="${x|0}" y1="${y|0}" x2="${(x-10)|0}" y2="${(y+34)|0}" stroke="#bfe0e0" stroke-width="1.4" opacity=".35"/>`}return `${sky("rj1","#041418","#2a6a6a")}<g fill="#0a2a2a" opacity=".7"><ellipse cx="820" cy="80" rx="380" ry="70"/><ellipse cx="560" cy="120" rx="200" ry="50"/></g>${rn}${drg("#1f8a7a","#9fe0c8",-70,70,.92)}${sea("#1a4a4a","#0a2424",440)}${torii(600,400,.6)}<circle cx="1120" cy="170" r="20" fill="#e8f6ff"/><circle cx="1120" cy="170" r="40" fill="#bfeaff" opacity=".25"/>`},
amenouzume:()=>`${sky("x1","#1a0a14","#a83a5a")}<g transform="translate(820 300)">${rays(20,80,520,10,"#ffd36b",.3)}<ellipse cy="150" rx="140" ry="30" fill="#5a3a1a"/><rect x="-120" y="90" width="240" height="60" fill="#7a5a3a"/>${[[-90,-60,1],[90,-80,-1]].map(([x,y,f])=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><path d="M0 120 L10 0" stroke="#3f8a3a" stroke-width="5"/>${[0,1,2,3].map(i=>`<ellipse cx="${10+i*6}" cy="${i*24}" rx="16" ry="6" fill="#4aa04a" transform="rotate(-30 ${10+i*6} ${i*24})"/>`).join("")}</g>`).join("")}</g>${[0,1,2].map(i=>`<path d="M${600+i*220} 470 q20 -60 0 -110 q30 40 20 110Z" fill="#ff8a3a" opacity=".8"/>`).join("")}`,
takemikazuchi:()=>`${sky("x2","#05081a","#2a3a6a")}<path d="M600 40 L560 150 L600 150 L540 280" stroke="#ffe36b" stroke-width="7" fill="none"/>${sea("#1a3a6a","#0a1a3a",400)}<g transform="translate(820 400)"><rect x="-6" y="-280" width="12" height="280" fill="#e0e8f0"/><path d="M-6 0 L0 30 L6 0Z" fill="#e0e8f0"/><rect x="-34" y="-290" width="68" height="12" fill="#c99a40"/><rect x="-8" y="-350" width="16" height="60" fill="#5a3a1a"/></g><g transform="translate(1060 440)"><ellipse rx="40" ry="22" fill="#fff"/><circle cx="34" cy="-30" r="14" fill="#fff"/><path d="M30 -44 L20 -70 M40 -44 L50 -70" stroke="#e8d9bb" stroke-width="4"/>${[-20,0,20,30].map(x=>`<rect x="${x}" y="16" width="6" height="34" fill="#fff"/>`).join("")}</g>`,
yamatotakeru:()=>`${sky("x3","#2a1004","#e8803a")}<rect y="420" width="1200" height="140" fill="#5a4a1a"/>${[...Array(18)].map((_,i)=>`<path d="M${520+i*38} 470 Q${510+i*38} ${400-(i%3)*20} ${530+i*38} ${360-(i%4)*20} Q${545+i*38} 410 ${545+i*38} 470Z" fill="${i%2?"#ff8a3a":"#ffd36b"}" opacity=".85"/>`).join("")}<g transform="translate(860 170)"><path d="M0 0 Q-60 -40 -120 -20 Q-60 -10 -10 20Z M0 0 Q60 -60 130 -40 Q60 -20 10 20Z" fill="#fff"/><ellipse rx="34" ry="16" fill="#fff"/><path d="M30 -4 Q50 -30 56 -10" stroke="#fff" stroke-width="8" fill="none"/></g>`,
sukunabikona:()=>`${sky("x4","#0a2a2a","#7ac0b0")}${sea("#3a8a9a","#1a5a6a",380)}<g transform="translate(820 360)"><path d="M-110 0 Q0 60 110 0 Q60 -10 0 -6 Q-60 -10 -110 0Z" fill="#c9b060" stroke="#7a6a2a" stroke-width="4"/><circle cy="-40" r="18" fill="#f0d8c0"/><path d="M-20 -24 L20 -24 L16 10 L-16 10Z" fill="#8a6a4a"/></g>${[0,1,2].map(i=>`<path d="M${620+i*30} 260 q10 -30 0 -60 q16 30 0 60" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>`).join("")}`,
ninigi:()=>`${sky("x5","#1a2a4a","#f0c060")}${clouds(.7)}<path d="M600 520 L820 300 L1040 520Z" fill="#3a5a4a"/><path d="M780 340 L820 300 L860 340Z" fill="#e8eef8"/><g transform="translate(820 170)"><circle r="60" fill="#fff3c4" opacity=".4"/>${[-1,0,1].map(i=>`<path d="M${i*14} 50 Q${i*20} 0 ${i*30} -40" stroke="#c99a00" stroke-width="5" fill="none"/>${[0,1,2,3].map(j=>`<ellipse cx="${i*30-(i?0:0)+j*(i*2)}" cy="${-40+j*12}" rx="6" ry="10" fill="#f2c14e"/>`).join("")}`).join("")}</g>`,
toyouke:()=>`${sky("x6","#1a2a1a","#c8d8a0")}${[...Array(8)].map((_,i)=>`<rect x="${500+i*90}" y="40" width="${20+(i%3)*6}" height="460" fill="#3a2a1a" opacity=".6"/>`).join("")}<g transform="translate(820 300)"><rect x="-120" y="-40" width="240" height="140" fill="#d8c8a0"/><path d="M-150 -40 L0 -130 L150 -40Z" fill="#8a7a5a"/>${[-60,-30,0,30,60].map(x=>`<path d="M${x} -130 L${x-10} -160 M${x} -130 L${x+10} -160" stroke="#c99a40" stroke-width="4"/>`).join("")}<rect x="-30" y="20" width="60" height="80" fill="#6a5a3a"/></g><rect y="470" width="1200" height="90" fill="#7a8a5a"/>`,
ra:()=>`${sky("e1","#2a1a3a","#f0b060")}<circle cx="820" cy="180" r="90" fill="#ffd36b" opacity=".9"/><path d="M500 470 L680 250 L860 470Z M780 470 L960 200 L1140 470Z" fill="#c9a060"/><path d="M680 250 L860 470 L760 470Z M960 200 L1140 470 L1040 470Z" fill="#a88040"/><rect y="465" width="1200" height="95" fill="#d8b070"/><g transform="translate(820 230)"><ellipse cx="0" cy="200" rx="150" ry="20" fill="#7a4a1a"/><path d="M-160 190 Q0 240 160 190 L140 210 Q0 250 -140 210Z" fill="#c98a2a"/></g>`,
anubis:()=>`${sky("e2","#2a1a3a","#f0b060")}<circle cx="820" cy="180" r="70" fill="#ffd36b" opacity=".5"/><path d="M500 470 L680 250 L860 470Z M780 470 L960 200 L1140 470Z" fill="#c9a060"/><path d="M680 250 L860 470 L760 470Z M960 200 L1140 470 L1040 470Z" fill="#a88040"/><rect y="465" width="1200" height="95" fill="#d8b070"/><g transform="translate(820 230)"><g transform="translate(0 40)"><rect x="-4" y="-80" width="8" height="160" fill="#c99a40"/><rect x="-110" y="-80" width="220" height="8" fill="#c99a40"/><path d="M-110 -72 L-140 0 L-80 0Z M110 -72 L140 0 L80 0Z" fill="none" stroke="#c99a40" stroke-width="3"/><ellipse cx="-110" cy="0" rx="34" ry="6" fill="#c99a40"/><ellipse cx="110" cy="0" rx="34" ry="6" fill="#c99a40"/><path d="M-120 -10 Q-110 -30 -100 -10Z" fill="#c03a3a"/><path d="M110 -40 Q120 -20 110 -6 Q100 -20 110 -40Z" fill="#fff"/></g></g>`,
isis:()=>`${sky("e3","#2a1a3a","#f0b060")}<circle cx="820" cy="180" r="70" fill="#ffd36b" opacity=".5"/><path d="M500 470 L680 250 L860 470Z M780 470 L960 200 L1140 470Z" fill="#c9a060"/><path d="M680 250 L860 470 L760 470Z M960 200 L1140 470 L1040 470Z" fill="#a88040"/><rect y="465" width="1200" height="95" fill="#d8b070"/><g transform="translate(820 230)">${[-1,1].map(s=>`<g transform="scale(${s} 1)">${[...Array(6)].map((_,i)=>`<path d="M10 0 Q${80+i*20} ${-40+i*14} ${180} ${-20+i*24} Q${90+i*14} ${10+i*10} 10 20Z" fill="${["#2a4aa8","#3a8aa8","#3f9b6a","#c99a00","#d23a1c","#2a4aa8"][i]}" opacity=".9"/>`).join("")}</g>`).join("")}<rect x="-14" y="-60" width="28" height="80" fill="#f2c14e"/><rect x="-24" y="-90" width="48" height="30" fill="#2a4aa8"/></g>`,
horus:()=>`${sky("e4","#2a1a3a","#f0b060")}<circle cx="820" cy="180" r="70" fill="#ffd36b" opacity=".4"/><path d="M500 470 L680 250 L860 470Z M780 470 L960 200 L1140 470Z" fill="#c9a060"/><path d="M680 250 L860 470 L760 470Z M960 200 L1140 470 L1040 470Z" fill="#a88040"/><rect y="465" width="1200" height="95" fill="#d8b070"/><g transform="translate(820 230)"><path d="M-120 0 Q0 -80 120 0 Q0 60 -120 0Z" fill="#fff6dc" stroke="#2a2a3a" stroke-width="8"/><circle r="32" fill="#2a6aa8"/><circle r="14" fill="#111"/><path d="M-120 0 L-150 -10 M-20 40 L-30 100 Q-40 120 -60 110 M10 40 Q40 90 80 90" stroke="#2a2a3a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-110 -50 Q0 -110 110 -50" stroke="#2a2a3a" stroke-width="10" fill="none"/></g>`,
seraphim:()=>`${angel("a1","#3a0a04","#f08a2a","#ffd3a0","#e0602a",`${[-1,1].map(s=>`<path d="M0 -40 Q${s*60} -140 ${s*20} -170 M0 60 Q${s*60} 140 ${s*20} 170" stroke="#ffb060" stroke-width="18" fill="none" stroke-linecap="round" opacity=".8"/>`).join("")}<circle r="40" fill="#fff3c4"/>`)}`,
cherubim:()=>`${angel("a2","#0a1a3a","#4a7ab0","#e0ecff","#7aa0d8",`<path d="M0 160 L0 -120" stroke="#e0e8f0" stroke-width="12"/><path d="M0 -120 Q-30 -170 0 -220 Q30 -170 0 -120Z" fill="#ff8a3a"/><path d="M0 -130 Q-14 -160 0 -190 Q14 -160 0 -130Z" fill="#ffd36b"/><rect x="-40" y="140" width="80" height="12" fill="#c99a40"/>`)}`,
thrones:()=>`${angel("a3","#1a1030","#7a5ab0","#e8dcff","#a88ad8",`${[0,60,120].map(a=>`<ellipse rx="110" ry="40" fill="none" stroke="#ffb060" stroke-width="10" transform="rotate(${a})"/>`).join("")}${[...Array(12)].map((_,i)=>`<circle cx="${(Math.cos(i*Math.PI/6)*110).toFixed(0)}" cy="${(Math.sin(i*Math.PI/6)*40).toFixed(0)}" r="7" fill="#fff"/><circle cx="${(Math.cos(i*Math.PI/6)*110).toFixed(0)}" cy="${(Math.sin(i*Math.PI/6)*40).toFixed(0)}" r="3" fill="#2a2a5a"/>`).join("")}<circle r="20" fill="#fff3c4"/>`)}`,
guardian:()=>`${angel("a4","#2a3a5a","#e8c8a0","#fff6e0","#e0c48a",`<circle cy="-40" r="34" fill="#f0d8c0"/><path d="M-60 160 Q-40 0 0 -10 Q40 0 60 160Z" fill="#fff"/><path d="M-30 -60 Q0 -100 30 -60" stroke="#ffd36b" stroke-width="6" fill="none"/>`)}`,
haniel:()=>`${angel("a5","#3a1a3a","#e8a8c8","#fff0f6","#e8a8c8",`<g transform="translate(0 -40)">${[0,45,90,135].map(a=>`<path d="M0 -60 L8 0 L0 60 L-8 0Z" fill="#fff3c4" transform="rotate(${a})"/>`).join("")}<circle r="18" fill="#fff"/></g>`)}`,
raziel:()=>`${angel("a6","#0a0a2a","#3a4a8a","#dfe6ff","#8a9ad8",`<g><path d="M-100 -60 L0 -40 L100 -60 L100 60 L0 80 L-100 60Z" fill="#f4ead8" stroke="#5a4a8a" stroke-width="5"/><line x1="0" y1="-40" x2="0" y2="80" stroke="#5a4a8a" stroke-width="4"/>${[...Array(8)].map(()=>`<circle cx="${((rnd()-.5)*160)|0}" cy="${((rnd()-.4)*90)|0}" r="3" fill="#4a5aa8"/>`).join("")}</g>`)}`,
belial:()=>`${dark("d1","#0a0410","#3a1a4a","#b06ad0",`<ellipse cy="100" rx="140" ry="30" fill="#ff6a2a" opacity=".6"/>${[0,1,2].map(i=>`<path d="M${-120+i*90} 100 q20 -70 10 -120 q30 50 20 120Z" fill="#ff8a3a" opacity=".7"/>`).join("")}<circle cy="-40" r="44" fill="#d8c8e8"/><path d="M-26 -44 L-10 -44 M10 -44 L26 -44" stroke="#2a1a3a" stroke-width="5"/>`)}`,
abaddon:()=>`${dark("d2","#05050a","#2a2a1a","#a0a060",`<ellipse cy="120" rx="160" ry="40" fill="#000"/><path d="M-60 120 Q0 -60 60 120Z" fill="#2a2a1a"/><path d="M-40 -40 L-30 -80 L-10 -50 L0 -90 L10 -50 L30 -80 L40 -40Z" fill="#c99a40"/>${[...Array(14)].map(()=>`<ellipse cx="${((rnd()-.5)*320)|0}" cy="${((rnd()-.7)*200)|0}" rx="9" ry="4" fill="#5a5a2a"/>`).join("")}`)}`,
moloch:()=>`${dark("d3","#0a0202","#4a1a0a","#ff6a2a",`<path d="M-90 160 L-90 -20 Q0 -60 90 -20 L90 160Z" fill="#5a3a1a"/><circle cy="-70" r="56" fill="#6a4a2a"/><path d="M-50 -100 Q-110 -130 -100 -170 M50 -100 Q110 -130 100 -170" stroke="#e8d9bb" stroke-width="12" fill="none"/><circle cx="-20" cy="-74" r="7" fill="#ff8a3a"/><circle cx="20" cy="-74" r="7" fill="#ff8a3a"/><rect x="-40" y="30" width="80" height="70" rx="10" fill="#ff6a2a"/><rect x="-30" y="40" width="60" height="50" rx="8" fill="#ffd36b" opacity=".8"/>`)}`,
pazuzu:()=>`${dark("d4","#1a1008","#6a4a2a","#e0a060",`${[-1,1].map(s=>`<path d="M${s*20} -20 Q${s*140} -140 ${s*180} -60 Q${s*120} -40 ${s*30} 10Z M${s*20} 10 Q${s*140} 0 ${s*170} 80 Q${s*110} 60 ${s*30} 40Z" fill="#8a6a3a"/>`).join("")}<circle cy="-50" r="46" fill="#a88050"/><circle cx="-16" cy="-56" r="6" fill="#ffd36b"/><circle cx="16" cy="-56" r="6" fill="#ffd36b"/><path d="M-24 -26 L24 -26" stroke="#3a2a1a" stroke-width="6"/><path d="M0 0 L0 120 Q40 160 60 120" stroke="#8a6a3a" stroke-width="14" fill="none"/>`)}`,
baphomet:()=>`${dark("d5","#050505","#2a2a2a","#c8c8c8",`${[-1,1].map(s=>`<path d="M${s*20} -10 Q${s*150} -120 ${s*190} -20 Q${s*120} -10 ${s*30} 30Z" fill="#3a3a3a"/>`).join("")}<path d="M-30 -60 L0 20 L30 -60 Q0 -110 -30 -60Z" fill="#5a5a5a"/><path d="M-24 -90 Q-70 -150 -40 -170 M24 -90 Q70 -150 40 -170" stroke="#8a8a8a" stroke-width="10" fill="none"/><path d="M${[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*4*Math.PI/5;return (Math.cos(a)*14).toFixed(0)+" "+(-105+Math.sin(a)*14).toFixed(0)}).join(" L")}Z" fill="none" stroke="#fff" stroke-width="2"/><path d="M100 -150 A20 20 0 1 0 120 -130 A14 14 0 1 1 100 -150Z" fill="#fff"/><path d="M-110 120 A20 20 0 1 0 -90 140 A14 14 0 1 1 -110 120Z" fill="#444"/>`)}`,
dagon:()=>`${dark("d6","#020a0e","#1a3a4a","#6ab0c0",`<path d="M-40 -100 Q0 -140 40 -100 L50 20 Q100 60 140 40 Q120 80 160 110 Q100 110 60 70 Q20 100 -40 60Z" fill="#3a6a6a"/>${[...Array(10)].map((_,i)=>`<path d="M${-30+(i%3)*24} ${-40+Math.floor(i/3)*28} q12 14 24 0" stroke="#6ab0a0" stroke-width="3" fill="none"/>`).join("")}<circle cx="0" cy="-90" r="8" fill="#ffd36b"/>`)}`,
ittanmomen:()=>`${washi("y12","#1a1a3a","#c86a3a")}${ygr("#1a1010")}<g transform="translate(820 290)"><path d="M-260 60 C-160 -60 -60 80 40 -20 C140 -120 220 20 300 -60 L310 -30 C230 50 150 -90 50 10 C-50 110 -150 -30 -250 90Z" fill="#f4f4f8" stroke="#a8a8b8" stroke-width="3"/><circle cx="270" cy="-46" r="5" fill="#111"/><circle cx="290" cy="-52" r="5" fill="#111"/></g>`,
nurikabe:()=>`${washi("y13","#0a0a14","#3a3a4a")}${ygr("#1a1010")}<g transform="translate(820 290)"><rect x="-200" y="-200" width="400" height="360" fill="#b8a890" opacity=".55"/>${[...Array(6)].map((_,i)=>`<line x1="-200" y1="${-160+i*60}" x2="200" y2="${-160+i*60}" stroke="#8a7a6a" stroke-width="2" opacity=".5"/>`).join("")}<g transform="translate(-280 110)"><rect x="-10" y="-60" width="20" height="40" fill="#fff3c4"/><circle cy="-40" r="40" fill="#ffd36b" opacity=".2"/></g></g>`,
nopperabo:()=>`${washi("y14","#0a0814","#2a2a3a")}${ygr("#1a1010")}<g transform="translate(820 290)"><ellipse cy="-60" rx="70" ry="90" fill="#f0e0d0"/><path d="M-110 200 Q-120 40 0 20 Q120 40 110 200Z" fill="#5a3a5a"/><path d="M-70 -110 Q0 -190 70 -110 Q60 -150 0 -160 Q-60 -150 -70 -110Z" fill="#111"/><g transform="translate(220 0)"><rect x="-22" y="-50" width="44" height="70" rx="12" fill="#fff3c4"/><circle r="60" fill="#ffd36b" opacity=".15"/></g></g>`,
nekomata:()=>`${washi("y15","#0a0a1a","#4a3a5a")}${ygr("#1a1010")}<g transform="translate(820 290)"><ellipse cy="40" rx="80" ry="100" fill="#3a3040"/><circle cy="-90" r="60" fill="#3a3040"/><path d="M-50 -130 L-40 -180 L-10 -140Z M50 -130 L40 -180 L10 -140Z" fill="#3a3040"/><ellipse cx="-22" cy="-94" rx="10" ry="14" fill="#ffd36b"/><ellipse cx="22" cy="-94" rx="10" ry="14" fill="#ffd36b"/><path d="M60 120 C140 120 160 40 140 -20 M60 130 C160 150 220 80 210 20" stroke="#3a3040" stroke-width="16" fill="none" stroke-linecap="round"/></g>`,
bakedanuki:()=>`${washi("y16","#0a0a1a","#3a4a3a")}${ygr("#1a1010")}<g transform="translate(820 290)"><circle cx="230" cy="-180" r="50" fill="#fff6dc"/><ellipse cy="60" rx="110" ry="110" fill="#8a6a3a"/><ellipse cy="80" rx="70" ry="70" fill="#d8c0a0"/><circle cy="-90" r="64" fill="#8a6a3a"/><ellipse cx="-28" cy="-90" rx="22" ry="16" fill="#3a2a1a"/><ellipse cx="28" cy="-90" rx="22" ry="16" fill="#3a2a1a"/><circle cx="-26" cy="-92" r="5" fill="#fff"/><circle cx="30" cy="-92" r="5" fill="#fff"/><path d="M0 -170 Q30 -200 50 -170 Q20 -150 0 -170Z" fill="#4aa04a"/></g>`,
yamauba:()=>`${washi("y17","#0a140a","#3a5a3a")}${ygr("#1a1010")}<g transform="translate(820 290)"><path d="M-260 200 L-120 -120 L20 200Z M80 200 L220 -60 L360 200Z" fill="#2a3a2a"/><path d="M-60 200 Q-80 0 0 -20 Q80 0 60 200Z" fill="#6a5a4a"/><circle cy="-70" r="46" fill="#d8c8b0"/>${[...Array(12)].map((_,i)=>`<path d="M${-40+i*7} -110 Q${-80+i*14} -20 ${-90+i*16} 60" stroke="#f4f4f4" stroke-width="5" fill="none"/>`).join("")}<circle cx="-16" cy="-74" r="5" fill="#c0302a"/><circle cx="16" cy="-74" r="5" fill="#c0302a"/></g>`,
tsuchigumo:()=>`${washi("y18","#0a0804","#3a2a1a")}${ygr("#1a1010")}<g transform="translate(820 290)">${[...Array(8)].map((_,i)=>`<path d="M0 0 Q${(i<4?-1:1)*120} ${-120+(i%4)*60} ${(i<4?-1:1)*240} ${-60+(i%4)*70}" stroke="#2a2018" stroke-width="16" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cy="20" rx="110" ry="80" fill="#3a2a1a"/><circle cy="-60" r="56" fill="#3a2a1a"/>${[-24,-8,8,24].map(x=>`<circle cx="${x}" cy="-66" r="7" fill="#ff5a3a"/>`).join("")}${[...Array(6)].map((_,i)=>`<path d="M0 -40 Q${-200+i*80} -220 ${-260+i*110} -240" stroke="#f4f4f8" stroke-width="2" fill="none" opacity=".7"/>`).join("")}</g>`,
umibozu:()=>`${washi("y19","#04080e","#1a2a3a")}${sea("#1a2a3a","#0a1420",420)}<g transform="translate(820 300)"><path d="M-160 140 Q-170 -140 0 -170 Q170 -140 160 140Z" fill="#0a0a10"/><circle cx="-50" cy="-60" r="14" fill="#fff3c4"/><circle cx="50" cy="-60" r="14" fill="#fff3c4"/></g><g transform="translate(560 420)"><path d="M-60 0 L60 0 L40 26 L-40 26Z" fill="#6a4a2a"/><rect x="-2" y="-60" width="4" height="60" fill="#5a3a1a"/><circle cx="30" cy="-30" r="8" fill="#ffd36b"/></g>`,
ushioni:()=>`${washi("y20","#040a08","#1a3a2a")}${ygr("#1a1010")}<g transform="translate(820 290)">${[...Array(6)].map((_,i)=>`<path d="M0 40 Q${(i<3?-1:1)*120} ${-20+(i%3)*50} ${(i<3?-1:1)*220} ${60+(i%3)*50}" stroke="#2a3a2a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cy="60" rx="110" ry="70" fill="#2a3a2a"/><circle cy="-50" r="60" fill="#3a4a3a"/><path d="M-50 -90 Q-110 -110 -110 -160 M50 -90 Q110 -110 110 -160" stroke="#e8d9bb" stroke-width="14" fill="none"/><circle cx="-22" cy="-56" r="9" fill="#ff5a3a"/><circle cx="22" cy="-56" r="9" fill="#ff5a3a"/><path d="M-20 -14 L-10 0 L0 -14 L10 0 L20 -14" stroke="#fff" stroke-width="4" fill="none"/></g>`,
azukiarai:()=>`${washi("y21","#0a1014","#3a4a4a")}${sea("#2a4a5a","#1a2a3a",400)}<path d="M500 300 Q820 250 1140 300 L1140 316 Q820 266 500 316Z" fill="#5a3a1a"/>${[560,700,940,1080].map(x=>`<rect x="${x}" y="300" width="12" height="140" fill="#4a2a1a"/>`).join("")}<g transform="translate(820 420)"><ellipse rx="70" ry="22" fill="#8a6a3a"/>${[...Array(18)].map(()=>`<ellipse cx="${((rnd()-.5)*100)|0}" cy="${((rnd()-.6)*20)|0}" rx="6" ry="4" fill="#8a1a1a"/>`).join("")}</g>${[0,1,2].map(i=>`<path d="M${880+i*30} ${360-i*20} q20 -20 0 -40" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`).join("")}`,

izanagi:()=>`${sky("j1","#1a2a5a","#e8b060")}${clouds(.5)}${sea("#2a5a8a","#123050",400)}<path d="M820 40 L840 360" stroke="#f2c14e" stroke-width="10" stroke-linecap="round"/><circle cx="820" cy="40" r="14" fill="#e86a10"/>${[0,1,2].map(i=>`<circle cx="${842+i*3}" cy="${380+i*18}" r="${6-i}" fill="#bfe0ff"/>`).join("")}<ellipse cx="850" cy="450" rx="90" ry="20" fill="#5a7a3a"/><path d="M780 450 Q850 410 920 450Z" fill="#6a9a4a"/>${[...Array(6)].map((_,i)=>`<path d="M${560+i*110} 420 q30 -16 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`).join("")}`,
izanami:()=>`${sky("j2","#2a1030","#e88aa8")}${sea("#3a3a6a","#1a1a3a",420)}${[[640,450,60],[800,440,90],[980,455,70],[1100,445,40]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r/4}" fill="#4a7a4a"/><path d="M${x-r*.7} ${y} Q${x} ${y-r*.5} ${x+r*.7} ${y}Z" fill="#5a9a5a"/>`).join("")}<g transform="translate(820 230)"><circle r="110" fill="#fff3f6" opacity=".25"/><circle r="60" fill="#fff3f6" opacity=".5"/>${[...Array(5)].map((_,i)=>`<ellipse rx="16" ry="40" fill="#f6b8c8" transform="rotate(${i*72}) translate(0 -40)"/>`).join("")}<circle r="14" fill="#f2c14e"/></g>`,
susanoo:()=>`${sky("j3","#05081a","#2a3a5a")}<path d="M700 30 L660 140 L700 140 L640 270" stroke="#ffe36b" stroke-width="7" fill="none"/>${[...Array(8)].map((_,i)=>`<path d="M${560+i*80} 560 C${540+i*80} 420 ${620+i*80} ${360-(i%3)*30} ${580+i*80+((i%2)?20:-20)} ${300-(i%3)*30}" stroke="#2a3a2a" stroke-width="26" fill="none" stroke-linecap="round"/><circle cx="${580+i*80+((i%2)?20:-20)}" cy="${300-(i%3)*30}" r="22" fill="#2a3a2a"/><circle cx="${586+i*80+((i%2)?20:-20)}" cy="${294-(i%3)*30}" r="5" fill="#e04a3a"/>`).join("")}<g transform="translate(840 260) rotate(-30)"><rect x="-6" y="-200" width="12" height="300" fill="#e0e8f0"/><rect x="-30" y="100" width="60" height="12" fill="#c99a40"/><rect x="-8" y="112" width="16" height="60" fill="#5a3a1a"/></g>${sea("#1a2a4a","#0a1428",470)}`,
tsukuyomi:()=>`${sky("j4","#040820","#1a2a5a")}${[...Array(60)].map(()=>`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*380)|0}" r="${(rnd()*1.5+.4).toFixed(1)}" fill="#fff" opacity=".8"/>`).join("")}<path d="M780 70 A160 160 0 1 0 960 330 A130 130 0 1 1 780 70Z" fill="#f4f1e1"/><circle cx="830" cy="230" r="200" fill="#f4f1e1" opacity=".06"/>${sea("#1a2a5a","#0a1430",430)}<path d="M760 450 Q800 445 840 450 M740 480 Q800 474 860 480 M770 510 Q800 506 830 510" stroke="#f4f1e1" stroke-width="5" opacity=".6" fill="none"/>`,
okuninushi:()=>`${sky("j5","#2a1a0a","#e8a060")}${sea("#3a6a8a","#1a3a5a",450)}<g transform="translate(860 240)"><rect x="-70" y="-60" width="140" height="120" fill="#7a5a3a"/><path d="M-110 -60 L0 -150 L110 -60Z" fill="#3a2a1a"/><path d="M-90 -150 L-60 -110 M90 -150 L60 -110" stroke="#3a2a1a" stroke-width="10"/>${[-60,-20,20,60].map(x=>`<rect x="${x-6}" y="60" width="12" height="160" fill="#5a3a1a"/>`).join("")}<path d="M-40 220 L-10 60 L10 60 L40 220Z" fill="#8a6a4a"/></g><g transform="translate(640 440)"><ellipse rx="40" ry="26" fill="#fff"/><circle cx="34" cy="-16" r="18" fill="#fff"/><ellipse cx="30" cy="-46" rx="7" ry="22" fill="#fff"/><ellipse cx="44" cy="-44" rx="7" ry="22" fill="#fff"/><circle cx="40" cy="-18" r="3" fill="#e04a6a"/></g>`,
konohana:()=>`${sky("j6","#6a9ad0","#fbe8ee")}<path d="M560 480 L820 160 L1080 480Z" fill="#5a6a9a"/><path d="M760 234 L820 160 L880 234 Q850 220 820 240 Q790 220 760 234Z" fill="#fff"/><rect y="470" width="1200" height="90" fill="#9ac08a"/>${[...Array(40)].map(()=>`<ellipse cx="${(480+rnd()*720)|0}" cy="${(rnd()*520)|0}" rx="7" ry="4" fill="#f6b8c8" transform="rotate(${(rnd()*180)|0})"/>`).join("")}${[600,1080].map(x=>`<circle cx="${x}" cy="430" r="80" fill="#f6c8d6"/><rect x="${x-8}" y="440" width="16" height="60" fill="#5a3a2a"/>`).join("")}`,
ukanomitama:()=>`${sky("j7","#3a0a04","#e0a040")}${[0,1,2,3,4].map(i=>torii(600+i*120-i*i*6,260+i*14,1.3-i*.18)).join("")}<rect y="460" width="1200" height="100" fill="#c99a3a"/>${[...Array(16)].map((_,i)=>`<path d="M${520+i*44} 480 L${524+i*44} 420" stroke="#a87a20" stroke-width="3"/><ellipse cx="${524+i*44}" cy="414" rx="6" ry="14" fill="#f2c14e"/>`).join("")}<g transform="translate(1060 420)"><path d="M-30 40 L-20 -30 L0 -50 L20 -30 L30 40Z" fill="#fff"/><path d="M-20 -30 L-26 -60 L-8 -40Z M20 -30 L26 -60 L8 -40Z" fill="#fff"/><path d="M-10 -36 L-4 -32 M10 -36 L4 -32" stroke="#d23a1c" stroke-width="3"/></g>`,
hachiman:()=>`${sky("j8","#1a2a4a","#8ab0d8")}${clouds(.6)}${torii(820,250,1.6)}<rect x="1010" y="140" width="10" height="340" fill="#c8b8a0"/><rect x="1020" y="150" width="70" height="220" fill="#fff"/><text x="1055" y="270" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-size="40" fill="#2a2a2a">八幡</text>${[[600,150],[680,110],[720,180]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="22" ry="12" fill="#fff"/><circle cx="20" cy="-6" r="9" fill="#fff"/><path d="M-6 -6 Q-30 -40 -50 -20 Q-30 -10 -6 2Z" fill="#f4f4f8"/></g>`).join("")}<rect y="470" width="1200" height="90" fill="#7a8a6a"/>`,
tenjin:()=>`${sky("j9","#2a0a1a","#c9566a")}<path d="M560 560 C600 400 700 300 820 260 C940 220 1000 140 1080 80" stroke="#3a2a1a" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M820 260 C880 300 960 300 1040 340" stroke="#3a2a1a" stroke-width="12" fill="none"/>${[...Array(26)].map(()=>{const t=rnd(),x=560+t*520,y=560-t*480+(rnd()-.5)*80;return `<g transform="translate(${x|0} ${y|0})">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-8" r="7" fill="#fff0f4" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#f2c14e"/></g>`}).join("")}<g transform="translate(700 470)"><ellipse rx="110" ry="40" fill="#5a4a3a"/><circle cx="-100" cy="-20" r="34" fill="#5a4a3a"/><path d="M-120 -50 Q-140 -70 -130 -80 M-86 -50 Q-70 -70 -80 -80" stroke="#e8d9bb" stroke-width="7" fill="none"/></g>`,
sarutahiko:()=>`${sky("j10","#2a1a0a","#f0c060")}${clouds(.5)}<path d="M820 560 L820 380 L620 140 M820 380 L1040 140 M820 380 L820 120" stroke="#fff3c4" stroke-width="40" fill="none" opacity=".35" stroke-linecap="round"/><g transform="translate(820 360)"><polygon points="0,-60 42,-42 60,0 42,42 0,60 -42,42 -60,0 -42,-42" fill="#c98a1a" stroke="#fff3c4" stroke-width="5"/><text y="12" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-size="34" fill="#fff">道</text></g><circle cx="820" cy="110" r="44" fill="#fff6dc"/>`,nurarihyon:()=>`${washi("y11","#1a0e1a","#7a4a5a")}<rect y="460" width="1200" height="100" fill="#8a6a3a"/>${[0,1,2,3].map(i=>`<line x1="${560+i*170}" y1="460" x2="${560+i*170}" y2="560" stroke="#5a3a1a" stroke-width="4"/>`).join("")}<g transform="translate(840 360) scale(.72)"><path d="M-150 150 Q-160 0 -60 -30 L60 -30 Q160 0 150 150Z" fill="#3a2a4a"/><path d="M-60 -30 L0 80 L60 -30" fill="none" stroke="#c99a40" stroke-width="6"/><path d="M-70 -60 Q-110 -150 -40 -230 Q60 -300 120 -220 Q150 -160 80 -60 Z" fill="#f0d8c0" stroke="#a87a5a" stroke-width="4"/><path d="M-40 -90 Q-30 -100 -20 -90 M10 -90 Q20 -100 30 -90" stroke="#111" stroke-width="4" fill="none"/><path d="M-30 -60 Q-5 -50 20 -60" stroke="#8a5a4a" stroke-width="3" fill="none"/><path d="M-60 -70 Q-70 -40 -50 -30 M70 -70 Q80 -40 60 -30" stroke="#e8e0d8" stroke-width="8" fill="none"/><line x1="40" y1="-50" x2="200" y2="-120" stroke="#5a3a1a" stroke-width="6"/><rect x="194" y="-130" width="16" height="12" fill="#c99a40"/><path d="M204 -140 q10 -30 -4 -60 q-10 -20 6 -40" stroke="#ddd" stroke-width="3" fill="none" opacity=".6"/></g>`,
umashiashikabi:()=>`${sky("k5","#0a1a14","#4a7a5a")}<g opacity=".35">${[...Array(6)].map(()=>`<ellipse cx="${(500+rnd()*680)|0}" cy="${(120+rnd()*220)|0}" rx="${(40+rnd()*60)|0}" ry="${(14+rnd()*16)|0}" fill="#cfe8d8"/>`).join("")}</g>${sea("#3a5a4a","#1a2a24",420)}<g transform="translate(820 470)">${[...Array(13)].map((_,i)=>{const x=(i-6)*34,h=100+((6-Math.abs(i-6))*26);return `<path d="M${x} 0 Q${x+8} ${-h/2} ${x+(i-6)*4} ${-h}" stroke="${i==6?"#c8f080":"#6ab04a"}" stroke-width="${i==6?12:7}" fill="none" stroke-linecap="round"/>`}).join("")}<circle cy="-256" r="40" fill="#e8ffc8" opacity=".35"/></g>`,

amenominakanushi:()=>`${cosmos("k1","#020414","#141a3a",220)}<g transform="translate(820 280)">${[...Array(7)].map((_,i)=>`<circle r="${60+i*34}" fill="none" stroke="#9fb0ff" stroke-width="1.5" opacity="${(.5-i*.05).toFixed(2)}" stroke-dasharray="${2+i} ${10+i*4}"/>`).join("")}${rays(24,30,260,3,"#fff6dc",.35)}<circle r="34" fill="#fff6dc"/><circle r="70" fill="#fff6dc" opacity=".18"/></g>${[[600,120],[640,170],[700,190],[760,230],[740,300],[680,330],[640,280]].map(([x,y])=>star(x,y,5,"#ffd36b")).join("")}`,
takamimusubi:()=>`${sky("k2","#2a1a04","#e0a040")}${clouds(.5)}<g transform="translate(820 560)"><path d="M-30 0 Q-20 -200 -10 -420 L10 -420 Q20 -200 30 0Z" fill="#5a3a1a"/>${[...Array(9)].map((_,i)=>`<ellipse cx="${(i%2?1:-1)*(60+i*8)}" cy="${-120-i*36}" rx="${110-i*8}" ry="30" fill="#3f8a3a" opacity=".85"/>`).join("")}</g><g fill="none" stroke="#ffd36b" stroke-width="3" opacity=".8">${[...Array(6)].map((_,i)=>`<path d="M820 260 C${700-i*30} ${200-i*20} ${600-i*20} ${320+i*10} ${520} ${260+i*30}"/><path d="M820 260 C${940+i*30} ${200-i*20} ${1040+i*20} ${320+i*10} ${1140} ${260+i*30}"/>`).join("")}</g>`,
kamimusubi:()=>`${sky("k3","#0a2a1a","#8ac0a0")}${clouds(.4)}<g transform="translate(820 290)"><circle r="150" fill="#fff6dc" opacity=".2"/><circle r="90" fill="#fff6dc" opacity=".35"/>${[...Array(5)].map((_,i)=>{const a=i*72*Math.PI/180;return `<ellipse cx="${(Math.cos(a)*110).toFixed(0)}" cy="${(Math.sin(a)*110).toFixed(0)}" rx="16" ry="24" fill="${["#f2c14e","#c99a00","#a83a2a","#e8d9a8","#d8c080"][i]}" transform="rotate(${i*72+90} ${(Math.cos(a)*110).toFixed(0)} ${(Math.sin(a)*110).toFixed(0)})"/>`}).join("")}<circle r="24" fill="#3f9b6a"/></g>${[[600,400,"#e0604a"],[1040,400,"#e8dcc8"]].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><path d="M-60 20 Q0 -60 60 20Z" fill="${c}" stroke="#8a6a4a" stroke-width="3"/>${[-30,-10,10,30].map(dx=>`<line x1="0" y1="-30" x2="${dx*1.6}" y2="18" stroke="#8a6a4a" stroke-width="2"/>`).join("")}</g>`).join("")}`,
amenotokotachi:()=>`${sky("k4","#0a1030","#5a7ab0")}${[0,1,2,3].map(i=>`<ellipse cx="820" cy="${90+i*70}" rx="${420-i*40}" ry="18" fill="#cfe0ff" opacity="${(.12+i*.04).toFixed(2)}"/>`).join("")}<rect x="800" y="40" width="40" height="400" fill="#e8eef8" opacity=".85"/><rect x="780" y="30" width="80" height="16" fill="#fff"/><circle cx="820" cy="40" r="50" fill="#fff" opacity=".2"/>${sea("#2a3a5a","#101a30",430)}${[...Array(10)].map((_,i)=>`<path d="M${560+i*60} 470 Q${566+i*60} 430 ${560+i*60+((i%3)*6)} ${400-((i*17)%40)}" stroke="#7ac07a" stroke-width="5" fill="none"/>`).join("")}`,n1:()=>numS("nu1","#3a0a04","#d23a1c","1","#ffd36b",300,`<circle r="150" fill="#ffd36b" opacity=".12"/>`),
n2:()=>numS("nu2","#0a1a3a","#3a7ad0","2","#fff",300,`<g transform="translate(-150 110)"><circle r="40" fill="#fff"/><path d="M0 -40 A20 20 0 0 1 0 0 A20 20 0 0 0 0 40 A40 40 0 0 1 0 -40Z" fill="#111"/><circle cy="-20" r="6" fill="#111"/><circle cy="20" r="6" fill="#fff"/></g>`),
n5:()=>numS("nu5","#0a2a0a","#3f9b3a","5","#fff3c4",300,`<path d="${[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*4*Math.PI/5;return (i?"L":"M")+(Math.cos(a)*200).toFixed(0)+" "+(Math.sin(a)*200).toFixed(0)}).join(" ")}Z" fill="none" stroke="#f2c14e" stroke-width="4" opacity=".6"/>`),
n6:()=>numS("nu6","#140a2a","#6a5aa8","6","#eef3fb",300,`${[0,60,120].map(a=>`<line x1="-200" y1="0" x2="200" y2="0" stroke="#cfe0ff" stroke-width="4" opacity=".5" transform="rotate(${a})"/>`).join("")}<path d="${[...Array(6)].map((_,i)=>{const a=i*Math.PI/3;return (i?"L":"M")+(Math.cos(a)*200).toFixed(0)+" "+(Math.sin(a)*200).toFixed(0)}).join(" ")}Z" fill="none" stroke="#cfe0ff" stroke-width="3" opacity=".6"/>`),
labradorite:()=>`${velvet("g10","#0a1a2a")}<g transform="translate(820 280)">${cab("#3a4048","#6a7480",`<g opacity=".85" transform="scale(.8)"><path d="M-120 -20 Q-60 -90 20 -60 Q80 -40 110 -80 Q130 0 60 30 Q0 60 -60 30 Q-110 20 -120 -20Z" fill="#2f8ad0"/><path d="M-80 20 Q-20 0 40 30 Q90 50 120 20 Q100 80 30 90 Q-40 90 -80 20Z" fill="#3fc0a0" opacity=".8"/><path d="M-20 -40 Q30 -50 60 -20 Q30 0 -10 -10Z" fill="#f2c14e" opacity=".8"/></g>`)}</g>`,

ryu:()=>`${bsky("b1","#0a1a2a","#3a6a7a")}${drg("#2f8a6a","#9fd0a0")}<circle cx="560" cy="200" r="30" fill="#fff6dc"/><circle cx="560" cy="200" r="60" fill="#ffd36b" opacity=".2"/>`,
houou:()=>`${bsky("b2","#3a0a2a","#e08a6a")}${bird("#d23a6a","#f2c14e","#3f9bd0")}`,
kirin:()=>`${bsky("b3","#2a1a0a","#e0b060")}${quad({c:"#e8c060",c2:"#c99a40",scale:"#a87a20",horn:"#fff3c4",mane:"#d23a1c",tc:"#d23a1c"})}`,
seiryu:()=>`${bsky("b4","#04142a","#2f6ab0")}${drg("#2f7ad0","#9fc3ff")}${[...Array(10)].map(()=>`<ellipse cx="${(500+rnd()*600)|0}" cy="${(80+rnd()*400)|0}" rx="9" ry="6" fill="#f6b8c8"/>`).join("")}`,
suzaku:()=>`${bsky("b5","#3a0a04","#e05a2a")}${bird("#d23a1c","#e86a10","#f2c14e")}`,
byakko:()=>`${bsky("b6","#0a0a1a","#4a4a6a")}<circle cx="1060" cy="100" r="54" fill="#f4f1e1"/>${quad({c:"#f4f4f8",c2:"#e0e0e8",stripe:"#2a2a3a",tc:"#f4f4f8",tw:20,low:1})}`,
genbu:()=>`${bsky("b7","#05080f","#3a4a5a")}<g transform="translate(820 320)">${[-110,-50,50,110].map(x=>`<ellipse cx="${x}" cy="80" rx="30" ry="40" fill="#5a6a5a"/>`).join("")}<ellipse cx="190" cy="0" rx="46" ry="34" fill="#5a6a5a"/><ellipse rx="170" ry="110" fill="#2a3a3a"/>${[...Array(7)].map((_,i)=>`<path d="M${-120+(i%4)*70+(i>3?35:0)} ${i>3?20:-40} l30 -24 l30 24 l0 34 l-30 24 l-30 -24Z" fill="none" stroke="#7a8a7a" stroke-width="5"/>`).join("")}<path d="M-200 60 C-260 -40 -120 -180 0 -140 C120 -100 160 -200 240 -160" stroke="#3f6a4a" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="246" cy="-162" r="22" fill="#3f6a4a"/><circle cx="252" cy="-168" r="5" fill="#ffd36b"/></g>`,
komainu:()=>`${bsky("b8","#3a2a1a","#a8c0a0")}<rect x="1000" y="40" width="30" height="460" fill="#d23a1c"/><rect x="960" y="60" width="240" height="26" fill="#d23a1c"/><rect x="960" y="40" width="240" height="14" fill="#2a2a2a"/>${quad({c:"#b8b0a0",c2:"#9a9080",mane:"#8a8070",tc:"#8a8070",tw:26,low:1})}<rect x="560" y="440" width="520" height="60" fill="#8a8070"/>`,
baku:()=>`${sky("b9","#0a0a2a","#3a3a6a")}${[...Array(40)].map(()=>`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*560)|0}" r="1.4" fill="#fff" opacity=".7"/>`).join("")}<g opacity=".5">${[0,1,2].map(i=>`<path d="M${1060+i*20} ${80+i*30} q40 -30 60 0 q-20 40 -60 20Z" fill="#2a1a3a"/>`).join("")}</g>${quad({c:"#4a4a5a",c2:"#2a2a3a",trunk:1,tc:"#4a4a5a",low:1,stripe:"#e8e8f0"})}`,
unicorn:()=>`${bsky("b10","#2a1a4a","#e0c0e8")}${quad({c:"#fbf8ff",c2:"#e8e0f0",horn:"#f2c14e",mane:"#c8a0e8",tc:"#c8a0e8",tw:22})}`,
pegasus:()=>`${bsky("b11","#0a1a4a","#7aa0d8")}${quad({c:"#fbfbff",c2:"#e0e4f0",wing:1,wc:"#ffffff",mane:"#d8e0f0",tc:"#d8e0f0",tw:22})}`,
phoenix:()=>`${sky("b12","#2a0400","#f08a2a")}<g opacity=".8">${[...Array(10)].map((_,i)=>`<path d="M${560+i*60} 560 Q${540+i*60} 460 ${580+i*60} 400 Q${600+i*60} 470 ${600+i*60} 560Z" fill="${i%2?"#f2c14e":"#e0402a"}"/>`).join("")}</g>${bird("#e86a10","#d23a1c","#ffd36b")}`,
zeus:()=>`${temple("m1","#1a1a3a","#6a7aa8")}${clouds(.6)}<path d="M880 40 L760 250 L840 250 L740 500 L960 210 L870 210 L960 40Z" fill="#ffd36b" stroke="#fff3c4" stroke-width="6"/><circle cx="850" cy="260" r="200" fill="#ffd36b" opacity=".12"/>`,
hera:()=>`${temple("m2","#2a1040","#8e6ab0")}<g transform="translate(820 470)">${[...Array(13)].map((_,i)=>{const a=-160+i*(140/12);return `<g transform="rotate(${a+90})"><line x1="0" y1="0" x2="0" y2="-330" stroke="#3f8a6a" stroke-width="5"/><ellipse cx="0" cy="-310" rx="26" ry="34" fill="#2f8a6a"/><ellipse cx="0" cy="-310" rx="15" ry="20" fill="#f2c14e"/><ellipse cx="0" cy="-310" rx="8" ry="10" fill="#2a3f9a"/></g>`}).join("")}<path d="M-50 -30 L-50 -90 L-25 -60 L0 -100 L25 -60 L50 -90 L50 -30Z" fill="#f2c14e"/></g>`,
poseidon:()=>`${sky("m3","#04142a","#2f6ab0")}<g transform="translate(820 260)"><rect x="-8" y="-60" width="16" height="320" fill="#c99a40"/><path d="M-80 -120 L-80 -40 Q0 20 80 -40 L80 -120 M0 -170 L0 -40" stroke="#f2c14e" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-80 -120 L-92 -96 L-68 -96Z M80 -120 L68 -96 L92 -96Z M0 -170 L-12 -146 L12 -146Z" fill="#f2c14e"/></g>${sea("#1a5a9a","#0a2a5a",400)}${[...Array(6)].map((_,i)=>`<path d="M${500+i*120} 400 q30 -40 60 0" stroke="#fff" stroke-width="5" fill="none"/>`).join("")}`,
hades:()=>`${sky("m4","#05030a","#2a2040")}<g opacity=".4">${[0,1].map(i=>`<path d="M${600+i*440} 520 L${600+i*440} 300" stroke="#6a8aff" stroke-width="14"/><ellipse cx="${600+i*440}" cy="290" rx="20" ry="40" fill="#6a8aff"/>`).join("")}</g><g transform="translate(820 290)"><circle r="120" fill="#a8203a"/><path d="M-20 -116 L-10 -150 L0 -120 L10 -150 L20 -116Z" fill="#a8203a"/><path d="M-120 0 A120 120 0 0 0 120 0Z" fill="#6a102a" opacity=".4"/>${[...Array(18)].map(()=>`<ellipse cx="${((rnd()-.5)*140)|0}" cy="${(rnd()*60+20)|0}" rx="8" ry="11" fill="#f04a6a"/>`).join("")}</g>`,
athena:()=>`${temple("m5","#1a2a3a","#7a9ab8")}<g transform="translate(820 290)"><ellipse cy="40" rx="110" ry="140" fill="#8a6a4a"/>${[...Array(5)].map((_,i)=>`<path d="M${-70+i*35} 0 q17 20 35 0" stroke="#5a3a2a" stroke-width="5" fill="none"/>`).join("")}<circle cy="-90" r="96" fill="#9a7a5a"/><path d="M-90 -170 L-60 -120 L-40 -170Z M90 -170 L60 -120 L40 -170Z" fill="#9a7a5a"/><circle cx="-40" cy="-90" r="36" fill="#fff3c4"/><circle cx="40" cy="-90" r="36" fill="#fff3c4"/><circle cx="-40" cy="-90" r="18" fill="#111"/><circle cx="40" cy="-90" r="18" fill="#111"/><path d="M0 -70 L-12 -50 L12 -50Z" fill="#e0a020"/></g><path d="M600 470 Q700 420 760 450" stroke="#5a7a3a" stroke-width="6" fill="none"/>${[0,1,2,3].map(i=>`<ellipse cx="${620+i*40}" cy="${458-i*8}" rx="16" ry="7" fill="#6a9a4a"/>`).join("")}`,
apollo:()=>`${sky("m6","#3a2a0a","#f0c060")}<g transform="translate(820 280)">${rays(32,140,520,10,"#fff3c4",.4)}<path d="M-110 -150 Q-160 0 -60 120 L60 120 Q160 0 110 -150" stroke="#f2c14e" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="-120" y="-170" width="240" height="22" rx="10" fill="#c99a40"/><rect x="-70" y="110" width="140" height="30" rx="8" fill="#c99a40"/>${[-45,-15,15,45].map(x=>`<line x1="${x}" y1="-148" x2="${x}" y2="110" stroke="#fff6dc" stroke-width="3"/>`).join("")}</g>`,
artemis:()=>`${sky("m7","#05102a","#3a5a8a")}<path d="M1080 60 A70 70 0 1 0 1150 170 A56 56 0 1 1 1080 60Z" fill="#f4f1e1"/><g transform="translate(820 280)"><path d="M-40 -200 Q140 0 -40 200" stroke="#d8e0f0" stroke-width="14" fill="none"/><line x1="-40" y1="-200" x2="-40" y2="200" stroke="#fff" stroke-width="2"/><line x1="-160" y1="0" x2="120" y2="0" stroke="#c8c8d8" stroke-width="6"/><path d="M120 0 L90 -14 L90 14Z" fill="#c8c8d8"/></g>${ygr("#0a1a20")}`,
aphrodite:()=>`${sky("m8","#f0a0b0","#ffe8e0")}${sea("#7ac0d0","#3a8aa8",420)}<g transform="translate(820 330)">${[...Array(9)].map((_,i)=>`<path d="M0 60 L${(-160+i*40)} -140 Q${-140+i*40} -150 ${-120+i*40} -140Z" fill="${i%2?"#f6d8c8":"#fbe8dc"}" stroke="#d8a890" stroke-width="3"/>`).join("")}<path d="M-180 -140 Q0 -220 180 -140" stroke="#d8a890" stroke-width="4" fill="none"/><path d="M-30 60 L30 60 L20 90 L-20 90Z" fill="#e8c0a8"/></g>${[...Array(6)].map(()=>`<circle cx="${(560+rnd()*520)|0}" cy="${(80+rnd()*200)|0}" r="12" fill="#e04a6a" opacity=".8"/>`).join("")}`,
hermes:()=>`${bsky("m9","#0a2a3a","#7ac0c0")}<g transform="translate(820 280)"><rect x="-8" y="-180" width="16" height="400" fill="#c99a40"/><circle cy="-190" r="20" fill="#f2c14e"/><path d="M0 -150 Q-120 -220 -200 -140 Q-120 -180 0 -130Z M0 -150 Q120 -220 200 -140 Q120 -180 0 -130Z" fill="#fff"/><path d="M0 -120 C-80 -80 80 -20 0 20 C-80 60 80 120 0 160" stroke="#3f8a3a" stroke-width="14" fill="none"/><path d="M0 -120 C80 -80 -80 -20 0 20 C80 60 -80 120 0 160" stroke="#5aaa4a" stroke-width="14" fill="none"/></g>`,
ares:()=>`${sky("m10","#2a0404","#a83a1a")}<g transform="translate(820 270)"><line x1="150" y1="-220" x2="150" y2="260" stroke="#8a6a3a" stroke-width="12"/><path d="M150 -260 L130 -210 L170 -210Z" fill="#c8c8d0"/><path d="M-110 -40 Q-110 -170 0 -170 Q110 -170 110 -40 L110 110 L50 110 L50 30 L20 30 L20 130 L-20 130 L-20 30 L-50 30 L-50 110 L-110 110Z" fill="#c98a3a" stroke="#7a4a1a" stroke-width="6"/><path d="M-20 -170 Q-30 -250 60 -270 Q150 -260 160 -170 Q90 -220 -20 -170Z" fill="#d23a2a"/></g>`,
odin:()=>`${nord("n1","#05081a","#1a2a4a")}<g transform="translate(820 270)"><line x1="-120" y1="230" x2="120" y2="-210" stroke="#8a6a3a" stroke-width="12"/><path d="M120 -210 L110 -260 L150 -230Z" fill="#c8c8d0"/>${[[-160,-120,1],[150,20,-1]].map(([x,y,f])=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse rx="44" ry="24" fill="#111"/><circle cx="40" cy="-14" r="18" fill="#111"/><path d="M56 -14 L82 -8 L56 -4Z" fill="#333"/><path d="M-10 -10 Q-40 -80 -90 -60 Q-50 -40 -20 10Z" fill="#1a1a1a"/></g>`).join("")}</g>`,
thor:()=>`${nord("n2","#0a0a1a","#2a3050")}<path d="M560 40 L520 160 L570 160 L520 300" stroke="#ffe36b" stroke-width="8" fill="none"/><path d="M1100 60 L1060 180 L1110 180 L1070 300" stroke="#ffe36b" stroke-width="6" fill="none"/><g transform="translate(820 260) rotate(-20)"><rect x="-120" y="-150" width="240" height="120" rx="10" fill="#7a8090" stroke="#c8ccd8" stroke-width="6"/>${[-80,-40,0,40,80].map(x=>`<path d="M${x} -140 l10 50 l-10 50" stroke="#a0a8b8" stroke-width="3" fill="none"/>`).join("")}<rect x="-16" y="-30" width="32" height="170" fill="#7a4a1a"/>${[0,1,2,3].map(i=>`<rect x="-18" y="${-10+i*36}" width="36" height="8" fill="#3a2a1a"/>`).join("")}<circle cy="150" r="16" fill="#7a8090"/></g>`,
loki:()=>`${nord("n3","#04100a","#1a3a2a")}<g opacity=".85">${[...Array(9)].map((_,i)=>`<path d="M${600+i*50} 480 Q${580+i*50} ${330-((i*37)%80)} ${620+i*50} ${260-((i*53)%90)} Q${640+i*50} ${380} ${640+i*50} 480Z" fill="${i%2?"#5af0a0":"#e0a020"}"/>`).join("")}</g><path d="M560 420 C620 260 760 300 820 200 C880 100 1000 160 1040 80" stroke="#3f8a3a" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="1046" cy="76" r="24" fill="#3f8a3a"/><circle cx="1054" cy="68" r="6" fill="#ffd36b"/>`,
freyja:()=>`${nord("n4","#1a0a2a","#5a3a6a")}<g transform="translate(820 230)"><path d="M-170 -60 Q0 160 170 -60" stroke="#f2c14e" stroke-width="10" fill="none"/>${[...Array(11)].map((_,i)=>{const t=i/10,x=-170+340*t,y=-60+4*220*t*(1-t)*.62;return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i==5?30:15}" fill="${i==5?"#e0a020":"#f6c04e"}" stroke="#a8701a" stroke-width="3"/>`}).join("")}</g>${[[640,430],[1000,430]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="60" ry="40" fill="#2a2030"/><circle cx="50" cy="-40" r="30" fill="#2a2030"/><path d="M34 -64 L40 -90 L56 -66Z M60 -66 L72 -90 L76 -60Z" fill="#2a2030"/><path d="M-60 0 Q-100 -40 -80 -80" stroke="#2a2030" stroke-width="12" fill="none"/></g>`).join("")}`,
freyr:()=>`${sky("n5","#e0a040","#fff3c4")}<circle cx="1060" cy="110" r="60" fill="#fff"/><path d="M0 560 L0 470 Q600 420 1200 470 L1200 560Z" fill="#c99a3a"/>${[...Array(18)].map((_,i)=>`<path d="M${520+i*36} 480 L${524+i*36} 420" stroke="#a87a20" stroke-width="3"/><ellipse cx="${524+i*36}" cy="414" rx="6" ry="14" fill="#e0a020"/>`).join("")}${quad({c:"#f2c14e",c2:"#c99a00",mane:"#ffe9a0",tc:"#c99a00",low:1})}`,
baldr:()=>`${nord("n6","#1a2040","#6a7ab0")}<g transform="translate(820 260)">${rays(36,60,520,8,"#fff3c4",.35)}<circle r="90" fill="#fff6dc"/><circle r="140" fill="#fff3c4" opacity=".2"/></g><g transform="translate(1000 400) rotate(-20)"><path d="M0 0 L-60 -60 M0 0 L60 -60 M0 0 L0 -80" stroke="#6a8a3a" stroke-width="6"/>${[[-60,-60],[60,-60],[0,-80]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="30" fill="#8aaa4a" transform="rotate(${x/2} ${x} ${y})"/><circle cx="${x/2}" cy="${y/2}" r="8" fill="#f4f1e1"/>`).join("")}</g>`,
kappa:()=>`${washi("y1","#1a2a3a","#4a7a8a")}${ygr("#2a4a3a")}<g transform="translate(820 290)"><ellipse cy="40" rx="140" ry="120" fill="#5aa05a"/><circle cy="-60" r="110" fill="#6ab86a"/><ellipse cy="-150" rx="80" ry="26" fill="#f4f1e1" stroke="#9ac0a0" stroke-width="6"/><ellipse cy="-152" rx="60" ry="14" fill="#9fd0e8"/>${[...Array(9)].map((_,i)=>`<path d="M${-100+i*25} -120 L${-92+i*25} -90 L${-84+i*25} -120Z" fill="#2a4a2a"/>`).join("")}<circle cx="-40" cy="-60" r="16" fill="#fff"/><circle cx="40" cy="-60" r="16" fill="#fff"/><circle cx="-36" cy="-58" r="8" fill="#111"/><circle cx="44" cy="-58" r="8" fill="#111"/><path d="M-30 -10 Q0 20 30 -10 L0 -30Z" fill="#e0a020"/></g><g transform="translate(1020 380) rotate(-30)"><rect x="-90" y="-16" width="180" height="32" rx="16" fill="#3f8a3a"/>${[-60,-30,0,30,60].map(x=>`<circle cx="${x}" cy="0" r="3" fill="#9fd08a"/>`).join("")}</g>`,
tengu:()=>`${washi("y2","#1a0a0a","#7a2a1a")}<g transform="translate(980 230) rotate(20)">${[...Array(9)].map((_,i)=>`<path d="M0 0 L${-40+i*10} -200 L${-30+i*10} -200Z" fill="#2a2a2a"/><ellipse cx="${-35+i*10}" cy="-170" rx="12" ry="40" fill="#3a3a3a" transform="rotate(${-20+i*5} ${-35+i*10} -170)"/>`).join("")}<rect x="-8" y="0" width="16" height="140" fill="#7a4a1a"/></g><g transform="translate(780 260)"><path d="M-110 -60 Q-120 -150 0 -160 Q120 -150 110 -60 Q120 60 60 110 Q0 140 -60 110 Q-120 60 -110 -60Z" fill="#d23a2a" stroke="#7a1a0a" stroke-width="5"/><path d="M-20 -10 Q60 -20 200 60 Q210 74 196 78 Q80 60 -10 30Z" fill="#e0483a" stroke="#7a1a0a" stroke-width="5"/><path d="M-80 -60 Q-50 -80 -20 -60 M20 -60 Q50 -80 80 -60" stroke="#111" stroke-width="10" fill="none"/><circle cx="-50" cy="-40" r="10" fill="#ffd36b"/><circle cx="50" cy="-40" r="10" fill="#ffd36b"/><rect x="-30" y="-180" width="60" height="34" fill="#111"/></g>${ygr("#1a0a0a")}`,
kyubi:()=>`${washi("y3","#1a1030","#7a4a3a")}<g transform="translate(820 300)">${[...Array(9)].map((_,i)=>`<path d="M0 40 Q${-200+i*50} -120 ${-260+i*65} -200 Q${-200+i*50} -160 ${-150+i*38} -60Z" fill="${i%2?"#f6e0a0":"#ffe9b8"}" stroke="#e0a020" stroke-width="3"/><circle cx="${-260+i*65}" cy="-200" r="10" fill="#ff9a3a" opacity=".7"/>`).join("")}<path d="M-70 120 Q-90 0 0 -10 Q90 0 70 120Z" fill="#fff6dc"/><g transform="translate(0 -40)"><path d="M-60 -20 L-50 -90 L-20 -40Z M60 -20 L50 -90 L20 -40Z" fill="#fff6dc" stroke="#e0a020" stroke-width="3"/><path d="M-60 -30 Q0 -60 60 -30 Q50 40 0 60 Q-50 40 -60 -30Z" fill="#fff6dc" stroke="#e0a020" stroke-width="3"/><path d="M-36 -8 L-14 0 M36 -8 L14 0" stroke="#d23a1c" stroke-width="5"/><circle cy="46" r="7" fill="#222"/></g></g>${ygr("#2a1a1a")}`,
oni:()=>`${washi("y4","#140808","#5a1a1a")}<g transform="translate(780 280)"><path d="M-60 -120 L-80 -200 L-30 -130Z M60 -120 L80 -200 L30 -130Z" fill="#f4ead8" stroke="#8a7a5a" stroke-width="4"/><circle r="130" fill="#d23a2a" stroke="#7a1a0a" stroke-width="6"/>${[...Array(10)].map((_,i)=>`<path d="M${-110+i*24} -100 Q${-100+i*24} -140 ${-90+i*24} -100" fill="#2a1a1a"/>`).join("")}<path d="M-70 -20 Q-45 -50 -20 -20 M20 -20 Q45 -50 70 -20" stroke="#111" stroke-width="10" fill="none"/><circle cx="-45" cy="-10" r="12" fill="#ffd36b"/><circle cx="45" cy="-10" r="12" fill="#ffd36b"/><path d="M-60 60 Q0 90 60 60" stroke="#111" stroke-width="8" fill="none"/><path d="M-40 62 L-32 40 L-24 64Z M40 62 L32 40 L24 64Z" fill="#fff"/></g><g transform="translate(1010 280) rotate(15)"><rect x="-26" y="-170" width="52" height="300" rx="20" fill="#3a3a3a"/>${[...Array(18)].map((_,i)=>`<circle cx="${i%2?-26:26}" cy="${-150+i*14}" r="7" fill="#888"/>`).join("")}</g>${[...Array(14)].map(()=>`<circle cx="${(520+rnd()*560)|0}" cy="${(420+rnd()*120)|0}" r="7" fill="#e8d9a8"/>`).join("")}`,
zashiki:()=>`${sky("y5","#3a1a0a","#c98a4a")}<rect x="520" y="60" width="600" height="400" fill="#f4ead0" opacity=".25"/>${[0,1,2,3,4].map(i=>`<line x1="${520+i*150}" y1="60" x2="${520+i*150}" y2="460" stroke="#3a2a1a" stroke-width="6" opacity=".6"/>`).join("")}<g transform="translate(820 300)"><circle r="140" fill="#d6489a"/>${[0,30,60,90,120,150].map(a=>`<ellipse rx="140" ry="40" fill="none" stroke="${["#ffd36b","#fff","#2f6fd6"][a/30%3]}" stroke-width="10" transform="rotate(${a})"/>`).join("")}<circle r="30" fill="#ffd36b"/></g><g transform="translate(1040 120)"><rect x="-30" y="-50" width="60" height="100" rx="20" fill="#fff3c4" opacity=".9"/><circle r="70" fill="#ffd36b" opacity=".15"/></g><rect y="460" width="1200" height="100" fill="#8a6a3a"/>`,
yukionna:()=>{let sn="";for(let i=0;i<60;i++){const x=rnd()*1200,y=rnd()*560,r=rnd()*6+2;sn+=`<g transform="translate(${x|0} ${y|0})">${[0,60,120].map(a=>`<line x1="${-r}" y1="0" x2="${r}" y2="0" stroke="#fff" stroke-width="1.6" transform="rotate(${a})"/>`).join("")}</g>`}
 return `${sky("y6","#0a1a3a","#9fbfe0")}<g transform="translate(820 300)"><path d="M-130 260 Q-140 0 -60 -110 L60 -110 Q140 0 130 260Z" fill="#f4f8ff" opacity=".92"/><path d="M-60 -110 Q0 -90 60 -110" stroke="#cfe0f0" stroke-width="4" fill="none"/><path d="M-70 -120 Q-90 40 -110 200 L-80 200 Q-60 40 -40 -100Z M70 -120 Q90 40 110 200 L80 200 Q60 40 40 -100Z" fill="#111"/><ellipse cy="-150" rx="50" ry="60" fill="#111"/><ellipse cy="-140" rx="36" ry="46" fill="#f4f8ff"/></g>${sn}${ygr("#e8f0fa")}`},
rokurokubi:()=>`${washi("y7","#0a0814","#3a2a4a")}<rect y="440" width="1200" height="120" fill="#5a4a3a"/><g transform="translate(640 330)"><rect x="-50" y="-90" width="100" height="160" fill="#fff3c4" stroke="#5a3a1a" stroke-width="6"/><circle r="130" fill="#ffd36b" opacity=".15"/>${[-60,-20,20,60].map(y=>`<line x1="-50" y1="${y}" x2="50" y2="${y}" stroke="#5a3a1a" stroke-width="3"/>`).join("")}</g><path d="M1000 460 C1000 300 900 300 860 220 C820 140 900 80 780 70" stroke="#f0d8c0" stroke-width="34" fill="none" stroke-linecap="round"/><g transform="translate(760 70)"><circle r="54" fill="#f0d8c0"/><path d="M-56 -10 Q-60 -70 0 -76 Q60 -70 56 -10 Q40 -50 0 -50 Q-40 -50 -56 -10Z" fill="#111"/><ellipse cx="0" cy="-86" rx="30" ry="18" fill="#111"/><path d="M-20 10 Q-14 4 -8 10 M8 10 Q14 4 20 10" stroke="#111" stroke-width="3" fill="none"/><path d="M-6 30 Q0 44 6 30" fill="#c94a4a"/></g><path d="M920 560 L960 460 L1080 460 L1120 560Z" fill="#7a3a5a"/>`,
tsukumogami:()=>`${washi("y8","#140c04","#5a3a1a")}${ygr("#2a1a0a")}<g transform="translate(800 260)"><path d="M-190 40 Q0 -240 190 40Z" fill="#d23a2a" stroke="#5a1a0a" stroke-width="5"/>${[-150,-90,-30,30,90,150].map(x=>`<path d="M0 -150 L${x} 40" stroke="#5a1a0a" stroke-width="3"/>`).join("")}<circle cx="0" cy="-50" r="30" fill="#fff"/><circle cx="0" cy="-46" r="16" fill="#111"/><path d="M-20 0 Q0 60 30 20" fill="#e88a8a" stroke="#7a1a0a" stroke-width="3"/><rect x="-8" y="40" width="16" height="140" fill="#7a5a3a"/><path d="M-30 180 L30 180 L20 200 L-20 200Z" fill="#3a2a1a"/></g><g transform="translate(1050 260)"><rect x="-40" y="-60" width="80" height="120" rx="30" fill="#fff3c4" stroke="#5a3a1a" stroke-width="4"/><circle cx="-12" cy="-10" r="7" fill="#111"/><circle cx="14" cy="-10" r="7" fill="#111"/><path d="M-14 20 Q0 34 14 20" stroke="#111" stroke-width="3" fill="none"/></g>`,
nue:()=>`${sky("y9","#05030a","#2a2040")}<g fill="#1a1428"><ellipse cx="820" cy="120" rx="320" ry="80"/><ellipse cx="620" cy="160" rx="200" ry="60"/><ellipse cx="1040" cy="150" rx="200" ry="60"/></g><path d="M700 60 L660 160 L700 160 L640 280" stroke="#ffe36b" stroke-width="8" fill="none"/><g transform="translate(860 300) rotate(-10)"><ellipse rx="140" ry="70" fill="#7a5a3a"/>${[...Array(6)].map((_,i)=>`<path d="M${-100+i*36} -60 Q${-90+i*36} 0 ${-100+i*36} 60" stroke="#2a1a0a" stroke-width="10" fill="none"/>`).join("")}<circle cx="-150" cy="-30" r="56" fill="#c98a6a"/><circle cx="-170" cy="-40" r="8" fill="#ffd36b"/><circle cx="-140" cy="-40" r="8" fill="#ffd36b"/>${[-100,-40,40,100].map(x=>`<rect x="${x-14}" y="50" width="28" height="80" rx="10" fill="#e0a040"/>`).join("")}<path d="M140 0 C220 -20 240 60 300 40" stroke="#3f6a3a" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="302" cy="40" r="14" fill="#3f6a3a"/></g><line x1="560" y1="480" x2="780" y2="320" stroke="#e8d9bb" stroke-width="5"/><path d="M780 320 L760 330 L772 342Z" fill="#e8d9bb"/>`,
amabie:()=>`${sky("y10","#0a1a2a","#2f6a8a")}<circle cx="1040" cy="110" r="56" fill="#fff6dc"/><g transform="translate(820 260)"><path d="M-90 -120 Q-180 0 -140 180 M-60 -130 Q-120 20 -90 200 M90 -120 Q180 0 140 180 M60 -130 Q120 20 90 200" stroke="#3a5a3a" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cy="-90" rx="90" ry="70" fill="#f4ead8"/><path d="M-40 -110 L-20 -90 L-40 -76 L-60 -90Z M40 -110 L60 -90 L40 -76 L20 -90Z" fill="#fff" stroke="#3a3a3a" stroke-width="3"/><circle cx="-40" cy="-92" r="7" fill="#111"/><circle cx="40" cy="-92" r="7" fill="#111"/><path d="M0 -70 L-16 -40 L16 -40Z" fill="#e0a020"/><path d="M-80 -30 Q0 -10 80 -30 Q90 80 0 110 Q-90 80 -80 -30Z" fill="#7ac0a8"/>${[...Array(12)].map((_,i)=>`<path d="M${-60+(i%4)*40} ${-10+Math.floor(i/4)*30} q20 18 40 0" stroke="#3a7a6a" stroke-width="4" fill="none"/>`).join("")}${[-40,0,40].map(x=>`<path d="M${x} 110 Q${x*1.6} 170 ${x*1.4} 200 L${x*1.4+20} 200" stroke="#7ac0a8" stroke-width="20" fill="none" stroke-linecap="round"/>`).join("")}</g>${sea("#1a4a6a","#0a2a4a",440)}`,
crystal:()=>`${velvet("g1","#2a3a5a")}<g transform="translate(820 280) scale(1.3)">${pointC("#dfeefa","#b8d4ec","#ffffff")}</g><g transform="translate(990 360) scale(.6) rotate(15)">${pointC("#dfeefa","#b8d4ec","#ffffff")}</g>`,
amethyst:()=>`${velvet("g2","#3a1a5a")}<g transform="translate(820 290)"><ellipse rx="240" ry="160" fill="#2a1a2a"/><ellipse rx="210" ry="130" fill="#4a2a6a"/>${[...Array(22)].map((_,i)=>{const a=i/22*Math.PI*2,r=110+rnd()*60;return `<g transform="translate(${(Math.cos(a)*r*.9).toFixed(0)} ${(Math.sin(a)*r*.55).toFixed(0)}) rotate(${(a*180/Math.PI+90).toFixed(0)}) scale(.28)">${pointC("#9a5ad0","#6a2aa0","#c89aff")}</g>`}).join("")}</g>`,
rosequartz:()=>`${velvet("g3","#5a2a3a")}<g transform="translate(820 280)"><path d="M0 120 C-170 0 -150 -130 -60 -130 C-20 -130 0 -100 0 -80 C0 -100 20 -130 60 -130 C150 -130 170 0 0 120Z" fill="#f6b8c8"/><path d="M-70 -90 Q-100 -40 -70 10" stroke="#fff" stroke-width="12" fill="none" opacity=".6" stroke-linecap="round"/></g><g transform="translate(1030 360) scale(.5) rotate(20)">${pointC("#f6c8d4","#e8a0b4","#fff0f4")}</g>`,
lapis:()=>`${velvet("g4","#0a1a4a")}<g transform="translate(820 280)"><circle r="150" fill="#2a3f9a"/><circle r="150" fill="url(#none)"/>${[...Array(40)].map(()=>`<circle cx="${((rnd()-.5)*240)|0}" cy="${((rnd()-.5)*240)|0}" r="${(rnd()*3+1).toFixed(1)}" fill="#f2c14e"/>`).join("")}${[...Array(6)].map(()=>`<path d="M${((rnd()-.5)*200)|0} ${((rnd()-.5)*200)|0} q20 -10 40 4" stroke="#c8d4f0" stroke-width="3" fill="none" opacity=".5"/>`).join("")}<ellipse cx="-50" cy="-60" rx="40" ry="20" fill="#fff" opacity=".3" transform="rotate(-30 -50 -60)"/></g>`,
jade:()=>`${velvet("g5","#0a3a2a")}<g transform="translate(820 280)"><path d="M40 -140 C140 -140 170 -30 120 50 C80 120 0 150 -60 120 C-20 100 10 60 0 20 C-60 30 -110 -10 -100 -60 C-90 -110 -20 -140 40 -140Z" fill="#3fae7a" stroke="#1f6a4a" stroke-width="4"/><circle cx="30" cy="-60" r="26" fill="#0a3a2a"/><path d="M-60 -90 Q-30 -120 20 -120" stroke="#c8f0d8" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/></g>`,
tigereye:()=>`${velvet("g6","#3a2a0a")}<g transform="translate(820 280)">${cab("#7a4a1a","#e0a040",[...Array(9)].map((_,i)=>`<path d="M${-140+i*32} -100 Q${-120+i*32} 0 ${-140+i*32} 100" stroke="${i%2?"#c98a2a":"#f2c14e"}" stroke-width="16" fill="none" opacity=".75" clip-path="ellipse(150px 110px)"/>`).join(""))}<ellipse cx="10" rx="18" ry="100" fill="#fff6dc" opacity=".5"/></g>`,
turquoise:()=>`${velvet("g7","#0a3a3a")}<g transform="translate(820 280)"><ellipse rx="170" ry="130" fill="none" stroke="#c0c8d0" stroke-width="18"/>${cab("#2a9aa0","#8fe0e0",[...Array(8)].map(()=>`<path d="M${((rnd()-.5)*220)|0} ${((rnd()-.5)*160)|0} l${(rnd()*40-20)|0} ${(rnd()*30-15)|0} l${(rnd()*40-20)|0} ${(rnd()*30-15)|0}" stroke="#5a4a3a" stroke-width="3" fill="none" opacity=".7"/>`).join(""))}</g>`,
moonstone:()=>`${velvet("g8","#1a2a4a")}<path d="M1060 60 A60 60 0 1 0 1120 150 A48 48 0 1 1 1060 60Z" fill="#f4f1e1" opacity=".9"/><g transform="translate(820 280)">${cab("#c8d0e0","#ffffff",`<ellipse cx="20" cy="10" rx="90" ry="60" fill="#9fc3ff" opacity=".45"/>`)}</g>`,
obsidian:()=>`${velvet("g9","#2a2a3a")}<g transform="translate(820 280)"><path d="M-160 80 L-60 -160 L80 -120 L170 40 L40 140Z" fill="#14141c" stroke="#3a3a4a" stroke-width="3"/><path d="M-60 -160 L80 -120 L20 -20Z" fill="#2a2a3a"/><path d="M-100 20 L-40 -120" stroke="#fff" stroke-width="6" opacity=".35"/><path d="M60 -100 L140 40" stroke="#9fb0ff" stroke-width="3" opacity=".3"/></g>`,
n3:()=>numS("nu3","#3a1a0a","#e86a10","3","#fff3c4",300,`${[0,120,240].map(a=>`<circle cx="0" cy="-160" r="22" fill="#f2c14e" transform="rotate(${a})"/>`).join("")}`),
n4:()=>numS("nu4","#1a2028","#5a6a7a","4","#eef3fb",300,`${[0,90,180,270].map((a,i)=>`<circle cx="0" cy="-170" r="20" fill="${["#f6b8c8","#ffd36b","#e86a10","#cfe8f0"][i]}" transform="rotate(${a})"/>`).join("")}`),
n7:()=>numS("nu7","#0a1a4a","#3a7ad0","7","#ffd36b",300,`${["#e0403a","#e86a10","#f2c14e","#3f9b3a","#2f6fd6","#3a3f8f","#8e3fa8"].map((c,i)=>`<circle cx="0" cy="-185" r="16" fill="${c}" transform="rotate(${i*51.4})"/>`).join("")}`),
n8:()=>numS("nu8","#4a0a0a","#d23a3a","八","#ffd36b",300,`${[...Array(16)].map((_,i)=>`<path d="M0 -150 L10 -200 L-10 -200Z" fill="#ffd36b" opacity=".6" transform="rotate(${i*22.5})"/>`).join("")}`),
n9:()=>numS("nu9","#1a1030","#6a5aa8","9","#fff3c4",300,`${[...Array(9)].map((_,i)=>`<ellipse cx="0" cy="-180" rx="12" ry="30" fill="#ffd36b" opacity=".7" transform="rotate(${i*40})"/>`).join("")}`),
n13:()=>numS("nu13","#05050a","#2a2a3a","13","#c8c8d8",230,`<path d="M-200 150 Q-180 120 -150 140 L-140 110 L-130 140 Q-100 120 -90 150Z" fill="#111"/>`),
n108:()=>numS("nu108","#1a0a04","#7a4a2a","108","#f2c14e",200,`${[...Array(36)].map((_,i)=>`<circle cx="0" cy="-200" r="7" fill="#8a5a3a" stroke="#f2c14e" stroke-width="1" transform="rotate(${i*10})"/>`).join("")}`),
n666:()=>numS("nu666","#0a0202","#5a0a0a","666","#e04a3a",190,`<circle r="200" fill="#000" opacity=".2"/>`),
angelnum:()=>`${sky("an2","#e0c0e8","#fff3dc")}${wings("#fff6e0","#e0c48a")}<g transform="translate(820 280)"><circle r="120" fill="#fff" stroke="#c99a3a" stroke-width="6"/><text y="24" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="70" fill="#c99a3a">11:11</text></g>${clouds(.8)}`,
sun:()=>planetS("p1",`<g class="rays">${rays(40,190,600,14,"#ffd36b",.35)}</g>${pball(190,"#e05a10","#fff3a0","1")}<g clip-path="url(#pc1)" opacity=".3">${[...Array(20)].map(()=>`<circle cx="${((rnd()-.5)*340)|0}" cy="${((rnd()-.5)*340)|0}" r="${(rnd()*20+6)|0}" fill="#ff8a3a"/>`).join("")}</g>`),
moon:()=>planetS("p2",`${pball(180,"#8a8a80","#f4f1e1","2")}<g clip-path="url(#pc2)">${[...Array(16)].map(()=>{const x=((rnd()-.5)*320)|0,y=((rnd()-.5)*320)|0,r=(rnd()*26+6)|0;return `<circle cx="${x}" cy="${y}" r="${r}" fill="#9a9a90" opacity=".55"/><circle cx="${x-2}" cy="${y-2}" r="${r*.8}" fill="#b8b8ac" opacity=".5"/>`}).join("")}</g>`),
mercury:()=>`${cosmos("p3","#020210","#0a0a2a",150)}<circle cx="1200" cy="260" r="300" fill="#ffd36b" opacity=".25"/><circle cx="1200" cy="260" r="220" fill="#fff3a0" opacity=".5"/><g transform="translate(720 280)">${pball(110,"#5a5a64","#c8c8d0","3")}<g clip-path="url(#pc3)">${[...Array(14)].map(()=>`<circle cx="${((rnd()-.5)*200)|0}" cy="${((rnd()-.5)*200)|0}" r="${(rnd()*14+4)|0}" fill="#6a6a74" opacity=".6"/>`).join("")}</g></g>`,
venus:()=>planetS("p4",`${pball(180,"#b08a3a","#fff0c0","4")}<g clip-path="url(#pc4)" opacity=".4">${[...Array(8)].map((_,i)=>`<path d="M-200 ${-160+i*44} Q0 ${-180+i*44+((rnd()*40)|0)} 200 ${-160+i*44}" stroke="#fff" stroke-width="16" fill="none"/>`).join("")}</g><circle r="200" fill="#fff3c4" opacity=".1"/>`),
mars:()=>planetS("p5",`${pball(170,"#8a2a0a","#ff8a5a","5")}<g clip-path="url(#pc5)"><ellipse cy="-160" rx="80" ry="26" fill="#fff"/><path d="M-170 20 Q-40 -10 170 40" stroke="#6a1a0a" stroke-width="18" fill="none" opacity=".5"/><circle cx="-60" cy="-40" r="22" fill="#c94a2a"/><circle cx="-60" cy="-40" r="8" fill="#7a2a0a"/></g>`),
jupiter:()=>planetS("p6",`${pball(200,"#8a5a3a","#f4dcb8","6")}<g clip-path="url(#pc6)">${["#c98a5a","#f4e0c0","#a8683a","#e8c8a0","#c98a5a","#f4e0c0","#a8683a"].map((c,i)=>`<rect x="-220" y="${-200+i*58}" width="440" height="${30+(i%2)*14}" fill="${c}" opacity=".7"/>`).join("")}<ellipse cx="60" cy="50" rx="44" ry="24" fill="#c94a2a"/></g>`+[[-320,-40,10],[300,-80,8],[-280,90,12],[330,110,9]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e8e0d0"/>`).join("")),
saturn:()=>planetS("p7",`<ellipse rx="330" ry="80" fill="none" stroke="#c8a86a" stroke-width="28" transform="rotate(-15)" opacity=".85"/><ellipse rx="290" ry="66" fill="none" stroke="#f0d8a0" stroke-width="14" transform="rotate(-15)" opacity=".8"/>${pball(150,"#a8803a","#f8e4b0","7")}<g clip-path="url(#pc7)">${[...Array(5)].map((_,i)=>`<rect x="-160" y="${-140+i*60}" width="320" height="20" fill="#c8a060" opacity=".4"/>`).join("")}</g><path d="M-318 82 A330 80 -15 0 0 318 -82" fill="none" stroke="#c8a86a" stroke-width="28" transform="rotate(-15)" opacity="0"/><path d="M-300 50 Q0 150 300 -110" stroke="#c8a86a" stroke-width="26" fill="none" opacity=".85"/>`),
uranus:()=>planetS("p8",`<ellipse rx="40" ry="260" fill="none" stroke="#bfeff5" stroke-width="4" opacity=".5" transform="rotate(10)"/>${pball(160,"#3a9aa8","#cff4f8","8")}<ellipse rx="40" ry="260" fill="none" stroke="#bfeff5" stroke-width="4" opacity=".35" transform="rotate(10)" stroke-dasharray="400 900"/>`),
neptune:()=>planetS("p9",`${pball(170,"#0a2a8a","#6a9aff","9")}<g clip-path="url(#pc9)">${[...Array(5)].map((_,i)=>`<path d="M-180 ${-120+i*60} Q0 ${-140+i*60} 180 ${-110+i*60}" stroke="#cfe0ff" stroke-width="5" fill="none" opacity=".35"/>`).join("")}<ellipse cx="-40" cy="20" rx="34" ry="18" fill="#0a1a5a"/></g>`),
pluto:()=>`${cosmos("p10","#020210","#0a0a2a",200)}${star(1080,100,4,"#fff6dc")}<g transform="translate(820 280)">${pball(120,"#7a5a4a","#e8d0b8","10")}<g clip-path="url(#pc10)"><path d="M20 60 C-60 0 -50 -70 0 -66 C14 -66 20 -54 20 -48 C20 -54 30 -70 50 -70 C100 -60 90 10 20 60Z" fill="#f8eee0"/><path d="M-120 20 Q-80 60 -40 100 L-120 120Z" fill="#4a2a2a" opacity=".6"/></g></g>`,
sirius:()=>`${cosmos("si","#020a24","#123a7a")}${star(820,230,18,"#9fc3ff")}${star(880,190,4,"#ffffff")}${[[560,420],[680,450],[760,410]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${-20+i*8})"><path d="M-50 0 C-30 -26 30 -26 50 -4 L70 -22 L64 0 L70 22 L50 4 C30 26 -30 22 -50 0Z" fill="#6fb0e0" opacity=".85"/><circle cx="-32" cy="-4" r="3" fill="#02142a"/></g>`).join("")}${ground("#020a1a")}`,
arcturus:()=>`${cosmos("ac","#0a0a24","#3a2a5a")}${star(820,220,22,"#ffb36b")}${[...Array(40)].map((_,i)=>`<path d="M${(i*30)|0} 560 Q${(i*30+6)|0} 500 ${(i*30+12)|0} 470" stroke="#d9a040" stroke-width="3" fill="none"/><ellipse cx="${(i*30+12)|0}" cy="466" rx="4" ry="12" fill="#e8b850"/>`).join("")}`,
andromeda:()=>{let arms="";for(let k=0;k<2;k++)for(let i=0;i<140;i++){const t=i/140*4.2,r=20+t*55,a=t+k*Math.PI;arms+=`<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r*.38).toFixed(1)}" r="${(2.6-t*.4).toFixed(1)}" fill="#e8dcff" opacity="${(.8-t*.15).toFixed(2)}"/>`}
 return `${cosmos("an","#08041a","#2a1a5a")}<g transform="translate(820 250) rotate(-25)"><ellipse rx="300" ry="110" fill="#b8a0ff" opacity=".15"/><ellipse rx="160" ry="60" fill="#e8dcff" opacity=".2"/>${arms}<ellipse rx="40" ry="18" fill="#fff6dc"/></g>${ground("#08041a")}`},
orion:()=>{const S=[[-90,-150,9,"#ff8a5a"],[100,-140,6,"#cfe0ff"],[-30,0,5,"#cfe0ff"],[0,8,5,"#cfe0ff"],[30,16,5,"#cfe0ff"],[-100,150,6,"#cfe0ff"],[110,160,10,"#bfd6ff"]];
 return `${cosmos("or","#040a24","#1a2f6a")}<g transform="translate(820 250)"><ellipse cx="10" cy="90" rx="34" ry="22" fill="#ff7ab0" opacity=".45"/><ellipse cx="10" cy="90" rx="16" ry="10" fill="#ffd0e0" opacity=".6"/>${S.map(([x,y,r,c])=>star(x,y,r/1.1,c)).join("")}</g><path d="M0 560 L0 470 L200 400 L360 450 L520 380 L700 460 L860 410 L1040 470 L1200 420 L1200 560Z" fill="#06081a"/>`},
lyra:()=>{let mw="";for(let i=0;i<260;i++){const x=rnd()*1200,y=40+x*.35+(rnd()-.5)*140;mw+=`<circle cx="${x|0}" cy="${y|0}" r="${(rnd()*1.6+.4).toFixed(1)}" fill="#fff" opacity="${(rnd()*.5+.3).toFixed(2)}"/>`}
 return `${cosmos("ly","#041a24","#0f4a5a",60)}<path d="M0 0 L1200 420 L1200 560 L900 560 L0 200Z" fill="#9fe0f0" opacity=".08"/>${mw}${star(760,170,14,"#cfe8ff")}<g transform="translate(820 290)" stroke="#f2c14e" stroke-width="5" fill="none"><path d="M-60 120 C-110 40 -100 -60 -40 -100 M60 120 C110 40 100 -60 40 -100 M-40 -100 L40 -100 M-60 120 L60 120"/>${[-30,-10,10,30].map(x=>`<line x1="${x}" y1="-96" x2="${x}" y2="116" stroke-width="2"/>`).join("")}</g>${ground("#021014")}`},
anunnaki:()=>`${sky("au2","#140c04","#6a4a1a")}${star(1040,110,6,"#fff3c4")}<g transform="translate(820 170)"><circle r="40" fill="#f2c14e" stroke="#b07a22" stroke-width="5"/>${[-1,1].map(s=>[0,1,2,3].map(k=>`<path d="M${s*40} ${-6+k*10} L${s*(150-k*20)} ${-30+k*16} L${s*(150-k*20)} ${-16+k*16}Z" fill="#c99a00"/>`).join("")).join("")}<path d="M-14 40 L0 90 L14 40Z" fill="#c99a00"/></g><path d="M520 560 L560 470 L620 470 L640 420 L720 420 L740 370 L900 370 L920 420 L1000 420 L1020 470 L1080 470 L1120 560Z" fill="#3a2a14"/><path d="M780 370 L790 330 L870 330 L880 370Z" fill="#4a3a1a"/>`,
ashtar:()=>`${sky("as3","#0a1a2a","#e8a06a")}${[[820,200,1.4],[640,140,.7],[1000,120,.8],[720,280,.5],[960,300,.55]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="130" ry="26" fill="#cfe8f0" stroke="#4fa8c0" stroke-width="4"/><path d="M-60 -10 Q0 -70 60 -10Z" fill="#9fd8e8" stroke="#4fa8c0" stroke-width="4"/>${[-80,-40,0,40,80].map(dx=>`<circle cx="${dx}" cy="6" r="6" fill="#fff6c4"/>`).join("")}<path d="M-30 26 L-60 140 L60 140 L30 26Z" fill="#fff6c4" opacity=".15"/></g>`).join("")}<path d="M0 560 L0 480 Q300 460 600 480 Q900 500 1200 470 L1200 560Z" fill="#5a3a2a"/><ellipse cx="900" cy="480" rx="70" ry="40" fill="#3a2a1a"/>`,
venusian:()=>`${sky("vn","#1a1a3a","#f3b27a")}<circle cx="1050" cy="110" r="30" fill="#fff3c4"/><circle cx="1050" cy="110" r="60" fill="#fff3c4" opacity=".2"/><g transform="translate(800 250)"><path d="M-120 40 Q0 70 120 40 L90 10 Q0 30 -90 10Z" fill="#cfd6e0" stroke="#7a8a9a" stroke-width="4"/><path d="M-90 10 Q-80 -40 -40 -50 L40 -50 Q80 -40 90 10Z" fill="#e8eef4" stroke="#7a8a9a" stroke-width="4"/><path d="M-40 -50 Q0 -100 40 -50Z" fill="#cfd6e0" stroke="#7a8a9a" stroke-width="4"/>${[-60,-20,20,60].map(x=>`<rect x="${x-10}" y="-30" width="20" height="16" rx="4" fill="#ffd36b"/>`).join("")}${[-60,0,60].map(x=>`<circle cx="${x}" cy="56" r="14" fill="#e8eef4" stroke="#7a8a9a" stroke-width="3"/>`).join("")}</g><path d="M0 560 L0 470 Q300 450 600 470 Q900 490 1200 460 L1200 560Z" fill="#b07a4a"/>`,
grey:()=>`${cosmos("gr","#020a0e","#1f3a44",80)}<path d="M760 0 L700 560 L940 560 L880 0Z" fill="#cfe8f0" opacity=".1"/><g transform="translate(820 260)"><path d="M0 -150 C110 -150 130 -40 90 40 C60 100 30 140 0 140 C-30 140 -60 100 -90 40 C-130 -40 -110 -150 0 -150Z" fill="#9aa8b0" stroke="#6a7a84" stroke-width="4"/>${[-1,1].map(s=>`<path d="M${s*20} -20 C${s*40} -70 ${s*100} -70 ${s*92} -20 C${s*86} 20 ${s*40} 30 ${s*20} -20Z" fill="#05080a"/><ellipse cx="${s*60}" cy="-44" rx="8" ry="5" fill="#cfe8f0" opacity=".6"/>`).join("")}<path d="M-12 90 Q0 96 12 90" stroke="#5a6a74" stroke-width="3" fill="none"/></g>${ground("#020608")}`,
utsurobune:()=>`<rect width="1200" height="560" fill="#efe3c6"/><circle cx="1040" cy="110" r="56" fill="#d9503a"/>${[...Array(8)].map((_,i)=>`<path d="M${-40+i*170} 380 q40 -40 85 0 q45 40 85 0" stroke="#2a4a7a" stroke-width="5" fill="none"/>`).join("")}<rect y="380" width="1200" height="40" fill="#2a4a7a" opacity=".15"/><path d="M0 560 L0 430 Q600 400 1200 440 L1200 560Z" fill="#e0c89a"/><g transform="translate(820 360)"><path d="M-200 40 Q-200 -20 -150 -40 L150 -40 Q200 -20 200 40 Q0 90 -200 40Z" fill="#8a5a3a" stroke="#3a2a1a" stroke-width="5"/><path d="M-150 -40 Q0 -170 150 -40Z" fill="#c9a070" stroke="#3a2a1a" stroke-width="5"/>${[-90,-30,30,90].map(x=>`<rect x="${x-18}" y="-90" width="36" height="30" fill="#bfe0e8" stroke="#3a2a1a" stroke-width="4"/>`).join("")}<path d="M-200 30 L200 30" stroke="#d9a040" stroke-width="6"/>${[-150,-100,-50,0,50,100,150].map(x=>`<line x1="${x}" y1="36" x2="${x}" y2="54" stroke="#3a2a1a" stroke-width="3"/>`).join("")}</g>`,
lucifer:()=>dark("lc","#05040f","#3a2a6a","#b8a0ff",`${bwing("#3a2a5a")}<g transform="translate(0 -40) rotate(20)"><path d="M0 -60 L14 -14 L60 0 L14 14 L0 60 L-14 14 L-60 0 L-14 -14Z" fill="#fff6dc"/><circle r="16" fill="#fff"/></g>${[...Array(6)].map((_,i)=>`<line x1="${-20+i*8}" y1="${-20+i*14}" x2="${-260+i*30}" y2="${-260+i*20}" stroke="#fff6dc" stroke-width="2" opacity="${.5-i*.07}"/>`).join("")}`),
satan:()=>dark("st2","#120202","#5a0a0a","#ff5a3a",`<path d="M-200 120 C-120 0 -60 140 0 40 C60 -60 120 80 180 -20 C220 -90 160 -150 110 -120" stroke="#a8261a" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M-200 120 C-120 0 -60 140 0 40 C60 -60 120 80 180 -20 C220 -90 160 -150 110 -120" stroke="#e0401a" stroke-width="10" fill="none" stroke-dasharray="4 18"/><path d="M110 -120 L60 -150 L90 -110Z M110 -120 L100 -180 L130 -130Z" fill="#a8261a"/><circle cx="100" cy="-122" r="6" fill="#ffd36b"/>`),
beelzebub:()=>dark("bz2","#0a0c05","#3a4a1a","#c8e06a",`<ellipse cx="0" cy="20" rx="60" ry="90" fill="#1d2410"/><circle cy="-80" r="46" fill="#1d2410"/><circle cx="-24" cy="-88" r="22" fill="#a8261a"/><circle cx="24" cy="-88" r="22" fill="#a8261a"/>${[-1,1].map(s=>`<ellipse cx="${s*110}" cy="-20" rx="120" ry="50" transform="rotate(${s*-20} ${s*110} -20)" fill="#c8e0ff" opacity=".35" stroke="#e8f0ff" stroke-width="2"/>`).join("")}${[-1,1].map(s=>[0,1,2].map(k=>`<path d="M${s*40} ${-10+k*40} L${s*100} ${20+k*40} L${s*120} ${80+k*40}" stroke="#1d2410" stroke-width="8" fill="none"/>`).join("")).join("")}`),
asmodeus:()=>dark("am2","#12030c","#5a1a3a","#ff7ab0",`${[-110,0,110].map((x,i)=>`<g transform="translate(${x} ${i==1?-30:0})"><circle r="${i==1?58:48}" fill="#3a1a2a" stroke="#8a2a5a" stroke-width="4"/><circle cx="-16" cy="-6" r="6" fill="#ffd36b"/><circle cx="16" cy="-6" r="6" fill="#ffd36b"/>${i==0?`<path d="M-40 -30 Q-80 -60 -60 -90 M40 -30 Q80 -60 60 -90" stroke="#e8d9bb" stroke-width="8" fill="none"/>`:i==2?`<path d="M-40 -20 Q-90 -30 -70 20 Q-60 0 -40 0 M40 -20 Q90 -30 70 20 Q60 0 40 0" stroke="#e8d9bb" stroke-width="8" fill="none"/>`:`<path d="M-40 -50 L-30 -90 L-10 -60 L0 -100 L10 -60 L30 -90 L40 -50Z" fill="#f2c14e"/>`}</g>`).join("")}`),
mammon:()=>dark("mm","#0e0a02","#4a3a0a","#ffd36b",`${[...Array(22)].map((_,i)=>{const r=Math.floor(i/6),c=i%6;return `<ellipse cx="${-150+c*60+(r%2)*30}" cy="${120-r*34}" rx="30" ry="12" fill="#f2c14e" stroke="#b07a22" stroke-width="3"/>`}).join("")}<circle cy="-60" r="70" fill="#f2c14e" stroke="#b07a22" stroke-width="6"/><circle cy="-60" r="50" fill="none" stroke="#b07a22" stroke-width="3"/><rect x="-14" y="-90" width="28" height="60" rx="4" fill="none" stroke="#b07a22" stroke-width="4"/>`),
belphegor:()=>dark("bp","#050a0a","#2a4a4a","#9fe0d8",`${[[-80,-40,70,12],[60,20,90,16],[-20,80,50,10]].map(([x,y,r,n])=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#8a6a3a" stroke="#5a3a1a" stroke-width="4"/>${[...Array(n)].map((_,k)=>`<rect x="-8" y="${-r-14}" width="16" height="18" fill="#8a6a3a" stroke="#5a3a1a" stroke-width="3" transform="rotate(${k*360/n})"/>`).join("")}<circle r="${r*.35}" fill="#1a2a2a"/></g>`).join("")}`),
leviathan:()=>`${sky("lv","#04101f","#1f4f7a")}<path d="M560 420 C620 260 720 260 760 340 C800 420 880 420 920 320 C960 220 1060 240 1080 330" stroke="#2a6a8a" stroke-width="70" fill="none" stroke-linecap="round"/><path d="M560 420 C620 260 720 260 760 340 C800 420 880 420 920 320 C960 220 1060 240 1080 330" stroke="#8fd0e8" stroke-width="8" fill="none" stroke-dasharray="6 24"/><g transform="translate(1080 320)"><path d="M0 0 L60 -40 L40 10 L80 30 L10 30Z" fill="#2a6a8a"/><circle cx="20" cy="-6" r="7" fill="#ffd36b"/></g>${sea("#0f3a5a","#081f33",400)}`,
lilith:()=>`${sky("ll","#05030f","#3a2a5a")}<path d="M900 70 A80 80 0 1 0 980 200 A64 64 0 1 1 900 70Z" fill="#e8e0ff"/><g transform="translate(820 300)"><ellipse cy="40" rx="70" ry="90" fill="#8a7a5a"/><circle cy="-60" r="62" fill="#8a7a5a"/><path d="M-50 -110 L-30 -70 M50 -110 L30 -70" stroke="#8a7a5a" stroke-width="18" stroke-linecap="round"/><circle cx="-24" cy="-60" r="22" fill="#ffd36b"/><circle cx="24" cy="-60" r="22" fill="#ffd36b"/><circle cx="-24" cy="-60" r="10" fill="#111"/><circle cx="24" cy="-60" r="10" fill="#111"/><path d="M-8 -36 L0 -24 L8 -36Z" fill="#c99a00"/>${[-1,1].map(s=>`<path d="M${s*60} -10 Q${s*110} 40 ${s*70} 120" stroke="#6a5a3a" stroke-width="16" fill="none"/>`).join("")}</g><path d="M600 470 L1040 470" stroke="#3a2a1a" stroke-width="14" stroke-linecap="round"/>`,
bael:()=>dark("bl","#0e0802","#4a3a1a","#ffd36b",`<path d="M-120 -60 L-90 -150 L-40 -90 L0 -170 L40 -90 L90 -150 L120 -60Z" fill="#f2c14e" stroke="#b07a22" stroke-width="5"/><rect x="-120" y="-64" width="240" height="24" fill="#c99a00"/>${[-90,0,90].map((x,i)=>`<g transform="translate(${x} 30)"><circle r="44" fill="${["#5a7a3a","#d9a87a","#3a3a3a"][i]}"/><circle cx="-14" cy="-6" r="7" fill="#ffd36b"/><circle cx="14" cy="-6" r="7" fill="#ffd36b"/>${i==2?`<path d="M-36 -30 L-30 -60 L-14 -40 M36 -30 L30 -60 L14 -40" fill="#3a3a3a" stroke="#3a3a3a" stroke-width="6"/>`:""}</g>`).join("")}`),
astaroth:()=>dark("at","#020c08","#1f4a3a","#9fe0c0",`<path d="M-220 80 C-140 -20 -40 120 40 20 C100 -50 180 20 220 -40" stroke="#1d3a2a" stroke-width="56" fill="none" stroke-linecap="round"/>${bwing("#1d3a2a")}<g transform="translate(60 -60)"><path d="M0 60 C-30 20 30 0 0 -40 C-20 -60 10 -90 30 -80" stroke="#7ac08a" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="32" cy="-82" r="9" fill="#7ac08a"/></g>`),
mephisto:()=>`${sky("mp","#0a0505","#3a1a1a")}<g transform="translate(1000 150)"><rect x="-10" y="0" width="20" height="80" fill="#e8d9bb"/><path d="M0 -40 C20 -20 14 0 0 4 C-14 0 -20 -20 0 -40Z" fill="#ffb347"/><circle r="120" fill="#ffb347" opacity=".08"/></g><g transform="translate(800 290) rotate(-6)"><rect x="-170" y="-110" width="340" height="220" fill="#efe3c6" stroke="#b08a5a" stroke-width="4"/>${[...Array(7)].map((_,i)=>`<line x1="-140" y1="${-80+i*24}" x2="${120-(i%3)*30}" y2="${-80+i*24}" stroke="#6a5a4a" stroke-width="3"/>`).join("")}<circle cx="110" cy="80" r="28" fill="#a8261a"/><circle cx="110" cy="80" r="16" fill="#c93a2a"/></g><g transform="translate(700 180) rotate(30)"><path d="M0 -140 C30 -80 20 -20 0 40 C-20 -20 -30 -80 0 -140Z" fill="#2a2a2a" stroke="#555" stroke-width="2"/><line x1="0" y1="-120" x2="0" y2="70" stroke="#777" stroke-width="2"/></g>`,
mara:()=>{let fl="";for(let i=0;i<30;i++){const x=480+rnd()*700,y=rnd()*420;fl+=`<g transform="translate(${x|0} ${y|0}) rotate(${(rnd()*360)|0})">${[0,72,144,216,288].map(a=>`<ellipse cy="-8" rx="5" ry="9" fill="${i%2?"#ffc2d6":"#fff3c4"}" transform="rotate(${a})"/>`).join("")}</g>`}
 let ar="";for(let i=0;i<9;i++){const y=60+i*44;ar+=`<g transform="translate(${80+(i%3)*60} ${y}) rotate(${-8+i*2})"><line x1="0" y1="0" x2="240" y2="0" stroke="#3a2a3a" stroke-width="5"/><path d="M240 0 L220 -10 L220 10Z" fill="#3a2a3a"/><path d="M0 0 L-16 -10 M0 0 L-16 10" stroke="#3a2a3a" stroke-width="4"/></g>`}
 return `${sky("mr","#1a0a1a","#8a5a8a")}${ar}<g transform="translate(860 260)"><path d="M0 -150 C80 -120 140 -40 116 40 C98 100 40 120 8 168 L0 220 L-8 168 C-40 120 -98 100 -116 40 C-140 -40 -80 -120 0 -150Z" fill="#3f8a4a" stroke="#2a6233" stroke-width="5" opacity=".95"/><circle r="200" fill="#ffe9a0" opacity=".12"/></g>${fl}`},
gabriel:()=>angel("ag","#c9922a","#fff3d6","#fff6e0","#e0c48a",`<path d="M0 160 L0 -60" stroke="#3f8a4a" stroke-width="8"/>${[[-1,0],[1,40]].map(([s,y])=>`<path d="M0 ${y} Q${s*50} ${y-20} ${s*70} ${y-60}" stroke="#3f8a4a" stroke-width="6" fill="none"/>`).join("")}<g transform="translate(0 -70)">${[0,60,120,180,240,300].map(a=>`<path d="M0 0 Q-18 -40 0 -80 Q18 -40 0 0Z" fill="#fff" stroke="#e0d3b0" stroke-width="2" transform="rotate(${a})"/>`).join("")}<circle r="10" fill="#f2c14e"/></g>`),
raphael:()=>angel("ar","#2f7a52","#e3f6e8","#eafbef","#a8d8b8",`<rect x="-8" y="-170" width="16" height="340" rx="6" fill="#7a5a3a"/><circle cy="-176" r="16" fill="#f2c14e"/><g transform="translate(70 70) rotate(-20)"><path d="M-70 0 C-40 -40 40 -40 60 0 L90 -26 L82 0 L90 26 L60 0 C40 40 -40 40 -70 0Z" fill="#6fb0d0" stroke="#2f6f9a" stroke-width="4"/><circle cx="-44" cy="-6" r="6" fill="#fff"/><circle cx="-44" cy="-6" r="3" fill="#222"/></g>`),
uriel:()=>angel("au","#5a1e0a","#f3a35c","#ffd9b0","#d0703a",`<path d="M-80 60 Q0 100 80 60 Q60 120 0 130 Q-60 120 -80 60Z" fill="#f6d8a8" stroke="#c98a3a" stroke-width="4"/><path d="M0 60 C-50 0 -20 -60 0 -110 C20 -60 50 0 0 60Z" fill="#ff7a3a"/><path d="M0 50 C-26 10 -10 -30 0 -60 C10 -30 26 10 0 50Z" fill="#ffd36b"/>`,.5),
raguel:()=>angel("ag2","#1f3f7a","#dbe8fb","#eef4ff","#a9c0e8",`<rect x="-6" y="-150" width="12" height="260" fill="#c99a00"/><rect x="-140" y="-150" width="280" height="10" rx="5" fill="#c99a00"/>${[-120,120].map(x=>`<line x1="${x}" y1="-140" x2="${x-40}" y2="-40" stroke="#c99a00" stroke-width="3"/><line x1="${x}" y1="-140" x2="${x+40}" y2="-40" stroke="#c99a00" stroke-width="3"/><path d="M${x-50} -40 Q${x} 0 ${x+50} -40Z" fill="#f2c14e"/>`).join("")}<rect x="-50" y="110" width="100" height="16" rx="6" fill="#c99a00"/>`),
sariel:()=>{let st="";for(let i=0;i<60;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*380)|0}" r="${(rnd()*1.5+.4).toFixed(1)}" fill="#fff" opacity=".7"/>`;return `${sky("as2","#0b0a2a","#4a3f8f")}${st}<path d="M900 60 A90 90 0 1 0 990 200 A72 72 0 1 1 900 60Z" fill="#f4f1e1"/>${wings("#5a4f9a","#8f84d0")}<g transform="translate(820 260)"><rect x="-8" y="-150" width="16" height="300" rx="6" fill="#c7c0e8"/><path d="M0 -190 L18 -150 L-18 -150Z" fill="#c7c0e8"/></g><g fill="#2a2450" opacity=".9"><ellipse cx="160" cy="540" rx="210" ry="50"/><ellipse cx="820" cy="572" rx="260" ry="40"/><ellipse cx="1090" cy="540" rx="220" ry="50"/></g>`},
remiel:()=>`${sky("rm","#e9a7b4","#fff0e6")}<g transform="translate(820 420)"><g class="rays">${rays(32,120,600,14,"#fff",.35)}</g><circle r="130" fill="#ffd9b0"/><circle r="100" fill="#fff3d6"/></g>${wings("#fde7ec","#e8b8c4")}${clouds(.9)}`,
metatron:()=>{const pts=[[0,0]];for(let i=0;i<6;i++){const a=i*60*Math.PI/180;pts.push([Math.cos(a)*80,Math.sin(a)*80]);pts.push([Math.cos(a)*160,Math.sin(a)*160])}let l="";for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)l+=`<line x1="${pts[i][0].toFixed(0)}" y1="${pts[i][1].toFixed(0)}" x2="${pts[j][0].toFixed(0)}" y2="${pts[j][1].toFixed(0)}" stroke="#bff0ff" stroke-width="1" opacity=".55"/>`;
 return `${sky("mt","#062a3a","#2a7a9a")}${wings("#1f5f7a","#7fd0e8")}<g transform="translate(820 260)">${l}${pts.map(([x,y])=>`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="38" fill="none" stroke="#f2c14e" stroke-width="2.5"/>`).join("")}</g>`},
sandalphon:()=>angel("sd","#2a5a3a","#dff0d8","#eef8ea","#a8cfa0",`<circle r="110" fill="none" stroke="#3f8a4a" stroke-width="12"/>${[...Array(14)].map((_,i)=>`<g transform="rotate(${i*25.7}) translate(0 -110)">${[0,72,144,216,288].map(a=>`<ellipse cy="-10" rx="7" ry="12" fill="${i%2?"#ffc2d6":"#fff3c4"}" transform="rotate(${a})"/>`).join("")}<circle r="4" fill="#f2c14e"/></g>`).join("")}`),
azrael:()=>{let st="";for(let i=0;i<50;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*380)|0}" r="${(rnd()*1.4+.4).toFixed(1)}" fill="#fff" opacity=".6"/>`;return `${sky("az2","#0e0e22","#4a4a6a")}${st}${wings("#2a2a44","#9a9ac8")}<g transform="translate(820 260)"><rect x="-80" y="-30" width="160" height="60" rx="30" fill="#e8e4d4" stroke="#9a9ac8" stroke-width="4"/><circle cy="-120" r="26" fill="#fff6dc"/><circle cy="-120" r="50" fill="#fff6dc" opacity=".2"/><path d="M0 -94 Q-6 -60 0 -36" stroke="#fff6dc" stroke-width="3" fill="none" stroke-dasharray="4 6"/></g><g fill="#22223a" opacity=".9"><ellipse cx="160" cy="540" rx="210" ry="50"/><ellipse cx="820" cy="572" rx="260" ry="40"/><ellipse cx="1090" cy="540" rx="220" ry="50"/></g>`},
jophiel:()=>angel("jp","#e0902a","#fff4cf","#fff8dc","#f0d080",`${[...Array(8)].map((_,i)=>`<g transform="rotate(${i*45}) translate(0 -90)">${[0,72,144,216,288].map(a=>`<ellipse cy="-14" rx="10" ry="18" fill="#ffd36b" transform="rotate(${a})"/>`).join("")}<circle r="7" fill="#e0802a"/></g>`).join("")}<circle r="46" fill="#fff3c4" stroke="#e0a21a" stroke-width="4"/>`),
chamuel:()=>angel("cm","#c2407a","#ffe3ec","#ffeef4","#f0b8cc",`<path d="M0 90 C-120 0 -110 -110 -40 -110 C-10 -110 0 -80 0 -70 C0 -80 10 -110 40 -110 C110 -110 120 0 0 90Z" fill="#ff7aa0" stroke="#c2407a" stroke-width="5"/><path d="M-50 -70 Q-70 -40 -50 -10" stroke="#fff" stroke-width="8" fill="none" opacity=".6" stroke-linecap="round"/>`),
zadkiel:()=>angel("zd","#3a1f6a","#e6dcff","#efe8ff","#bfa8f0",`<g>${[...Array(12)].map((_,i)=>`<path d="M-26 40 Q-20 ${-60-(i%3)*20} 0 ${-120-(i%3)*30} Q20 ${-60-(i%3)*20} 26 40Z" transform="rotate(${-40+i*7})" fill="${i%2?"#7a4fc9":"#b090f0"}" opacity=".6"/>`).join("")}</g><path d="M0 -60 L10 -40 L10 60 L-10 60 L-10 -40Z" fill="#eef3fb" stroke="#8fa3c7" stroke-width="3"/><rect x="-30" y="60" width="60" height="10" rx="5" fill="#f2c14e"/><rect x="-6" y="70" width="12" height="36" rx="3" fill="#5a3a22"/>`),
gozanze:()=>myo("#0b1633","#13254f",bell,["#0f2a6b","#2f5fb5","#7fb0ff","#e8f0ff"]),
gundari:()=>myo("#0b2014","#123a22",`${[0,1,2].map(i=>`<path d="M${-90+i*10} ${80-i*70} C${-40} ${40-i*70} ${40} ${100-i*70} ${90-i*10} ${50-i*70}" stroke="#3f9b5a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join("")}<circle cx="80" cy="-90" r="16" fill="#3f9b5a"/><circle cx="86" cy="-94" r="4" fill="#ffd36b"/><path d="M94 -86 l20 4 -18 6" stroke="#e0401a" stroke-width="3" fill="none"/>`,["#0f5a2a","#2f8a4a","#9fe0a6","#e6ffe8"]),
daiitoku:()=>myo("#120e2a","#1d1840",`<g><path d="M-110 -40 C-150 -110 -90 -150 -60 -100 C-80 -80 -80 -60 -60 -40Z M110 -40 C150 -110 90 -150 60 -100 C80 -80 80 -60 60 -40Z" fill="#e8e0d0" stroke="#8a7a5a" stroke-width="4"/><path d="M-70 -50 Q0 -90 70 -50 Q80 30 40 80 Q0 100 -40 80 Q-80 30 -70 -50Z" fill="#3a5aa8" stroke="#1d2f6a" stroke-width="5"/><circle cx="-30" cy="-10" r="9" fill="#ffd36b"/><circle cx="30" cy="-10" r="9" fill="#ffd36b"/><ellipse cy="60" rx="32" ry="18" fill="#2a3f7a"/><circle cx="-12" cy="60" r="5" fill="#111"/><circle cx="12" cy="60" r="5" fill="#111"/></g>`,["#1d1d5a","#3a3f8f","#ff7a3a","#ffd36b"]),
kongoyasha:()=>myo("#1a0b26","#2a1238",fiveV,["#4a1a6a","#7a2fa8","#ff7a3a","#ffd36b"]),
aizen:()=>`${sky("az","#3a0410","#d2264f")}<g transform="translate(820 240)"><g class="rays">${rays(32,150,560,14,"#ffb3c1",.3)}</g><circle r="170" fill="#e8401c"/><circle r="140" fill="#ff5a3a"/><path d="M-110 60 Q0 -140 110 60" stroke="#f2c14e" stroke-width="10" fill="none"/><line x1="-110" y1="60" x2="110" y2="60" stroke="#fff3c4" stroke-width="3"/><line x1="0" y1="80" x2="0" y2="-170" stroke="#fff3c4" stroke-width="6"/><path d="M0 -190 L-14 -160 L14 -160Z" fill="#fff3c4"/></g><g transform="translate(820 440)"><path d="M-50 60 Q-70 0 -30 -20 L30 -20 Q70 0 50 60Z" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/>${lot(0,-20,1,"#ff7a9a","#ffc2d1")}</g>`,
kujaku:()=>{let f="";for(let i=0;i<26;i++){const a=-150+i*12;f+=`<g transform="translate(820 360) rotate(${a+90})"><path d="M0 0 L-14 -260 Q0 -290 14 -260Z" fill="#1f8f8a" opacity=".9"/><ellipse cy="-250" rx="22" ry="30" fill="#2fb5a8"/><ellipse cy="-250" rx="13" ry="18" fill="#f2c14e"/><ellipse cy="-252" rx="7" ry="10" fill="#1a3f8f"/></g>`}
 return `${sky("kj","#0b2e2e","#7fd0c4")}${f}<g transform="translate(820 360)"><ellipse rx="70" ry="50" fill="#1f6fb5"/><path d="M30 -30 Q60 -110 40 -150" stroke="#1f6fb5" stroke-width="26" fill="none" stroke-linecap="round"/><circle cx="40" cy="-152" r="22" fill="#1f6fb5"/><path d="M40 -174 l-8 -22 M40 -174 l0 -26 M40 -174 l8 -22" stroke="#f2c14e" stroke-width="4"/><circle cx="48" cy="-156" r="4" fill="#fff"/><path d="M60 -150 l22 6 -22 4Z" fill="#f2c14e"/></g>${seat("#1f8f8a","#bfeee6")}`},
taishaku:()=>`${sky("ts","#0f1f4a","#6f8fe0")}${halo("#c7d6fb",.25)}<path d="M980 40 L930 170 L980 170 L920 320" stroke="#ffe36b" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M640 60 L610 150 L650 150 L600 250" stroke="#ffe36b" stroke-width="6" fill="none" opacity=".7"/><g transform="translate(820 260) scale(1.2)">${vaj(140)}</g>${clouds(.6)}`,
bonten:()=>`${sky("bt","#7a3a0a","#ffd9a0")}${halo("#fff1b8",.35)}${lot(820,330,2.4,"#f6c1c8","#fff0f3")}<g transform="translate(980 150)"><ellipse rx="56" ry="26" fill="#fff"/><path d="M-40 -6 Q-90 -60 -120 -40 Q-80 -20 -40 10Z" fill="#fff" stroke="#e8d9bb" stroke-width="3"/><path d="M40 -10 Q70 -50 60 -80" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="60" cy="-84" r="12" fill="#fff"/><path d="M70 -84 l20 4 -20 4Z" fill="#f2a01e"/></g>${clouds(.6)}`,
kichijoten:()=>{let fl="";for(let i=0;i<22;i++){const x=rnd()*1200,y=rnd()*420;fl+=`<g transform="translate(${x|0} ${y|0}) rotate(${(rnd()*90)|0})">${[0,72,144,216,288].map(a=>`<ellipse cy="-9" rx="5" ry="9" fill="#ffc2d6" transform="rotate(${a})"/>`).join("")}<circle r="3" fill="#f2c14e"/></g>`}
 return `${sky("kc","#c24f7a","#ffe3ec")}${fl}<g transform="translate(820 260)"><g class="rays">${rays(18,110,200,20,"#e8401c",.6)}</g><path d="M0 -130 C56 -90 100 -24 88 44 C78 104 34 124 0 124 C-34 124 -78 104 -88 44 C-100 -24 -56 -90 0 -130Z" fill="#fff3d0" stroke="#e0a21a" stroke-width="6"/><path d="M-30 -60 C-20 -90 0 -100 10 -104" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></g>${seat("#e05a8a","#ffd0e0")}`},
jikoku:()=>tenno("#0b3a42","#7fc6d0","#bfeef5",swd()),
zocho:()=>tenno("#4a0a0a","#f08a6a","#ffd0c0",`<rect x="-7" y="-150" width="14" height="340" fill="#6b4a2a"/><path d="M0 -200 L22 -140 L0 -120 L-22 -140Z" fill="#eef3fb" stroke="#8fa3c7" stroke-width="4"/><path d="M-50 -120 Q0 -100 50 -120 L46 -106 Q0 -86 -46 -106Z" fill="#f2c14e"/>`),
komoku:()=>tenno("#2a3440","#d6dee8","#ffffff",`<g transform="rotate(-20)"><rect x="-10" y="-180" width="20" height="200" rx="6" fill="#6b4a2a"/><path d="M-10 20 Q0 70 10 20Z" fill="#222"/></g><g transform="translate(60 40) rotate(10)"><rect x="-110" y="-40" width="220" height="80" rx="40" fill="#f4ead8" stroke="#b08a5a" stroke-width="5"/><ellipse cx="110" rx="22" ry="40" fill="#e8d9bb" stroke="#b08a5a" stroke-width="5"/>${[-60,-30,0,30,60].map(x=>`<line x1="${x}" y1="-24" x2="${x}" y2="24" stroke="#555" stroke-width="3"/>`).join("")}</g>`),
idaten:()=>`${sky("id","#7a2a0a","#ffc78a")}${[...Array(14)].map((_,i)=>`<rect x="${(rnd()*500)|0}" y="${(60+i*30)|0}" width="${(160+rnd()*260)|0}" height="6" rx="3" fill="#fff" opacity="${(.25+rnd()*.4).toFixed(2)}"/>`).join("")}${halo("#fff1b8",.3)}<g transform="translate(820 270) rotate(-8)"><rect x="-180" y="-12" width="360" height="24" rx="12" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/>${[-180,180].map(x=>`<circle cx="${x}" r="22" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/>`).join("")}<path d="M-40 -20 L0 -120 L40 -20Z" fill="#f6d8a8" stroke="#c98a3a" stroke-width="4"/></g>${clouds(.5)}`,
ashura:()=>`${sky("as","#3a120a","#d0703a")}${halo("#ffd9b0",.25)}<g transform="translate(820 280)"><circle cx="-150" cy="-150" r="56" fill="#ff5a3a"/><path d="M150 -210 A56 56 0 1 0 186 -110 A44 44 0 1 1 150 -210Z" fill="#fff3d0"/>${[-1,0,1].map(i=>`<circle cx="${i*70}" cy="${Math.abs(i)*16}" r="60" fill="#d9825a" stroke="#8a3a1a" stroke-width="4"/>`).join("")}${[-1,1].map(s=>[0,1,2].map(k=>`<path d="M${s*60} 80 Q${s*(130+k*30)} ${60-k*60} ${s*(110+k*40)} ${-60-k*60}" stroke="#d9825a" stroke-width="16" fill="none" stroke-linecap="round"/>`).join("")).join("")}</g>${seat("#b5502a","#f6c8a8")}`,
fujin:()=>`<rect width="1200" height="560" fill="#e8c66a"/>${[...Array(5)].map((_,i)=>`<path d="M${520+i*40} ${120+i*70} q120 -60 240 0 t240 0" stroke="#fff" stroke-width="8" fill="none" opacity=".6" stroke-linecap="round"/>`).join("")}<g transform="translate(820 230)"><path d="M-220 40 C-240 -120 -60 -170 0 -120 C60 -170 240 -120 220 40 C200 90 160 80 140 40 C110 -40 -110 -40 -140 40 C-160 80 -200 90 -220 40Z" fill="#f4f1e1" stroke="#b08a5a" stroke-width="6"/><path d="M-150 30 C-120 -30 120 -30 150 30" stroke="#3f9b5a" stroke-width="10" fill="none"/></g><g fill="#3a3a3a" opacity=".85"><ellipse cx="760" cy="470" rx="260" ry="50"/><ellipse cx="960" cy="440" rx="160" ry="40"/><ellipse cx="600" cy="450" rx="120" ry="34"/></g>`,
raijin:()=>{let d="";for(let i=0;i<8;i++){const a=i*45;d+=`<g transform="rotate(${a}) translate(0 -150)"><ellipse rx="34" ry="28" fill="#c94a2a" stroke="#7a2a0a" stroke-width="4"/><ellipse rx="22" ry="18" fill="#f4ead8"/><path d="M-8 -4 a8 8 0 1 1 16 0" stroke="#7a2a0a" stroke-width="3" fill="none"/></g>`}
 return `<rect width="1200" height="560" fill="#e8c66a"/><g transform="translate(820 250)"><circle r="150" fill="none" stroke="#f2c14e" stroke-width="10"/>${d}</g><path d="M1030 60 L980 190 L1030 190 L960 340" stroke="#fff" stroke-width="12" fill="none" stroke-linejoin="round"/><path d="M600 80 L570 170 L610 170 L560 270" stroke="#fff" stroke-width="8" fill="none" stroke-linejoin="round"/><g fill="#3a3a3a" opacity=".85"><ellipse cx="820" cy="480" rx="280" ry="52"/><ellipse cx="620" cy="450" rx="140" ry="36"/><ellipse cx="1040" cy="455" rx="150" ry="38"/></g>`},
shokannon:()=>`${sky("b1","#2f7a72","#cfeee6")}${halo("#ffffff",.3)}<g transform="translate(820 300)"><path d="M-30 -120 L30 -120 L22 -60 Q90 -20 70 60 Q50 120 0 124 Q-50 120 -70 60 Q-90 -20 -22 -60Z" fill="#f4ead8" stroke="#b08a5a" stroke-width="5"/><rect x="-34" y="-132" width="68" height="16" rx="6" fill="#f2c14e"/><path d="M0 -130 Q-6 -170 0 -200" stroke="#3f8a4a" stroke-width="6" fill="none"/>${lot(0,-196,.9)}<path d="M-60 30 Q0 50 60 30" stroke="#d9c6a6" stroke-width="4" fill="none"/></g>${seat("#3f8f86","#bfe6dc")}`,
senju:()=>{let h="";for(let i=0;i<40;i++){const a=i*9;h+=`<g transform="rotate(${a}) translate(0 -180)"><rect x="-10" y="-40" width="20" height="62" rx="9" fill="#f6d8a8" stroke="#c98a3a" stroke-width="2"/><circle cy="-22" r="4.5" fill="#b0243a"/></g>`}
 return `${sky("b2","#5a0f16","#d4554a")}<g transform="translate(820 260)"><g class="rays">${rays(32,200,560,12,"#f2c14e",.25)}</g>${h}<circle r="120" fill="#f2c14e" opacity=".9"/><circle r="92" fill="#fff3c4"/><path d="M-22 40 L0 -40 L22 40Z" fill="#f6d8a8" stroke="#c98a3a" stroke-width="3"/></g>${seat("#b0243a","#f6b7b0")}`},
juichimen:()=>{const P=[[0,-150],[-50,-118],[50,-118],[-96,-82],[0,-96],[96,-82],[-128,-34],[-58,-50],[58,-50],[128,-34],[0,-200]];
 return `${sky("b3","#2a1f5a","#a99ae0")}${halo("#efe6ff",.3)}<g transform="translate(820 300)"><circle r="120" fill="#f2c14e" opacity=".25"/>${P.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i==10?30:24}" fill="${i==10?"#f2c14e":"#f6d8a8"}" stroke="#b07a22" stroke-width="3"/>`).join("")}<circle r="70" fill="#f6d8a8" stroke="#b07a22" stroke-width="4"/></g>${seat("#6a5acd","#d6cff6")}`},
nyoirin:()=>{let sp="";for(let i=0;i<8;i++)sp+=`<line x1="0" y1="0" x2="0" y2="-86" stroke="#b07a22" stroke-width="8" transform="rotate(${i*45})"/>`;
 return `${sky("b4","#7a2a0a","#f3b27a")}${halo("#fff1b8",.3)}<g transform="translate(700 270)">${sp}<circle r="96" fill="none" stroke="#f2c14e" stroke-width="16"/><circle r="22" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/>${[0,45,90,135,180,225,270,315].map(a=>`<circle cx="0" cy="-112" r="10" fill="#f2c14e" transform="rotate(${a})"/>`).join("")}</g><g transform="translate(940 280)"><g class="rays">${rays(18,80,150,16,"#e8401c",.7)}</g><path d="M0 -90 C40 -60 70 -16 62 30 C54 74 24 86 0 86 C-24 86 -54 74 -62 30 C-70 -16 -40 -60 0 -90Z" fill="#fff3d0" stroke="#e0a21a" stroke-width="5"/></g>${seat("#e07a2e","#ffd9b0")}`},
batou:()=>`${sky("b5","#1a0606","#6a1a10")}<g transform="translate(820 260)"><g>${[...Array(24)].map((_,i)=>{const a=i*15,L=200+(i%3)*40;return `<path d="M-30 0 Q-20 ${-L*.5} 0 ${-L} Q20 ${-L*.5} 30 0Z" transform="rotate(${a}) translate(0 -110)" fill="${i%2?"#e0401a":"#ff9a1f"}" opacity=".9"/>`}).join("")}</g><circle r="130" fill="#2a0e0a"/><g transform="translate(0 10)"><path d="M-40 -110 C10 -130 60 -100 74 -40 L104 50 C110 72 92 86 70 80 L30 70 C14 96 -16 112 -46 110 L-66 108 L-58 20 C-80 -20 -74 -80 -40 -110Z" fill="#3f9b5a" stroke="#1d5a32" stroke-width="5"/><path d="M-40 -110 L-30 -150 L-10 -116 M-56 -96 L-80 -126 L-60 -84" fill="#3f9b5a" stroke="#1d5a32" stroke-width="5"/><path d="M-60 -60 Q-90 -20 -74 30 Q-92 0 -96 -30" stroke="#1d5a32" stroke-width="6" fill="none"/><circle cx="20" cy="-50" r="10" fill="#fff"/><circle cx="23" cy="-50" r="5" fill="#222"/><circle cx="84" cy="60" r="6" fill="#1d5a32"/></g></g><path d="M560 560 L600 480 L700 470 L780 490 L880 470 L980 490 L1060 560Z" fill="#2a2222"/>`,
jizo:()=>`${sky("b6","#f1c38a","#fde9cf")}${halo("#fff",.3)}<g transform="translate(900 120)"><rect x="-6" y="0" width="12" height="400" fill="#7a5a3a"/><path d="M0 -10 C-60 -10 -60 -110 0 -110 C60 -110 60 -10 0 -10Z" fill="none" stroke="#b08a3a" stroke-width="10"/><path d="M0 -110 L0 -150" stroke="#b08a3a" stroke-width="8"/>${[[-48,-40],[48,-40],[-40,-80],[40,-80],[-28,-20],[28,-20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#b08a3a" stroke-width="5"/>`).join("")}</g><g transform="translate(720 300)"><g class="rays">${rays(16,60,120,14,"#e8401c",.6)}</g><path d="M0 -70 C32 -46 56 -12 50 24 C44 60 20 70 0 70 C-20 70 -44 60 -50 24 C-56 -12 -32 -46 0 -70Z" fill="#fff3d0" stroke="#e0a21a" stroke-width="5"/></g><path d="M600 560 Q700 480 820 500 Q940 480 1040 560Z" fill="#c24f4f"/><path d="M620 560 Q720 500 820 516 Q920 500 1020 560" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>${clouds(.5)}`,
monju:()=>`${sky("b7","#0f2257","#6f8fe0")}${halo("#c7d6fb",.3)}<g transform="translate(760 250)"><path d="M0 -190 L14 -160 L14 110 L-14 110 L-14 -160Z" fill="#eef3fb" stroke="#8fa3c7" stroke-width="4"/><g class="rays">${rays(14,20,60,8,"#ff9a1f",.0)}</g><path d="M-14 -190 Q0 -230 14 -190" fill="#ff9a1f"/><path d="M-50 110 Q0 126 50 110 L46 124 Q0 140 -46 124Z" fill="#f2c14e"/><rect x="-9" y="126" width="18" height="60" rx="4" fill="#5a3a22"/></g><g transform="translate(940 300) rotate(-8)"><rect x="-80" y="-34" width="160" height="68" rx="34" fill="#f4ead8" stroke="#b08a5a" stroke-width="5"/><ellipse cx="80" rx="20" ry="34" fill="#e8d9bb" stroke="#b08a5a" stroke-width="5"/><rect x="-10" y="-36" width="20" height="72" fill="#c94a2a"/></g>${seat("#3a62c4","#c7d6fb")}`,
fugen:()=>`${sky("b8","#8aa0b8","#eef2f6")}${halo("#fff",.35)}<g transform="translate(820 330)"><ellipse rx="170" ry="100" fill="#fbfbf8" stroke="#b9c4cf" stroke-width="5"/>${[-110,-40,40,110].map(x=>`<rect x="${x-24}" y="50" width="48" height="110" rx="20" fill="#fbfbf8" stroke="#b9c4cf" stroke-width="5"/>`).join("")}<circle cx="-170" cy="-40" r="80" fill="#fbfbf8" stroke="#b9c4cf" stroke-width="5"/><path d="M-230 0 Q-260 90 -220 150 Q-200 170 -190 150 Q-220 90 -196 20" fill="#fbfbf8" stroke="#b9c4cf" stroke-width="5"/>${[0,14,28].map(d=>`<path d="M${-214+d} ${20+d/2} Q${-260+d} ${50+d} ${-262+d} ${20+d}" stroke="#f2c14e" stroke-width="5" fill="none"/>`).join("")}<circle cx="-190" cy="-60" r="7" fill="#333"/><path d="M-120 -70 Q-90 -40 -120 0" stroke="#b9c4cf" stroke-width="5" fill="none"/><rect x="-90" y="-130" width="180" height="40" rx="10" fill="#c94a6a"/>${lot(0,-130,.9)}</g>`,
kokuzo:()=>{let st="";for(let i=0;i<90;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*420)|0}" r="${(rnd()*1.5+.4).toFixed(1)}" fill="#fff" opacity="${(rnd()*.6+.3).toFixed(2)}"/>`;
 return `${sky("b9","#060b2a","#5a6fb5")}${st}<g transform="translate(820 250)"><circle r="190" fill="#fff6dc" opacity=".12"/><circle r="150" fill="#fff6dc" opacity=".9"/><circle r="150" fill="none" stroke="#f2c14e" stroke-width="5"/><path d="M0 -60 C26 -40 46 -10 42 22 C38 54 16 62 0 62 C-16 62 -38 54 -42 22 C-46 -10 -26 -40 0 -60Z" fill="#9fc3ff" stroke="#2a3f7a" stroke-width="4"/></g><g transform="translate(1040 110)"><path d="M0 -40 L8 -8 L40 0 L8 8 L0 40 L-8 8 L-40 0 L-8 -8Z" fill="#fff"/><circle r="10" fill="#fff"/><circle r="30" fill="#fff" opacity=".18"/></g>${seat("#2a3f7a","#9fc3ff")}`},
seishi:()=>`${sky("b10","#2f5a33","#d6ecc9")}${halo("#ffffff",.32)}<g transform="translate(820 280)"><path d="M-16 -150 L16 -150 L14 -70 Q70 -40 64 30 Q58 100 0 104 Q-58 100 -64 30 Q-70 -40 -14 -70Z" fill="#f2c14e" stroke="#b07a22" stroke-width="5"/><path d="M-26 -160 h52" stroke="#b07a22" stroke-width="10" stroke-linecap="round"/><path d="M14 -40 Q60 -70 80 -110" stroke="#b07a22" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-50 10 Q0 30 50 10" stroke="#fff3c4" stroke-width="5" fill="none"/></g>${seat("#4f8f4f","#cfe8c0")}`,
nikko:()=>`${sky("b11","#f3a35c","#ffe3b8")}<g transform="translate(820 230)"><g class="rays">${rays(32,150,560,16,"#fff1b8",.4)}</g><circle r="130" fill="#e8401c"/><circle r="104" fill="#ff7a3a"/></g><path d="M820 360 L820 460" stroke="#3f8a4a" stroke-width="8"/>${lot(820,380,1.2)}${seat("#e86a10","#ffd9b0")}`,
gakko:()=>{let st="";for(let i=0;i<70;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*380)|0}" r="${(rnd()*1.5+.4).toFixed(1)}" fill="#fff" opacity="${(rnd()*.6+.3).toFixed(2)}"/>`;
 return `${sky("b12","#0b1a44","#4a6fb5")}${st}<g transform="translate(820 230)"><circle r="190" fill="#e8eefc" opacity=".1"/><circle r="130" fill="#f4f1e1"/><circle cx="-30" cy="-20" r="20" fill="#e2dcc4" opacity=".7"/><circle cx="40" cy="30" r="14" fill="#e2dcc4" opacity=".6"/></g><path d="M820 360 L820 460" stroke="#3f8a4a" stroke-width="8"/>${lot(820,380,1.2,"#c7d6fb","#eef3ff")}${seat("#4a6fb5","#c7d6fb")}`},
shaka:()=>`${sky("k1","#f6edc8","#c9d9a4")}${halo("#ffffff",.35)}<g transform="translate(820 250)"><path d="M0 -150 C80 -120 140 -40 116 40 C98 100 40 120 8 168 L0 220 L-8 168 C-40 120 -98 100 -116 40 C-140 -40 -80 -120 0 -150Z" fill="#3f8a4a" stroke="#2a6233" stroke-width="5"/><path d="M0 -140 L0 200" stroke="#cfe8b8" stroke-width="5"/>${[-100,-60,-20,20,60].map(y=>`<path d="M0 ${y} Q50 ${y-6} 90 ${y+30} M0 ${y} Q-50 ${y-6} -90 ${y+30}" stroke="#cfe8b8" stroke-width="3" fill="none"/>`).join("")}</g>${seat("#e6b94a","#f6dc8e")}`,
amida:()=>{let lo="";[[420,500],[600,520],[1080,505],[260,540]].forEach(([x,y])=>{lo+=`<g transform="translate(${x} ${y})"><ellipse rx="46" ry="10" fill="#2f6a52"/>${[-2,-1,0,1,2].map(i=>`<path d="M0 0 Q-14 -24 0 -46 Q14 -24 0 0Z" transform="translate(${i*9} -4) rotate(${i*16})" fill="${Math.abs(i)%2?"#f7b6cf":"#fdd7e6"}" stroke="#fff" stroke-width="1.5"/>`).join("")}</g>`});
 return `${sky("k2","#5b3a8a","#f6a45a")}<g transform="translate(820 400)"><g class="rays">${rays(36,190,640,16,"#ffe3a6",.35)}</g><circle r="190" fill="#ffcf7a"/><circle r="150" fill="#ffe7b0"/></g>${sea("#3d5f8f","#24375e",405)}<ellipse cx="820" cy="430" rx="160" ry="10" fill="#ffd98a" opacity=".7"/><ellipse cx="820" cy="460" rx="110" ry="6" fill="#ffd98a" opacity=".5"/>${lo}<g fill="#fff" opacity=".55"><ellipse cx="300" cy="140" rx="150" ry="26"/><ellipse cx="1080" cy="110" rx="130" ry="22"/></g>`},
yakushi:()=>`${sky("k3","#0f2a6b","#3f6fd1")}${halo("#9fc3ff",.3)}<g transform="translate(820 280)"><ellipse cy="40" rx="120" ry="104" fill="#e8eefc" stroke="#9fb3e0" stroke-width="5"/><rect x="-118" y="20" width="236" height="22" fill="#2a4fa8" opacity=".8"/><rect x="-46" y="-80" width="92" height="40" rx="8" fill="#e8eefc" stroke="#9fb3e0" stroke-width="5"/><path d="M-70 -78 Q0 -150 70 -78Z" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/><circle cy="-140" r="16" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/><path d="M-80 90 Q0 130 80 90" stroke="#9fb3e0" stroke-width="4" fill="none"/></g>${seat("#6f8fe0","#c7d6fb")}`,
rushana:()=>{let p="";[[230,24,"#c9933a","#e9c27a"],[165,18,"#d9a64a","#f3d692"],[105,12,"#e9bb5e","#fbe6b0"]].forEach(([r,n,c1,c2])=>{for(let i=0;i<n;i++){p+=`<g transform="rotate(${(i*360/n+(n==18?10:0)).toFixed(1)}) translate(0 ${-r+40})"><path d="M0 40 Q-${r/5} -10 0 -60 Q${r/5} -10 0 40Z" fill="${i%2?c1:c2}" stroke="#7a5216" stroke-width="2"/><circle cy="-6" r="4" fill="#7a5216" opacity=".7"/></g>`}});
 return `${sky("k4","#3a2410","#8a5a26")}<g transform="translate(820 280)"><circle r="270" fill="#f2c14e" opacity=".12"/>${p}<circle r="62" fill="#f2c14e" stroke="#fff3c4" stroke-width="5"/><circle r="30" fill="#fff3c4"/></g>`},
ashuku:()=>`${sky("k5","#0e2a55","#2f73c9")}${halo("#bcd6ff",.3)}<g transform="translate(820 260) scale(1.25)">${vaj(170)}</g>${seat("#2f6fb5","#9cc2f0")}`,
hosho:()=>`${sky("k6","#7a4a00","#f2b31b")}${halo("#fff1b8",.35)}<g transform="translate(820 270)"><g class="rays">${rays(20,120,200,22,"#e8401c",.7)}</g><path d="M0 -130 C56 -90 100 -24 88 44 C78 104 34 124 0 124 C-34 124 -78 104 -88 44 C-100 -24 -56 -90 0 -130Z" fill="#fff3d0" stroke="#e0a21a" stroke-width="6"/><path d="M-40 -40 C-30 -80 0 -100 10 -104" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></g>${seat("#c99a00","#f6dc8e")}`,
fukujoju:()=>`${sky("k7","#0b2e22","#2f8a5e")}${halo("#c8f0d8",.3)}<g transform="translate(820 260)"><g>${vaj(150)}</g><g transform="rotate(90)">${vaj(150)}</g><circle r="28" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/></g>${seat("#2f8a5e","#a9e0c2")}`,
daikoku:()=>{const bale=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-90" y="-46" width="180" height="92" rx="46" fill="#e7c77a" stroke="#a8823a" stroke-width="4"/><ellipse cx="90" rx="22" ry="46" fill="#d4b061" stroke="#a8823a" stroke-width="4"/>${[-50,0,50].map(dx=>`<rect x="${dx-5}" y="-48" width="10" height="96" fill="#7a4a1a"/>`).join("")}</g>`;
 return `${sky("k8","#1d1d2b","#4a3b6a")}${halo("#f2c14e",.3)}${bale(700,470)}${bale(940,470)}<g transform="translate(820 230) rotate(-28)"><rect x="-12" y="20" width="24" height="170" rx="8" fill="#8a4a1a"/><rect x="-110" y="-70" width="220" height="100" rx="40" fill="#f2c14e" stroke="#b07a22" stroke-width="6"/><circle cx="-104" cy="-20" r="20" fill="#d23a1c"/><circle cx="104" cy="-20" r="20" fill="#d23a1c"/><path d="M-40 -46 h80 M0 -60 v60 M-40 6 h80" stroke="#b07a22" stroke-width="6"/></g>`},
bishamon:()=>`${sky("k9","#0a2a33","#1b6b6b")}${halo("#9fe0d8",.28)}<g transform="translate(980 60)"><rect x="-6" y="0" width="12" height="460" fill="#6b4a2a"/><path d="M0 -40 L18 20 L0 50 L-18 20Z" fill="#dfe6ee" stroke="#8a97a8" stroke-width="3"/><path d="M-40 30 Q0 50 40 30 L40 44 Q0 64 -40 44Z" fill="#f2c14e"/></g><g transform="translate(800 300)"><rect x="-70" y="60" width="140" height="70" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/><path d="M-120 60 L120 60 L80 30 L-80 30Z" fill="#d23a1c"/><rect x="-50" y="-30" width="100" height="60" fill="#f2c14e" stroke="#b07a22" stroke-width="4"/><path d="M-100 -30 L100 -30 L66 -60 L-66 -60Z" fill="#d23a1c"/><rect x="-6" y="-170" width="12" height="110" fill="#f2c14e"/>${[-150,-130,-110,-90].map(y=>`<ellipse cy="${y}" rx="18" ry="5" fill="#b07a22"/>`).join("")}<circle cy="-176" r="12" fill="#fff3c4" stroke="#b07a22" stroke-width="3"/></g>${clouds(.5)}`,
ebisu:()=>`${sky("k10","#8fd3f4","#e6f6ff")}<circle cx="300" cy="150" r="70" fill="#ff7a3a"/>${sea("#2a7fc4","#1a5a96",400)}<path d="M560 40 Q760 120 820 250" stroke="#7a4a1a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M560 40 Q520 30 470 20" stroke="#7a4a1a" stroke-width="12" stroke-linecap="round"/><path d="M820 250 Q830 280 812 300" stroke="#333" stroke-width="2" fill="none"/><g transform="translate(830 330) rotate(-14)"><path d="M-170 0 C-120 -90 60 -100 140 -20 L210 -70 L190 0 L210 70 L140 20 C60 100 -120 90 -170 0Z" fill="#e0503a" stroke="#a8261a" stroke-width="5"/><path d="M-60 -70 Q0 -110 60 -70" fill="#e0503a" stroke="#a8261a" stroke-width="4"/><circle cx="-120" cy="-14" r="12" fill="#fff"/><circle cx="-118" cy="-14" r="6" fill="#222"/><path d="M-90 -40 Q-80 0 -90 40" stroke="#a8261a" stroke-width="4" fill="none"/>${[-40,0,40,80].map(x=>`<path d="M${x} -40 q12 10 0 20 M${x} 0 q12 10 0 20" stroke="#ffb1a3" stroke-width="3" fill="none"/>`).join("")}</g>`,
hotei:()=>`${sky("k11","#ffd98a","#ffefcf")}${halo("#fff",.35)}<g transform="translate(820 300)"><path d="M-150 60 C-170 -60 -90 -150 -20 -140 L20 -140 C90 -150 170 -60 150 60 C140 150 -140 150 -150 60Z" fill="#f4ead8" stroke="#b08a5a" stroke-width="6"/><path d="M-30 -140 Q0 -170 30 -140" stroke="#b08a5a" stroke-width="8" fill="none"/><path d="M-40 -150 Q-70 -200 -20 -190 M40 -150 Q70 -200 20 -190" stroke="#c94a2a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-90 0 Q0 30 90 0" stroke="#d9c6a6" stroke-width="5" fill="none"/></g><g transform="translate(1040 260) rotate(20)"><rect x="-6" y="40" width="12" height="130" fill="#6b4a2a"/><path d="M0 -90 C70 -90 80 0 0 50 C-80 0 -70 -90 0 -90Z" fill="#d23a1c" stroke="#8a1a0a" stroke-width="4"/><circle cy="-20" r="20" fill="#f2c14e"/></g>${clouds(.6)}`,
fukurokuju:()=>`${sky("k12","#7ec3e3","#e8f6fb")}<circle cx="980" cy="120" r="54" fill="#fff6dc"/><g transform="translate(640 120)"><rect x="-8" y="0" width="16" height="420" fill="#7a4a1a"/><rect x="-34" y="20" width="68" height="40" rx="18" fill="#f4ead8" stroke="#b08a5a" stroke-width="4"/><path d="M-34 40 L-60 90" stroke="#d23a1c" stroke-width="5"/></g><g transform="translate(860 260)"><path d="M-40 0 C-200 -120 -260 -60 -300 -20 C-220 -40 -140 -10 -40 30Z" fill="#fff" stroke="#c9d8e6" stroke-width="3"/><path d="M40 0 C200 -120 260 -60 300 -20 C220 -40 140 -10 40 30Z" fill="#fff" stroke="#c9d8e6" stroke-width="3"/><path d="M-300 -20 C-270 -40 -250 -30 -240 -10Z M300 -20 C270 -40 250 -30 240 -10Z" fill="#222"/><ellipse rx="70" ry="34" fill="#fff" stroke="#c9d8e6" stroke-width="3"/><path d="M60 -10 Q120 -60 150 -110" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/><circle cx="152" cy="-116" r="16" fill="#fff"/><circle cx="152" cy="-128" r="8" fill="#d23a1c"/><path d="M166 -112 L210 -104 L166 -104Z" fill="#c9a24a"/><path d="M-70 10 L-150 40" stroke="#222" stroke-width="6"/></g>${clouds(.9)}`,
jurojin:()=>`${sky("k13","#f3a35c","#fde3c0")}${halo("#fff",.3)}<g transform="translate(860 250)"><path d="M0 -10 C-90 -110 -170 -10 -110 80 C-70 140 -10 140 0 120 C10 140 70 140 110 80 C170 -10 90 -110 0 -10Z" fill="#f7a7a0" stroke="#d2665a" stroke-width="5"/><path d="M0 -10 C10 40 10 80 0 120" stroke="#d2665a" stroke-width="4" fill="none"/><path d="M0 -10 Q40 -80 100 -90 Q60 -40 0 -10Z" fill="#5a9a4a"/><path d="M0 -10 Q-50 -70 -110 -60 Q-60 -20 0 -10Z" fill="#6fb05a"/></g><g transform="translate(560 420)"><ellipse rx="80" ry="36" fill="#a86a3a"/><rect x="-60" y="20" width="12" height="70" fill="#a86a3a"/><rect x="40" y="20" width="12" height="70" fill="#a86a3a"/><path d="M60 -20 Q90 -70 110 -80 L130 -60 Q110 -50 90 -10Z" fill="#a86a3a"/><circle cx="118" cy="-76" r="24" fill="#a86a3a"/><path d="M110 -96 L96 -140 M96 -120 L80 -130 M124 -96 L140 -140 M140 -120 L156 -130" stroke="#6b3a1a" stroke-width="5"/>${[[-30,-10],[0,6],[30,-6],[-10,-22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff" opacity=".8"/>`).join("")}<circle cx="128" cy="-80" r="3" fill="#222"/></g>${clouds(.6)}`,
amaterasu:()=>`<rect width="1200" height="560" fill="#f2b31b"/>
<defs><radialGradient id="g1" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#ffd75e"/></radialGradient>
<linearGradient id="m1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8e0"/><stop offset="1" stop-color="#d9a441"/></linearGradient></defs>
<g transform="translate(820 260)"><g class="rays">${rays(36,120,520,22,"#ffd75e",.8)}</g>
<circle r="190" fill="url(#g1)"/><circle r="118" fill="#b07a22"/><circle r="104" fill="url(#m1)"/><circle r="104" fill="none" stroke="#8a5a14" stroke-width="5"/>
<path d="M-60 -50 A80 80 0 0 1 40 -78" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="0" cy="-124" r="9" fill="#c9361b"/></g>
<path d="M0 560 L0 380 Q120 330 230 360 Q330 300 460 350 L560 560Z" fill="#7a4f2a" opacity=".55"/>
<path d="M1200 560 L1200 330 Q1100 290 1010 340 Q930 320 880 380 Q840 420 860 560Z" fill="#5e3a1d" opacity=".7"/>
<path d="M1200 560 L1200 420 Q1110 400 1050 440 L1000 560Z" fill="#3f2612" opacity=".7"/>
<path d="M0 560 L0 460 Q90 430 180 470 L240 560Z" fill="#3f2612" opacity=".6"/>`,
dainichi:()=>{let dots="";for(let x=30;x<1200;x+=60)for(let y=30;y<560;y+=60)dots+=`<circle cx="${x}" cy="${y}" r="2.5" fill="#f2c14e" opacity=".28"/>`;
 let pet="";for(let i=0;i<8;i++)pet+=`<g transform="rotate(${i*45})"><ellipse cy="-128" rx="58" ry="96" fill="#f6d27a" stroke="#c9902c" stroke-width="3"/><ellipse cy="-128" rx="34" ry="64" fill="#fff1c9"/><circle cy="-140" r="17" fill="#b3262e"/><circle cy="-140" r="8" fill="#f6d27a"/></g>`;
 let ring="";for(let i=0;i<16;i++)ring+=`<circle cx="0" cy="-255" r="9" fill="#fff3d0" transform="rotate(${i*22.5})"/>`;
 return `<rect width="1200" height="560" fill="#a3202a"/>${dots}
<g transform="translate(820 280)"><g class="rays">${rays(48,240,640,10,"#f2c14e",.35)}</g>
<circle r="255" fill="#8c1a22" stroke="#f2c14e" stroke-width="4"/><circle r="232" fill="none" stroke="#f2c14e" stroke-width="2" stroke-dasharray="6 8" opacity=".8"/>${ring}${pet}
<circle r="72" fill="#f2c14e" stroke="#fff3d0" stroke-width="6"/><circle r="44" fill="#fff3d0" opacity=".7"/><circle r="20" fill="#b3262e"/></g>`},
suigetsu:()=>{let st="";for(let i=0;i<70;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*320)|0}" r="${(rnd()*1.8+.6).toFixed(1)}" fill="#fff" opacity="${(rnd()*.6+.3).toFixed(2)}"/>`;
 let rf="";for(let i=0;i<11;i++)rf+=`<ellipse cx="${860+(rnd()*16-8)|0}" cy="${384+i*15}" rx="${64-i*4+(rnd()*14|0)}" ry="3.2" fill="#f4f1e1" opacity="${(.85-i*.07).toFixed(2)}"/>`;
 let rip="";for(let i=0;i<40;i++){const x=rnd()*1200,y=375+rnd()*180;rip+=`<line x1="${x|0}" y1="${y|0}" x2="${(x+30+rnd()*60)|0}" y2="${y|0}" stroke="#cfe3ff" stroke-width="1.5" opacity=".18"/>`}
 return `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1a36"/><stop offset="1" stop-color="#2b5488"/></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16345c"/><stop offset="1" stop-color="#071226"/></linearGradient></defs>
<rect width="1200" height="560" fill="url(#sk)"/>${st}
<circle cx="860" cy="160" r="150" fill="#cfe3ff" opacity=".08"/><circle cx="860" cy="160" r="105" fill="#cfe3ff" opacity=".14"/><circle cx="860" cy="160" r="74" fill="#f4f1e1"/><circle cx="838" cy="146" r="14" fill="#e2dcc4" opacity=".7"/><circle cx="884" cy="178" r="9" fill="#e2dcc4" opacity=".6"/>
<rect y="368" width="1200" height="192" fill="url(#wt)"/>${rip}${rf}
<path d="M520 400 Q560 330 650 322 Q740 318 780 360 Q800 390 790 410 Z" fill="#0d1c33"/><path d="M560 350 Q640 330 720 338" stroke="#4a6f9e" stroke-width="3" fill="none" opacity=".6"/>
<path d="M0 560 L0 300 Q60 250 130 290 Q200 260 250 330 Q300 380 320 560Z" fill="#081429"/>
<path d="M1200 560 L1200 420 Q1120 380 1060 430 L1020 560Z" fill="#081429"/>`},
miroku:()=>{let cl="";const cloud=(x,y,s,o)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><ellipse rx="120" ry="34" fill="#fff"/><ellipse cx="-50" cy="-18" rx="60" ry="34" fill="#fff"/><ellipse cx="40" cy="-26" rx="70" ry="42" fill="#fff"/></g>`;
 [[120,470,1.3,.55],[420,520,1.6,.6],[1080,480,1.4,.55],[760,540,1.8,.7],[260,380,.8,.35],[1120,330,.7,.3]].forEach(a=>cl+=cloud(...a));
 let st="";for(let i=0;i<30;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*200)|0}" r="${(rnd()*1.5+.6).toFixed(1)}" fill="#fff" opacity=".7"/>`;
 let lo="";for(let i=-3;i<=3;i++)lo+=`<path d="M0 0 Q${-36} -70 0 -120 Q36 -70 0 0Z" transform="translate(${820+i*44} 470) rotate(${i*14})" fill="${Math.abs(i)%2?"#f6c1c8":"#fbd8dc"}" stroke="#fff" stroke-width="3"/>`;
 return `<defs><linearGradient id="dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d5aa8"/><stop offset=".55" stop-color="#c79ac0"/><stop offset="1" stop-color="#ffd6b0"/></linearGradient></defs>
<rect width="1200" height="560" fill="url(#dw)"/>${st}
<g transform="translate(820 250)"><g class="rays">${rays(24,170,560,16,"#fff3dc",.22)}</g><circle r="210" fill="#fff" opacity=".08"/><circle r="160" fill="#fff" opacity=".12"/><circle r="112" fill="#ffe9c9" opacity=".55"/><circle r="160" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/><circle r="200" fill="none" stroke="#fff" stroke-width="1.5" opacity=".35"/></g>
${lo}<ellipse cx="820" cy="478" rx="190" ry="16" fill="#e7a6b4"/>${cl}`},
fudo:()=>{let fl="";const layer=(n,r0,lmin,lmax,w,c,off)=>{let o="";for(let i=0;i<n;i++){const a=i*360/n+off,L=lmin+rnd()*(lmax-lmin);o+=`<path d="M${-w} 0 Q${-w*.7} ${-L*.55} ${(rnd()*20-10)|0} ${-L} Q${w*.7} ${-L*.55} ${w} 0Z" transform="rotate(${a.toFixed(1)}) translate(0 ${-r0})" fill="${c}"/>`}return o};
 fl=layer(26,120,170,260,46,"#9e130b",0)+layer(26,120,120,200,36,"#e0401a",7)+layer(26,120,70,140,24,"#ff9a1f",3)+layer(20,120,30,80,14,"#ffd36b",9);
 return `<rect width="1200" height="560" fill="#170b0b"/><circle cx="820" cy="260" r="330" fill="#3a0d08" opacity=".6"/>
<g transform="translate(820 260)">${fl}<circle r="125" fill="#2a0e0a"/><circle r="125" fill="none" stroke="#ff9a1f" stroke-width="3" opacity=".6"/></g>
<path d="M820 120 L834 150 L834 380 L806 380 L806 150Z" fill="#dfe6ee" stroke="#8a97a8" stroke-width="3"/><line x1="820" y1="140" x2="820" y2="376" stroke="#fff" stroke-width="3" opacity=".6"/>
<path d="M770 380 Q820 398 870 380 L866 396 Q820 412 774 396Z" fill="#f2c14e"/><rect x="811" y="398" width="18" height="70" rx="4" fill="#5a3a22"/><circle cx="820" cy="474" r="13" fill="#f2c14e"/>
<path d="M930 300 C1010 290 1020 380 960 400 C900 420 900 350 960 345 C1000 342 1010 380 985 392" fill="none" stroke="#d9b46a" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 10"/>
<path d="M560 560 L600 470 L680 450 L720 480 L800 455 L880 470 L960 450 L1040 480 L1090 560Z" fill="#3a2f2f"/><path d="M600 560 L660 500 L760 490 L860 505 L980 492 L1060 560Z" fill="#2a2222"/>
<path d="M0 560 L0 470 Q80 440 150 480 L200 560Z" fill="#2a2222"/>`},
ganesha:()=>{let g="";for(let k=0;k<3;k++){const y0=-10+k*34,sag=70+k*20;for(let i=0;i<=46;i++){const t=i/46,x=t*1200,y=y0+sag*Math.sin(Math.PI*t);g+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${12-k*2}" fill="${i%2?"#ffb300":"#ff7a00"}" stroke="#c45a00" stroke-width="1.5"/>`}}
 let md="";[[760,392],[810,396],[860,392],[785,356],[835,356],[810,320]].forEach(([x,y])=>md+=`<g transform="translate(${x} ${y})"><path d="M0 0 Q-28 -4 -24 -30 Q-12 -50 0 -64 Q12 -50 24 -30 Q28 -4 0 0Z" fill="#fff3d6" stroke="#e2b86a" stroke-width="3"/><path d="M-12 -6 Q-10 -36 0 -60 M12 -6 Q10 -36 0 -60" stroke="#e2b86a" stroke-width="2" fill="none"/></g>`);
 return `<defs><linearGradient id="gn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8124b"/><stop offset="1" stop-color="#f07b1d"/></linearGradient></defs><rect width="1200" height="560" fill="url(#gn)"/>
<g transform="translate(820 290)"><g class="rays">${rays(32,150,560,18,"#ffd27a",.3)}</g><circle r="200" fill="#ffcf6b" opacity=".22"/><circle r="140" fill="#ffe3a0" opacity=".35"/></g>
${g}${md}<path d="M680 400 Q820 500 960 400Z" fill="#c98a1a" stroke="#ffe09a" stroke-width="5"/><rect x="770" y="448" width="100" height="22" rx="6" fill="#a86f12"/>
<g transform="translate(1030 470)"><ellipse rx="44" ry="28" fill="#6b3e2e"/><circle cx="40" cy="-14" r="20" fill="#6b3e2e"/><circle cx="34" cy="-32" r="10" fill="#8a5644"/><circle cx="48" cy="-18" r="3" fill="#fff"/><path d="M-42 6 Q-80 10 -90 -16" stroke="#6b3e2e" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<path d="M0 560 L0 500 Q300 470 600 500 Q900 530 1200 490 L1200 560Z" fill="#7a0f36" opacity=".55"/>`},
michael:()=>{let wing="";for(let r=0;r<3;r++)for(let k=0;k<=10;k++){const th=150+k*9,L=300-Math.abs(k-4)*16-r*70,rad=th*Math.PI/180,cx=790+Math.cos(rad)*L/2,cy=250+Math.sin(rad)*L/2;wing+=`<ellipse cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="${(L/2).toFixed(0)}" ry="${18-r*4}" transform="rotate(${th} ${cx.toFixed(0)} ${cy.toFixed(0)})" fill="${r==2?"#fff":r==1?"#eef3ff":"#dbe6fb"}" stroke="#aac0ea" stroke-width="1.5"/>`}
 let beams="";for(let i=0;i<9;i++){const x=520+i*75;beams+=`<polygon points="820,-40 ${x-18},600 ${x+18},600" fill="#fff" opacity=".08"/>`}
 return `<defs><linearGradient id="mk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2a6b"/><stop offset=".6" stop-color="#4d7fd9"/><stop offset="1" stop-color="#dfe9ff"/></linearGradient></defs><rect width="1200" height="560" fill="url(#mk)"/>${beams}
<circle cx="820" cy="250" r="150" fill="#fff" opacity=".1"/><circle cx="820" cy="250" r="118" fill="none" stroke="#f2c14e" stroke-width="5" opacity=".8"/>
<g>${wing}</g><g transform="translate(1640 0) scale(-1 1)">${wing}</g>
<path d="M820 96 L836 130 L836 400 L804 400 L804 130Z" fill="#f1f5fb" stroke="#8fa3c7" stroke-width="3"/><line x1="820" y1="120" x2="820" y2="396" stroke="#fff" stroke-width="3"/>
<rect x="760" y="400" width="120" height="16" rx="8" fill="#f2c14e"/><rect x="812" y="416" width="16" height="62" rx="4" fill="#3d5a9e"/><circle cx="820" cy="486" r="13" fill="#f2c14e"/>
<g fill="#fff" opacity=".85"><ellipse cx="160" cy="520" rx="200" ry="50"/><ellipse cx="420" cy="545" rx="220" ry="45"/><ellipse cx="1080" cy="530" rx="220" ry="55"/><ellipse cx="820" cy="565" rx="260" ry="40"/></g>`},
seoritsu:()=>{let fall="";for(let i=0;i<22;i++){const x=760+i*6+(rnd()*4|0);fall+=`<line x1="${x}" y1="70" x2="${x+(rnd()*6-3|0)}" y2="400" stroke="#fff" stroke-width="${(rnd()*3+1).toFixed(1)}" opacity="${(rnd()*.5+.4).toFixed(2)}"/>`}
 let shide="";for(let i=0;i<4;i++){const x=780+i*28;shide+=`<path d="M${x} 74 h10 v12 h-8 v12 h10 v12 h-8" stroke="#fff" stroke-width="5" fill="none"/>`}
 let mist="";for(let i=0;i<9;i++)mist+=`<ellipse cx="${(700+rnd()*260)|0}" cy="${(400+rnd()*40)|0}" rx="${(60+rnd()*80)|0}" ry="${(14+rnd()*12)|0}" fill="#fff" opacity=".35"/>`;
 let rip="";for(let i=0;i<26;i++){const x=rnd()*1200,y=440+rnd()*110;rip+=`<path d="M${x|0} ${y|0} q20 -6 40 0" stroke="#e8fbff" stroke-width="2" fill="none" opacity=".45"/>`}
 return `<defs><linearGradient id="sv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeff2"/><stop offset="1" stop-color="#7cc9cf"/></linearGradient><linearGradient id="rv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb4c4"/><stop offset="1" stop-color="#11707f"/></linearGradient></defs>
<rect width="1200" height="560" fill="url(#sv)"/>
<path d="M0 300 Q200 160 380 240 Q520 120 680 200 L680 560 L0 560Z" fill="#5aa9a6" opacity=".55"/><path d="M1200 280 Q1080 150 980 220 L980 560 L1200 560Z" fill="#5aa9a6" opacity=".55"/>
<path d="M600 560 L620 60 L740 40 L760 420 Z" fill="#2f5d5a"/><path d="M920 560 L900 60 L1000 50 L1060 560Z" fill="#2f5d5a"/>
<rect x="756" y="60" width="148" height="350" fill="#bfeff5"/>${fall}
<path d="M740 66 Q830 86 920 66" stroke="#d9b46a" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M740 66 Q830 86 920 66" stroke="#a88438" stroke-width="3" fill="none" stroke-dasharray="10 8"/>${shide}
<path d="M0 560 L0 450 Q300 420 600 440 Q760 400 900 430 Q1060 420 1200 450 L1200 560Z" fill="url(#rv)"/>${rip}${mist}
<path d="M0 560 L0 380 Q90 360 160 400 Q230 380 260 430 L300 560Z" fill="#244a47"/><path d="M1200 560 L1200 470 Q1130 450 1080 480 L1040 560Z" fill="#244a47"/>`},
pleiades:()=>{let st="";for(let i=0;i<160;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*500)|0}" r="${(rnd()*1.6+.4).toFixed(1)}" fill="#fff" opacity="${(rnd()*.6+.25).toFixed(2)}"/>`;
 const P=[[0,0,11],[86,-16,8],[96,-44,6],[-62,34,8],[-118,-8,8],[-96,-74,7],[-28,-64,7]];
 let big="";P.forEach(([x,y,r])=>{const X=840+x*1.7,Y=240+y*1.7;big+=`<g transform="translate(${X.toFixed(0)} ${Y.toFixed(0)})"><circle r="${r*4}" fill="#9fc3ff" opacity=".18"/><circle r="${r*2}" fill="#cfe0ff" opacity=".35"/><path d="M0 ${-r*5} L${r*.35} 0 L0 ${r*5} L${-r*.35} 0Z M${-r*5} 0 L0 ${r*.35} L${r*5} 0 L0 ${-r*.35}Z" fill="#fff" opacity=".85"/><circle r="${r}" fill="#fff"/></g>`});
 return `<defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090826"/><stop offset="1" stop-color="#2a1f6b"/></linearGradient><filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter></defs>
<rect width="1200" height="560" fill="url(#ng)"/>${st}
<g filter="url(#bl)" opacity=".7"><ellipse cx="820" cy="230" rx="230" ry="120" fill="#3d6fd8"/><ellipse cx="900" cy="200" rx="140" ry="80" fill="#7aa4ff"/><ellipse cx="740" cy="290" rx="120" ry="60" fill="#6a4fd6"/></g>
${big}<path d="M0 560 L0 480 Q150 440 320 470 Q520 430 700 470 Q900 440 1060 470 Q1140 455 1200 470 L1200 560Z" fill="#06061a"/>`},
benzaiten:()=>{let rip="";for(let i=0;i<34;i++){const x=rnd()*1200,y=400+rnd()*150;rip+=`<path d="M${x|0} ${y|0} q22 -7 44 0" stroke="#e9fbff" stroke-width="2" fill="none" opacity=".5"/>`}
 let st="";for(let i=0;i<4;i++){const x=-21+i*14;st+=`<line x1="${x*.5}" y1="-196" x2="${x}" y2="96" stroke="#f6e7c8" stroke-width="2"/>`}
 let lo="";[[560,470],[1060,500],[400,520]].forEach(([x,y])=>{lo+=`<g transform="translate(${x} ${y})"><ellipse rx="46" ry="10" fill="#2f8a6e"/>${[-2,-1,0,1,2].map(i=>`<path d="M0 0 Q-14 -24 0 -46 Q14 -24 0 0Z" transform="translate(${i*9} -4) rotate(${i*16})" fill="${Math.abs(i)%2?"#f7b6cf":"#fdd7e6"}" stroke="#fff" stroke-width="1.5"/>`).join("")}</g>`});
 return `<defs><linearGradient id="bz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3b2cf"/><stop offset=".7" stop-color="#ffd9c2"/></linearGradient><linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb4c4"/><stop offset="1" stop-color="#1a6f86"/></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d0843a"/><stop offset="1" stop-color="#8a4314"/></linearGradient></defs>
<rect width="1200" height="560" fill="url(#bz)"/>
<path d="M120 380 Q200 300 300 330 Q360 310 400 380Z" fill="#3c7a5a"/><g transform="translate(250 330)"><rect x="-34" y="-6" width="68" height="8" fill="#d23a1c"/><rect x="-28" y="6" width="56" height="5" fill="#d23a1c"/><rect x="-24" y="0" width="7" height="50" fill="#d23a1c"/><rect x="17" y="0" width="7" height="50" fill="#d23a1c"/></g>
<rect y="380" width="1200" height="180" fill="url(#bw)"/>${rip}
<g transform="translate(820 240)"><g class="rays">${rays(28,150,520,14,"#fff",.25)}</g><circle r="190" fill="#fff" opacity=".18"/><circle r="150" fill="none" stroke="#f2c14e" stroke-width="5"/></g>
<g transform="translate(830 290) scale(.82) rotate(-22)"><rect x="-10" y="-200" width="20" height="115" fill="#6b3410"/><g transform="translate(0 -200) rotate(-35)"><rect x="-9" y="-56" width="18" height="58" rx="4" fill="#5a2a0c"/>${[-46,-34,-22,-10].map(y=>`<rect x="-20" y="${y}" width="40" height="5" rx="2" fill="#f2c14e"/>`).join("")}</g>
<path d="M0 120 C-96 120 -114 16 -72 -42 C-50 -72 -22 -92 0 -92 C22 -92 50 -72 72 -42 C114 16 96 120 0 120Z" fill="url(#wd)" stroke="#5a2a0c" stroke-width="4"/><rect x="-62" y="38" width="124" height="28" fill="#3a1d0a"/><ellipse cx="-34" cy="-18" rx="7" ry="3" fill="#3a1d0a"/><ellipse cx="34" cy="-18" rx="7" ry="3" fill="#3a1d0a"/>${st}</g>
<path d="M700 470 C700 430 760 420 800 440 C850 465 900 450 920 420" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="924" cy="414" r="15" fill="#fff"/><circle cx="930" cy="410" r="3" fill="#d23a1c"/>
${lo}`},
parvati:()=>{let st="";for(let i=0;i<40;i++)st+=`<circle cx="${(rnd()*1200)|0}" cy="${(rnd()*180)|0}" r="${(rnd()*1.4+.5).toFixed(1)}" fill="#fff" opacity="${(rnd()*.5+.3).toFixed(2)}"/>`;
 const mt=(pts,c)=>`<path d="M${pts}Z" fill="${c}"/>`;
 let lo="";[[600,500],[1080,520],[340,530]].forEach(([x,y])=>{lo+=`<g transform="translate(${x} ${y})"><ellipse rx="52" ry="11" fill="#3c6e5a"/>${[-2,-1,0,1,2].map(i=>`<path d="M0 0 Q-15 -26 0 -50 Q15 -26 0 0Z" transform="translate(${i*10} -4) rotate(${i*16})" fill="${Math.abs(i)%2?"#e48ab8":"#f6c3dc"}" stroke="#fff" stroke-width="1.5"/>`).join("")}</g>`});
 return `<defs><linearGradient id="pv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1a5a"/><stop offset=".55" stop-color="#b0507e"/><stop offset="1" stop-color="#f3b27a"/></linearGradient><linearGradient id="sn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e2c7e6"/></linearGradient></defs>
<rect width="1200" height="560" fill="url(#pv)"/>${st}
<path d="M640 110 A70 70 0 1 0 700 220 A56 56 0 1 1 640 110Z" fill="#fff6dc"/>
${mt("0 420 L140 280 L230 360 L360 230 L470 350 L560 300 L680 450 L700 560 L0 560","#6a3b7a")}
${mt("1200 420 L1100 300 L1020 360 L960 320 L900 420 L900 560 L1200 560","#6a3b7a")}
<path d="M580 530 L820 150 L1060 530Z" fill="#7d4a8e"/><path d="M820 150 L1060 530 L880 530Z" fill="#5e2f70"/>
<path d="M820 150 L770 240 L790 236 L800 260 L820 238 L840 262 L852 236 L872 244Z" fill="url(#sn)"/>
<path d="M360 230 L330 268 L350 266 L362 284 L378 262 L392 270Z" fill="#fff" opacity=".9"/><path d="M140 280 L118 306 L138 304 L150 318 L162 300Z" fill="#fff" opacity=".85"/>
<g transform="translate(820 250)"><circle r="230" fill="#fff" opacity=".06"/></g>
<path d="M0 560 L0 470 Q300 450 600 480 Q900 500 1200 470 L1200 560Z" fill="#2c4f6a"/><path d="M0 500 Q600 520 1200 500" stroke="#ffd9e8" stroke-width="2" fill="none" opacity=".35"/>
${lo}`},
tuningfork:()=>kz("tuningfork","#06101a","#1e3a4a","#cfe8f4","叉"),
overtone:()=>kz("overtone","#080a1a","#2a2e5a","#c8ccff","倍"),
singingbowl:()=>kz("singingbowl","#120c04","#4a3a1a","#f4d890","鉢"),
kane:()=>kz("kane","#0c0a06","#3a3222","#e8d8b0","鐘"),
solfeggio:()=>kz("solfeggio","#0e0614","#3e2456","#e8c8f8","律"),
schumann:()=>kz("schumann","#020a14","#123a5a","#a8dcf0","響"),
muladhara:()=>kz("muladhara","#140404","#4a1414","#ffb0a0","地"),
svadhisthana:()=>kz("svadhisthana","#140a02","#4a2a10","#ffc890","水"),
manipura:()=>kz("manipura","#141002","#4a3e10","#fff0a0","火"),
anahata:()=>kz("anahata","#04120a","#14402a","#b8f0c8","風"),
vishuddha:()=>kz("vishuddha","#020a16","#123056","#b0d8ff","空"),
ajna:()=>kz("ajna","#06061a","#22225a","#c8c8ff","眼"),
sahasrara:()=>kz("sahasrara","#0e0616","#3a1e56","#f0d8ff","千"),
ki:()=>kz("ki","#06100d","#163a30","#bfe2d8","気"),
prana:()=>kz("prana","#050f11","#14353d","#bddde4","息"),
mana:()=>kz("mana","#0e0911","#311f3d","#d9c8e4","威"),
aura:()=>kz("aura","#140f06","#463516","#edddbf","輝"),
floweroflife:()=>kz("floweroflife","#140f06","#463516","#edddbf","花"),
seedoflife:()=>kz("seedoflife","#111006","#3d3816","#e4dfbf","種"),
vesicapiscis:()=>kz("vesicapiscis","#050d11","#14303d","#bdd8e4","魚"),
metatroncube:()=>kz("metatroncube","#0a0c14","#252a48","#cdd2ef","立"),
platonicsolids:()=>kz("platonicsolids","#070d14","#193048","#c2d8ef","体"),
goldenratio:()=>kz("goldenratio","#140f00","#463500","#edddaa","黄"),
treeoflife:()=>kz("treeoflife","#060f09","#16361f","#bfddc8","樹"),
sriyantra:()=>kz("sriyantra","#14080c","#481c2a","#efc4d2","陣"),
pentagram:()=>kz("pentagram","#050a15","#14254b","#bdcdf2","星"),
hexagram:()=>kz("hexagram","#050d14","#143048","#bdd8ef","六"),
taijitu:()=>kz("taijitu","#040404","#0e0e0e","#b8b8b8","陰"),
manji:()=>kz("manji","#140c02","#462a09","#ecd2b2","卍"),
ouroboros:()=>kz("ouroboros","#060e09","#16321f","#bfd9c8","環"),
fruitoflife:()=>kz("fruitoflife","#120f05","#403812","#ebe0b0","実"),
eggoflife:()=>kz("eggoflife","#110f08","#3e3a1c","#e8e2c0","卵"),
merkaba:()=>kz("merkaba","#050a14","#142a4b","#bdd2f2","車"),
torus:()=>kz("torus","#040f0e","#123a35","#b8e0da","環"),
yatanokagami:()=>kz("yatanokagami","#131414","#434648","#eaecef","鏡"),
yasakani:()=>kz("yasakani","#060f0a","#163625","#bfddcd","玉"),
kusanagi:()=>kz("kusanagi","#0c0d10","#2a3038","#d2d8df","剣"),
shimenawa:()=>kz("shimenawa","#14110b","#463d27","#ece4cf","縄"),
gohei:()=>kz("gohei","#171614","#514e46","#f7f4ec","幣"),
vajra:()=>kz("vajra","#140f06","#463516","#edddbf","杵"),
kongorei_hogu:()=>kz("kongorei_hogu","#141109","#483d21","#efe4ca","鈴"),
juzu:()=>kz("juzu","#0d0905","#301f14","#d8c8bd","珠"),
shakujo:()=>kz("shakujo","#0c0c0a","#2a2a25","#d2d2cd","杖"),
horin:()=>kz("horin","#140f00","#463500","#edddaa","輪"),
manekineko:()=>kz("manekineko","#171614","#514e48","#f7f4ef","招"),
darumadoll:()=>kz("darumadoll","#140505","#461414","#ecbdbd","達"),
kumade:()=>kz("kumade","#140f00","#463500","#edddaa","熊"),
hamaya:()=>kz("hamaya","#150505","#491414","#f0bdbd","矢"),
takarabune:()=>kz("takarabune","#140f00","#463500","#edddaa","船"),
uchidenokozuchi:()=>kz("uchidenokozuchi","#140c02","#462a09","#ecd2b2","槌"),
ema:()=>kz("ema","#100c07","#3a2a19","#e2d2c2","馬"),
fourleafclover:()=>kz("fourleafclover","#060f05","#163614","#bfddbd","葉"),
horseshoe:()=>kz("horseshoe","#0c0c0c","#2a2a2a","#d2d2d2","蹄"),
nazar:()=>kz("nazar","#040b15","#10264a","#b9cff1","目"),
hamsa:()=>kz("hamsa","#050d11","#14303d","#bdd8e4","手"),
airavata:()=>kz("airavata","#0c0a08","#3a2c1c","#f8ecd8","象"),
mushika:()=>kz("mushika","#0c0a08","#3a2c1c","#f8ecd8","鼠"),
anunnaki_myth:()=>kz("anunnaki_myth","#0c0a08","#3a2c1c","#f8ecd8","神"),
flatwoods:()=>kz("flatwoods","#020a0e","#1f3a44","#d8f0ff","灯"),
kellyhopkinsville:()=>kz("kellyhopkinsville","#020a0e","#1f3a44","#d8f0ff","耳"),
suiren:()=>kz("suiren","#0c0a08","#3a2028","#fbe8ee","睡"),
andromeda_con:()=>zd("andromeda_con","姫"),
aquila_con:()=>zd("aquila_con","鷲"),
ara_con:()=>zd("ara_con","壇"),
auriga_con:()=>zd("auriga_con","御"),
bootes_con:()=>zd("bootes_con","牧"),
canismajor_con:()=>zd("canismajor_con","犬"),
canisminor_con:()=>zd("canisminor_con","仔"),
cassiopeia_con:()=>zd("cassiopeia_con","后"),
centaurus_con:()=>zd("centaurus_con","賢"),
cepheus_con:()=>zd("cepheus_con","王"),
cetus_con:()=>zd("cetus_con","鯨"),
coronaaustralis_con:()=>zd("coronaaustralis_con","冠"),
coronaborealis_con:()=>zd("coronaborealis_con","冠"),
corvus_con:()=>zd("corvus_con","烏"),
crater_con:()=>zd("crater_con","杯"),
cygnus_con:()=>zd("cygnus_con","鵠"),
delphinus_con:()=>zd("delphinus_con","海"),
draco_con:()=>zd("draco_con","竜"),
equuleus_con:()=>zd("equuleus_con","駒"),
eridanus_con:()=>zd("eridanus_con","川"),
hercules_con:()=>zd("hercules_con","雄"),
hydra_con:()=>zd("hydra_con","蛇"),
lepus_con:()=>zd("lepus_con","兎"),
lupus_con:()=>zd("lupus_con","狼"),
lyra_con:()=>zd("lyra_con","琴"),
ophiuchus_con:()=>zd("ophiuchus_con","医"),
orion_con:()=>zd("orion_con","狩"),
pegasus_con:()=>zd("pegasus_con","馬"),
perseus_con:()=>zd("perseus_con","勇"),
piscisaustrinus_con:()=>zd("piscisaustrinus_con","魚"),
sagitta_con:()=>zd("sagitta_con","矢"),
serpens_con:()=>zd("serpens_con","蛇"),
triangulum_con:()=>zd("triangulum_con","三"),
ursamajor_con:()=>zd("ursamajor_con","熊"),
ursaminor_con:()=>zd("ursaminor_con","極"),
carina_con:()=>zd("carina_con","竜"),
puppis_con:()=>zd("puppis_con","船"),
vela_con:()=>zd("vela_con","帆"),
comaberenices_con:()=>zd("comaberenices_con","髪"),
crux_con:()=>zd("crux_con","十"),
apus_con:()=>zd("apus_con","鳥"),
chamaeleon_con:()=>zd("chamaeleon_con","変"),
dorado_con:()=>zd("dorado_con","鰭"),
grus_con:()=>zd("grus_con","鶴"),
hydrus_con:()=>zd("hydrus_con","蛇"),
indus_con:()=>zd("indus_con","矢"),
musca_con:()=>zd("musca_con","蝿"),
pavo_con:()=>zd("pavo_con","孔"),
phoenix_con:()=>zd("phoenix_con","鳳"),
triangulumaustrale_con:()=>zd("triangulumaustrale_con","角"),
tucana_con:()=>zd("tucana_con","嘴"),
volans_con:()=>zd("volans_con","翔"),
canesvenatici_con:()=>zd("canesvenatici_con","猟"),
lacerta_con:()=>zd("lacerta_con","蜥"),
leominor_con:()=>zd("leominor_con","獅"),
lynx_con:()=>zd("lynx_con","猫"),
scutum_con:()=>zd("scutum_con","盾"),
sextans_con:()=>zd("sextans_con","測"),
vulpecula_con:()=>zd("vulpecula_con","狐"),
antlia_con:()=>zd("antlia_con","圧"),
caelum_con:()=>zd("caelum_con","彫"),
circinus_con:()=>zd("circinus_con","円"),
fornax_con:()=>zd("fornax_con","炉"),
horologium_con:()=>zd("horologium_con","時"),
mensa_con:()=>zd("mensa_con","卓"),
microscopium_con:()=>zd("microscopium_con","微"),
norma_con:()=>zd("norma_con","矩"),
octans_con:()=>zd("octans_con","南"),
pictor_con:()=>zd("pictor_con","画"),
pyxis_con:()=>zd("pyxis_con","針"),
reticulum_con:()=>zd("reticulum_con","網"),
sculptor_con:()=>zd("sculptor_con","彫"),
telescopium_con:()=>zd("telescopium_con","望"),
camelopardalis_con:()=>zd("camelopardalis_con","麟"),
monoceros_con:()=>zd("monoceros_con","角"),
columba_con:()=>zd("columba_con","鳩"),
phobos_moon:()=>zd("phobos_moon","恐"),
deimos_moon:()=>zd("deimos_moon","怯"),
io_moon:()=>zd("io_moon","火"),
europa_moon:()=>zd("europa_moon","氷"),
ganymede_moon:()=>zd("ganymede_moon","大"),
callisto_moon:()=>zd("callisto_moon","傷"),
amalthea_moon:()=>zd("amalthea_moon","赤"),
himalia_moon:()=>zd("himalia_moon","粉"),
elara_moon:()=>zd("elara_moon","群"),
pasiphae_moon:()=>zd("pasiphae_moon","逆"),
sinope_moon:()=>zd("sinope_moon","拒"),
lysithea_moon:()=>zd("lysithea_moon","糸"),
carme_moon:()=>zd("carme_moon","群"),
ananke_moon:()=>zd("ananke_moon","必"),
leda_moon:()=>zd("leda_moon","白"),
thebe_moon:()=>zd("thebe_moon","輪"),
adrastea_moon:()=>zd("adrastea_moon","速"),
metis_moon:()=>zd("metis_moon","知"),
callirrhoe_moon:()=>zd("callirrhoe_moon","流"),
themisto_moon:()=>zd("themisto_moon","失"),
mimas_moon:()=>zd("mimas_moon","眼"),
enceladus_moon:()=>zd("enceladus_moon","泉"),
tethys_moon:()=>zd("tethys_moon","海"),
dione_moon:()=>zd("dione_moon","氷"),
rhea_moon:()=>zd("rhea_moon","母"),
titan_moon:()=>zd("titan_moon","霧"),
hyperion_moon:()=>zd("hyperion_moon","海"),
iapetus_moon:()=>zd("iapetus_moon","陰"),
phoebe_moon:()=>zd("phoebe_moon","逆"),
janus_moon:()=>zd("janus_moon","双"),
epimetheus_moon:()=>zd("epimetheus_moon","後"),
helene_moon:()=>zd("helene_moon","美"),
telesto_moon:()=>zd("telesto_moon","極"),
calypso_moon:()=>zd("calypso_moon","隠"),
atlas_moon:()=>zd("atlas_moon","皿"),
prometheus_moon:()=>zd("prometheus_moon","羊"),
miranda_moon:()=>zd("miranda_moon","崖"),
ariel_moon:()=>zd("ariel_moon","光"),
umbriel_moon:()=>zd("umbriel_moon","陰"),
titania_moon:()=>zd("titania_moon","妃"),
oberon_moon:()=>zd("oberon_moon","王"),
charon_moon:()=>zd("charon_moon","渡"),
nix_moon:()=>zd("nix_moon","夜"),
hydra_moon:()=>zd("hydra_moon","蛇"),
kerberos_moon:()=>zd("kerberos_moon","犬"),
styx_moon:()=>zd("styx_moon","川"),
haumea:()=>zd("haumea","卵"),
makemake:()=>zd("makemake","鳥"),
dysnomia_moon:()=>zd("dysnomia_moon","乱"),
hiiaka_moon:()=>zd("hiiaka_moon","踊"),
namaka_moon:()=>zd("namaka_moon","波"),
sengen:()=>kz("sengen","#0c0a08","#3a2c1c","#f8ecd8","富"),
sol_norse:()=>kz("sol_norse","#0c0a08","#3a2c1c","#f8ecd8","陽"),
mani_norse:()=>kz("mani_norse","#0c0a08","#3a2c1c","#f8ecd8","月"),
nanna_norse:()=>kz("nanna_norse","#0c0a08","#3a2c1c","#f8ecd8","偲"),
leto:()=>kz("leto","#0c0a08","#3a2c1c","#f8ecd8","母"),
asteria:()=>kz("asteria","#0c0a08","#3a2c1c","#f8ecd8","星"),
tethys:()=>kz("tethys","#0c0a08","#3a2c1c","#f8ecd8","潮"),
nereus:()=>kz("nereus","#0c0a08","#3a2c1c","#f8ecd8","翁"),
doris:()=>kz("doris","#0c0a08","#3a2c1c","#f8ecd8","恵"),
eurynome:()=>kz("eurynome","#0c0a08","#3a2c1c","#f8ecd8","美"),
erebus:()=>kz("erebus","#0c0a08","#3a2c1c","#f8ecd8","闇"),
menoetius:()=>kz("menoetius","#0c0a08","#3a2c1c","#f8ecd8","傲"),
chiron:()=>kz("chiron","#0c0a08","#3a2c1c","#f8ecd8","師"),
mut:()=>kz("mut","#0c0a08","#3a2c1c","#f8ecd8","母"),
sita:()=>kz("sita","#040e08","#1a4a2a","#c8f0d8","貞"),
lakshmana:()=>kz("lakshmana","#040e08","#1a4a2a","#c8f0d8","従"),
daitya:()=>kz("daitya","#0c0a08","#3a2c1c","#f8ecd8","阿"),
vellamo:()=>kz("vellamo","#0c0a08","#3a2c1c","#f8ecd8","波"),
mictecacihuatl:()=>kz("mictecacihuatl","#0c0a08","#3a2c1c","#f8ecd8","骨"),
habaek:()=>kz("habaek","#0c0a08","#3a2c1c","#f8ecd8","河"),
jumong:()=>kz("jumong","#0c0a08","#3a2c1c","#f8ecd8","弓"),
jiangyuan:()=>kz("jiangyuan","#0c0a08","#3a2c1c","#f8ecd8","足"),
mahapanthaka:()=>kz("mahapanthaka","#0c0a06","#3a2a18","#f8ecd0","兄"),
yuima:()=>kz("yuima","#0c0a06","#3a2a18","#f8ecd0","黙"),
n60:()=>kz("n60","#05050a","#2a2a3a","#e8e0c8","60"),
naga:()=>kz("naga","#040e08","#1a4a2a","#c8f0d8","蛇"),
gandharva:()=>kz("gandharva","#040e08","#1a4a2a","#c8f0d8","楽"),
apsaras:()=>kz("apsaras","#040e08","#1a4a2a","#c8f0d8","舞"),
rahu:()=>kz("rahu","#040e08","#1a4a2a","#c8f0d8","蝕"),
ketu:()=>kz("ketu","#040e08","#1a4a2a","#c8f0d8","彗"),
rudra:()=>kz("rudra","#040e08","#1a4a2a","#c8f0d8","嵐"),
mitra:()=>kz("mitra","#040e08","#1a4a2a","#c8f0d8","契"),
prithvi:()=>kz("prithvi","#040e08","#1a4a2a","#c8f0d8","地"),
shani:()=>kz("shani","#040e08","#1a4a2a","#c8f0d8","土"),
brihaspati:()=>kz("brihaspati","#040e08","#1a4a2a","#c8f0d8","木"),
shukra:()=>kz("shukra","#040e08","#1a4a2a","#c8f0d8","金"),
budha:()=>kz("budha","#040e08","#1a4a2a","#c8f0d8","水"),
mangala:()=>kz("mangala","#040e08","#1a4a2a","#c8f0d8","火"),
matsya:()=>kz("matsya","#040e08","#1a4a2a","#c8f0d8","魚"),
kurma:()=>kz("kurma","#040e08","#1a4a2a","#c8f0d8","亀"),
varaha:()=>kz("varaha","#040e08","#1a4a2a","#c8f0d8","猪"),
balarama:()=>kz("balarama","#040e08","#1a4a2a","#c8f0d8","鋤"),
nataraja:()=>kz("nataraja","#040e08","#1a4a2a","#c8f0d8","踊"),
kashyapa:()=>kz("kashyapa","#040e08","#1a4a2a","#c8f0d8","祖"),
bhairava:()=>kz("bhairava","#040e08","#1a4a2a","#c8f0d8","怖"),
ayyappan:()=>kz("ayyappan","#040e08","#1a4a2a","#c8f0d8","誓"),
jagannath:()=>kz("jagannath","#040e08","#1a4a2a","#c8f0d8","車"),
meenakshi:()=>kz("meenakshi","#040e08","#1a4a2a","#c8f0d8","魚"),
pontus:()=>kz("pontus","#0c0a08","#3a2c1c","#f8ecd8","海"),
tartarus:()=>kz("tartarus","#0c0a08","#3a2c1c","#f8ecd8","淵"),
hemera:()=>kz("hemera","#0c0a08","#3a2c1c","#f8ecd8","昼"),
aether:()=>kz("aether","#0c0a08","#3a2c1c","#f8ecd8","澄"),
boreas:()=>kz("boreas","#0c0a08","#3a2c1c","#f8ecd8","北"),
zephyrus:()=>kz("zephyrus","#0c0a08","#3a2c1c","#f8ecd8","西"),
notus:()=>kz("notus","#0c0a08","#3a2c1c","#f8ecd8","南"),
eurus:()=>kz("eurus","#0c0a08","#3a2c1c","#f8ecd8","東"),
typhon:()=>kz("typhon","#0c0a08","#3a2c1c","#f8ecd8","嵐"),
echidna:()=>kz("echidna","#0c0a08","#3a2c1c","#f8ecd8","母"),
harmonia:()=>kz("harmonia","#0c0a08","#3a2c1c","#f8ecd8","和"),
kratos:()=>kz("kratos","#0c0a08","#3a2c1c","#f8ecd8","力"),
bia:()=>kz("bia","#0c0a08","#3a2c1c","#f8ecd8","剛"),
zelos:()=>kz("zelos","#0c0a08","#3a2c1c","#f8ecd8","競"),
horae:()=>kz("horae","#0c0a08","#3a2c1c","#f8ecd8","季"),
pandora:()=>kz("pandora","#0c0a08","#3a2c1c","#f8ecd8","箱"),
perses:()=>kz("perses","#0c0a08","#3a2c1c","#f8ecd8","破"),
crius:()=>kz("crius","#0c0a08","#3a2c1c","#f8ecd8","羊"),
clymene:()=>kz("clymene","#0c0a08","#3a2c1c","#f8ecd8","名"),
astraeus:()=>kz("astraeus","#0c0a08","#3a2c1c","#f8ecd8","星"),
scylla:()=>kz("scylla","#0c0a08","#3a2c1c","#f8ecd8","渦"),
charybdis:()=>kz("charybdis","#0c0a08","#3a2c1c","#f8ecd8","渦"),
ladon:()=>kz("ladon","#0c0a08","#3a2c1c","#f8ecd8","守"),
graeae:()=>kz("graeae","#0c0a08","#3a2c1c","#f8ecd8","眼"),
panacea:()=>kz("panacea","#0c0a08","#3a2c1c","#f8ecd8","薬"),
iaso:()=>kz("iaso","#0c0a08","#3a2c1c","#f8ecd8","癒"),
calliope:()=>kz("calliope","#0c0a08","#3a2c1c","#f8ecd8","叙"),
clio:()=>kz("clio","#0c0a08","#3a2c1c","#f8ecd8","史"),
euterpe:()=>kz("euterpe","#0c0a08","#3a2c1c","#f8ecd8","笛"),
thalia_muse:()=>kz("thalia_muse","#0c0a08","#3a2c1c","#f8ecd8","喜"),
melpomene:()=>kz("melpomene","#0c0a08","#3a2c1c","#f8ecd8","悲"),
terpsichore:()=>kz("terpsichore","#0c0a08","#3a2c1c","#f8ecd8","舞"),
erato:()=>kz("erato","#0c0a08","#3a2c1c","#f8ecd8","恋"),
polyhymnia:()=>kz("polyhymnia","#0c0a08","#3a2c1c","#f8ecd8","讃"),
urania:()=>kz("urania","#0c0a08","#3a2c1c","#f8ecd8","天"),
hodr:()=>kz("hodr","#0c0a08","#3a2c1c","#f8ecd8","盲"),
yggdrasil:()=>kz("yggdrasil","#0c0a08","#3a2c1c","#f8ecd8","樹"),
mjolnir:()=>kz("mjolnir","#0c0a08","#3a2c1c","#f8ecd8","槌"),
audumbla:()=>kz("audumbla","#0c0a08","#3a2c1c","#f8ecd8","乳"),
buri:()=>kz("buri","#0c0a08","#3a2c1c","#f8ecd8","祖"),
borr:()=>kz("borr","#0c0a08","#3a2c1c","#f8ecd8","父"),
bestla:()=>kz("bestla","#0c0a08","#3a2c1c","#f8ecd8","母"),
vili:()=>kz("vili","#0c0a08","#3a2c1c","#f8ecd8","意"),
ve:()=>kz("ve","#0c0a08","#3a2c1c","#f8ecd8","聖"),
geri:()=>kz("geri","#0a0c08","#2c3a1c","#f0f4d8","貪"),
freki:()=>kz("freki","#0a0c08","#2c3a1c","#f0f4d8","食"),
tanngrisnir:()=>kz("tanngrisnir","#0a0c08","#2c3a1c","#f0f4d8","山"),
tanngnjostr:()=>kz("tanngnjostr","#0a0c08","#2c3a1c","#f0f4d8","羊"),
ratatoskr:()=>kz("ratatoskr","#0c0a08","#3a2c1c","#f8ecd8","栗"),
thrym:()=>kz("thrym","#0c0a08","#3a2c1c","#f8ecd8","盗"),
thiazi:()=>kz("thiazi","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
hymir:()=>kz("hymir","#0c0a08","#3a2c1c","#f8ecd8","釣"),
snotra:()=>kz("snotra","#0c0a08","#3a2c1c","#f8ecd8","賢"),
saga:()=>kz("saga","#0c0a08","#3a2c1c","#f8ecd8","語"),
hlin:()=>kz("hlin","#0c0a08","#3a2c1c","#f8ecd8","護"),
lofn:()=>kz("lofn","#0c0a08","#3a2c1c","#f8ecd8","許"),
var:()=>kz("var","#0c0a08","#3a2c1c","#f8ecd8","誓"),
vor:()=>kz("vor","#0c0a08","#3a2c1c","#f8ecd8","知"),
syn:()=>kz("syn","#0c0a08","#3a2c1c","#f8ecd8","拒"),
hermod:()=>kz("hermod","#0c0a08","#3a2c1c","#f8ecd8","勇"),
seshat:()=>kz("seshat","#0c0a08","#3a2c1c","#f8ecd8","書"),
heqet:()=>kz("heqet","#0c0a08","#3a2c1c","#f8ecd8","蛙"),
bennu:()=>kz("bennu","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
apis:()=>kz("apis","#0a0c08","#2c3a1c","#f0f4d8","牛"),
sonsofhorus:()=>kz("sonsofhorus","#0c0a08","#3a2c1c","#f8ecd8","壺"),
min:()=>kz("min","#0c0a08","#3a2c1c","#f8ecd8","豊"),
meskhenet:()=>kz("meskhenet","#0c0a08","#3a2c1c","#f8ecd8","誕"),
renenutet:()=>kz("renenutet","#0c0a08","#3a2c1c","#f8ecd8","穂"),
wepwawet:()=>kz("wepwawet","#0c0a08","#3a2c1c","#f8ecd8","道"),
satet:()=>kz("satet","#0c0a08","#3a2c1c","#f8ecd8","流"),
nefertum:()=>kz("nefertum","#0c0a08","#3a2c1c","#f8ecd8","蓮"),
heh:()=>kz("heh","#0c0a08","#3a2c1c","#f8ecd8","永"),
imhotep:()=>kz("imhotep","#0c0a08","#3a2c1c","#f8ecd8","医"),
lamassu:()=>kz("lamassu","#0c0a08","#3a2c1c","#f8ecd8","門"),
anzu:()=>kz("anzu","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
humbaba:()=>kz("humbaba","#0c0a08","#3a2c1c","#f8ecd8","杉"),
mushussu:()=>kz("mushussu","#0c0a08","#3a2c1c","#f8ecd8","竜"),
lamia:()=>kz("lamia","#060406","#2a1a2a","#e8d0e8","蛇"),
manticore:()=>kz("manticore","#0c0a08","#3a2c1c","#f8ecd8","獅"),
carbuncle:()=>kz("carbuncle","#0c0a08","#3a2c1c","#f8ecd8","紅"),
peryton:()=>kz("peryton","#0c0a08","#3a2c1c","#f8ecd8","影"),
jerseydevil:()=>kz("jerseydevil","#060a0a","#1a2a2a","#e0ece8","翼"),
juo:()=>kz("juo","#0c0a06","#3a2a18","#f8ecd0","裁"),
shinkoo:()=>kz("shinkoo","#0c0a06","#3a2a18","#f8ecd0","秦"),
shokoo:()=>kz("shokoo","#0c0a06","#3a2a18","#f8ecd0","初"),
soteio:()=>kz("soteio","#0c0a06","#3a2a18","#f8ecd0","宋"),
gokano:()=>kz("gokano","#0c0a06","#3a2a18","#f8ecd0","五"),
henjoo:()=>kz("henjoo","#0c0a06","#3a2a18","#f8ecd0","変"),
taizano:()=>kz("taizano","#0c0a06","#3a2a18","#f8ecd0","泰"),
byodoo:()=>kz("byodoo","#0c0a06","#3a2a18","#f8ecd0","平"),
toshio:()=>kz("toshio","#0c0a06","#3a2a18","#f8ecd0","都"),
godotenrino:()=>kz("godotenrino","#0c0a06","#3a2a18","#f8ecd0","五"),
ken_eo:()=>kz("ken_eo","#0c0a06","#3a2a18","#f8ecd0","衣"),
kurikara:()=>kz("kurikara","#0c0a06","#3a2a18","#f8ecd0","剣"),
gigeiten:()=>kz("gigeiten","#0c0a06","#3a2a18","#f8ecd0","芸"),
kinshi:()=>kz("kinshi","#0c0a08","#3a2c1c","#f8ecd8","鵄"),
amenohiboko:()=>kz("amenohiboko","#0c0a08","#3a2c1c","#f8ecd8","矛"),
sokotsutsunoo:()=>kz("sokotsutsunoo","#0c0a08","#3a2c1c","#f8ecd8","底"),
nakatsutsunoo:()=>kz("nakatsutsunoo","#0c0a08","#3a2c1c","#f8ecd8","中"),
uwatsutsunoo:()=>kz("uwatsutsunoo","#0c0a08","#3a2c1c","#f8ecd8","表"),
umashimaji:()=>kz("umashimaji","#0c0a08","#3a2c1c","#f8ecd8","麻"),
shiinetsuhiko:()=>kz("shiinetsuhiko","#0c0a08","#3a2c1c","#f8ecd8","導"),
nakime:()=>kz("nakime","#0c0a08","#3a2c1c","#f8ecd8","雉"),
izunome:()=>kz("izunome","#0c0a08","#3a2c1c","#f8ecd8","清"),
n10:()=>kz("n10","#05050a","#2a2a3a","#e8e0c8","10"),
n14:()=>kz("n14","#05050a","#2a2a3a","#e8e0c8","14"),
n15:()=>kz("n15","#05050a","#2a2a3a","#e8e0c8","15"),
n16:()=>kz("n16","#05050a","#2a2a3a","#e8e0c8","16"),
n17:()=>kz("n17","#05050a","#2a2a3a","#e8e0c8","17"),
n18:()=>kz("n18","#05050a","#2a2a3a","#e8e0c8","18"),
n19:()=>kz("n19","#05050a","#2a2a3a","#e8e0c8","19"),
n20:()=>kz("n20","#05050a","#2a2a3a","#e8e0c8","20"),
alexandrite:()=>kz("alexandrite","#0a0a0e","#2a2a3a","#f0f0ff","変"),
ametrine:()=>kz("ametrine","#0a0a0e","#2a2a3a","#f0f0ff","二"),
kunzite:()=>kz("kunzite","#0a0a0e","#2a2a3a","#f0f0ff","愛"),
morganite:()=>kz("morganite","#0a0a0e","#2a2a3a","#f0f0ff","桃"),
sunstone:()=>kz("sunstone","#0a0a0e","#2a2a3a","#f0f0ff","陽"),
kingyoso:()=>kz("kingyoso","#0c0a08","#3a2028","#fbe8ee","金"),
kinsenka:()=>kz("kinsenka","#0c0a08","#3a2028","#fbe8ee","金"),
hyakunichiso:()=>kz("hyakunichiso","#0c0a08","#3a2028","#fbe8ee","百"),
sennichiko:()=>kz("sennichiko","#0c0a08","#3a2028","#fbe8ee","千"),
yagurumagiku:()=>kz("yagurumagiku","#0c0a08","#3a2028","#fbe8ee","矢"),
kujakuso:()=>kz("kujakuso","#0c0a08","#3a2028","#fbe8ee","孔"),
yukiyanagi:()=>kz("yukiyanagi","#0c0a08","#3a2028","#fbe8ee","雪"),
rengyo:()=>kz("rengyo","#0c0a08","#3a2028","#fbe8ee","連"),
mukuge:()=>kz("mukuge","#0c0a08","#3a2028","#fbe8ee","木"),
fuyo:()=>kz("fuyo","#0c0a08","#3a2028","#fbe8ee","芙"),
suifuyo:()=>kz("suifuyo","#0c0a08","#3a2028","#fbe8ee","酔"),
nemunoki:()=>kz("nemunoki","#0c0a08","#3a2028","#fbe8ee","合"),
sarusuberi:()=>kz("sarusuberi","#0c0a08","#3a2028","#fbe8ee","百"),
nozenkazura:()=>kz("nozenkazura","#0c0a08","#3a2028","#fbe8ee","凌"),
sankayo:()=>kz("sankayo","#0c0a08","#3a2028","#fbe8ee","山"),
katakuri:()=>kz("katakuri","#0c0a08","#3a2028","#fbe8ee","片"),
yukiwariso:()=>kz("yukiwariso","#0c0a08","#3a2028","#fbe8ee","雪"),
setsubunso:()=>kz("setsubunso","#0c0a08","#3a2028","#fbe8ee","節"),
shunran:()=>kz("shunran","#0c0a08","#3a2028","#fbe8ee","春"),
ebine:()=>kz("ebine","#0c0a08","#3a2028","#fbe8ee","海"),
hanamizuki:()=>kz("hanamizuki","#0c0a08","#3a2028","#fbe8ee","花"),
yamaboushi:()=>kz("yamaboushi","#0c0a08","#3a2028","#fbe8ee","山"),
roubai:()=>kz("roubai","#0c0a08","#3a2028","#fbe8ee","蝋"),
mitsumata:()=>kz("mitsumata","#0c0a08","#3a2028","#fbe8ee","三"),
asebi:()=>kz("asebi","#0c0a08","#3a2028","#fbe8ee","馬"),
shakunage:()=>kz("shakunage","#0c0a08","#3a2028","#fbe8ee","石"),
tsutsuji:()=>kz("tsutsuji","#0c0a08","#3a2028","#fbe8ee","躑"),
rengeso:()=>kz("rengeso","#0c0a08","#3a2028","#fbe8ee","蓮"),
rurikarakusa:()=>kz("rurikarakusa","#0c0a08","#3a2028","#fbe8ee","瑠"),
rurimatsuri:()=>kz("rurimatsuri","#0c0a08","#3a2028","#fbe8ee","瑠"),
freesia:()=>kz("freesia","#0c0a08","#3a2028","#fbe8ee","フ"),
sweetpea:()=>kz("sweetpea","#0c0a08","#3a2028","#fbe8ee","ス"),
gerbera:()=>kz("gerbera","#0c0a08","#3a2028","#fbe8ee","ガ"),
delphinium:()=>kz("delphinium","#0c0a08","#3a2028","#fbe8ee","デ"),
stock:()=>kz("stock","#0c0a08","#3a2028","#fbe8ee","ス"),
lupinus:()=>kz("lupinus","#0c0a08","#3a2028","#fbe8ee","ル"),
linaria:()=>kz("linaria","#0c0a08","#3a2028","#fbe8ee","リ"),
nemophila:()=>kz("nemophila","#0c0a08","#3a2028","#fbe8ee","ネ"),
edelweiss:()=>kz("edelweiss","#0c0a08","#3a2028","#fbe8ee","エ"),
amaryllis:()=>kz("amaryllis","#0c0a08","#3a2028","#fbe8ee","ア"),
clematis:()=>kz("clematis","#0c0a08","#3a2028","#fbe8ee","ク"),
bougainvillea:()=>kz("bougainvillea","#0c0a08","#3a2028","#fbe8ee","ブ"),
plumeria:()=>kz("plumeria","#0c0a08","#3a2028","#fbe8ee","プ"),
hibiscus:()=>kz("hibiscus","#0c0a08","#3a2028","#fbe8ee","ハ"),
protea:()=>kz("protea","#0c0a08","#3a2028","#fbe8ee","プ"),
agapanthus:()=>kz("agapanthus","#0c0a08","#3a2028","#fbe8ee","ア"),
alstroemeria:()=>kz("alstroemeria","#0c0a08","#3a2028","#fbe8ee","ア"),
christmasrose:()=>kz("christmasrose","#0c0a08","#3a2028","#fbe8ee","ク"),
hoshu:()=>kz("hoshu","#0c0a06","#3a2a18","#f8ecd0","宝"),
jiji:()=>kz("jiji","#0c0a06","#3a2a18","#f8ecd0","地"),
kengojinshin:()=>kz("kengojinshin","#0c0a06","#3a2a18","#f8ecd0","堅"),
hoko_bosatsu:()=>kz("hoko_bosatsu","#0c0a06","#3a2a18","#f8ecd0","光"),
hoinshu:()=>kz("hoinshu","#0c0a06","#3a2a18","#f8ecd0","印"),
fukuken:()=>kz("fukuken","#0c0a06","#3a2a18","#f8ecd0","見"),
joissaiyumyo:()=>kz("joissaiyumyo","#0c0a06","#3a2a18","#f8ecd0","憂"),
semui:()=>kz("semui","#0c0a06","#3a2a18","#f8ecd0","畏"),
haakushu:()=>kz("haakushu","#0c0a06","#3a2a18","#f8ecd0","破"),
kugoe:()=>kz("kugoe","#0c0a06","#3a2a18","#f8ecd0","救"),
fushigie:()=>kz("fushigie","#0c0a06","#3a2a18","#f8ecd0","思"),
himine:()=>kz("himine","#0c0a06","#3a2a18","#f8ecd0","悲"),
jihassho:()=>kz("jihassho","#0c0a06","#3a2a18","#f8ecd0","慈"),
shakushonetsuno:()=>kz("shakushonetsuno","#0c0a06","#3a2a18","#f8ecd0","涼"),
danharamitsu:()=>kz("danharamitsu","#0c0a06","#3a2a18","#f8ecd0","施"),
kaiharamitsu:()=>kz("kaiharamitsu","#0c0a06","#3a2a18","#f8ecd0","戒"),
ninharamitsu:()=>kz("ninharamitsu","#0c0a06","#3a2a18","#f8ecd0","忍"),
shojinharamitsu:()=>kz("shojinharamitsu","#0c0a06","#3a2a18","#f8ecd0","進"),
zenharamitsu:()=>kz("zenharamitsu","#0c0a06","#3a2a18","#f8ecd0","禅"),
hannyaharamitsu:()=>kz("hannyaharamitsu","#0c0a06","#3a2a18","#f8ecd0","慧"),
hobenharamitsu:()=>kz("hobenharamitsu","#0c0a06","#3a2a18","#f8ecd0","便"),
ganharamitsu:()=>kz("ganharamitsu","#0c0a06","#3a2a18","#f8ecd0","願"),
rikiharamitsu:()=>kz("rikiharamitsu","#0c0a06","#3a2a18","#f8ecd0","力"),
chiharamitsu:()=>kz("chiharamitsu","#0c0a06","#3a2a18","#f8ecd0","智"),
hyakuhachihi:()=>kz("hyakuhachihi","#0c0a06","#3a2a18","#f8ecd0","臂"),
urubinrakasho:()=>kz("urubinrakasho","#0c0a06","#3a2a18","#f8ecd0","迦"),
gayakasho:()=>kz("gayakasho","#0c0a06","#3a2a18","#f8ecd0","伽"),
daiyumyo:()=>kz("daiyumyo","#0c0a06","#3a2a18","#f8ecd0","勇"),
daianraku:()=>kz("daianraku","#0c0a06","#3a2a18","#f8ecd0","楽"),
komo:()=>kz("komo","#0c0a06","#3a2a18","#f8ecd0","網"),
hokan:()=>kz("hokan","#0c0a06","#3a2a18","#f8ecd0","冠"),
mukuko:()=>kz("mukuko","#0c0a06","#3a2a18","#f8ecd0","垢"),
keishani:()=>kz("keishani","#0c0a06","#3a2a18","#f8ecd0","髪"),
upakeishani:()=>kz("upakeishani","#0c0a06","#3a2a18","#f8ecd0","髻"),
shittara:()=>kz("shittara","#0c0a06","#3a2a18","#f8ecd0","彩"),
jie:()=>kz("jie","#0c0a06","#3a2a18","#f8ecd0","地"),
shosho:()=>kz("shosho","#0c0a06","#3a2a18","#f8ecd0","召"),
kokumuku:()=>kz("kokumuku","#0c0a06","#3a2a18","#f8ecd0","空"),
kozo:()=>kz("kozo","#0c0a06","#3a2a18","#f8ecd0","象"),
daishojin:()=>kz("daishojin","#0c0a06","#3a2a18","#f8ecd0","進"),
chido:()=>kz("chido","#0c0a06","#3a2a18","#f8ecd0","幢"),
muryoko_bosatsu:()=>kz("muryoko_bosatsu","#0c0a06","#3a2a18","#f8ecd0","光"),
benshaku:()=>kz("benshaku","#0c0a06","#3a2a18","#f8ecd0","弁"),
kumaraten:()=>kz("kumaraten","#0c0a06","#3a2a18","#f8ecd0","童"),
kongosaiten:()=>kz("kongosaiten","#0c0a06","#3a2a18","#f8ecd0","摧"),
kongojikiten:()=>kz("kongojikiten","#0c0a06","#3a2a18","#f8ecd0","食"),
suiseiten:()=>kz("suiseiten","#0c0a06","#3a2a18","#f8ecd0","彗"),
keikokuten:()=>kz("keikokuten","#0c0a06","#3a2a18","#f8ecd0","熒"),
kongoeten:()=>kz("kongoeten","#0c0a06","#3a2a18","#f8ecd0","衣"),
kongomenten:()=>kz("kongomenten","#0c0a06","#3a2a18","#f8ecd0","面"),
chobukuten:()=>kz("chobukuten","#0c0a06","#3a2a18","#f8ecd0","伏"),
amamikiyo:()=>kz("amamikiyo","#0c0a08","#3a2c1c","#f8ecd8","祖"),
shinerikiyo:()=>kz("shinerikiyo","#0c0a08","#3a2c1c","#f8ecd8","祖"),
niraikanai:()=>kz("niraikanai","#0c0a08","#3a2c1c","#f8ecd8","彼"),
biwabokuboku:()=>kz("biwabokuboku","#060a0a","#1a2a2a","#e0ece8","琵"),
jorogumo:()=>kz("jorogumo","#060a0a","#1a2a2a","#e0ece8","蜘"),
ogama:()=>kz("ogama","#060a0a","#1a2a2a","#e0ece8","蟇"),
sazaeoni:()=>kz("sazaeoni","#060a0a","#1a2a2a","#e0ece8","螺"),
tengutsubute:()=>kz("tengutsubute","#060a0a","#1a2a2a","#e0ece8","礫"),
shojo:()=>kz("shojo","#060a0a","#1a2a2a","#e0ece8","猩"),
ushionna:()=>kz("ushionna","#060a0a","#1a2a2a","#e0ece8","牛"),
onamazu:()=>kz("onamazu","#060a0a","#1a2a2a","#e0ece8","鯰"),
proteus:()=>kz("proteus","#0c0a08","#3a2c1c","#f8ecd8","変"),
thaumas:()=>kz("thaumas","#0c0a08","#3a2c1c","#f8ecd8","驚"),
phorcys:()=>kz("phorcys","#0c0a08","#3a2c1c","#f8ecd8","深"),
ceto:()=>kz("ceto","#0c0a08","#3a2c1c","#f8ecd8","鯨"),
satyr:()=>kz("satyr","#0c0a08","#3a2c1c","#f8ecd8","酔"),
chronos:()=>kz("chronos","#0c0a08","#3a2c1c","#f8ecd8","時"),
gigantes:()=>kz("gigantes","#0c0a08","#3a2c1c","#f8ecd8","巨"),
talos:()=>kz("talos","#0c0a08","#3a2c1c","#f8ecd8","銅"),
orthrus:()=>kz("orthrus","#0c0a08","#3a2c1c","#f8ecd8","双"),
nemeanlion:()=>kz("nemeanlion","#0c0a08","#3a2c1c","#f8ecd8","獅"),
nerthus:()=>kz("nerthus","#0c0a08","#3a2c1c","#f8ecd8","地"),
gerd:()=>kz("gerd","#0c0a08","#3a2c1c","#f8ecd8","輝"),
gymir:()=>kz("gymir","#0c0a08","#3a2c1c","#f8ecd8","山"),
hrungnir:()=>kz("hrungnir","#0c0a08","#3a2c1c","#f8ecd8","石"),
utgardaloki:()=>kz("utgardaloki","#0c0a08","#3a2c1c","#f8ecd8","幻"),
fafnir:()=>kz("fafnir","#0c0a08","#3a2c1c","#f8ecd8","竜"),
hraesvelgr:()=>kz("hraesvelgr","#0c0a08","#3a2c1c","#f8ecd8","風"),
sokar:()=>kz("sokar","#0c0a08","#3a2c1c","#f8ecd8","隼"),
meretseger:()=>kz("meretseger","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
heka:()=>kz("heka","#0c0a08","#3a2c1c","#f8ecd8","呪"),
dyaus:()=>kz("dyaus","#040e08","#1a4a2a","#c8f0d8","天"),
pushan:()=>kz("pushan","#040e08","#1a4a2a","#c8f0d8","道"),
tvashtr:()=>kz("tvashtr","#040e08","#1a4a2a","#c8f0d8","工"),
ashvins:()=>kz("ashvins","#040e08","#1a4a2a","#c8f0d8","医"),
maruts:()=>kz("maruts","#040e08","#1a4a2a","#c8f0d8","嵐"),
arjuna:()=>kz("arjuna","#040e08","#1a4a2a","#c8f0d8","弓"),
karna:()=>kz("karna","#040e08","#1a4a2a","#c8f0d8","陽"),
vritra:()=>kz("vritra","#060406","#2a1a2a","#e8d0e8","塞"),
mahisha:()=>kz("mahisha","#060406","#2a1a2a","#e8d0e8","牛"),
asura:()=>kz("asura","#060406","#2a1a2a","#e8d0e8","阿"),
cuchulainn:()=>kz("cuchulainn","#0c0a08","#3a2c1c","#f8ecd8","猛"),
kanehawaii:()=>kz("kanehawaii","#0c0a08","#3a2c1c","#f8ecd8","命"),
ku:()=>kz("ku","#0c0a08","#3a2c1c","#f8ecd8","戦"),
belobog:()=>kz("belobog","#0c0a08","#3a2c1c","#f8ecd8","白"),
cassiel:()=>kz("cassiel","#0a0c14","#2a3450","#eef2ff","土"),
sachiel:()=>kz("sachiel","#0a0c14","#2a3450","#eef2ff","木"),
zephon:()=>kz("zephon","#0a0c14","#2a3450","#eef2ff","見"),
vehuiah:()=>kz("vehuiah","#0a0c14","#2a3450","#eef2ff","天"),
jeliel:()=>kz("jeliel","#0a0c14","#2a3450","#eef2ff","天"),
sitael:()=>kz("sitael","#0a0c14","#2a3450","#eef2ff","天"),
elemiah:()=>kz("elemiah","#0a0c14","#2a3450","#eef2ff","天"),
mahasiah:()=>kz("mahasiah","#0a0c14","#2a3450","#eef2ff","天"),
lelahel:()=>kz("lelahel","#0a0c14","#2a3450","#eef2ff","天"),
achaiah:()=>kz("achaiah","#0a0c14","#2a3450","#eef2ff","天"),
cahetel:()=>kz("cahetel","#0a0c14","#2a3450","#eef2ff","天"),
haziel:()=>kz("haziel","#0a0c14","#2a3450","#eef2ff","天"),
aladiah:()=>kz("aladiah","#0a0c14","#2a3450","#eef2ff","天"),
balberith:()=>kz("balberith","#060406","#2a1a2a","#e8d0e8","契"),
alastor:()=>kz("alastor","#060406","#2a1a2a","#e8d0e8","讐"),
eurynomus:()=>kz("eurynomus","#060406","#2a1a2a","#e8d0e8","腐"),
pytho:()=>kz("pytho","#060406","#2a1a2a","#e8d0e8","偽"),
aragonite:()=>kz("aragonite","#0a0a0e","#2a2a3a","#f0f0ff","霰"),
serpentine:()=>kz("serpentine","#0a0a0e","#2a2a3a","#f0f0ff","蛇"),
angelite:()=>kz("angelite","#0a0a0e","#2a2a3a","#f0f0ff","天"),
celestite:()=>kz("celestite","#0a0a0e","#2a2a3a","#f0f0ff","青"),
howlite:()=>kz("howlite","#0a0a0e","#2a2a3a","#f0f0ff","白"),
motherofpearl:()=>kz("motherofpearl","#0a0a0e","#2a2a3a","#f0f0ff","貝"),
morion:()=>kz("morion","#0a0a0e","#2a2a3a","#f0f0ff","黒"),
gibeon:()=>kz("gibeon","#0a0a0e","#2a2a3a","#f0f0ff","隕"),
libyanglass:()=>kz("libyanglass","#0a0a0e","#2a2a3a","#f0f0ff","砂"),
superseven:()=>kz("superseven","#0a0a0e","#2a2a3a","#f0f0ff","七"),
atago:()=>kz("atago","#0c0a08","#3a2c1c","#f8ecd8","愛"),
hakusan:()=>kz("hakusan","#0c0a08","#3a2c1c","#f8ecd8","白"),
hakone:()=>kz("hakone","#0c0a08","#3a2c1c","#f8ecd8","箱"),
izusan:()=>kz("izusan","#0c0a08","#3a2c1c","#f8ecd8","湯"),
tateyama:()=>kz("tateyama","#0c0a08","#3a2c1c","#f8ecd8","立"),
sanno:()=>kz("sanno","#0c0a08","#3a2c1c","#f8ecd8","山"),
kasuga:()=>kz("kasuga","#0c0a08","#3a2c1c","#f8ecd8","春"),
myogi:()=>kz("myogi","#0c0a08","#3a2c1c","#f8ecd8","妙"),
ishizuchi:()=>kz("ishizuchi","#0c0a08","#3a2c1c","#f8ecd8","鎚"),
himegami:()=>kz("himegami","#0c0a08","#3a2c1c","#f8ecd8","比"),
amenotaneko:()=>kz("amenotaneko","#0c0a08","#3a2c1c","#f8ecd8","種"),
azuminoisora:()=>kz("azuminoisora","#0c0a08","#3a2c1c","#f8ecd8","磯"),
ibuki:()=>kz("ibuki","#0c0a08","#3a2c1c","#f8ecd8","吹"),
kora:()=>kz("kora","#0c0a08","#3a2c1c","#f8ecd8","玉"),
ganjin:()=>kz("ganjin","#0c0a06","#3a2a18","#f8ecd0","鑑"),
roben:()=>kz("roben","#0c0a06","#3a2a18","#f8ecd0","良"),
honen:()=>kz("honen","#0c0a06","#3a2a18","#f8ecd0","法"),
eisai:()=>kz("eisai","#0c0a06","#3a2a18","#f8ecd0","栄"),
shinran:()=>kz("shinran","#0c0a06","#3a2a18","#f8ecd0","鸞"),
dogen:()=>kz("dogen","#0c0a06","#3a2a18","#f8ecd0","道"),
nichiren:()=>kz("nichiren","#0c0a06","#3a2a18","#f8ecd0","蓮"),
ippen:()=>kz("ippen","#0c0a06","#3a2a18","#f8ecd0","遍"),
rennyo:()=>kz("rennyo","#0c0a06","#3a2a18","#f8ecd0","如"),
ikkyu:()=>kz("ikkyu","#0c0a06","#3a2a18","#f8ecd0","休"),
shobutcho:()=>kz("shobutcho","#0c0a06","#3a2a18","#f8ecd0","勝"),
saishobutcho:()=>kz("saishobutcho","#0c0a06","#3a2a18","#f8ecd0","最"),
kojubutcho:()=>kz("kojubutcho","#0c0a06","#3a2a18","#f8ecd0","光"),
benzaitenjugodoji:()=>kz("benzaitenjugodoji","#0c0a06","#3a2a18","#f8ecd0","童"),
shimyoshiroku:()=>kz("shimyoshiroku","#0c0a06","#3a2a18","#f8ecd0","録"),
taizanfukun:()=>kz("taizanfukun","#0c0a06","#3a2a18","#f8ecd0","泰"),
kusunokimasatsura:()=>kz("kusunokimasatsura","#0c0a08","#3a2c1c","#f8ecd8","行"),
nittayoshisada:()=>kz("nittayoshisada","#0c0a08","#3a2c1c","#f8ecd8","新"),
kitabatake:()=>kz("kitabatake","#0c0a08","#3a2c1c","#f8ecd8","畠"),
kikuchitaketoki:()=>kz("kikuchitaketoki","#0c0a08","#3a2c1c","#f8ecd8","菊"),
nawanagatoshi:()=>kz("nawanagatoshi","#0c0a08","#3a2c1c","#f8ecd8","名"),
hosokawa:()=>kz("hosokawa","#0c0a08","#3a2c1c","#f8ecd8","細"),
sakurasogoro:()=>kz("sakurasogoro","#0c0a08","#3a2c1c","#f8ecd8","惣"),
sakamotoryoma:()=>kz("sakamotoryoma","#0c0a08","#3a2c1c","#f8ecd8","龍"),
koshakunyorai:()=>kz("koshakunyorai","#0c0a06","#3a2a18","#f8ecd0","香"),
fugenonyorai:()=>kz("fugenonyorai","#0c0a06","#3a2a18","#f8ecd0","普"),
sanjugobutsu:()=>kz("sanjugobutsu","#0c0a06","#3a2a18","#f8ecd0","懺"),
kongofue:()=>kz("kongofue","#0c0a06","#3a2a18","#f8ecd0","壊"),
hokobutsu:()=>kz("hokobutsu","#0c0a06","#3a2a18","#f8ecd0","光"),
ryusonnobutsu:()=>kz("ryusonnobutsu","#0c0a06","#3a2a18","#f8ecd0","龍"),
shojingunbutsu:()=>kz("shojingunbutsu","#0c0a06","#3a2a18","#f8ecd0","軍"),
shojinkibutsu:()=>kz("shojinkibutsu","#0c0a06","#3a2a18","#f8ecd0","喜"),
hokabutsu:()=>kz("hokabutsu","#0c0a06","#3a2a18","#f8ecd0","火"),
hogakkobutsu:()=>kz("hogakkobutsu","#0c0a06","#3a2a18","#f8ecd0","月"),
gemmugubutsu:()=>kz("gemmugubutsu","#0c0a06","#3a2a18","#f8ecd0","現"),
hogatsubutsu:()=>kz("hogatsubutsu","#0c0a06","#3a2a18","#f8ecd0","宝"),
mukubutsu:()=>kz("mukubutsu","#0c0a06","#3a2a18","#f8ecd0","垢"),
rikubutsu:()=>kz("rikubutsu","#0c0a06","#3a2a18","#f8ecd0","離"),
yusebutsu:()=>kz("yusebutsu","#0c0a06","#3a2a18","#f8ecd0","勇"),
shojobutsu:()=>kz("shojobutsu","#0c0a06","#3a2a18","#f8ecd0","清"),
shojosebutsu:()=>kz("shojosebutsu","#0c0a06","#3a2a18","#f8ecd0","施"),
sharunabutsu:()=>kz("sharunabutsu","#0c0a06","#3a2a18","#f8ecd0","娑"),
suitenbutsu:()=>kz("suitenbutsu","#0c0a06","#3a2a18","#f8ecd0","水"),
kentokubutsu:()=>kz("kentokubutsu","#0c0a06","#3a2a18","#f8ecd0","堅"),
sendankudokubutsu:()=>kz("sendankudokubutsu","#0c0a06","#3a2a18","#f8ecd0","栴"),
muryokikukobutsu:()=>kz("muryokikukobutsu","#0c0a06","#3a2a18","#f8ecd0","掬"),
kotokubutsu:()=>kz("kotokubutsu","#0c0a06","#3a2a18","#f8ecd0","徳"),
mutokubutsu:()=>kz("mutokubutsu","#0c0a06","#3a2a18","#f8ecd0","憂"),
naraenbutsu:()=>kz("naraenbutsu","#0c0a06","#3a2a18","#f8ecd0","那"),
kudokukebutsu:()=>kz("kudokukebutsu","#0c0a06","#3a2a18","#f8ecd0","華"),
rengekoyugebutsu:()=>kz("rengekoyugebutsu","#0c0a06","#3a2a18","#f8ecd0","蓮"),
zaikudokubutsu:()=>kz("zaikudokubutsu","#0c0a06","#3a2a18","#f8ecd0","財"),
tokunenbutsu:()=>kz("tokunenbutsu","#0c0a06","#3a2a18","#f8ecd0","念"),
zenmyoshokudokubutsu:()=>kz("zenmyoshokudokubutsu","#0c0a06","#3a2a18","#f8ecd0","名"),
koenteidobutsu:()=>kz("koenteidobutsu","#0c0a06","#3a2a18","#f8ecd0","焔"),
zenyubukudokubutsu:()=>kz("zenyubukudokubutsu","#0c0a06","#3a2a18","#f8ecd0","歩"),
tosenshobutsu:()=>kz("tosenshobutsu","#0c0a06","#3a2a18","#f8ecd0","闘"),
zenyububutsu:()=>kz("zenyububutsu","#0c0a06","#3a2a18","#f8ecd0","遊"),
shusoshogonkudokubutsu:()=>kz("shusoshogonkudokubutsu","#0c0a06","#3a2a18","#f8ecd0","匝"),
hokeyububutsu:()=>kz("hokeyububutsu","#0c0a06","#3a2a18","#f8ecd0","花"),
horengezenjubutsu:()=>kz("horengezenjubutsu","#0c0a06","#3a2a18","#f8ecd0","樹"),
hachidaidoji:()=>kz("hachidaidoji","#0c0a06","#3a2a18","#f8ecd0","八"),
senkooonyorai:()=>kz("senkooonyorai","#0c0a06","#3a2a18","#f8ecd0","千"),
fukukokannon:()=>kz("fukukokannon","#0c0a06","#3a2a18","#f8ecd0","鉤"),
amidasanzon:()=>kz("amidasanzon","#0c0a06","#3a2a18","#f8ecd0","弥"),
yakushisanzon:()=>kz("yakushisanzon","#0c0a06","#3a2a18","#f8ecd0","薬"),
rokukannon:()=>kz("rokukannon","#0c0a06","#3a2a18","#f8ecd0","六"),
hyogaraten:()=>kz("hyogaraten","#0c0a06","#3a2a18","#f8ecd0","氷"),
kokuanten:()=>kz("kokuanten","#0c0a06","#3a2a18","#f8ecd0","闇"),
juniten:()=>kz("juniten","#0c0a06","#3a2a18","#f8ecd0","十"),
ishanatenhi:()=>kz("ishanatenhi","#0c0a06","#3a2a18","#f8ecd0","妃"),
enmatenhi:()=>kz("enmatenhi","#0c0a06","#3a2a18","#f8ecd0","妃"),
shichimoten:()=>kz("shichimoten","#0c0a06","#3a2a18","#f8ecd0","母"),
hoshimandara:()=>kz("hoshimandara","#0c0a06","#3a2a18","#f8ecd0","星"),
shinatsuhime:()=>kz("shinatsuhime","#0c0a08","#3a2c1c","#f8ecd8","風"),
isasumi:()=>kz("isasumi","#0c0a08","#3a2c1c","#f8ecd8","須"),
omonoimi:()=>kz("omonoimi","#0c0a08","#3a2c1c","#f8ecd8","忌"),
yudonosan:()=>kz("yudonosan","#0c0a08","#3a2c1c","#f8ecd8","湯"),
idewa:()=>kz("idewa","#0c0a08","#3a2c1c","#f8ecd8","羽"),
samukawa:()=>kz("samukawa","#0c0a08","#3a2c1c","#f8ecd8","寒"),
kibitsuhiko:()=>kz("kibitsuhiko","#0c0a08","#3a2c1c","#f8ecd8","吉"),
munakata:()=>kz("munakata","#0c0a08","#3a2c1c","#f8ecd8","宗"),
hashmallim:()=>kz("hashmallim","#0a0c14","#2a3450","#eef2ff","輝"),
erelim:()=>kz("erelim","#0a0c14","#2a3450","#eef2ff","勇"),
ishim:()=>kz("ishim","#0a0c14","#2a3450","#eef2ff","人"),
abdiel:()=>kz("abdiel","#0a0c14","#2a3450","#eef2ff","忠"),
zaphkiel:()=>kz("zaphkiel","#0a0c14","#2a3450","#eef2ff","観"),
sahaqiel:()=>kz("sahaqiel","#0a0c14","#2a3450","#eef2ff","空"),
galgaliel:()=>kz("galgaliel","#0a0c14","#2a3450","#eef2ff","陽"),
rikbiel:()=>kz("rikbiel","#0a0c14","#2a3450","#eef2ff","車"),
baradiel:()=>kz("baradiel","#0a0c14","#2a3450","#eef2ff","雹"),
zaafiel:()=>kz("zaafiel","#0a0c14","#2a3450","#eef2ff","嵐"),
nathanael:()=>kz("nathanael","#0a0c14","#2a3450","#eef2ff","火"),
hadraniel:()=>kz("hadraniel","#0a0c14","#2a3450","#eef2ff","門"),
azael:()=>kz("azael","#0a0c14","#2a3450","#eef2ff","ア"),
kemuel:()=>kz("kemuel","#0a0c14","#2a3450","#eef2ff","破"),
grigori:()=>kz("grigori","#060406","#2a1a2a","#e8d0e8","見"),
barakuel:()=>kz("barakuel","#060406","#2a1a2a","#e8d0e8","稲"),
tamiel:()=>kz("tamiel","#060406","#2a1a2a","#e8d0e8","タ"),
rahab:()=>kz("rahab","#060406","#2a1a2a","#e8d0e8","海"),
iblis:()=>kz("iblis","#060406","#2a1a2a","#e8d0e8","イ"),
shaitan:()=>kz("shaitan","#060406","#2a1a2a","#e8d0e8","惑"),
ghoul:()=>kz("ghoul","#060406","#2a1a2a","#e8d0e8","屍"),
ifrit:()=>kz("ifrit","#060406","#2a1a2a","#e8d0e8","煙"),
marid:()=>kz("marid","#060406","#2a1a2a","#e8d0e8","反"),
daeva:()=>kz("daeva","#060406","#2a1a2a","#e8d0e8","邪"),
aeshma:()=>kz("aeshma","#060406","#2a1a2a","#e8d0e8","怒"),
druj:()=>kz("druj","#060406","#2a1a2a","#e8d0e8","偽"),
akamanah:()=>kz("akamanah","#060406","#2a1a2a","#e8d0e8","思"),
taurvi:()=>kz("taurvi","#060406","#2a1a2a","#e8d0e8","枯"),
zairi:()=>kz("zairi","#060406","#2a1a2a","#e8d0e8","毒"),
buiti:()=>kz("buiti","#060406","#2a1a2a","#e8d0e8","ブ"),
nasu:()=>kz("nasu","#060406","#2a1a2a","#e8d0e8","穢"),
leonard:()=>kz("leonard","#060406","#2a1a2a","#e8d0e8","山"),
ukobach:()=>kz("ukobach","#060406","#2a1a2a","#e8d0e8","炉"),
nybbas:()=>kz("nybbas","#060406","#2a1a2a","#e8d0e8","夢"),
zaebos:()=>kz("zaebos","#060406","#2a1a2a","#e8d0e8","伯"),
melchom:()=>kz("melchom","#060406","#2a1a2a","#e8d0e8","財"),
kyutocho:()=>kz("kyutocho","#060a0a","#1a2a2a","#e0ece8","九"),
kanbatsu:()=>kz("kanbatsu","#060a0a","#1a2a2a","#e0ece8","魃"),
hoko:()=>kz("hoko","#060a0a","#1a2a2a","#e0ece8","彭"),
rasetsucho:()=>kz("rasetsucho","#060a0a","#1a2a2a","#e0ece8","羅"),
korisei:()=>kz("korisei","#060a0a","#1a2a2a","#e0ece8","狐"),
gozumezu:()=>kz("gozumezu","#060a0a","#1a2a2a","#e0ece8","獄"),
kokubyakumujo:()=>kz("kokubyakumujo","#060a0a","#1a2a2a","#e0ece8","無"),
dokkaebi:()=>kz("dokkaebi","#060a0a","#1a2a2a","#e0ece8","鬼"),
chonggak:()=>kz("chonggak","#060a0a","#1a2a2a","#e0ece8","霊"),
aswang:()=>kz("aswang","#060a0a","#1a2a2a","#e0ece8","変"),
manananggal:()=>kz("manananggal","#060a0a","#1a2a2a","#e0ece8","翼"),
pontianak:()=>kz("pontianak","#060a0a","#1a2a2a","#e0ece8","霊"),
toyol:()=>kz("toyol","#060a0a","#1a2a2a","#e0ece8","小"),
krasue:()=>kz("krasue","#060a0a","#1a2a2a","#e0ece8","首"),
vetala:()=>kz("vetala","#060a0a","#1a2a2a","#e0ece8","屍"),
bhuta:()=>kz("bhuta","#060a0a","#1a2a2a","#e0ece8","霊"),
tokoloshe:()=>kz("tokoloshe","#060a0a","#1a2a2a","#e0ece8","小"),
llorona:()=>kz("llorona","#060a0a","#1a2a2a","#e0ece8","泣"),
skinwalker:()=>kz("skinwalker","#060a0a","#1a2a2a","#e0ece8","皮"),
nahual:()=>kz("nahual","#060a0a","#1a2a2a","#e0ece8","獣"),
alux:()=>kz("alux","#060a0a","#1a2a2a","#e0ece8","小"),
saci:()=>kz("saci","#060a0a","#1a2a2a","#e0ece8","風"),
curupira:()=>kz("curupira","#060a0a","#1a2a2a","#e0ece8","森"),
iara:()=>kz("iara","#060a0a","#1a2a2a","#e0ece8","水"),
boitata:()=>kz("boitata","#060a0a","#1a2a2a","#e0ece8","炎"),
dullahan:()=>kz("dullahan","#060a0a","#1a2a2a","#e0ece8","首"),
puca:()=>kz("puca","#060a0a","#1a2a2a","#e0ece8","変"),
selkie:()=>kz("selkie","#060a0a","#1a2a2a","#e0ece8","海"),
redcap:()=>kz("redcap","#060a0a","#1a2a2a","#e0ece8","帽"),
blackdog:()=>kz("blackdog","#060a0a","#1a2a2a","#e0ece8","犬"),
spriggan:()=>kz("spriggan","#060a0a","#1a2a2a","#e0ece8","守"),
knocker:()=>kz("knocker","#060a0a","#1a2a2a","#e0ece8","鉱"),
gremlin:()=>kz("gremlin","#060a0a","#1a2a2a","#e0ece8","機"),
alp:()=>kz("alp","#060a0a","#1a2a2a","#e0ece8","夢"),
erlking:()=>kz("erlking","#060a0a","#1a2a2a","#e0ece8","王"),
strigoi:()=>kz("strigoi","#060a0a","#1a2a2a","#e0ece8","墓"),
jackolantern:()=>kz("jackolantern","#060a0a","#1a2a2a","#e0ece8","灯"),
kobold:()=>kz("kobold","#060a0a","#1a2a2a","#e0ece8","坑"),
lorelei:()=>kz("lorelei","#060a0a","#1a2a2a","#e0ece8","歌"),
melusine:()=>kz("melusine","#060a0a","#1a2a2a","#e0ece8","泉"),
leshy:()=>kz("leshy","#060a0a","#1a2a2a","#e0ece8","森"),
rusalka:()=>kz("rusalka","#060a0a","#1a2a2a","#e0ece8","水"),
domovoi:()=>kz("domovoi","#060a0a","#1a2a2a","#e0ece8","家"),
vodyanoy:()=>kz("vodyanoy","#060a0a","#1a2a2a","#e0ece8","水"),
kikimora:()=>kz("kikimora","#060a0a","#1a2a2a","#e0ece8","糸"),
nisse:()=>kz("nisse","#060a0a","#1a2a2a","#e0ece8","農"),
huldra:()=>kz("huldra","#060a0a","#1a2a2a","#e0ece8","森"),
neck:()=>kz("neck","#060a0a","#1a2a2a","#e0ece8","奏"),
chupacabra:()=>kz("chupacabra","#060a0a","#1a2a2a","#e0ece8","吸"),
bigfoot:()=>kz("bigfoot","#060a0a","#1a2a2a","#e0ece8","足"),
mothman:()=>kz("mothman","#060a0a","#1a2a2a","#e0ece8","蛾"),
daimandara:()=>kz("daimandara","#0c0a06","#3a2a18","#f8ecd0","大"),
sanmayamandara:()=>kz("sanmayamandara","#0c0a06","#3a2a18","#f8ecd0","印"),
homandara:()=>kz("homandara","#0c0a06","#3a2a18","#f8ecd0","字"),
katsumamandara:()=>kz("katsumamandara","#0c0a06","#3a2a18","#f8ecd0","像"),
hokkemandara:()=>kz("hokkemandara","#0c0a06","#3a2a18","#f8ecd0","華"),
nyoirinmandara:()=>kz("nyoirinmandara","#0c0a06","#3a2a18","#f8ecd0","輪"),
aizenmandara:()=>kz("aizenmandara","#0c0a06","#3a2a18","#f8ecd0","愛"),
fudomandara:()=>kz("fudomandara","#0c0a06","#3a2a18","#f8ecd0","不"),
kangyomandara:()=>kz("kangyomandara","#0c0a06","#3a2a18","#f8ecd0","観"),
taimamandara:()=>kz("taimamandara","#0c0a06","#3a2a18","#f8ecd0","当"),
chikomandara:()=>kz("chikomandara","#0c0a06","#3a2a18","#f8ecd0","智"),
seikaimandara:()=>kz("seikaimandara","#0c0a06","#3a2a18","#f8ecd0","清"),
isemandara:()=>kz("isemandara","#0c0a06","#3a2a18","#f8ecd0","伊"),
hachimanmandara:()=>kz("hachimanmandara","#0c0a06","#3a2a18","#f8ecd0","幡"),
kasugamandara:()=>kz("kasugamandara","#0c0a06","#3a2a18","#f8ecd0","春"),
kumanomandara:()=>kz("kumanomandara","#0c0a06","#3a2a18","#f8ecd0","熊"),
sannomandara:()=>kz("sannomandara","#0c0a06","#3a2a18","#f8ecd0","山"),
amenooshikumone:()=>kz("amenooshikumone","#0c0a08","#3a2c1c","#f8ecd8","雲"),
nyakuichioji:()=>kz("nyakuichioji","#0c0a08","#3a2c1c","#f8ecd8","若"),
nintoku:()=>kz("nintoku","#0c0a08","#3a2c1c","#f8ecd8","仁"),
joshojin:()=>kz("joshojin","#0c0a06","#3a2a18","#f8ecd0","精"),
lauviah:()=>kz("lauviah","#0a0c14","#2a3450","#eef2ff","天"),
hahaiah:()=>kz("hahaiah","#0a0c14","#2a3450","#eef2ff","天"),
iezalel:()=>kz("iezalel","#0a0c14","#2a3450","#eef2ff","天"),
mebahel:()=>kz("mebahel","#0a0c14","#2a3450","#eef2ff","天"),
hariel:()=>kz("hariel","#0a0c14","#2a3450","#eef2ff","天"),
hakamiah:()=>kz("hakamiah","#0a0c14","#2a3450","#eef2ff","天"),
lauviah2:()=>kz("lauviah2","#0a0c14","#2a3450","#eef2ff","天"),
caliel:()=>kz("caliel","#0a0c14","#2a3450","#eef2ff","天"),
leuviah:()=>kz("leuviah","#0a0c14","#2a3450","#eef2ff","天"),
pahaliah:()=>kz("pahaliah","#0a0c14","#2a3450","#eef2ff","天"),
nelchael:()=>kz("nelchael","#0a0c14","#2a3450","#eef2ff","天"),
ieiaiel:()=>kz("ieiaiel","#0a0c14","#2a3450","#eef2ff","天"),
melahel:()=>kz("melahel","#0a0c14","#2a3450","#eef2ff","天"),
haheuiah:()=>kz("haheuiah","#0a0c14","#2a3450","#eef2ff","天"),
nithhaiah:()=>kz("nithhaiah","#0a0c14","#2a3450","#eef2ff","天"),
haaiah:()=>kz("haaiah","#0a0c14","#2a3450","#eef2ff","天"),
ierathel:()=>kz("ierathel","#0a0c14","#2a3450","#eef2ff","天"),
seheiah:()=>kz("seheiah","#0a0c14","#2a3450","#eef2ff","天"),
reiiel:()=>kz("reiiel","#0a0c14","#2a3450","#eef2ff","天"),
omael:()=>kz("omael","#0a0c14","#2a3450","#eef2ff","天"),
lecabel:()=>kz("lecabel","#0a0c14","#2a3450","#eef2ff","天"),
vasariah:()=>kz("vasariah","#0a0c14","#2a3450","#eef2ff","天"),
iehuiah:()=>kz("iehuiah","#0a0c14","#2a3450","#eef2ff","天"),
lehahiah:()=>kz("lehahiah","#0a0c14","#2a3450","#eef2ff","天"),
chavakhiah:()=>kz("chavakhiah","#0a0c14","#2a3450","#eef2ff","天"),
menadel:()=>kz("menadel","#0a0c14","#2a3450","#eef2ff","天"),
aniel:()=>kz("aniel","#0a0c14","#2a3450","#eef2ff","天"),
haamiah:()=>kz("haamiah","#0a0c14","#2a3450","#eef2ff","天"),
rehael:()=>kz("rehael","#0a0c14","#2a3450","#eef2ff","天"),
ieiazel:()=>kz("ieiazel","#0a0c14","#2a3450","#eef2ff","天"),
hahahel:()=>kz("hahahel","#0a0c14","#2a3450","#eef2ff","天"),
mikael72:()=>kz("mikael72","#0a0c14","#2a3450","#eef2ff","天"),
veuliah:()=>kz("veuliah","#0a0c14","#2a3450","#eef2ff","天"),
ielahiah:()=>kz("ielahiah","#0a0c14","#2a3450","#eef2ff","天"),
sealiah:()=>kz("sealiah","#0a0c14","#2a3450","#eef2ff","天"),
ariel72:()=>kz("ariel72","#0a0c14","#2a3450","#eef2ff","天"),
asaliah:()=>kz("asaliah","#0a0c14","#2a3450","#eef2ff","天"),
mihael:()=>kz("mihael","#0a0c14","#2a3450","#eef2ff","天"),
vehuel:()=>kz("vehuel","#0a0c14","#2a3450","#eef2ff","天"),
daniel_angel:()=>kz("daniel_angel","#0a0c14","#2a3450","#eef2ff","天"),
hahasiah:()=>kz("hahasiah","#0a0c14","#2a3450","#eef2ff","天"),
imamiah:()=>kz("imamiah","#0a0c14","#2a3450","#eef2ff","天"),
nanael:()=>kz("nanael","#0a0c14","#2a3450","#eef2ff","天"),
nithael:()=>kz("nithael","#0a0c14","#2a3450","#eef2ff","天"),
mebahiah:()=>kz("mebahiah","#0a0c14","#2a3450","#eef2ff","天"),
poyel:()=>kz("poyel","#0a0c14","#2a3450","#eef2ff","天"),
nemamiah:()=>kz("nemamiah","#0a0c14","#2a3450","#eef2ff","天"),
ieialel:()=>kz("ieialel","#0a0c14","#2a3450","#eef2ff","天"),
harahel:()=>kz("harahel","#0a0c14","#2a3450","#eef2ff","天"),
mitzrael:()=>kz("mitzrael","#0a0c14","#2a3450","#eef2ff","天"),
umabel:()=>kz("umabel","#0a0c14","#2a3450","#eef2ff","天"),
iahhel:()=>kz("iahhel","#0a0c14","#2a3450","#eef2ff","天"),
anauel:()=>kz("anauel","#0a0c14","#2a3450","#eef2ff","天"),
mehiel:()=>kz("mehiel","#0a0c14","#2a3450","#eef2ff","天"),
damabiah:()=>kz("damabiah","#0a0c14","#2a3450","#eef2ff","天"),
manakel:()=>kz("manakel","#0a0c14","#2a3450","#eef2ff","天"),
eiael:()=>kz("eiael","#0a0c14","#2a3450","#eef2ff","天"),
habuhiah:()=>kz("habuhiah","#0a0c14","#2a3450","#eef2ff","天"),
rochel:()=>kz("rochel","#0a0c14","#2a3450","#eef2ff","天"),
jabamiah:()=>kz("jabamiah","#0a0c14","#2a3450","#eef2ff","天"),
haiaiel:()=>kz("haiaiel","#0a0c14","#2a3450","#eef2ff","天"),
mumiah:()=>kz("mumiah","#0a0c14","#2a3450","#eef2ff","天"),
yorozuhata:()=>kz("yorozuhata","#0c0a08","#3a2c1c","#f8ecd8","織"),
ooyatsuhime:()=>kz("ooyatsuhime","#0c0a08","#3a2c1c","#f8ecd8","屋"),
tsumatsuhime:()=>kz("tsumatsuhime","#0c0a08","#3a2c1c","#f8ecd8","抓"),
tomiyabime:()=>kz("tomiyabime","#0c0a08","#3a2c1c","#f8ecd8","登"),
ahiratsuhime:()=>kz("ahiratsuhime","#0c0a08","#3a2c1c","#f8ecd8","吾"),
momosohime:()=>kz("momosohime","#0c0a08","#3a2c1c","#f8ecd8","襲"),
akaruhime:()=>kz("akaruhime","#0c0a08","#3a2c1c","#f8ecd8","赤"),
miyazuhime:()=>kz("miyazuhime","#0c0a08","#3a2c1c","#f8ecd8","簀"),
iitoyo:()=>kz("iitoyo","#0c0a08","#3a2c1c","#f8ecd8","豊"),
konjikihime:()=>kz("konjikihime","#0c0a08","#3a2c1c","#f8ecd8","蚕"),
hinukan:()=>kz("hinukan","#0c0a08","#3a2c1c","#f8ecd8","火"),
miruku:()=>kz("miruku","#0c0a08","#3a2c1c","#f8ecd8","弥"),
paantu:()=>kz("paantu","#0c0a08","#3a2c1c","#f8ecd8","泥"),
akamata:()=>kz("akamata","#0c0a08","#3a2c1c","#f8ecd8","豊"),
mayunganashi:()=>kz("mayunganashi","#0c0a08","#3a2c1c","#f8ecd8","笠"),
angama:()=>kz("angama","#0c0a08","#3a2c1c","#f8ecd8","翁"),
namahage:()=>kz("namahage","#0c0a08","#3a2c1c","#f8ecd8","鬼"),
amamehagi:()=>kz("amamehagi","#0c0a08","#3a2c1c","#f8ecd8","剥"),
toshidon:()=>kz("toshidon","#0c0a08","#3a2c1c","#f8ecd8","年"),
boze:()=>kz("boze","#0c0a08","#3a2c1c","#f8ecd8","赤"),
suneka:()=>kz("suneka","#0c0a08","#3a2c1c","#f8ecd8","戒"),
okunaisama:()=>kz("okunaisama","#0c0a08","#3a2c1c","#f8ecd8","奥"),
funadama:()=>kz("funadama","#0c0a08","#3a2c1c","#f8ecd8","船"),
sendaishiro:()=>kz("sendaishiro","#0c0a08","#3a2c1c","#f8ecd8","福"),
okame:()=>kz("okame","#0c0a08","#3a2c1c","#f8ecd8","福"),
hyottoko:()=>kz("hyottoko","#0c0a08","#3a2c1c","#f8ecd8","火"),
billiken:()=>kz("billiken","#0c0a08","#3a2c1c","#f8ecd8","笑"),
mayabunin:()=>kz("mayabunin","#0c0a06","#3a2a18","#f8ecd0","摩"),
ryunyo:()=>kz("ryunyo","#0c0a06","#3a2a18","#f8ecd0","竜"),
matoganyo:()=>kz("matoganyo","#0c0a06","#3a2a18","#f8ecd0","摩"),
rengeshiki:()=>kz("rengeshiki","#0c0a06","#3a2a18","#f8ecd0","蓮"),
mahapajapati:()=>kz("mahapajapati","#0c0a06","#3a2a18","#f8ecd0","姨"),
yashodhara:()=>kz("yashodhara","#0c0a06","#3a2a18","#f8ecd0","耶"),
sujata:()=>kz("sujata","#0c0a06","#3a2a18","#f8ecd0","乳"),
kushojin:()=>kz("kushojin","#0c0a06","#3a2a18","#f8ecd0","記"),
garanjin:()=>kz("garanjin","#0c0a06","#3a2a18","#f8ecd0","伽"),
bihagara:()=>kz("bihagara","#0c0a06","#3a2a18","#f8ecd0","畢"),
dione:()=>kz("dione","#0c0a08","#3a2c1c","#f8ecd8","ディ"),
eunomia:()=>kz("eunomia","#0c0a08","#3a2c1c","#f8ecd8","秩"),
dike:()=>kz("dike","#0c0a08","#3a2c1c","#f8ecd8","正"),
eirene:()=>kz("eirene","#0c0a08","#3a2c1c","#f8ecd8","和"),
circe:()=>kz("circe","#0c0a08","#3a2c1c","#f8ecd8","魔"),
daphne:()=>kz("daphne","#0c0a08","#3a2c1c","#f8ecd8","桂"),
echo:()=>kz("echo","#0c0a08","#3a2c1c","#f8ecd8","響"),
stheno:()=>kz("stheno","#0c0a08","#3a2c1c","#f8ecd8","力"),
euryale:()=>kz("euryale","#0c0a08","#3a2c1c","#f8ecd8","遠"),
aglauros:()=>kz("aglauros","#0c0a08","#3a2c1c","#f8ecd8","露"),
herse:()=>kz("herse","#0c0a08","#3a2c1c","#f8ecd8","露"),
pandrosos:()=>kz("pandrosos","#0c0a08","#3a2c1c","#f8ecd8","滴"),
peirene:()=>kz("peirene","#0c0a08","#3a2c1c","#f8ecd8","泉"),
arethusa:()=>kz("arethusa","#0c0a08","#3a2c1c","#f8ecd8","湧"),
pomona:()=>kz("pomona","#0c0a08","#3a2c1c","#f8ecd8","果"),
bellona:()=>kz("bellona","#0c0a08","#3a2c1c","#f8ecd8","戦"),
concordia:()=>kz("concordia","#0c0a08","#3a2c1c","#f8ecd8","和"),
libertas:()=>kz("libertas","#0c0a08","#3a2c1c","#f8ecd8","自"),
fides:()=>kz("fides","#0c0a08","#3a2c1c","#f8ecd8","信"),
spes:()=>kz("spes","#0c0a08","#3a2c1c","#f8ecd8","望"),
bonadea:()=>kz("bonadea","#0c0a08","#3a2c1c","#f8ecd8","善"),
juturna:()=>kz("juturna","#0c0a08","#3a2c1c","#f8ecd8","泉"),
carmenta:()=>kz("carmenta","#0c0a08","#3a2c1c","#f8ecd8","予"),
feronia:()=>kz("feronia","#0c0a08","#3a2c1c","#f8ecd8","野"),
libitina:()=>kz("libitina","#0c0a08","#3a2c1c","#f8ecd8","弔"),
flora:()=>kz("flora","#0c0a08","#3a2c1c","#f8ecd8","花"),
brynhildr:()=>kz("brynhildr","#0c0a08","#3a2c1c","#f8ecd8","炎"),
gudrun:()=>kz("gudrun","#0c0a08","#3a2c1c","#f8ecd8","嘆"),
magni:()=>kz("magni","#0c0a08","#3a2c1c","#f8ecd8","強"),
modi:()=>kz("modi","#0c0a08","#3a2c1c","#f8ecd8","勇"),
medb:()=>kz("medb","#0c0a08","#3a2c1c","#f8ecd8","女"),
scathach:()=>kz("scathach","#0c0a08","#3a2c1c","#f8ecd8","影"),
aoife:()=>kz("aoife","#0c0a08","#3a2c1c","#f8ecd8","戦"),
deirdre:()=>kz("deirdre","#0c0a08","#3a2c1c","#f8ecd8","哀"),
rhiannon:()=>kz("rhiannon","#0c0a08","#3a2c1c","#f8ecd8","馬"),
banba:()=>kz("banba","#0c0a08","#3a2c1c","#f8ecd8","バ"),
fodla:()=>kz("fodla","#0c0a08","#3a2c1c","#f8ecd8","フ"),
eriu:()=>kz("eriu","#0c0a08","#3a2c1c","#f8ecd8","エ"),
blodeuwedd:()=>kz("blodeuwedd","#0c0a08","#3a2c1c","#f8ecd8","梟"),
tulasi:()=>kz("tulasi","#040e08","#1a4a2a","#c8f0d8","聖"),
manasa:()=>kz("manasa","#040e08","#1a4a2a","#c8f0d8","蛇"),
svaha:()=>kz("svaha","#040e08","#1a4a2a","#c8f0d8","供"),
radha:()=>kz("radha","#040e08","#1a4a2a","#c8f0d8","恋"),
saranyu:()=>kz("saranyu","#040e08","#1a4a2a","#c8f0d8","影"),
saptarishi:()=>kz("saptarishi","#040e08","#1a4a2a","#c8f0d8","七"),
agastya:()=>kz("agastya","#040e08","#1a4a2a","#c8f0d8","海"),
narada:()=>kz("narada","#040e08","#1a4a2a","#c8f0d8","琴"),
vishvamitra:()=>kz("vishvamitra","#040e08","#1a4a2a","#c8f0d8","聖"),
vasishtha:()=>kz("vasishtha","#040e08","#1a4a2a","#c8f0d8","牛"),
pakhet:()=>kz("pakhet","#0c0a08","#3a2c1c","#f8ecd8","爪"),
amentet:()=>kz("amentet","#0c0a08","#3a2c1c","#f8ecd8","西"),
wenet:()=>kz("wenet","#0c0a08","#3a2c1c","#f8ecd8","兎"),
tayt:()=>kz("tayt","#0c0a08","#3a2c1c","#f8ecd8","織"),
kebechet:()=>kz("kebechet","#0c0a08","#3a2c1c","#f8ecd8","清"),
mehetweret:()=>kz("mehetweret","#0c0a08","#3a2c1c","#f8ecd8","洪"),
werethekau:()=>kz("werethekau","#0c0a08","#3a2c1c","#f8ecd8","呪"),
ninshubur:()=>kz("ninshubur","#0c0a08","#3a2c1c","#f8ecd8","使"),
gula:()=>kz("gula","#0c0a08","#3a2c1c","#f8ecd8","医"),
nisaba:()=>kz("nisaba","#0c0a08","#3a2c1c","#f8ecd8","筆"),
nanshe:()=>kz("nanshe","#0c0a08","#3a2c1c","#f8ecd8","魚"),
geshtinanna:()=>kz("geshtinanna","#0c0a08","#3a2c1c","#f8ecd8","葡"),
siduri:()=>kz("siduri","#0c0a08","#3a2c1c","#f8ecd8","酒"),
aya:()=>kz("aya","#0c0a08","#3a2c1c","#f8ecd8","暁"),
mako:()=>kz("mako","#0c0a08","#3a2c1c","#f8ecd8","寿"),
shokujo:()=>kz("shokujo","#0c0a08","#3a2c1c","#f8ecd8","織"),
rakushin:()=>kz("rakushin","#0c0a08","#3a2c1c","#f8ecd8","洛"),
mouba:()=>kz("mouba","#0c0a08","#3a2c1c","#f8ecd8","忘"),
shokun:()=>kz("shokun","#0c0a08","#3a2c1c","#f8ecd8","湘"),
gika:()=>kz("gika","#0c0a08","#3a2c1c","#f8ecd8","日"),
jogi:()=>kz("jogi","#0c0a08","#3a2c1c","#f8ecd8","月"),
reiso:()=>kz("reiso","#0c0a08","#3a2c1c","#f8ecd8","蚕"),
unchukun:()=>kz("unchukun","#0c0a08","#3a2c1c","#f8ecd8","雲"),
chalchiuhtlicue:()=>kz("chalchiuhtlicue","#0c0a08","#3a2c1c","#f8ecd8","水"),
tlazolteotl:()=>kz("tlazolteotl","#0c0a08","#3a2c1c","#f8ecd8","浄"),
chicomecoatl:()=>kz("chicomecoatl","#0c0a08","#3a2c1c","#f8ecd8","穀"),
mayahuel:()=>kz("mayahuel","#0c0a08","#3a2c1c","#f8ecd8","竜"),
coyolxauhqui:()=>kz("coyolxauhqui","#0c0a08","#3a2c1c","#f8ecd8","鈴"),
cihuacoatl:()=>kz("cihuacoatl","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
ixchel:()=>kz("ixchel","#0c0a08","#3a2c1c","#f8ecd8","月"),
ixquic:()=>kz("ixquic","#0c0a08","#3a2c1c","#f8ecd8","血"),
ixmucane:()=>kz("ixmucane","#0c0a08","#3a2c1c","#f8ecd8","祖"),
mamaocllo:()=>kz("mamaocllo","#0c0a08","#3a2c1c","#f8ecd8","織"),
mamacocha:()=>kz("mamacocha","#0c0a08","#3a2c1c","#f8ecd8","海"),
mamasara:()=>kz("mamasara","#0c0a08","#3a2c1c","#f8ecd8","実"),
urpihuachay:()=>kz("urpihuachay","#0c0a08","#3a2c1c","#f8ecd8","鳩"),
cavillaca:()=>kz("cavillaca","#0c0a08","#3a2c1c","#f8ecd8","海"),
gitchemanitou:()=>kz("gitchemanitou","#0c0a08","#3a2c1c","#f8ecd8","霊"),
changingwoman:()=>kz("changingwoman","#0c0a08","#3a2c1c","#f8ecd8","変"),
kokopelli:()=>kz("kokopelli","#0c0a08","#3a2c1c","#f8ecd8","笛"),
tawa:()=>kz("tawa","#0c0a08","#3a2c1c","#f8ecd8","日"),
sotuknang:()=>kz("sotuknang","#0c0a08","#3a2c1c","#f8ecd8","天"),
iktomi:()=>kz("iktomi","#0c0a08","#3a2c1c","#f8ecd8","蜘"),
monsterslayer:()=>kz("monsterslayer","#0c0a08","#3a2c1c","#f8ecd8","双"),
asaseya:()=>kz("asaseya","#0c0a08","#3a2c1c","#f8ecd8","地"),
nanabuluku:()=>kz("nanabuluku","#0c0a08","#3a2c1c","#f8ecd8","祖"),
oba_orisha:()=>kz("oba_orisha","#0c0a08","#3a2c1c","#f8ecd8","川"),
moremi:()=>kz("moremi","#0c0a08","#3a2c1c","#f8ecd8","勇"),
papahanaumoku:()=>kz("papahanaumoku","#0c0a08","#3a2c1c","#f8ecd8","島"),
namakaokahai:()=>kz("namakaokahai","#0c0a08","#3a2c1c","#f8ecd8","波"),
kapo:()=>kz("kapo","#0c0a08","#3a2c1c","#f8ecd8","舞"),
kamapuaa:()=>kz("kamapuaa","#0c0a08","#3a2c1c","#f8ecd8","豚"),
hineahuone:()=>kz("hineahuone","#0c0a08","#3a2c1c","#f8ecd8","土"),
mahuika:()=>kz("mahuika","#0c0a08","#3a2c1c","#f8ecd8","火"),
tawhirimatea:()=>kz("tawhirimatea","#0c0a08","#3a2c1c","#f8ecd8","風"),
rongo:()=>kz("rongo","#0c0a08","#3a2c1c","#f8ecd8","耕"),
haumiatiketike:()=>kz("haumiatiketike","#0c0a08","#3a2c1c","#f8ecd8","根"),
ruaumoko:()=>kz("ruaumoko","#0c0a08","#3a2c1c","#f8ecd8","震"),
tiki:()=>kz("tiki","#0c0a08","#3a2c1c","#f8ecd8","人"),
qat:()=>kz("qat","#0c0a08","#3a2c1c","#f8ecd8","造"),
hubal:()=>kz("hubal","#0c0a08","#3a2c1c","#f8ecd8","矢"),
allat:()=>kz("allat","#0c0a08","#3a2c1c","#f8ecd8","女"),
uzza:()=>kz("uzza","#0c0a08","#3a2c1c","#f8ecd8","力"),
manat:()=>kz("manat","#0c0a08","#3a2c1c","#f8ecd8","運"),
wadd:()=>kz("wadd","#0c0a08","#3a2c1c","#f8ecd8","愛"),
almaqah:()=>kz("almaqah","#0c0a08","#3a2c1c","#f8ecd8","牛"),
dushara:()=>kz("dushara","#0c0a08","#3a2c1c","#f8ecd8","山"),
shayalqawm:()=>kz("shayalqawm","#0c0a08","#3a2c1c","#f8ecd8","守"),
vohumanah:()=>kz("vohumanah","#0c0a08","#3a2c1c","#f8ecd8","善"),
armaiti:()=>kz("armaiti","#0c0a08","#3a2c1c","#f8ecd8","地"),
khshathra:()=>kz("khshathra","#0c0a08","#3a2c1c","#f8ecd8","王"),
haurvatat:()=>kz("haurvatat","#0c0a08","#3a2c1c","#f8ecd8","水"),
ameretat:()=>kz("ameretat","#0c0a08","#3a2c1c","#f8ecd8","不"),
fravashi:()=>kz("fravashi","#0c0a08","#3a2c1c","#f8ecd8","霊"),
apaosha:()=>kz("apaosha","#060406","#2a1a2a","#e8d0e8","旱"),
astovidatu:()=>kz("astovidatu","#060406","#2a1a2a","#e8d0e8","死"),
bushyasta:()=>kz("bushyasta","#060406","#2a1a2a","#e8d0e8","眠"),
jahi:()=>kz("jahi","#060406","#2a1a2a","#e8d0e8","惑"),
tengri:()=>kz("tengri","#0c0a08","#3a2c1c","#f8ecd8","天"),
ulgen:()=>kz("ulgen","#0c0a08","#3a2c1c","#f8ecd8","光"),
erlik:()=>kz("erlik","#0c0a08","#3a2c1c","#f8ecd8","冥"),
umay:()=>kz("umay","#0c0a08","#3a2c1c","#f8ecd8","母"),
etugen:()=>kz("etugen","#0c0a08","#3a2c1c","#f8ecd8","地"),
odeejen:()=>kz("odeejen","#0c0a08","#3a2c1c","#f8ecd8","炉"),
svantevit:()=>kz("svantevit","#0c0a08","#3a2c1c","#f8ecd8","四"),
triglav:()=>kz("triglav","#0c0a08","#3a2c1c","#f8ecd8","三"),
jarovit:()=>kz("jarovit","#0c0a08","#3a2c1c","#f8ecd8","春"),
radegast:()=>kz("radegast","#0c0a08","#3a2c1c","#f8ecd8","客"),
zorya:()=>kz("zorya","#0c0a08","#3a2c1c","#f8ecd8","暁"),
vesna:()=>kz("vesna","#0c0a08","#3a2c1c","#f8ecd8","芽"),
ilmatar:()=>kz("ilmatar","#0c0a08","#3a2c1c","#f8ecd8","空"),
tuoni:()=>kz("tuoni","#0c0a08","#3a2c1c","#f8ecd8","冥"),
loviatar:()=>kz("loviatar","#0c0a08","#3a2c1c","#f8ecd8","病"),
ikuturso:()=>kz("ikuturso","#0c0a08","#3a2c1c","#f8ecd8","海"),
medeina:()=>kz("medeina","#0c0a08","#3a2c1c","#f8ecd8","森"),
kantokorkamuy:()=>kz("kantokorkamuy","#0c0a08","#3a2c1c","#f8ecd8","天"),
payokakamuy:()=>kz("payokakamuy","#0c0a08","#3a2c1c","#f8ecd8","疫"),
chisekorkamuy:()=>kz("chisekorkamuy","#0c0a08","#3a2c1c","#f8ecd8","家"),
nusakorkamuy:()=>kz("nusakorkamuy","#0c0a08","#3a2c1c","#f8ecd8","幣"),
hasinawukkamuy:()=>kz("hasinawukkamuy","#0c0a08","#3a2c1c","#f8ecd8","狩"),
sanghyangwidhi:()=>kz("sanghyangwidhi","#0c0a08","#3a2c1c","#f8ecd8","一"),
maethorani:()=>kz("maethorani","#0c0a08","#3a2c1c","#f8ecd8","地"),
phraphum:()=>kz("phraphum","#0c0a08","#3a2c1c","#f8ecd8","土"),
thirtysevennat:()=>kz("thirtysevennat","#0c0a08","#3a2c1c","#f8ecd8","ナ"),
mahagiri:()=>kz("mahagiri","#0c0a08","#3a2c1c","#f8ecd8","鍛"),
sontinh:()=>kz("sontinh","#0c0a08","#3a2c1c","#f8ecd8","山"),
thuytinh:()=>kz("thuytinh","#0c0a08","#3a2c1c","#f8ecd8","水"),
chudongtu:()=>kz("chudongtu","#0c0a08","#3a2c1c","#f8ecd8","渚"),
kuzunoha:()=>kz("kuzunoha","#060a0a","#1a2a2a","#e0ece8","葛"),
oiwa:()=>kz("oiwa","#060a0a","#1a2a2a","#e0ece8","岩"),
okiku:()=>kz("okiku","#060a0a","#1a2a2a","#e0ece8","皿"),
kasane:()=>kz("kasane","#060a0a","#1a2a2a","#e0ece8","累"),
sodemogi:()=>kz("sodemogi","#060a0a","#1a2a2a","#e0ece8","袖"),
futtachi:()=>kz("futtachi","#060a0a","#1a2a2a","#e0ece8","経"),
mayoiga:()=>kz("mayoiga","#060a0a","#1a2a2a","#e0ece8","迷"),
seko:()=>kz("seko","#060a0a","#1a2a2a","#e0ece8","勢"),
kubikireuma:()=>kz("kubikireuma","#060a0a","#1a2a2a","#e0ece8","馬"),
kanadama:()=>kz("kanadama","#060a0a","#1a2a2a","#e0ece8","金"),
yanari:()=>kz("yanari","#060a0a","#1a2a2a","#e0ece8","鳴"),
nobusuma:()=>kz("nobusuma","#060a0a","#1a2a2a","#e0ece8","衾"),
taniwha:()=>kz("taniwha","#060a0a","#1a2a2a","#e0ece8","守"),
moo:()=>kz("moo","#060a0a","#1a2a2a","#e0ece8","蜥"),
menehune:()=>kz("menehune","#060a0a","#1a2a2a","#e0ece8","小"),
patupaiarehe:()=>kz("patupaiarehe","#060a0a","#1a2a2a","#e0ece8","霧"),
homunculus:()=>kz("homunculus","#060a0a","#1a2a2a","#e0ece8","瓶"),
bannik:()=>kz("bannik","#060a0a","#1a2a2a","#e0ece8","湯"),
ovinnik:()=>kz("ovinnik","#060a0a","#1a2a2a","#e0ece8","穀"),
polevik:()=>kz("polevik","#060a0a","#1a2a2a","#e0ece8","畑"),
poludnitsa:()=>kz("poludnitsa","#060a0a","#1a2a2a","#e0ece8","昼"),
likho:()=>kz("likho","#060a0a","#1a2a2a","#e0ece8","一"),
aossi:()=>kz("aossi","#060a0a","#1a2a2a","#e0ece8","丘"),
caitsith:()=>kz("caitsith","#060a0a","#1a2a2a","#e0ece8","猫"),
cusith:()=>kz("cusith","#060a0a","#1a2a2a","#e0ece8","犬"),
fachan:()=>kz("fachan","#060a0a","#1a2a2a","#e0ece8","片"),
merrow:()=>kz("merrow","#060a0a","#1a2a2a","#e0ece8","海"),
glaistig:()=>kz("glaistig","#060a0a","#1a2a2a","#e0ece8","緑"),
nessie:()=>kz("nessie","#060a0a","#1a2a2a","#e0ece8","湖"),
olgoikhorkhoi:()=>kz("olgoikhorkhoi","#060a0a","#1a2a2a","#e0ece8","砂"),
golem:()=>kz("golem","#0c0a08","#3a2c1c","#f8ecd8","土"),
gargoyle:()=>kz("gargoyle","#0c0a08","#3a2c1c","#f8ecd8","樋"),
seaserpent:()=>kz("seaserpent","#0c0a08","#3a2c1c","#f8ecd8","海"),
zmey:()=>kz("zmey","#0c0a08","#3a2c1c","#f8ecd8","竜"),
amaymon:()=>kz("amaymon","#060406","#2a1a2a","#e8d0e8","東"),
egyn:()=>kz("egyn","#060406","#2a1a2a","#e8d0e8","北"),
oriens:()=>kz("oriens","#060406","#2a1a2a","#e8d0e8","昇"),
clauneck:()=>kz("clauneck","#060406","#2a1a2a","#e8d0e8","財"),
surgat:()=>kz("surgat","#060406","#2a1a2a","#e8d0e8","鍵"),
frimost:()=>kz("frimost","#060406","#2a1a2a","#e8d0e8","惑"),
magoth:()=>kz("magoth","#060406","#2a1a2a","#e8d0e8","幻"),
yanganytan:()=>kz("yanganytan","#060406","#2a1a2a","#e8d0e8","燭"),
demogorgon:()=>kz("demogorgon","#060406","#2a1a2a","#e8d0e8","源"),
tsuchinoko:()=>kz("tsuchinoko","#060a0a","#1a2a2a","#e0ece8","槌"),
bakekujira:()=>kz("bakekujira","#060a0a","#1a2a2a","#e0ece8","鯨"),
amefurikozo:()=>kz("amefurikozo","#060a0a","#1a2a2a","#e0ece8","雨"),
amazakebaba:()=>kz("amazakebaba","#060a0a","#1a2a2a","#e0ece8","酒"),
akateko:()=>kz("akateko","#060a0a","#1a2a2a","#e0ece8","赤"),
okubi:()=>kz("okubi","#060a0a","#1a2a2a","#e0ece8","首"),
bakezori:()=>kz("bakezori","#060a0a","#1a2a2a","#e0ece8","履"),
uwan:()=>kz("uwan","#060a0a","#1a2a2a","#e0ece8","鳴"),
aonyobo:()=>kz("aonyobo","#060a0a","#1a2a2a","#e0ece8","眉"),
furaribi:()=>kz("furaribi","#060a0a","#1a2a2a","#e0ece8","揺"),
yomotsushikome:()=>kz("yomotsushikome","#060a0a","#1a2a2a","#e0ece8","黄"),
harionago:()=>kz("harionago","#060a0a","#1a2a2a","#e0ece8","針"),
onikuma:()=>kz("onikuma","#060a0a","#1a2a2a","#e0ece8","熊"),
mikaribaba:()=>kz("mikaribaba","#060a0a","#1a2a2a","#e0ece8","箕"),
menreiki:()=>kz("menreiki","#060a0a","#1a2a2a","#e0ece8","面"),
akurojinnohi:()=>kz("akurojinnohi","#060a0a","#1a2a2a","#e0ece8","悪"),
ashimagari:()=>kz("ashimagari","#060a0a","#1a2a2a","#e0ece8","絡"),
kidomaru:()=>kz("kidomaru","#060a0a","#1a2a2a","#e0ece8","童"),
furuutsubo:()=>kz("furuutsubo","#060a0a","#1a2a2a","#e0ece8","靫"),
ikuchi:()=>kz("ikuchi","#060a0a","#1a2a2a","#e0ece8","長"),
chochinbi:()=>kz("chochinbi","#060a0a","#1a2a2a","#e0ece8","灯"),
oketsu:()=>kz("oketsu","#060a0a","#1a2a2a","#e0ece8","産"),
obariyon:()=>kz("obariyon","#060a0a","#1a2a2a","#e0ece8","負"),
kechibi:()=>kz("kechibi","#060a0a","#1a2a2a","#e0ece8","怨"),
shidaidaka:()=>kz("shidaidaka","#060a0a","#1a2a2a","#e0ece8","高"),
umizato:()=>kz("umizato","#060a0a","#1a2a2a","#e0ece8","琵"),
rojinnohi:()=>kz("rojinnohi","#060a0a","#1a2a2a","#e0ece8","老"),
okurisuzume:()=>kz("okurisuzume","#060a0a","#1a2a2a","#e0ece8","雀"),
yashimanohageda:()=>kz("yashimanohageda","#060a0a","#1a2a2a","#e0ece8","禿"),
shunobon:()=>kz("shunobon","#060a0a","#1a2a2a","#e0ece8","朱"),
mamedanuki:()=>kz("mamedanuki","#060a0a","#1a2a2a","#e0ece8","豆"),
azukihakari:()=>kz("azukihakari","#060a0a","#1a2a2a","#e0ece8","豆"),
gangikozo:()=>kz("gangikozo","#060a0a","#1a2a2a","#e0ece8","牙"),
kyuso:()=>kz("kyuso","#060a0a","#1a2a2a","#e0ece8","鼠"),
enko_kappa:()=>kz("enko_kappa","#060a0a","#1a2a2a","#e0ece8","猿"),
momonjii:()=>kz("momonjii","#060a0a","#1a2a2a","#e0ece8","爺"),
ishinagenjo:()=>kz("ishinagenjo","#060a0a","#1a2a2a","#e0ece8","石"),
suzurinotamashii:()=>kz("suzurinotamashii","#060a0a","#1a2a2a","#e0ece8","硯"),
kyorinrin:()=>kz("kyorinrin","#060a0a","#1a2a2a","#e0ece8","経"),
korori:()=>kz("korori","#060a0a","#1a2a2a","#e0ece8","疫"),
kaichigo:()=>kz("kaichigo","#060a0a","#1a2a2a","#e0ece8","貝"),
inenbi:()=>kz("inenbi","#060a0a","#1a2a2a","#e0ece8","念"),
nodeppo:()=>kz("nodeppo","#060a0a","#1a2a2a","#e0ece8","蝙"),
jubokko:()=>kz("jubokko","#060a0a","#1a2a2a","#e0ece8","樹"),
nanatsuhiro:()=>kz("nanatsuhiro","#060a0a","#1a2a2a","#e0ece8","尋"),
sanmotogorozaemon:()=>kz("sanmotogorozaemon","#060a0a","#1a2a2a","#e0ece8","魔"),
ushirogami:()=>kz("ushirogami","#060a0a","#1a2a2a","#e0ece8","後"),
kowai:()=>kz("kowai","#060a0a","#1a2a2a","#e0ece8","異"),
aburabo:()=>kz("aburabo","#060a0a","#1a2a2a","#e0ece8","油"),
moreya:()=>kz("moreya","#0c0a08","#3a2c1c","#f8ecd8","洩"),
moritaku:()=>kz("moritaku","#0c0a08","#3a2c1c","#f8ecd8","宅"),
chikato:()=>kz("chikato","#0c0a08","#3a2c1c","#f8ecd8","鹿"),
kodamahiko:()=>kz("kodamahiko","#0c0a08","#3a2c1c","#f8ecd8","玉"),
katakurabe:()=>kz("katakurabe","#0c0a08","#3a2c1c","#f8ecd8","倉"),
morita:()=>kz("morita","#0c0a08","#3a2c1c","#f8ecd8","達"),
izuhayao:()=>kz("izuhayao","#0c0a08","#3a2c1c","#f8ecd8","早"),
yatsuagatasukune:()=>kz("yatsuagatasukune","#0c0a08","#3a2c1c","#f8ecd8","縣"),
aizuhime:()=>kz("aizuhime","#0c0a08","#3a2c1c","#f8ecd8","津"),
takeminakatahikokamiwake:()=>kz("takeminakatahikokamiwake","#0c0a08","#3a2c1c","#f8ecd8","別"),
takeiootomonushi:()=>kz("takeiootomonushi","#0c0a08","#3a2c1c","#f8ecd8","居"),
yatsukao:()=>kz("yatsukao","#0c0a08","#3a2c1c","#f8ecd8","矢"),
amenomichine:()=>kz("amenomichine","#0c0a08","#3a2c1c","#f8ecd8","道"),
wakahirume:()=>kz("wakahirume","#0c0a08","#3a2c1c","#f8ecd8","稚"),
isetsuhiko:()=>kz("isetsuhiko","#0c0a08","#3a2c1c","#f8ecd8","風"),
omizunu:()=>kz("omizunu","#0c0a08","#3a2c1c","#f8ecd8","水"),
kunisatsuchi:()=>kz("kunisatsuchi","#0c0a08","#3a2c1c","#f8ecd8","槌"),
amenooshihi:()=>kz("amenooshihi","#0c0a08","#3a2c1c","#f8ecd8","弓"),
amatsukume:()=>kz("amatsukume","#0c0a08","#3a2c1c","#f8ecd8","久"),
takehiratori:()=>kz("takehiratori","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
nainokami:()=>kz("nainokami","#0c0a08","#3a2c1c","#f8ecd8","震"),
tahirikishimarumi:()=>kz("tahirikishimarumi","#0c0a08","#3a2c1c","#f8ecd8","島"),
kayanarumi:()=>kz("kayanarumi","#0c0a08","#3a2c1c","#f8ecd8","飛"),
mikahayahi:()=>kz("mikahayahi","#0c0a08","#3a2c1c","#f8ecd8","甕"),
toyohiwake:()=>kz("toyohiwake","#0c0a08","#3a2c1c","#f8ecd8","豊"),
nagashiraha:()=>kz("nagashiraha","#0c0a08","#3a2c1c","#f8ecd8","麻"),
sashikuniookami:()=>kz("sashikuniookami","#0c0a08","#3a2c1c","#f8ecd8","刺"),
konohanachiru:()=>kz("konohanachiru","#0c0a08","#3a2c1c","#f8ecd8","散"),
mihotsuhime:()=>kz("mihotsuhime","#0c0a08","#3a2c1c","#f8ecd8","穂"),
utsushihikanasaku:()=>kz("utsushihikanasaku","#0c0a08","#3a2c1c","#f8ecd8","穂"),
sahohime:()=>kz("sahohime","#0c0a08","#3a2c1c","#f8ecd8","春"),
kushimachi:()=>kz("kushimachi","#0c0a08","#3a2c1c","#f8ecd8","占"),
tamahime:()=>kz("tamahime","#0c0a08","#3a2c1c","#f8ecd8","恋"),
sugane:()=>kz("sugane","#0c0a08","#3a2c1c","#f8ecd8","須"),
unochihiko:()=>kz("unochihiko","#0c0a08","#3a2c1c","#f8ecd8","潮"),
kihisakamitakahiko:()=>kz("kihisakamitakahiko","#0c0a08","#3a2c1c","#f8ecd8","峰"),
takuzudama:()=>kz("takuzudama","#0c0a08","#3a2c1c","#f8ecd8","対"),
adakayanushitakikihime:()=>kz("adakayanushitakikihime","#0c0a08","#3a2c1c","#f8ecd8","滝"),
amatsukunitama:()=>kz("amatsukunitama","#0c0a08","#3a2c1c","#f8ecd8","国"),
hikosachi:()=>kz("hikosachi","#0c0a08","#3a2c1c","#f8ecd8","盾"),
matamatsukutamanomurahime:()=>kz("matamatsukutamanomurahime","#0c0a08","#3a2c1c","#f8ecd8","朝"),
amenotomi:()=>kz("amenotomi","#0c0a08","#3a2c1c","#f8ecd8","富"),
kunioshitomi:()=>kz("kunioshitomi","#0c0a08","#3a2c1c","#f8ecd8","富"),
torinarumi:()=>kz("torinarumi","#0c0a08","#3a2c1c","#f8ecd8","鳴"),
tootsuyamasakitarashi:()=>kz("tootsuyamasakitarashi","#0c0a08","#3a2c1c","#f8ecd8","岬"),
ashinadaka:()=>kz("ashinadaka","#0c0a08","#3a2c1c","#f8ecd8","葦"),
amenohibaraoshinadomi:()=>kz("amenohibaraoshinadomi","#0c0a08","#3a2c1c","#f8ecd8","原"),
yashimamuji:()=>kz("yashimamuji","#0c0a08","#3a2c1c","#f8ecd8","島"),
futemimi:()=>kz("futemimi","#0c0a08","#3a2c1c","#f8ecd8","布"),
funozuno:()=>kz("funozuno","#0c0a08","#3a2c1c","#f8ecd8","蔓"),
fuhanomojikunusunu:()=>kz("fuhanomojikunusunu","#0c0a08","#3a2c1c","#f8ecd8","蕾"),
hinaterinukatabichioikochini:()=>kz("hinaterinukatabichioikochini","#0c0a08","#3a2c1c","#f8ecd8","照"),
hikawahime:()=>kz("hikawahime","#0c0a08","#3a2c1c","#f8ecd8","河"),
fukafuchinomizuyarehana:()=>kz("fukafuchinomizuyarehana","#0c0a08","#3a2c1c","#f8ecd8","淵"),
iiyorihiko:()=>kz("iiyorihiko","#0c0a08","#3a2c1c","#f8ecd8","飯"),
oonutehime:()=>kz("oonutehime","#0c0a08","#3a2c1c","#f8ecd8","鐸"),
amenohiritome:()=>kz("amenohiritome","#0c0a08","#3a2c1c","#f8ecd8","洲"),
kushiyatama:()=>kz("kushiyatama","#0c0a08","#3a2c1c","#f8ecd8","鵜"),
yametsuhime:()=>kz("yametsuhime","#0c0a08","#3a2c1c","#f8ecd8","八"),
shiomitsutama:()=>kz("shiomitsutama","#0c0a08","#3a2c1c","#f8ecd8","潮"),
nyoihoju:()=>kz("nyoihoju","#0c0a08","#3a2c1c","#f8ecd8","珠"),
heki:()=>kz("heki","#0c0a08","#3a2c1c","#f8ecd8","璧"),
kashinoheki:()=>kz("kashinoheki","#0c0a08","#3a2c1c","#f8ecd8","完"),
jet:()=>kz("jet","#0a0a0e","#2a2a3a","#f0f0ff","黒"),
nephrite:()=>kz("nephrite","#0a0a0e","#2a2a3a","#f0f0ff","玉"),
padparadscha:()=>kz("padparadscha","#0a0a0e","#2a2a3a","#f0f0ff","蓮"),
kohinoor:()=>kz("kohinoor","#0a0a0e","#2a2a3a","#f0f0ff","光"),
hopediamond:()=>kz("hopediamond","#0a0a0e","#2a2a3a","#f0f0ff","青"),
blackprinceruby:()=>kz("blackprinceruby","#0a0a0e","#2a2a3a","#f0f0ff","紅"),
toadstone:()=>kz("toadstone","#0a0a0e","#2a2a3a","#f0f0ff","蟇"),
aetites:()=>kz("aetites","#0a0a0e","#2a2a3a","#f0f0ff","鷲"),
tamamonomae:()=>kz("tamamonomae","#060a0a","#1a2a2a","#e0ece8","藻"),
gagoze:()=>kz("gagoze","#060a0a","#1a2a2a","#e0ece8","鐘"),
zenkigoki:()=>kz("zenkigoki","#060a0a","#1a2a2a","#e0ece8","従"),
ura:()=>kz("ura","#060a0a","#1a2a2a","#e0ece8","温"),
shinnoakugoro:()=>kz("shinnoakugoro","#060a0a","#1a2a2a","#e0ece8","魔"),
mujina:()=>kz("mujina","#060a0a","#1a2a2a","#e0ece8","狢"),
kijo:()=>kz("kijo","#060a0a","#1a2a2a","#e0ece8","般"),
rajomonnooni:()=>kz("rajomonnooni","#060a0a","#1a2a2a","#e0ece8","門"),
akuroo:()=>kz("akuroo","#060a0a","#1a2a2a","#e0ece8","陸"),
hachimendaio:()=>kz("hachimendaio","#060a0a","#1a2a2a","#e0ece8","八"),
amabiko:()=>kz("amabiko","#060a0a","#1a2a2a","#e0ece8","彦"),
jinjahime:()=>kz("jinjahime","#060a0a","#1a2a2a","#e0ece8","姫"),
kuko:()=>kz("kuko","#060a0a","#1a2a2a","#e0ece8","空"),
osankitsune:()=>kz("osankitsune","#060a0a","#1a2a2a","#e0ece8","狐"),
ogumo:()=>kz("ogumo","#060a0a","#1a2a2a","#e0ece8","蜘"),
koromodako:()=>kz("koromodako","#060a0a","#1a2a2a","#e0ece8","蛸"),
kuragenohinotama:()=>kz("kuragenohinotama","#060a0a","#1a2a2a","#e0ece8","海"),
namikozo:()=>kz("namikozo","#060a0a","#1a2a2a","#e0ece8","波"),
shamichoro:()=>kz("shamichoro","#060a0a","#1a2a2a","#e0ece8","三"),
mokugyodaruma:()=>kz("mokugyodaruma","#060a0a","#1a2a2a","#e0ece8","木"),
sorobanbozu:()=>kz("sorobanbozu","#060a0a","#1a2a2a","#e0ece8","算"),
sansei:()=>kz("sansei","#060a0a","#1a2a2a","#e0ece8","山"),
kokibi:()=>kz("kokibi","#060a0a","#1a2a2a","#e0ece8","雉"),
kinkakuginkaku:()=>kz("kinkakuginkaku","#060a0a","#1a2a2a","#e0ece8","角"),
gochinyorai:()=>kz("gochinyorai","#0c0a06","#3a2a18","#f8ecd0","智"),
taizogobutsu:()=>kz("taizogobutsu","#0c0a06","#3a2a18","#f8ecd0","蓮"),
jikongobutsu:()=>kz("jikongobutsu","#0c0a06","#3a2a18","#f8ecd0","持"),
vasudhara:()=>kz("vasudhara","#0c0a06","#3a2a18","#f8ecd0","財"),
enmaten:()=>kz("enmaten","#0c0a06","#3a2a18","#f8ecd0","焔"),
shichimentennyo:()=>kz("shichimentennyo","#0c0a06","#3a2a18","#f8ecd0","面"),
nijushishoten:()=>kz("nijushishoten","#0c0a06","#3a2a18","#f8ecd0","護"),
tennin:()=>kz("tennin","#0c0a06","#3a2a18","#f8ecd0","天"),
gaki:()=>kz("gaki","#0c0a06","#3a2a18","#f8ecd0","餓"),
uhodoji:()=>kz("uhodoji","#0c0a08","#3a2c1c","#f8ecd8","雨"),
suzukagozen:()=>kz("suzukagozen","#0c0a08","#3a2c1c","#f8ecd8","鈴"),
smithsonite:()=>kz("smithsonite","#0a0a0e","#2a2a3a","#f0f0ff","癒"),
magnesite:()=>kz("magnesite","#0a0a0e","#2a2a3a","#f0f0ff","静"),
poudretteite:()=>kz("poudretteite","#0a0a0e","#2a2a3a","#f0f0ff","愛"),
jeremejevite:()=>kz("jeremejevite","#0a0a0e","#2a2a3a","#f0f0ff","澄"),
phosphophyllite:()=>kz("phosphophyllite","#0a0a0e","#2a2a3a","#f0f0ff","繊"),
okenite:()=>kz("okenite","#0a0a0e","#2a2a3a","#f0f0ff","柔"),
pezzottaite:()=>kz("pezzottaite","#0a0a0e","#2a2a3a","#f0f0ff","喜"),
vivianite:()=>kz("vivianite","#0a0a0e","#2a2a3a","#f0f0ff","再"),
epidote:()=>kz("epidote","#0a0a0e","#2a2a3a","#f0f0ff","育"),
datolite:()=>kz("datolite","#0a0a0e","#2a2a3a","#f0f0ff","整"),
grandidierite:()=>kz("grandidierite","#0a0a0e","#2a2a3a","#f0f0ff","和"),
phenakite:()=>kz("phenakite","#0a0a0e","#2a2a3a","#f0f0ff","覚"),
petalite:()=>kz("petalite","#0a0a0e","#2a2a3a","#f0f0ff","静"),
danburite:()=>kz("danburite","#0a0a0e","#2a2a3a","#f0f0ff","光"),
herderite:()=>kz("herderite","#0a0a0e","#2a2a3a","#f0f0ff","閃"),
baryte:()=>kz("baryte","#0a0a0e","#2a2a3a","#f0f0ff","重"),
hauyne:()=>kz("hauyne","#0a0a0e","#2a2a3a","#f0f0ff","藍"),
benitoite:()=>kz("benitoite","#0a0a0e","#2a2a3a","#f0f0ff","導"),
serendibite:()=>kz("serendibite","#0a0a0e","#2a2a3a","#f0f0ff","偶"),
astrophyllite:()=>kz("astrophyllite","#0a0a0e","#2a2a3a","#f0f0ff","星"),
shattuckite:()=>kz("shattuckite","#0a0a0e","#2a2a3a","#f0f0ff","話"),
cavansite:()=>kz("cavansite","#0a0a0e","#2a2a3a","#f0f0ff","宙"),
ulexite:()=>kz("ulexite","#0a0a0e","#2a2a3a","#f0f0ff","視"),
halite:()=>kz("halite","#0a0a0e","#2a2a3a","#f0f0ff","清"),
calcite:()=>kz("calcite","#0a0a0e","#2a2a3a","#f0f0ff","活"),
cristobalite:()=>kz("cristobalite","#0a0a0e","#2a2a3a","#f0f0ff","雪"),
lechatelierite:()=>kz("lechatelierite","#0a0a0e","#2a2a3a","#f0f0ff","雷"),
staurolite:()=>kz("staurolite","#0a0a0e","#2a2a3a","#f0f0ff","十"),
titanite:()=>kz("titanite","#0a0a0e","#2a2a3a","#f0f0ff","輝"),
moissanite:()=>kz("moissanite","#0a0a0e","#2a2a3a","#f0f0ff","宙"),
dumortierite:()=>kz("dumortierite","#0a0a0e","#2a2a3a","#f0f0ff","意"),
painite:()=>kz("painite","#0a0a0e","#2a2a3a","#f0f0ff","稀"),
cinnabar:()=>kz("cinnabar","#0a0a0e","#2a2a3a","#f0f0ff","朱"),
nativegold:()=>kz("nativegold","#0a0a0e","#2a2a3a","#f0f0ff","金"),
amaterasuite:()=>kz("amaterasuite","#0a0a0e","#2a2a3a","#f0f0ff","照"),
takamagahara:()=>kz("takamagahara","#0c0a08","#4a3c1c","#fff0c8","天"),
asgard:()=>kz("asgard","#0c0a08","#4a3c1c","#fff0c8","宮"),
olympus:()=>kz("olympus","#0c0a08","#4a3c1c","#fff0c8","山"),
heaven_christ:()=>kz("heaven_christ","#0c0a08","#4a3c1c","#fff0c8","国"),
valhalla:()=>kz("valhalla","#0c0a08","#4a3c1c","#fff0c8","盾"),
vaikuntha:()=>kz("vaikuntha","#0c0a08","#4a3c1c","#fff0c8","蓮"),
kailasa:()=>kz("kailasa","#0c0a08","#4a3c1c","#fff0c8","嶺"),
tori_ten:()=>kz("tori_ten","#0c0a08","#4a3c1c","#fff0c8","三"),
kunlun:()=>kz("kunlun","#0c0a08","#4a3c1c","#fff0c8","崙"),
kamuimosir:()=>kz("kamuimosir","#0c0a08","#4a3c1c","#fff0c8","神"),
gokuraku:()=>kz("gokuraku","#0c0608","#4a2438","#ffe0ee","楽"),
joruri:()=>kz("joruri","#0c0608","#4a2438","#ffe0ee","瑠"),
tosotsuten:()=>kz("tosotsuten","#0c0608","#4a2438","#ffe0ee","弥"),
myoki:()=>kz("myoki","#0c0608","#4a2438","#ffe0ee","喜"),
fudaraku:()=>kz("fudaraku","#0c0608","#4a2438","#ffe0ee","観"),
ryozen:()=>kz("ryozen","#0c0608","#4a2438","#ffe0ee","鷲"),
mitsugon:()=>kz("mitsugon","#0c0608","#4a2438","#ffe0ee","密"),
rengezo:()=>kz("rengezo","#0c0608","#4a2438","#ffe0ee","華"),
yomi:()=>kz("yomi","#05060c","#1c1c3a","#c8c8f0","泉"),
hades_world:()=>kz("hades_world","#05060c","#1c1c3a","#c8c8f0","冥"),
duat:()=>kz("duat","#05060c","#1c1c3a","#c8c8f0","夜"),
niflheim:()=>kz("niflheim","#05060c","#1c1c3a","#c8c8f0","霧"),
helheim:()=>kz("helheim","#05060c","#1c1c3a","#c8c8f0","棺"),
sheol:()=>kz("sheol","#05060c","#1c1c3a","#c8c8f0","陰"),
irkalla:()=>kz("irkalla","#05060c","#1c1c3a","#c8c8f0","門"),
mictlan:()=>kz("mictlan","#05060c","#1c1c3a","#c8c8f0","骨"),
xibalba:()=>kz("xibalba","#05060c","#1c1c3a","#c8c8f0","闇"),
pokunamosir:()=>kz("pokunamosir","#05060c","#1c1c3a","#c8c8f0","地"),
hachidai:()=>kz("hachidai","#0c0404","#4a1410","#ffb8a0","獄"),
hakkan:()=>kz("hakkan","#0c0404","#4a1410","#ffb8a0","寒"),
naraka:()=>kz("naraka","#0c0404","#4a1410","#ffb8a0","罰"),
gehenna:()=>kz("gehenna","#0c0404","#4a1410","#ffb8a0","炎"),
jahannam:()=>kz("jahannam","#0c0404","#4a1410","#ffb8a0","火"),
tokoyo:()=>kz("tokoyo","#040c08","#1c4a2c","#d0f8d8","常"),
tirnanog:()=>kz("tirnanog","#040c08","#1c4a2c","#d0f8d8","若"),
avalon:()=>kz("avalon","#040c08","#1c4a2c","#d0f8d8","林"),
horai:()=>kz("horai","#040c08","#1c4a2c","#d0f8d8","蓬"),
eden:()=>kz("eden","#040c08","#1c4a2c","#d0f8d8","園"),
elysium:()=>kz("elysium","#040c08","#1c4a2c","#d0f8d8","野"),
jannah:()=>kz("jannah","#040c08","#1c4a2c","#d0f8d8","園"),
aaru:()=>kz("aaru","#040c08","#1c4a2c","#d0f8d8","麦"),
magmell:()=>kz("magmell","#040c08","#1c4a2c","#d0f8d8","野"),
togenkyo:()=>kz("togenkyo","#040c08","#1c4a2c","#d0f8d8","桃"),
shambhala:()=>kz("shambhala","#040c08","#1c4a2c","#d0f8d8","雪"),
hesperides:()=>kz("hesperides","#040c08","#1c4a2c","#d0f8d8","林"),
nenokuni:()=>kz("nenokuni","#04100e","#1a3c38","#c8f0e8","根"),
jotunheim:()=>kz("jotunheim","#04100e","#1a3c38","#c8f0e8","巨"),
alfheim:()=>kz("alfheim","#04100e","#1a3c38","#c8f0e8","光"),
svartalfheim:()=>kz("svartalfheim","#04100e","#1a3c38","#c8f0e8","黒"),
muspelheim:()=>kz("muspelheim","#04100e","#1a3c38","#c8f0e8","炎"),
vanaheim:()=>kz("vanaheim","#04100e","#1a3c38","#c8f0e8","海"),
kakurezato:()=>kz("kakurezato","#04100e","#1a3c38","#c8f0e8","隠"),
annwn:()=>kz("annwn","#04100e","#1a3c38","#c8f0e8","釜"),
ryugu:()=>kz("ryugu","#04100e","#1a3c38","#c8f0e8","宮"),
sanzu:()=>kz("sanzu","#08060e","#2c2444","#e0d8f8","渡"),
yomotsuhirasaka:()=>kz("yomotsuhirasaka","#08060e","#2c2444","#e0d8f8","坂"),
saino:()=>kz("saino","#08060e","#2c2444","#e0d8f8","石"),
purgatory:()=>kz("purgatory","#08060e","#2c2444","#e0d8f8","浄"),
limbo:()=>kz("limbo","#08060e","#2c2444","#e0d8f8","縁"),
styx_river:()=>kz("styx_river","#08060e","#2c2444","#e0d8f8","川"),
acheron:()=>kz("acheron","#08060e","#2c2444","#e0d8f8","嘆"),
lethe:()=>kz("lethe","#08060e","#2c2444","#e0d8f8","忘"),
gjoll:()=>kz("gjoll","#08060e","#2c2444","#e0d8f8","橋"),
bifrost:()=>kz("bifrost","#08060e","#2c2444","#e0d8f8","虹"),
sirat:()=>kz("sirat","#08060e","#2c2444","#e0d8f8","橋"),
chuu:()=>kz("chuu","#08060e","#2c2444","#e0d8f8","四"),
shumisen:()=>kz("shumisen","#03040c","#1a2650","#d0e0ff","山"),
sanzendaisen:()=>kz("sanzendaisen","#03040c","#1a2650","#d0e0ff","千"),
sangai:()=>kz("sangai","#03040c","#1a2650","#d0e0ff","界"),
rokudo:()=>kz("rokudo","#03040c","#1a2650","#d0e0ff","輪"),
jikkai:()=>kz("jikkai","#03040c","#1a2650","#d0e0ff","十"),
ninerealms:()=>kz("ninerealms","#03040c","#1a2650","#d0e0ff","九"),
ginnungagap:()=>kz("ginnungagap","#03040c","#1a2650","#d0e0ff","虚"),
ashiharanonakatsukuni:()=>kz("ashiharanonakatsukuni","#03040c","#1a2650","#d0e0ff","葦"),
midgard:()=>kz("midgard","#03040c","#1a2650","#d0e0ff","環"),
ryokaimandara:()=>kz("ryokaimandara","#0c0a06","#3a2a18","#f8ecd0","両"),
nihonmikkyomandara:()=>kz("nihonmikkyomandara","#0c0a06","#3a2a18","#f8ecd0","密"),
bessonmandara:()=>kz("bessonmandara","#0c0a06","#3a2a18","#f8ecd0","尊"),
taizokyusonmandara:()=>kz("taizokyusonmandara","#0c0a06","#3a2a18","#f8ecd0","九"),
jodomandara:()=>kz("jodomandara","#0c0a06","#3a2a18","#f8ecd0","浄"),
rittaimandara:()=>kz("rittaimandara","#0c0a06","#3a2a18","#f8ecd0","立"),
sunamandara:()=>kz("sunamandara","#0c0a06","#3a2a18","#f8ecd0","砂"),
kalachakramandara:()=>kz("kalachakramandara","#0c0a06","#3a2a18","#f8ecd0","時"),
tibetmandara:()=>kz("tibetmandara","#0c0a06","#3a2a18","#f8ecd0","蔵"),
kannonmandara:()=>kz("kannonmandara","#0c0a06","#3a2a18","#f8ecd0","観"),
amidamandara:()=>kz("amidamandara","#0c0a06","#3a2a18","#f8ecd0","弥"),
shakamandara:()=>kz("shakamandara","#0c0a06","#3a2a18","#f8ecd0","釈"),
monjumandara:()=>kz("monjumandara","#0c0a06","#3a2a18","#f8ecd0","文"),
kokuzomandara:()=>kz("kokuzomandara","#0c0a06","#3a2a18","#f8ecd0","蔵"),
hachifukurinmandara:()=>kz("hachifukurinmandara","#0c0a06","#3a2a18","#f8ecd0","輪"),
gorinmandara:()=>kz("gorinmandara","#0c0a06","#3a2a18","#f8ecd0","五"),
hokkaimandara:()=>kz("hokkaimandara","#0c0a06","#3a2a18","#f8ecd0","界"),
akabeko:()=>kz("akabeko","#0c0a08","#3a2c1c","#f8ecd8","牛"),
okiagari:()=>kz("okiagari","#0c0a08","#3a2c1c","#f8ecd8","起"),
sarubobo:()=>kz("sarubobo","#0c0a08","#3a2c1c","#f8ecd8","猿"),
inuhariko:()=>kz("inuhariko","#0c0a08","#3a2c1c","#f8ecd8","犬"),
shochikubai:()=>kz("shochikubai","#0c0a08","#3a2c1c","#f8ecd8","松"),
rokuhyotan:()=>kz("rokuhyotan","#0c0a08","#3a2c1c","#f8ecd8","瓢"),
senryobako:()=>kz("senryobako","#0c0a08","#3a2c1c","#f8ecd8","両"),
oiribukuro:()=>kz("oiribukuro","#0c0a08","#3a2c1c","#f8ecd8","入"),
fukusuke:()=>kz("fukusuke","#0c0a08","#3a2c1c","#f8ecd8","福"),
kibori_kuma:()=>kz("kibori_kuma","#0c0a08","#3a2c1c","#f8ecd8","熊"),
kokeshi:()=>kz("kokeshi","#0c0a08","#3a2c1c","#f8ecd8","芥"),
mayudama:()=>kz("mayudama","#0c0a08","#3a2c1c","#f8ecd8","繭"),
dreamcatcher:()=>kz("dreamcatcher","#0c0a08","#3a2c1c","#f8ecd8","夢"),
matryoshka:()=>kz("matryoshka","#0c0a08","#3a2c1c","#f8ecd8","露"),
rabbitfoot:()=>kz("rabbitfoot","#0c0a08","#3a2c1c","#f8ecd8","足"),
scarab:()=>kz("scarab","#0c0a08","#3a2c1c","#f8ecd8","甲"),
udjat:()=>kz("udjat","#0c0a08","#3a2c1c","#f8ecd8","眼"),
ekeko:()=>kz("ekeko","#0c0a08","#3a2c1c","#f8ecd8","願"),
fusuisen:()=>kz("fusuisen","#0c0a08","#3a2c1c","#f8ecd8","銭"),
jinchan:()=>kz("jinchan","#0c0a08","#3a2c1c","#f8ecd8","蟾"),
ichthys:()=>kz("ichthys","#0c0a08","#3a2c1c","#f8ecd8","魚"),
yahweh:()=>kz("yahweh","#0c0a08","#3a2c1c","#f8ecd8","聖"),
adonis:()=>kz("adonis","#0c0a08","#3a2c1c","#f8ecd8","花"),
santamuerte:()=>kz("santamuerte","#0c0a08","#3a2c1c","#f8ecd8","骸"),
ridwan:()=>kz("ridwan","#0a0c14","#2a3450","#eef2ff","楽"),
nephilim:()=>kz("nephilim","#060406","#2a1a2a","#e8d0e8","巨"),
putana:()=>kz("putana","#060406","#2a1a2a","#e8d0e8","乳"),
legion:()=>kz("legion","#060406","#2a1a2a","#e8d0e8","軍"),
utukku:()=>kz("utukku","#060406","#2a1a2a","#e8d0e8","霊"),
nuckelavee:()=>kz("nuckelavee","#060406","#2a1a2a","#e8d0e8","馬"),
shinigami:()=>kz("shinigami","#0c0a08","#3a2c1c","#f8ecd8","死"),
shikigami:()=>kz("shikigami","#0c0a08","#3a2c1c","#f8ecd8","式"),
ujigami:()=>kz("ujigami","#0c0a08","#3a2c1c","#f8ecd8","氏"),
suijin:()=>kz("suijin","#0c0a08","#3a2c1c","#f8ecd8","水"),
gongen:()=>kz("gongen","#0c0a08","#3a2c1c","#f8ecd8","権"),
gorgon:()=>kz("gorgon","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
enyo:()=>kz("enyo","#0c0a08","#3a2c1c","#f8ecd8","戦"),
aglaia:()=>kz("aglaia","#0c0a08","#3a2c1c","#f8ecd8","輝"),
euphrosyne:()=>kz("euphrosyne","#0c0a08","#3a2c1c","#f8ecd8","喜"),
eurybia:()=>kz("eurybia","#0c0a08","#3a2c1c","#f8ecd8","海"),
pallas:()=>kz("pallas","#0c0a08","#3a2c1c","#f8ecd8","星"),
silvanus:()=>kz("silvanus","#0c0a08","#3a2c1c","#f8ecd8","森"),
ninurta:()=>kz("ninurta","#0c0a08","#3a2c1c","#f8ecd8","棍"),
pabilsag:()=>kz("pabilsag","#0c0a08","#3a2c1c","#f8ecd8","蠍"),
yam:()=>kz("yam","#0c0a08","#3a2c1c","#f8ecd8","海"),
waaq:()=>kz("waaq","#0c0a08","#3a2c1c","#f8ecd8","空"),
hiranyakashipu:()=>kz("hiranyakashipu","#040e08","#1a4a2a","#c8f0d8","金"),
hiranyaksha:()=>kz("hiranyaksha","#040e08","#1a4a2a","#c8f0d8","金"),
takshaka:()=>kz("takshaka","#040e08","#1a4a2a","#c8f0d8","蛇"),
chamunda:()=>kz("chamunda","#040e08","#1a4a2a","#c8f0d8","髑"),
chhaya:()=>kz("chhaya","#040e08","#1a4a2a","#c8f0d8","影"),
sagara:()=>kz("sagara","#0c0a06","#3a2a18","#f8ecd0","海"),
harae_okami:()=>kz("harae_okami","#0c0a08","#3a2c1c","#f8ecd8","祓"),
kuraokami:()=>kz("kuraokami","#0c0a08","#3a2c1c","#f8ecd8","龗"),
hermaphroditus:()=>kz("hermaphroditus","#0c0a08","#3a2c1c","#f8ecd8","両"),
priapus:()=>kz("priapus","#0c0a08","#3a2c1c","#f8ecd8","豊"),
serapis:()=>kz("serapis","#0c0a08","#3a2c1c","#f8ecd8","聖"),
maia:()=>kz("maia","#0c0a08","#3a2c1c","#f8ecd8","昴"),
eileithyia:()=>kz("eileithyia","#0c0a08","#3a2c1c","#f8ecd8","産"),
plutus:()=>kz("plutus","#0c0a08","#3a2c1c","#f8ecd8","富"),
ino:()=>kz("ino","#0c0a08","#3a2c1c","#f8ecd8","波"),
achelous:()=>kz("achelous","#0c0a08","#3a2c1c","#f8ecd8","川"),
aristaeus:()=>kz("aristaeus","#0c0a08","#3a2c1c","#f8ecd8","蜂"),
hymenaios:()=>kz("hymenaios","#0c0a08","#3a2c1c","#f8ecd8","婚"),
momus:()=>kz("momus","#0c0a08","#3a2c1c","#f8ecd8","嘲"),
nessus:()=>kz("nessus","#0c0a08","#3a2c1c","#f8ecd8","弓"),
thalassa:()=>kz("thalassa","#0c0a08","#3a2c1c","#f8ecd8","海"),
marsyas:()=>kz("marsyas","#0c0a08","#3a2c1c","#f8ecd8","笛"),
anteros:()=>kz("anteros","#0c0a08","#3a2c1c","#f8ecd8","報"),
ate:()=>kz("ate","#0c0a08","#3a2c1c","#f8ecd8","惑"),
peitho:()=>kz("peitho","#0c0a08","#3a2c1c","#f8ecd8","説"),
nephele:()=>kz("nephele","#0c0a08","#3a2c1c","#f8ecd8","雲"),
apate:()=>kz("apate","#0c0a08","#3a2c1c","#f8ecd8","欺"),
hesperus:()=>kz("hesperus","#0c0a08","#3a2c1c","#f8ecd8","宵"),
sol_invictus:()=>kz("sol_invictus","#0c0a08","#3a2c1c","#f8ecd8","日"),
quirinus:()=>kz("quirinus","#0c0a08","#3a2c1c","#f8ecd8","槍"),
genius:()=>kz("genius","#0c0a08","#3a2c1c","#f8ecd8","守"),
penates:()=>kz("penates","#0c0a08","#3a2c1c","#f8ecd8","炉"),
orcus:()=>kz("orcus","#0c0a08","#3a2c1c","#f8ecd8","冥"),
amunet:()=>kz("amunet","#0c0a08","#3a2c1c","#f8ecd8","隠"),
harpocrates:()=>kz("harpocrates","#0c0a08","#3a2c1c","#f8ecd8","子"),
sopdu:()=>kz("sopdu","#0c0a08","#3a2c1c","#f8ecd8","東"),
skoll:()=>kz("skoll","#0c0a08","#3a2c1c","#f8ecd8","狼"),
kvasir:()=>kz("kvasir","#0c0a08","#3a2c1c","#f8ecd8","蜜"),
fulla:()=>kz("fulla","#0c0a08","#3a2c1c","#f8ecd8","侍"),
ninsun:()=>kz("ninsun","#0c0a08","#3a2c1c","#f8ecd8","牛"),
stymphalian:()=>kz("stymphalian","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
ceryneian_hind:()=>kz("ceryneian_hind","#0c0a08","#3a2c1c","#f8ecd8","鹿"),
cretan_bull:()=>kz("cretan_bull","#0c0a08","#3a2c1c","#f8ecd8","牛"),
erymanthian_boar:()=>kz("erymanthian_boar","#0c0a08","#3a2c1c","#f8ecd8","猪"),
calydonian_boar:()=>kz("calydonian_boar","#0c0a08","#3a2c1c","#f8ecd8","牙"),
cynocephalus:()=>kz("cynocephalus","#0c0a08","#3a2c1c","#f8ecd8","犬"),
empusa:()=>kz("empusa","#0c0a08","#3a2c1c","#f8ecd8","脚"),
oneiroi:()=>kz("oneiroi","#0c0a08","#3a2c1c","#f8ecd8","夢"),
phlegethon:()=>kz("phlegethon","#0c0a08","#3a2c1c","#f8ecd8","炎"),
scamander:()=>kz("scamander","#0c0a08","#3a2c1c","#f8ecd8","川"),
peneus:()=>kz("peneus","#0c0a08","#3a2c1c","#f8ecd8","谷"),
neilos:()=>kz("neilos","#0c0a08","#3a2c1c","#f8ecd8","河"),
korybantes:()=>kz("korybantes","#0c0a08","#3a2c1c","#f8ecd8","舞"),
pheme:()=>kz("pheme","#0c0a08","#3a2c1c","#f8ecd8","噂"),
zagreus:()=>kz("zagreus","#0c0a08","#3a2c1c","#f8ecd8","秘"),
terminus:()=>kz("terminus","#0c0a08","#3a2c1c","#f8ecd8","境"),
vertumnus:()=>kz("vertumnus","#0c0a08","#3a2c1c","#f8ecd8","変"),
pales:()=>kz("pales","#0c0a08","#3a2c1c","#f8ecd8","牧"),
veritas:()=>kz("veritas","#0c0a08","#3a2c1c","#f8ecd8","真"),
portunus:()=>kz("portunus","#0c0a08","#3a2c1c","#f8ecd8","港"),
mater_matuta:()=>kz("mater_matuta","#0c0a08","#3a2c1c","#f8ecd8","暁"),
iuventas:()=>kz("iuventas","#0c0a08","#3a2c1c","#f8ecd8","青"),
bergelmir:()=>kz("bergelmir","#0c0a08","#3a2c1c","#f8ecd8","霜"),
dellingr:()=>kz("dellingr","#0c0a08","#3a2c1c","#f8ecd8","暁"),
macha:()=>kz("macha","#0c0a08","#3a2c1c","#f8ecd8","馬"),
balor:()=>kz("balor","#0c0a08","#3a2c1c","#f8ecd8","眼"),
badb:()=>kz("badb","#0c0a08","#3a2c1c","#f8ecd8","鴉"),
xochipilli:()=>kz("xochipilli","#0c0a08","#3a2c1c","#f8ecd8","花"),
tonatiuh:()=>kz("tonatiuh","#0c0a08","#3a2c1c","#f8ecd8","太"),
ehecatl:()=>kz("ehecatl","#0c0a08","#3a2c1c","#f8ecd8","風"),
mixcoatl:()=>kz("mixcoatl","#0c0a08","#3a2c1c","#f8ecd8","雲"),
xiuhtecuhtli:()=>kz("xiuhtecuhtli","#0c0a08","#3a2c1c","#f8ecd8","火"),
centeotl:()=>kz("centeotl","#0c0a08","#3a2c1c","#f8ecd8","穂"),
camazotz:()=>kz("camazotz","#0c0a08","#3a2c1c","#f8ecd8","蝙"),
ningal:()=>kz("ningal","#0c0a08","#3a2c1c","#f8ecd8","月"),
zababa:()=>kz("zababa","#0c0a08","#3a2c1c","#f8ecd8","戦"),
kingu:()=>kz("kingu","#0c0a08","#3a2c1c","#f8ecd8","軍"),
anput:()=>kz("anput","#0c0a08","#3a2c1c","#f8ecd8","墓"),
heryshaf:()=>kz("heryshaf","#0c0a08","#3a2c1c","#f8ecd8","羊"),
resheph:()=>kz("resheph","#0c0a08","#3a2c1c","#f8ecd8","矢"),
harihara:()=>kz("harihara","#040e08","#1a4a2a","#c8f0d8","半"),
kumbhakarna:()=>kz("kumbhakarna","#040e08","#1a4a2a","#c8f0d8","眠"),
vasus:()=>kz("vasus","#040e08","#1a4a2a","#c8f0d8","八"),
parjanya:()=>kz("parjanya","#040e08","#1a4a2a","#c8f0d8","雨"),
tarasque:()=>kz("tarasque","#0c0a08","#3a2c1c","#f8ecd8","竜"),
amphisbaena:()=>kz("amphisbaena","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
ziz:()=>kz("ziz","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
bunyip:()=>kz("bunyip","#0c0a08","#3a2c1c","#f8ecd8","水"),
wawel_dragon:()=>kz("wawel_dragon","#0c0a08","#3a2c1c","#f8ecd8","竜"),
chantico:()=>kz("chantico","#0c0a08","#3a2c1c","#f8ecd8","炉"),
tlaltecuhtli:()=>kz("tlaltecuhtli","#0c0a08","#3a2c1c","#f8ecd8","地"),
tepeyollotl:()=>kz("tepeyollotl","#0c0a08","#3a2c1c","#f8ecd8","洞"),
huehuecoyotl:()=>kz("huehuecoyotl","#0c0a08","#3a2c1c","#f8ecd8","狼"),
tecciztecatl:()=>kz("tecciztecatl","#0c0a08","#3a2c1c","#f8ecd8","月"),
nanahuatzin:()=>kz("nanahuatzin","#0c0a08","#3a2c1c","#f8ecd8","日"),
itzpapalotl:()=>kz("itzpapalotl","#0c0a08","#3a2c1c","#f8ecd8","蝶"),
patecatl:()=>kz("patecatl","#0c0a08","#3a2c1c","#f8ecd8","酒"),
tonacatecuhtli:()=>kz("tonacatecuhtli","#0c0a08","#3a2c1c","#f8ecd8","創"),
ixtab:()=>kz("ixtab","#0c0a08","#3a2c1c","#f8ecd8","縄"),
kinich_ahau:()=>kz("kinich_ahau","#0c0a08","#3a2c1c","#f8ecd8","日"),
yum_kaax:()=>kz("yum_kaax","#0c0a08","#3a2c1c","#f8ecd8","森"),
narakasura:()=>kz("narakasura","#040e08","#1a4a2a","#c8f0d8","地"),
holika:()=>kz("holika","#040e08","#1a4a2a","#c8f0d8","火"),
andhaka:()=>kz("andhaka","#040e08","#1a4a2a","#c8f0d8","盲"),
kaliya:()=>kz("kaliya","#040e08","#1a4a2a","#c8f0d8","蛇"),
uchchaihshravas:()=>kz("uchchaihshravas","#040e08","#1a4a2a","#c8f0d8","馬"),
haoma:()=>kz("haoma","#0c0a08","#3a2c1c","#f8ecd8","酒"),
apam_napat:()=>kz("apam_napat","#0c0a08","#3a2c1c","#f8ecd8","水"),
tsovinar:()=>kz("tsovinar","#0c0a08","#3a2c1c","#f8ecd8","雨"),
mummu:()=>kz("mummu","#0c0a08","#3a2c1c","#f8ecd8","匠"),
ullikummi:()=>kz("ullikummi","#0c0a08","#3a2c1c","#f8ecd8","岩"),
ashnan:()=>kz("ashnan","#0c0a08","#3a2c1c","#f8ecd8","穀"),
shapshu:()=>kz("shapshu","#0c0a08","#3a2c1c","#f8ecd8","陽"),
achlys:()=>kz("achlys","#0c0a08","#3a2c1c","#f8ecd8","霧"),
melinoe:()=>kz("melinoe","#0c0a08","#3a2c1c","#f8ecd8","幽"),
agathodaemon:()=>kz("agathodaemon","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
podarge:()=>kz("podarge","#0c0a08","#3a2c1c","#f8ecd8","嵐"),
delphyne:()=>kz("delphyne","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
laran:()=>kz("laran","#0c0a08","#3a2c1c","#f8ecd8","槍"),
voltumna:()=>kz("voltumna","#0c0a08","#3a2c1c","#f8ecd8","聖"),
sindri:()=>kz("sindri","#0c0a08","#3a2c1c","#f8ecd8","槌"),
grani:()=>kz("grani","#0c0a08","#3a2c1c","#f8ecd8","馬"),
fylgja:()=>kz("fylgja","#0c0a08","#3a2c1c","#f8ecd8","影"),
eikthyrnir:()=>kz("eikthyrnir","#0c0a08","#3a2c1c","#f8ecd8","鹿"),
nodens:()=>kz("nodens","#0c0a08","#3a2c1c","#f8ecd8","癒"),
arduinna:()=>kz("arduinna","#0c0a08","#3a2c1c","#f8ecd8","猪"),
lindworm:()=>kz("lindworm","#0c0a08","#3a2c1c","#f8ecd8","竜"),
zilant:()=>kz("zilant","#0c0a08","#3a2c1c","#f8ecd8","龍"),
ajatar:()=>kz("ajatar","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
asena:()=>kz("asena","#0c0a08","#3a2c1c","#f8ecd8","狼"),
sanzokuu:()=>kz("sanzokuu","#0c0a08","#3a2c1c","#f8ecd8","烏"),
klabautermann:()=>kz("klabautermann","#0c0a08","#3a2c1c","#f8ecd8","船"),
catoblepas:()=>kz("catoblepas","#0c0a08","#3a2c1c","#f8ecd8","牛"),
bayard:()=>kz("bayard","#0c0a08","#3a2c1c","#f8ecd8","馬"),
penanggalan:()=>kz("penanggalan","#0c0a08","#3a2c1c","#f8ecd8","首"),
snowlion:()=>kz("snowlion","#0c0a08","#3a2c1c","#f8ecd8","獅"),
enipeus:()=>kz("enipeus","#0c0a08","#3a2c1c","#f8ecd8","川"),
summanus:()=>kz("summanus","#0c0a08","#3a2c1c","#f8ecd8","雷"),
februus:()=>kz("februus","#0c0a08","#3a2c1c","#f8ecd8","清"),
"teumessian-fox":()=>kz("teumessian-fox","#0c0a08","#3a2c1c","#f8ecd8","狐"),
regin:()=>kz("regin","#0c0a08","#3a2c1c","#f8ecd8","鍛"),
vedrfolnir:()=>kz("vedrfolnir","#0c0a08","#3a2c1c","#f8ecd8","鷹"),
gullinkambi:()=>kz("gullinkambi","#0c0a08","#3a2c1c","#f8ecd8","鶏"),
hildisvini:()=>kz("hildisvini","#0c0a08","#3a2c1c","#f8ecd8","猪"),
tuisto:()=>kz("tuisto","#0c0a08","#3a2c1c","#f8ecd8","地"),
mannus:()=>kz("mannus","#0c0a08","#3a2c1c","#f8ecd8","人"),
nehalennia:()=>kz("nehalennia","#0c0a08","#3a2c1c","#f8ecd8","船"),
mantus:()=>kz("mantus","#0c0a08","#3a2c1c","#f8ecd8","冥"),
thalna:()=>kz("thalna","#0c0a08","#3a2c1c","#f8ecd8","産"),
furrina:()=>kz("furrina","#0c0a08","#3a2c1c","#f8ecd8","泉"),
yacatecuhtli:()=>kz("yacatecuhtli","#0c0a08","#3a2c1c","#f8ecd8","商"),
opochtli:()=>kz("opochtli","#0c0a08","#3a2c1c","#f8ecd8","漁"),
huixtocihuatl:()=>kz("huixtocihuatl","#0c0a08","#3a2c1c","#f8ecd8","塩"),
citlalicue:()=>kz("citlalicue","#0c0a08","#3a2c1c","#f8ecd8","星"),
tlahuizcalpantecuhtli:()=>kz("tlahuizcalpantecuhtli","#0c0a08","#3a2c1c","#f8ecd8","星"),
tataka:()=>kz("tataka","#040e08","#1a4a2a","#c8f0d8","鬼"),
trijata:()=>kz("trijata","#040e08","#1a4a2a","#c8f0d8","慰"),
apasmara:()=>kz("apasmara","#040e08","#1a4a2a","#c8f0d8","侏"),
santoshi:()=>kz("santoshi","#040e08","#1a4a2a","#c8f0d8","満"),
banasura:()=>kz("banasura","#040e08","#1a4a2a","#c8f0d8","千"),
attar:()=>kz("attar","#0c0a08","#3a2c1c","#f8ecd8","星"),
supay:()=>kz("supay","#0c0a08","#3a2c1c","#f8ecd8","冥"),
eltio:()=>kz("eltio","#0c0a08","#3a2c1c","#f8ecd8","鉱"),
petsuchos:()=>kz("petsuchos","#0c0a08","#3a2c1c","#f8ecd8","鰐"),
zlatorog:()=>kz("zlatorog","#0c0a08","#3a2c1c","#f8ecd8","羚"),
cian:()=>kz("cian","#0c0a08","#3a2c1c","#f8ecd8","光"),
"voluptas":()=>kz("voluptas","#0c0a08","#3a2c1c","#f8ecd8","悦"),
"nerio":()=>kz("nerio","#0c0a08","#3a2c1c","#f8ecd8","武"),
"robigus":()=>kz("robigus","#0c0a08","#3a2c1c","#f8ecd8","麦"),
"rumina":()=>kz("rumina","#0c0a08","#3a2c1c","#f8ecd8","乳"),
"maiandros":()=>kz("maiandros","#0c0a08","#3a2c1c","#f8ecd8","川"),
"hrym":()=>kz("hrym","#0c0a08","#3a2c1c","#f8ecd8","巨"),
"gulltoppr":()=>kz("gulltoppr","#0c0a08","#3a2c1c","#f8ecd8","馬"),
"managarmr":()=>kz("managarmr","#0c0a08","#3a2c1c","#f8ecd8","狼"),
"vidopnir":()=>kz("vidopnir","#0c0a08","#3a2c1c","#f8ecd8","鶏"),
"chalchiuhtotolin":()=>kz("chalchiuhtotolin","#0c0a08","#3a2c1c","#f8ecd8","七"),
"tzitzimitl":()=>kz("tzitzimitl","#0c0a08","#3a2c1c","#f8ecd8","星"),
"itztlacoliuhqui":()=>kz("itztlacoliuhqui","#0c0a08","#3a2c1c","#f8ecd8","刃"),
"chimalma":()=>kz("chimalma","#0c0a08","#3a2c1c","#f8ecd8","盾"),
"kawiil":()=>kz("kawiil","#0c0a08","#3a2c1c","#f8ecd8","雷"),
"xiuhcoatl":()=>kz("xiuhcoatl","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"khvarenah":()=>kz("khvarenah","#0c0a08","#3a2c1c","#f8ecd8","栄"),
"vivasvat":()=>kz("vivasvat","#040e08","#1a4a2a","#c8f0d8","陽"),
"sarama":()=>kz("sarama","#040e08","#1a4a2a","#c8f0d8","犬"),
"akupara":()=>kz("akupara","#040e08","#1a4a2a","#c8f0d8","亀"),
"aitvaras":()=>kz("aitvaras","#0c0a08","#3a2c1c","#f8ecd8","炎"),
"balaur":()=>kz("balaur","#0c0a08","#3a2c1c","#f8ecd8","竜"),
"afanc":()=>kz("afanc","#0c0a08","#3a2c1c","#f8ecd8","湖"),
"cromcruach":()=>kz("cromcruach","#0c0a08","#3a2c1c","#f8ecd8","石"),
"twrchtrwyth":()=>kz("twrchtrwyth","#0c0a08","#3a2c1c","#f8ecd8","猪"),
"cathpalug":()=>kz("cathpalug","#0c0a08","#3a2c1c","#f8ecd8","猫"),
"kujata":()=>kz("kujata","#0c0a08","#3a2c1c","#f8ecd8","牛"),
"hafgufa":()=>kz("hafgufa","#0c0a08","#3a2c1c","#f8ecd8","海"),
"alicanto":()=>kz("alicanto","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
"caladrius":()=>kz("caladrius","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
"rubezahl":()=>kz("rubezahl","#0c0a08","#3a2c1c","#f8ecd8","山"),
"akkorokamui":()=>kz("akkorokamui","#0c0a08","#3a2c1c","#f8ecd8","蛸"),
"zhen":()=>kz("zhen","#0c0a08","#3a2c1c","#f8ecd8","毒"),
"zhulong":()=>kz("zhulong","#0c0a08","#3a2c1c","#f8ecd8","燭"),
"tououfu":()=>kz("tououfu","#0c0a08","#3a2c1c","#f8ecd8","仙"),
"kokunrouso":()=>kz("kokunrouso","#0c0a08","#3a2c1c","#f8ecd8","道"),
"hoseitaitei":()=>kz("hoseitaitei","#0c0a08","#3a2c1c","#f8ecd8","薬"),
"venilia":()=>kz("venilia","#0c0a08","#3a2c1c","#f8ecd8","波"),
"lelwani":()=>kz("lelwani","#0c0a08","#3a2c1c","#f8ecd8","冥"),
"tohil":()=>kz("tohil","#0c0a08","#3a2c1c","#f8ecd8","火"),
"cabrakan":()=>kz("cabrakan","#0c0a08","#3a2c1c","#f8ecd8","震"),
"virochana":()=>kz("virochana","#040e08","#1a4a2a","#c8f0d8","魔"),
"manyu":()=>kz("manyu","#040e08","#1a4a2a","#c8f0d8","怒"),
"shahar":()=>kz("shahar","#0c0a08","#3a2c1c","#f8ecd8","暁"),
"auseklis":()=>kz("auseklis","#0c0a08","#3a2c1c","#f8ecd8","星"),
"potrimpus":()=>kz("potrimpus","#0c0a08","#3a2c1c","#f8ecd8","穀"),
"hylonome":()=>kz("hylonome","#0c0a08","#3a2c1c","#f8ecd8","愛"),
"cyllarus":()=>kz("cyllarus","#0c0a08","#3a2c1c","#f8ecd8","美"),
"nebethetepet":()=>kz("nebethetepet","#0c0a08","#3a2c1c","#f8ecd8","手"),
"strymon":()=>kz("strymon","#0c0a08","#3a2c1c","#f8ecd8","川"),
"zmeu":()=>kz("zmeu","#0c0a08","#3a2c1c","#f8ecd8","竜"),
"lambtonworm":()=>kz("lambtonworm","#0c0a08","#3a2c1c","#f8ecd8","虫"),
"guivre":()=>kz("guivre","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"bakunawa":()=>kz("bakunawa","#0c0a08","#3a2c1c","#f8ecd8","月"),
"herensuge":()=>kz("herensuge","#0c0a08","#3a2c1c","#f8ecd8","竜"),
"tsukitatsufunado":()=>kz("tsukitatsufunado","#0c0a08","#3a2c1c","#f8ecd8","杖"),
"michinonagachiha":()=>kz("michinonagachiha","#0c0a08","#3a2c1c","#f8ecd8","帯"),
"tokihakashi":()=>kz("tokihakashi","#0c0a08","#3a2c1c","#f8ecd8","時"),
"wazurahinoushi":()=>kz("wazurahinoushi","#0c0a08","#3a2c1c","#f8ecd8","煩"),
"chimatanokami":()=>kz("chimatanokami","#0c0a08","#3a2c1c","#f8ecd8","辻"),
"akiguhinoushi":()=>kz("akiguhinoushi","#0c0a08","#3a2c1c","#f8ecd8","冠"),
"kanayago":()=>kz("kanayago","#0c0a08","#3a2c1c","#f8ecd8","鍛"),
"chinoouya":()=>kz("chinoouya","#060a0a","#1a2a2a","#e0ece8","乳"),
"tearaioni":()=>kz("tearaioni","#060a0a","#1a2a2a","#e0ece8","巨"),
"kawaonago":()=>kz("kawaonago","#060a0a","#1a2a2a","#e0ece8","橋"),
"kawauba":()=>kz("kawauba","#060a0a","#1a2a2a","#e0ece8","老"),
"takireio":()=>kz("takireio","#060a0a","#1a2a2a","#e0ece8","滝"),
"sebozu":()=>kz("sebozu","#060a0a","#1a2a2a","#e0ece8","川"),
"katashijoro":()=>kz("katashijoro","#060a0a","#1a2a2a","#e0ece8","脚"),
"chokuboron":()=>kz("chokuboron","#060a0a","#1a2a2a","#e0ece8","猪"),
"zenfusho":()=>kz("zenfusho","#060a0a","#1a2a2a","#e0ece8","釜"),
"nandobaba":()=>kz("nandobaba","#060a0a","#1a2a2a","#e0ece8","納"),
"kaifukibo":()=>kz("kaifukibo","#060a0a","#1a2a2a","#e0ece8","貝"),
"odorikubi":()=>kz("odorikubi","#060a0a","#1a2a2a","#e0ece8","首"),
"toriakuma":()=>kz("toriakuma","#060a0a","#1a2a2a","#e0ece8","風"),
"suzuhikohime":()=>kz("suzuhikohime","#060a0a","#1a2a2a","#e0ece8","鈴"),
"umanoashi":()=>kz("umanoashi","#060a0a","#1a2a2a","#e0ece8","足"),
"kamionii":()=>kz("kamionii","#060a0a","#1a2a2a","#e0ece8","髪"),
"burabura":()=>kz("burabura","#060a0a","#1a2a2a","#e0ece8","提"),
"gotaimen":()=>kz("gotaimen","#060a0a","#1a2a2a","#e0ece8","顔"),
"tsukehimokozo":()=>kz("tsukehimokozo","#060a0a","#1a2a2a","#e0ece8","紐"),
"yanagionna":()=>kz("yanagionna","#060a0a","#1a2a2a","#e0ece8","柳"),
"kinutanuki":()=>kz("kinutanuki","#060a0a","#1a2a2a","#e0ece8","絹"),
"fukuromujina":()=>kz("fukuromujina","#060a0a","#1a2a2a","#e0ece8","袋"),
"eritategoromo":()=>kz("eritategoromo","#060a0a","#1a2a2a","#e0ece8","衣"),
"uba_amami":()=>kz("uba_amami","#060a0a","#1a2a2a","#e0ece8","皿"),
"kosamebo":()=>kz("kosamebo","#060a0a","#1a2a2a","#e0ece8","雨"),
"kawazaru":()=>kz("kawazaru","#060a0a","#1a2a2a","#e0ece8","猿"),
"nadezato":()=>kz("nadezato","#060a0a","#1a2a2a","#e0ece8","座"),
"uminarikobozu":()=>kz("uminarikobozu","#060a0a","#1a2a2a","#e0ece8","海"),
"akagantaa":()=>kz("akagantaa","#060a0a","#1a2a2a","#e0ece8","赤"),
"iwaetunnay":()=>kz("iwaetunnay","#060a0a","#1a2a2a","#e0ece8","眼"),
"okkeruipe":()=>kz("okkeruipe","#060a0a","#1a2a2a","#e0ece8","屁"),
"chabukuro":()=>kz("chabukuro","#060a0a","#1a2a2a","#e0ece8","袋"),
"ardatlili":()=>kz("ardatlili","#060406","#2a1a2a","#e8d0e8","風"),
"xaphan":()=>kz("xaphan","#060406","#2a1a2a","#e8d0e8","炎"),
"choronzon":()=>kz("choronzon","#060406","#2a1a2a","#e8d0e8","淵"),
"titivillus":()=>kz("titivillus","#060406","#2a1a2a","#e8d0e8","誤"),
"ziminiar":()=>kz("ziminiar","#060406","#2a1a2a","#e8d0e8","北"),
"zabaniya":()=>kz("zabaniya","#0a0c14","#2a3450","#eef2ff","炎"),
"recordingangel":()=>kz("recordingangel","#0a0c14","#2a3450","#eef2ff","書"),
"moroni":()=>kz("moroni","#0a0c14","#2a3450","#eef2ff","板"),
"nojukubi":()=>kz("nojukubi","#060a0a","#1a2a2a","#e0ece8","火"),
"nebutori":()=>kz("nebutori","#060a0a","#1a2a2a","#e0ece8","寝"),
"shussebora":()=>kz("shussebora","#060a0a","#1a2a2a","#e0ece8","螺"),
"mizoidashi":()=>kz("mizoidashi","#060a0a","#1a2a2a","#e0ece8","骨"),
"teoihebi":()=>kz("teoihebi","#060a0a","#1a2a2a","#e0ece8","蛇"),
"katsuraotoko":()=>kz("katsuraotoko","#060a0a","#1a2a2a","#e0ece8","月"),
"suiko":()=>kz("suiko","#060a0a","#1a2a2a","#e0ece8","虎"),
"okamuro":()=>kz("okamuro","#060a0a","#1a2a2a","#e0ece8","禿"),
"takanyudo":()=>kz("takanyudo","#060a0a","#1a2a2a","#e0ece8","高"),
"obozu":()=>kz("obozu","#060a0a","#1a2a2a","#e0ece8","坊"),
"hitotsumenyudo":()=>kz("hitotsumenyudo","#060a0a","#1a2a2a","#e0ece8","眼"),
"atooikozo":()=>kz("atooikozo","#060a0a","#1a2a2a","#e0ece8","影"),
"sankioni":()=>kz("sankioni","#060a0a","#1a2a2a","#e0ece8","酒"),
"shogoro":()=>kz("shogoro","#060a0a","#1a2a2a","#e0ece8","鉦"),
"bakotsu":()=>kz("bakotsu","#060a0a","#1a2a2a","#e0ece8","馬"),
"domen":()=>kz("domen","#060a0a","#1a2a2a","#e0ece8","面"),
"pruflas":()=>kz("pruflas","#060406","#2a1a2a","#e8d0e8","梟"),
"shedim":()=>kz("shedim","#060406","#2a1a2a","#e8d0e8","霊"),
"ahhazu":()=>kz("ahhazu","#060406","#2a1a2a","#e8d0e8","熱"),
"kawahime":()=>kz("kawahime","#060a0a","#1a2a2a","#e0ece8","姫"),
"shirobozu":()=>kz("shirobozu","#060a0a","#1a2a2a","#e0ece8","白"),
"bunagaya":()=>kz("bunagaya","#060a0a","#1a2a2a","#e0ece8","火"),
"notsugo":()=>kz("notsugo","#060a0a","#1a2a2a","#e0ece8","足"),
"yanboshi":()=>kz("yanboshi","#060a0a","#1a2a2a","#e0ece8","影"),
"tobyo":()=>kz("tobyo","#060a0a","#1a2a2a","#e0ece8","蛇"),
"shibaten":()=>kz("shibaten","#060a0a","#1a2a2a","#e0ece8","相"),
"yato":()=>kz("yato","#060a0a","#1a2a2a","#e0ece8","蛇"),
"hizama":()=>kz("hizama","#060a0a","#1a2a2a","#e0ece8","火"),
"majimun":()=>kz("majimun","#060a0a","#1a2a2a","#e0ece8","魔"),
"namtar":()=>kz("namtar","#060406","#2a1a2a","#e8d0e8","運"),
"rabisu":()=>kz("rabisu","#060406","#2a1a2a","#e8d0e8","潜"),
"agratbatmahlat":()=>kz("agratbatmahlat","#060406","#2a1a2a","#e8d0e8","夜"),
"eishetzenunim":()=>kz("eishetzenunim","#060406","#2a1a2a","#e8d0e8","誘"),
"naamahdemon":()=>kz("naamahdemon","#060406","#2a1a2a","#e8d0e8","夢"),
"puriel":()=>kz("puriel","#0a0c14","#2a3450","#eef2ff","火"),
"angelofpresence":()=>kz("angelofpresence","#0a0c14","#2a3450","#eef2ff","顔"),
"batriel":()=>kz("batriel","#0a0c14","#2a3450","#eef2ff","雨"),
"wildhunt":()=>kz("wildhunt","#060a0a","#1a2a2a","#e0ece8","狩"),
"wolpertinger":()=>kz("wolpertinger","#060a0a","#1a2a2a","#e0ece8","混"),
"mapinguari":()=>kz("mapinguari","#060a0a","#1a2a2a","#e0ece8","毛"),
"nachzehrer":()=>kz("nachzehrer","#060a0a","#1a2a2a","#e0ece8","屍"),
"perchta":()=>kz("perchta","#060a0a","#1a2a2a","#e0ece8","冬"),
"pishtaco":()=>kz("pishtaco","#060a0a","#1a2a2a","#e0ece8","脂"),
"tatzelwurm":()=>kz("tatzelwurm","#060a0a","#1a2a2a","#e0ece8","蜥"),
"draugr":()=>kz("draugr","#060a0a","#1a2a2a","#e0ece8","墓"),
"kui":()=>kz("kui","#060a0a","#1a2a2a","#e0ece8","雷"),
"wuzhiqi":()=>kz("wuzhiqi","#060a0a","#1a2a2a","#e0ece8","猿"),
"pocong":()=>kz("pocong","#060a0a","#1a2a2a","#e0ece8","白"),
"leyak":()=>kz("leyak","#060a0a","#1a2a2a","#e0ece8","首"),
"yakshini":()=>kz("yakshini","#060a0a","#1a2a2a","#e0ece8","樹"),
"brahmarakshasa":()=>kz("brahmarakshasa","#060a0a","#1a2a2a","#e0ece8","罰"),
"sasabonsam":()=>kz("sasabonsam","#060a0a","#1a2a2a","#e0ece8","翼"),
"chaneque":()=>kz("chaneque","#060a0a","#1a2a2a","#e0ece8","小"),
"nasnas":()=>kz("nasnas","#060a0a","#1a2a2a","#e0ece8","半"),
"shiqq":()=>kz("shiqq","#060a0a","#1a2a2a","#e0ece8","半"),
"cadejo":()=>kz("cadejo","#060a0a","#1a2a2a","#e0ece8","犬"),
"mokelembembe":()=>kz("mokelembembe","#060a0a","#1a2a2a","#e0ece8","河"),
"tikbalang":()=>kz("tikbalang","#060a0a","#1a2a2a","#e0ece8","馬"),
"kapre":()=>kz("kapre","#060a0a","#1a2a2a","#e0ece8","木"),
"nunosapunso":()=>kz("nunosapunso","#060a0a","#1a2a2a","#e0ece8","塚"),
"sigbin":()=>kz("sigbin","#060a0a","#1a2a2a","#e0ece8","影"),
"tiyanak":()=>kz("tiyanak","#060a0a","#1a2a2a","#e0ece8","赤"),
"batibat":()=>kz("batibat","#060a0a","#1a2a2a","#e0ece8","柱"),
"langsuyar":()=>kz("langsuyar","#060a0a","#1a2a2a","#e0ece8","髪"),
"wewegombel":()=>kz("wewegombel","#060a0a","#1a2a2a","#e0ece8","巣"),
"pelesit":()=>kz("pelesit","#060a0a","#1a2a2a","#e0ece8","蟋"),
"krahang":()=>kz("krahang","#060a0a","#1a2a2a","#e0ece8","籠"),
"maenak":()=>kz("maenak","#060a0a","#1a2a2a","#e0ece8","井"),
"phipop":()=>kz("phipop","#060a0a","#1a2a2a","#e0ece8","腹"),
"jeoseungsaja":()=>kz("jeoseungsaja","#060a0a","#1a2a2a","#e0ece8","使"),
"gaisai":()=>kz("gaisai","#060a0a","#1a2a2a","#e0ece8","戦"),
"chifun":()=>kz("chifun","#060a0a","#1a2a2a","#e0ece8","屋"),
"shoto":()=>kz("shoto","#060a0a","#1a2a2a","#e0ece8","貝"),
"horo":()=>kz("horo","#060a0a","#1a2a2a","#e0ece8","鐘"),
"heikan":()=>kz("heikan","#060a0a","#1a2a2a","#e0ece8","獄"),
"sangei":()=>kz("sangei","#060a0a","#1a2a2a","#e0ece8","香"),
"xiangliu":()=>kz("xiangliu","#060a0a","#1a2a2a","#e0ece8","蛇"),
"kyuuei":()=>kz("kyuuei","#060a0a","#1a2a2a","#e0ece8","九"),
"heihei":()=>kz("heihei","#060a0a","#1a2a2a","#e0ece8","旱"),
"bonnacon":()=>kz("bonnacon","#0c0a08","#3a2c1c","#f8ecd8","牛"),
"leucrocotta":()=>kz("leucrocotta","#0c0a08","#3a2c1c","#f8ecd8","声"),
"aspidochelone":()=>kz("aspidochelone","#0c0a08","#3a2c1c","#f8ecd8","亀"),
"hippocampus":()=>kz("hippocampus","#0c0a08","#3a2c1c","#f8ecd8","海"),
"hippalektryon":()=>kz("hippalektryon","#0c0a08","#3a2c1c","#f8ecd8","馬"),
"skinfaxi":()=>kz("skinfaxi","#0c0a08","#3a2c1c","#f8ecd8","昼"),
"hrimfaxi":()=>kz("hrimfaxi","#0c0a08","#3a2c1c","#f8ecd8","夜"),
"amphiptere":()=>kz("amphiptere","#0c0a08","#3a2c1c","#f8ecd8","翼"),
"buraq":()=>kz("buraq","#0c0a08","#3a2c1c","#f8ecd8","馬"),
"karkadann":()=>kz("karkadann","#0c0a08","#3a2c1c","#f8ecd8","角"),
"anqa":()=>kz("anqa","#0c0a08","#3a2c1c","#f8ecd8","翼"),
"huma":()=>kz("huma","#0c0a08","#3a2c1c","#f8ecd8","運"),
"jackalope":()=>kz("jackalope","#0c0a08","#3a2c1c","#f8ecd8","兎"),
"teutates":()=>kz("teutates","#0c0a08","#3a2c1c","#f8ecd8","部"),
"rosmerta":()=>kz("rosmerta","#0c0a08","#3a2c1c","#f8ecd8","豊"),
"sucellus":()=>kz("sucellus","#0c0a08","#3a2c1c","#f8ecd8","槌"),
"sulis":()=>kz("sulis","#0c0a08","#3a2c1c","#f8ecd8","泉"),
"pwyll":()=>kz("pwyll","#0c0a08","#3a2c1c","#f8ecd8","智"),
"maponos":()=>kz("maponos","#0c0a08","#3a2c1c","#f8ecd8","若"),
"smertrios":()=>kz("smertrios","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"ninkasi":()=>kz("ninkasi","#0c0a08","#3a2c1c","#f8ecd8","麦"),
"ningishzida":()=>kz("ningishzida","#0c0a08","#3a2c1c","#f8ecd8","樹"),
"damkina":()=>kz("damkina","#0c0a08","#3a2c1c","#f8ecd8","妻"),
"ishtaran":()=>kz("ishtaran","#0c0a08","#3a2c1c","#f8ecd8","裁"),
"nuska":()=>kz("nuska","#0c0a08","#3a2c1c","#f8ecd8","灯"),
"gibil":()=>kz("gibil","#0c0a08","#3a2c1c","#f8ecd8","火"),
"lahmu":()=>kz("lahmu","#0c0a08","#3a2c1c","#f8ecd8","毛"),
"chemosh":()=>kz("chemosh","#0c0a08","#3a2c1c","#f8ecd8","戦"),
"kotharwakhasis":()=>kz("kotharwakhasis","#0c0a08","#3a2c1c","#f8ecd8","匠"),
"yarikh":()=>kz("yarikh","#0c0a08","#3a2c1c","#f8ecd8","月"),
"nikkal":()=>kz("nikkal","#0c0a08","#3a2c1c","#f8ecd8","果"),
"tarhunz":()=>kz("tarhunz","#0c0a08","#3a2c1c","#f8ecd8","雷"),
"kamrushepa":()=>kz("kamrushepa","#0c0a08","#3a2c1c","#f8ecd8","癒"),
"shaushka":()=>kz("shaushka","#0c0a08","#3a2c1c","#f8ecd8","愛"),
"milkom":()=>kz("milkom","#0c0a08","#3a2c1c","#f8ecd8","王"),
"verethragna":()=>kz("verethragna","#0c0a08","#3a2c1c","#f8ecd8","勝"),
"rashnu":()=>kz("rashnu","#0c0a08","#3a2c1c","#f8ecd8","秤"),
"atar":()=>kz("atar","#0c0a08","#3a2c1c","#f8ecd8","火"),
"ashivanguhi":()=>kz("ashivanguhi","#0c0a08","#3a2c1c","#f8ecd8","報"),
"mashyamashyana":()=>kz("mashyamashyana","#0c0a08","#3a2c1c","#f8ecd8","始"),
"daena":()=>kz("daena","#0c0a08","#3a2c1c","#f8ecd8","娘"),
"simargl":()=>kz("simargl","#0c0a08","#3a2c1c","#f8ecd8","犬"),
"dodola":()=>kz("dodola","#0c0a08","#3a2c1c","#f8ecd8","雨"),
"pikuolis":()=>kz("pikuolis","#0c0a08","#3a2c1c","#f8ecd8","闇"),
"jumis":()=>kz("jumis","#0c0a08","#3a2c1c","#f8ecd8","穂"),
"usins":()=>kz("usins","#0c0a08","#3a2c1c","#f8ecd8","馬"),
"ningirsu":()=>kz("ningirsu","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
"bau":()=>kz("bau","#0c0a08","#3a2c1c","#f8ecd8","癒"),
"ninazu":()=>kz("ninazu","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"ninisina":()=>kz("ninisina","#0c0a08","#3a2c1c","#f8ecd8","犬"),
"hannahanna":()=>kz("hannahanna","#0c0a08","#3a2c1c","#f8ecd8","祖"),
"cybele":()=>kz("cybele","#0c0a08","#3a2c1c","#f8ecd8","母"),
"attis":()=>kz("attis","#0c0a08","#3a2c1c","#f8ecd8","松"),
"geryon":()=>kz("geryon","#0c0a08","#3a2c1c","#f8ecd8","牛"),
"ananke":()=>kz("ananke","#0c0a08","#3a2c1c","#f8ecd8","運"),
"keres":()=>kz("keres","#0c0a08","#3a2c1c","#f8ecd8","影"),
"silenus":()=>kz("silenus","#0c0a08","#3a2c1c","#f8ecd8","酒"),
"himeros":()=>kz("himeros","#0c0a08","#3a2c1c","#f8ecd8","慕"),
"pothos":()=>kz("pothos","#0c0a08","#3a2c1c","#f8ecd8","思"),
"geras":()=>kz("geras","#0c0a08","#3a2c1c","#f8ecd8","老"),
"hybris":()=>kz("hybris","#0c0a08","#3a2c1c","#f8ecd8","傲"),
"oizys":()=>kz("oizys","#0c0a08","#3a2c1c","#f8ecd8","悲"),
"nott":()=>kz("nott","#0c0a08","#3a2c1c","#f8ecd8","夜"),
"dagr":()=>kz("dagr","#0c0a08","#3a2c1c","#f8ecd8","昼"),
"gullinbursti":()=>kz("gullinbursti","#0c0a08","#3a2c1c","#f8ecd8","猪"),
"svadilfari":()=>kz("svadilfari","#0c0a08","#3a2c1c","#f8ecd8","馬"),
"hyrrokkin":()=>kz("hyrrokkin","#0c0a08","#3a2c1c","#f8ecd8","舟"),
"hu":()=>kz("hu","#0c0a08","#3a2c1c","#f8ecd8","言"),
"nehebkau":()=>kz("nehebkau","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"mehen":()=>kz("mehen","#0c0a08","#3a2c1c","#f8ecd8","環"),
"aker":()=>kz("aker","#0c0a08","#3a2c1c","#f8ecd8","獅"),
"banebdjedet":()=>kz("banebdjedet","#0c0a08","#3a2c1c","#f8ecd8","羊"),
"hatmehit":()=>kz("hatmehit","#0c0a08","#3a2c1c","#f8ecd8","魚"),
"virabhadra":()=>kz("virabhadra","#040e08","#1a4a2a","#c8f0d8","怒"),
"shitala":()=>kz("shitala","#040e08","#1a4a2a","#c8f0d8","冷"),
"dattatreya":()=>kz("dattatreya","#040e08","#1a4a2a","#c8f0d8","導"),
"jatayu":()=>kz("jatayu","#040e08","#1a4a2a","#c8f0d8","鷲"),
"jambavan":()=>kz("jambavan","#040e08","#1a4a2a","#c8f0d8","熊"),
"tripurasundari":()=>kz("tripurasundari","#040e08","#1a4a2a","#c8f0d8","美"),
"bhuvaneshvari":()=>kz("bhuvaneshvari","#040e08","#1a4a2a","#c8f0d8","界"),
"bhairavi":()=>kz("bhairavi","#040e08","#1a4a2a","#c8f0d8","炎"),
"chinnamasta":()=>kz("chinnamasta","#040e08","#1a4a2a","#c8f0d8","首"),
"dhumavati":()=>kz("dhumavati","#040e08","#1a4a2a","#c8f0d8","煙"),
"bagalamukhi":()=>kz("bagalamukhi","#040e08","#1a4a2a","#c8f0d8","黄"),
"matangi":()=>kz("matangi","#040e08","#1a4a2a","#c8f0d8","楽"),
"menshen":()=>kz("menshen","#0c0a08","#3a2c1c","#f8ecd8","門"),
"zhubajie":()=>kz("zhubajie","#0c0a08","#3a2c1c","#f8ecd8","豚"),
"shawujing":()=>kz("shawujing","#0c0a08","#3a2c1c","#f8ecd8","河"),
"gyumao":()=>kz("gyumao","#0c0a08","#3a2c1c","#f8ecd8","牛"),
"seolmundae":()=>kz("seolmundae","#0c0a08","#3a2c1c","#f8ecd8","巨"),
"jowangsin":()=>kz("jowangsin","#0c0a08","#3a2c1c","#f8ecd8","竈"),
"seonangsin":()=>kz("seonangsin","#0c0a08","#3a2c1c","#f8ecd8","境"),
"herotwins":()=>kz("herotwins","#0c0a08","#3a2c1c","#f8ecd8","双"),
"hunhunahpu":()=>kz("hunhunahpu","#0c0a08","#3a2c1c","#f8ecd8","父"),
"illapa":()=>kz("illapa","#0c0a08","#3a2c1c","#f8ecd8","雷"),
"olokun":()=>kz("olokun","#0c0a08","#3a2c1c","#f8ecd8","海"),
"papalegba":()=>kz("papalegba","#0c0a08","#3a2c1c","#f8ecd8","路"),
"baronsamedi":()=>kz("baronsamedi","#0c0a08","#3a2c1c","#f8ecd8","墓"),
"unkulunkulu":()=>kz("unkulunkulu","#0c0a08","#3a2c1c","#f8ecd8","葦"),
"mwari":()=>kz("mwari","#0c0a08","#3a2c1c","#f8ecd8","雨"),
"amadioha":()=>kz("amadioha","#0c0a08","#3a2c1c","#f8ecd8","雷"),
"skywoman":()=>kz("skywoman","#0c0a08","#3a2c1c","#f8ecd8","空"),
"mishipeshu":()=>kz("mishipeshu","#0c0a08","#3a2c1c","#f8ecd8","豹"),
"arawn":()=>kz("arawn","#0c0a08","#3a2c1c","#f8ecd8","冥"),
"gwydion":()=>kz("gwydion","#0c0a08","#3a2c1c","#f8ecd8","術"),
"gwynapnudd":()=>kz("gwynapnudd","#0c0a08","#3a2c1c","#f8ecd8","狩"),
"branwen":()=>kz("branwen","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
"bran":()=>kz("bran","#0c0a08","#3a2c1c","#f8ecd8","巨"),
"boann":()=>kz("boann","#0c0a08","#3a2c1c","#f8ecd8","河"),
"nemain":()=>kz("nemain","#0c0a08","#3a2c1c","#f8ecd8","戦"),
"etain":()=>kz("etain","#0c0a08","#3a2c1c","#f8ecd8","蝶"),
"sirona":()=>kz("sirona","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"ogmios":()=>kz("ogmios","#0c0a08","#3a2c1c","#f8ecd8","舌"),
"nane":()=>kz("nane","#0c0a08","#3a2c1c","#f8ecd8","盾"),
"spandaramet":()=>kz("spandaramet","#0c0a08","#3a2c1c","#f8ecd8","地"),
"hayk":()=>kz("hayk","#0c0a08","#3a2c1c","#f8ecd8","弓"),
"vishap":()=>kz("vishap","#0c0a08","#3a2c1c","#f8ecd8","龍"),
"hiisi":()=>kz("hiisi","#0c0a08","#3a2c1c","#f8ecd8","森"),
"tuonetar":()=>kz("tuonetar","#0c0a08","#3a2c1c","#f8ecd8","闇"),
"kivutar":()=>kz("kivutar","#0c0a08","#3a2c1c","#f8ecd8","痛"),
"tabiti":()=>kz("tabiti","#0c0a08","#3a2c1c","#f8ecd8","火"),
"akana":()=>kz("akana","#0c0a08","#3a2c1c","#f8ecd8","水"),
"tepegoz":()=>kz("tepegoz","#0c0a08","#3a2c1c","#f8ecd8","眼"),
"tulpar":()=>kz("tulpar","#0c0a08","#3a2c1c","#f8ecd8","馬"),
"jord":()=>kz("jord","#0c0a08","#3a2c1c","#f8ecd8","地"),
"heidrun":()=>kz("heidrun","#0c0a08","#3a2c1c","#f8ecd8","山"),
"volundr":()=>kz("volundr","#0c0a08","#3a2c1c","#f8ecd8","鍛"),
"fufluns":()=>kz("fufluns","#0c0a08","#3a2c1c","#f8ecd8","葡"),
"turms":()=>kz("turms","#0c0a08","#3a2c1c","#f8ecd8","使"),
"charun":()=>kz("charun","#0c0a08","#3a2c1c","#f8ecd8","槌"),
"tages":()=>kz("tages","#0c0a08","#3a2c1c","#f8ecd8","畝"),
"aita":()=>kz("aita","#0c0a08","#3a2c1c","#f8ecd8","冥"),
"xolotl":()=>kz("xolotl","#0c0a08","#3a2c1c","#f8ecd8","犬"),
"ometeotl":()=>kz("ometeotl","#0c0a08","#3a2c1c","#f8ecd8","双"),
"tonantzin":()=>kz("tonantzin","#0c0a08","#3a2c1c","#f8ecd8","母"),
"yhi":()=>kz("yhi","#0c0a08","#3a2c1c","#f8ecd8","陽"),
"eingana":()=>kz("eingana","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"tiddalik":()=>kz("tiddalik","#0c0a08","#3a2c1c","#f8ecd8","蛙"),
"yowie":()=>kz("yowie","#0c0a08","#3a2c1c","#f8ecd8","毛"),
"sugriva":()=>kz("sugriva","#040e08","#1a4a2a","#c8f0d8","猿"),
"vibhishana":()=>kz("vibhishana","#040e08","#1a4a2a","#c8f0d8","信"),
"indrajit":()=>kz("indrajit","#040e08","#1a4a2a","#c8f0d8","雷"),
"shurpanakha":()=>kz("shurpanakha","#040e08","#1a4a2a","#c8f0d8","鼻"),
"mandodari":()=>kz("mandodari","#040e08","#1a4a2a","#c8f0d8","后"),
"ahalya":()=>kz("ahalya","#040e08","#1a4a2a","#c8f0d8","石"),
"shabari":()=>kz("shabari","#040e08","#1a4a2a","#c8f0d8","実"),
"bhima":()=>kz("bhima","#040e08","#1a4a2a","#c8f0d8","力"),
"yudhishthira":()=>kz("yudhishthira","#040e08","#1a4a2a","#c8f0d8","法"),
"draupadi":()=>kz("draupadi","#040e08","#1a4a2a","#c8f0d8","火"),
"bhishma":()=>kz("bhishma","#040e08","#1a4a2a","#c8f0d8","誓"),
"ghatotkacha":()=>kz("ghatotkacha","#040e08","#1a4a2a","#c8f0d8","巨"),
"barbarika":()=>kz("barbarika","#040e08","#1a4a2a","#c8f0d8","矢"),
"kunti":()=>kz("kunti","#040e08","#1a4a2a","#c8f0d8","母"),
"duryodhana":()=>kz("duryodhana","#040e08","#1a4a2a","#c8f0d8","争"),
"gandhari":()=>kz("gandhari","#040e08","#1a4a2a","#c8f0d8","目"),
"drona":()=>kz("drona","#040e08","#1a4a2a","#c8f0d8","師"),
"abhimanyu":()=>kz("abhimanyu","#040e08","#1a4a2a","#c8f0d8","陣"),
"ashvatthama":()=>kz("ashvatthama","#040e08","#1a4a2a","#c8f0d8","額"),
"shikhandi":()=>kz("shikhandi","#040e08","#1a4a2a","#c8f0d8","転"),
"vyasa":()=>kz("vyasa","#040e08","#1a4a2a","#c8f0d8","筆"),
"kamsa":()=>kz("kamsa","#040e08","#1a4a2a","#c8f0d8","暴"),
"rukmini":()=>kz("rukmini","#040e08","#1a4a2a","#c8f0d8","文"),
"prahlada":()=>kz("prahlada","#040e08","#1a4a2a","#c8f0d8","信"),
"dhruva":()=>kz("dhruva","#040e08","#1a4a2a","#c8f0d8","星"),
"dhanvantari":()=>kz("dhanvantari","#040e08","#1a4a2a","#c8f0d8","薬"),
"mohini":()=>kz("mohini","#040e08","#1a4a2a","#c8f0d8","幻"),
"rostam":()=>kz("rostam","#0c0a08","#3a2c1c","#f8ecd8","剛"),
"rakhsh":()=>kz("rakhsh","#0c0a08","#3a2c1c","#f8ecd8","馬"),
"fereydun":()=>kz("fereydun","#0c0a08","#3a2c1c","#f8ecd8","勝"),
"garshasp":()=>kz("garshasp","#0c0a08","#3a2c1c","#f8ecd8","竜"),
"vithoba":()=>kz("vithoba","#040e08","#1a4a2a","#c8f0d8","煉"),
"venkateswara":()=>kz("venkateswara","#040e08","#1a4a2a","#c8f0d8","丘"),
"kamakshi":()=>kz("kamakshi","#040e08","#1a4a2a","#c8f0d8","眼"),
"gayatri":()=>kz("gayatri","#040e08","#1a4a2a","#c8f0d8","詩"),
"khandoba":()=>kz("khandoba","#040e08","#1a4a2a","#c8f0d8","剣"),
"durvasa":()=>kz("durvasa","#040e08","#1a4a2a","#c8f0d8","怒"),
"dadhichi":()=>kz("dadhichi","#040e08","#1a4a2a","#c8f0d8","骨"),
"markandeya":()=>kz("markandeya","#040e08","#1a4a2a","#c8f0d8","寿"),
"valmiki":()=>kz("valmiki","#040e08","#1a4a2a","#c8f0d8","詩"),
"urvashi":()=>kz("urvashi","#040e08","#1a4a2a","#c8f0d8","舞"),
"shakuntala":()=>kz("shakuntala","#040e08","#1a4a2a","#c8f0d8","指"),
"manu":()=>kz("manu","#040e08","#1a4a2a","#c8f0d8","人"),
"achilles":()=>kz("achilles","#0c0a08","#3a2c1c","#f8ecd8","盾"),
"odysseus":()=>kz("odysseus","#0c0a08","#3a2c1c","#f8ecd8","知"),
"theseus":()=>kz("theseus","#0c0a08","#3a2c1c","#f8ecd8","糸"),
"orpheus":()=>kz("orpheus","#0c0a08","#3a2c1c","#f8ecd8","琴"),
"medea":()=>kz("medea","#0c0a08","#3a2c1c","#f8ecd8","毒"),
"jason":()=>kz("jason","#0c0a08","#3a2c1c","#f8ecd8","羊"),
"daedalus":()=>kz("daedalus","#0c0a08","#3a2c1c","#f8ecd8","翼"),
"sisyphus":()=>kz("sisyphus","#0c0a08","#3a2c1c","#f8ecd8","岩"),
"tantalus":()=>kz("tantalus","#0c0a08","#3a2c1c","#f8ecd8","果"),
"narcissus":()=>kz("narcissus","#0c0a08","#3a2c1c","#f8ecd8","花"),
"midas":()=>kz("midas","#0c0a08","#3a2c1c","#f8ecd8","金"),
"arachne":()=>kz("arachne","#0c0a08","#3a2c1c","#f8ecd8","蜘"),
"niobe":()=>kz("niobe","#0c0a08","#3a2c1c","#f8ecd8","涙"),
"actaeon":()=>kz("actaeon","#0c0a08","#3a2c1c","#f8ecd8","鹿"),
"oedipus":()=>kz("oedipus","#0c0a08","#3a2c1c","#f8ecd8","謎"),
"cassandra":()=>kz("cassandra","#0c0a08","#3a2c1c","#f8ecd8","予"),
"atalanta":()=>kz("atalanta","#0c0a08","#3a2c1c","#f8ecd8","弓"),
"bellerophon":()=>kz("bellerophon","#0c0a08","#3a2c1c","#f8ecd8","天馬"),
"ariadne":()=>kz("ariadne","#0c0a08","#3a2c1c","#f8ecd8","糸"),
"icarus":()=>kz("icarus","#0c0a08","#3a2c1c","#f8ecd8","蠟"),
"hector":()=>kz("hector","#0c0a08","#3a2c1c","#f8ecd8","盾"),
"agamemnon":()=>kz("agamemnon","#0c0a08","#3a2c1c","#f8ecd8","冠"),
"clytemnestra":()=>kz("clytemnestra","#0c0a08","#3a2c1c","#f8ecd8","網"),
"penelope":()=>kz("penelope","#0c0a08","#3a2c1c","#f8ecd8","織"),
"helen_troy":()=>kz("helen_troy","#0c0a08","#3a2c1c","#f8ecd8","美"),
"paris_troy":()=>kz("paris_troy","#0c0a08","#3a2c1c","#f8ecd8","林"),
"perseus_hero":()=>kz("perseus_hero","#0c0a08","#3a2c1c","#f8ecd8","首"),
"aeneas":()=>kz("aeneas","#0c0a08","#3a2c1c","#f8ecd8","船"),
"dido":()=>kz("dido","#0c0a08","#3a2c1c","#f8ecd8","丘"),
"antigone":()=>kz("antigone","#0c0a08","#3a2c1c","#f8ecd8","墓"),
"pygmalion":()=>kz("pygmalion","#0c0a08","#3a2c1c","#f8ecd8","像"),
"phaethon":()=>kz("phaethon","#0c0a08","#3a2c1c","#f8ecd8","車"),
"endymion":()=>kz("endymion","#0c0a08","#3a2c1c","#f8ecd8","眠"),
"semele":()=>kz("semele","#0c0a08","#3a2c1c","#f8ecd8","雷"),
"iphigenia":()=>kz("iphigenia","#0c0a08","#3a2c1c","#f8ecd8","鹿"),
"tiresias":()=>kz("tiresias","#0c0a08","#3a2c1c","#f8ecd8","杖"),
"cadmus":()=>kz("cadmus","#0c0a08","#3a2c1c","#f8ecd8","竜"),
"laocoon":()=>kz("laocoon","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"menelaus":()=>kz("menelaus","#0c0a08","#3a2c1c","#f8ecd8","槍"),
"danae":()=>kz("danae","#0c0a08","#3a2c1c","#f8ecd8","雨"),
"priam":()=>kz("priam","#0c0a08","#3a2c1c","#f8ecd8","王"),
"hecuba":()=>kz("hecuba","#0c0a08","#3a2c1c","#f8ecd8","嘆"),
"andromache":()=>kz("andromache","#0c0a08","#3a2c1c","#f8ecd8","子"),
"philoctetes":()=>kz("philoctetes","#0c0a08","#3a2c1c","#f8ecd8","弓"),
"ajax_telamon":()=>kz("ajax_telamon","#0c0a08","#3a2c1c","#f8ecd8","盾"),
"pelops":()=>kz("pelops","#0c0a08","#3a2c1c","#f8ecd8","肩"),
"romulus_remus":()=>kz("romulus_remus","#0c0a08","#3a2c1c","#f8ecd8","狼"),
"phaedra":()=>kz("phaedra","#0c0a08","#3a2c1c","#f8ecd8","恋"),
"alcestis":()=>kz("alcestis","#0c0a08","#3a2c1c","#f8ecd8","身"),
"ganymede_myth":()=>kz("ganymede_myth","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
"lavinia":()=>kz("lavinia","#0c0a08","#3a2c1c","#f8ecd8","炎"),
"numa":()=>kz("numa","#0c0a08","#3a2c1c","#f8ecd8","法"),
"neoptolemus":()=>kz("neoptolemus","#0c0a08","#3a2c1c","#f8ecd8","若"),
"electra_myth":()=>kz("electra_myth","#0c0a08","#3a2c1c","#f8ecd8","弔"),
"orestes":()=>kz("orestes","#0c0a08","#3a2c1c","#f8ecd8","復"),
"turnus":()=>kz("turnus","#0c0a08","#3a2c1c","#f8ecd8","炎"),
"camilla":()=>kz("camilla","#0c0a08","#3a2c1c","#f8ecd8","槍"),
"leda_myth":()=>kz("leda_myth","#0c0a08","#3a2c1c","#f8ecd8","卵"),
"callisto_myth":()=>kz("callisto_myth","#0c0a08","#3a2c1c","#f8ecd8","熊"),
"ixion":()=>kz("ixion","#0c0a08","#3a2c1c","#f8ecd8","輪"),
"baucis_philemon":()=>kz("baucis_philemon","#0c0a08","#3a2c1c","#f8ecd8","樹"),
"erysichthon":()=>kz("erysichthon","#0c0a08","#3a2c1c","#f8ecd8","飢"),
"lycaon":()=>kz("lycaon","#0c0a08","#3a2c1c","#f8ecd8","狼"),
"tithonus":()=>kz("tithonus","#0c0a08","#3a2c1c","#f8ecd8","老"),
"pyramus_thisbe":()=>kz("pyramus_thisbe","#0c0a08","#3a2c1c","#f8ecd8","桑"),
"philomela":()=>kz("philomela","#0c0a08","#3a2c1c","#f8ecd8","織"),
"deucalion":()=>kz("deucalion","#0c0a08","#3a2c1c","#f8ecd8","石"),
"cecrops":()=>kz("cecrops","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"erichthonius":()=>kz("erichthonius","#0c0a08","#3a2c1c","#f8ecd8","箱"),
"amphiaraus":()=>kz("amphiaraus","#0c0a08","#3a2c1c","#f8ecd8","地"),
"polynices":()=>kz("polynices","#0c0a08","#3a2c1c","#f8ecd8","弟"),
"hylas":()=>kz("hylas","#0c0a08","#3a2c1c","#f8ecd8","泉"),
"vesta":()=>kz("vesta","#0c0a08","#3a2c1c","#f8ecd8","火"),
"faunus":()=>kz("faunus","#0c0a08","#3a2c1c","#f8ecd8","森"),
"lares":()=>kz("lares","#0c0a08","#3a2c1c","#f8ecd8","家"),
"fortuna":()=>kz("fortuna","#0c0a08","#3a2c1c","#f8ecd8","輪"),
"egeria":()=>kz("egeria","#0c0a08","#3a2c1c","#f8ecd8","泉"),
"arion":()=>kz("arion","#0c0a08","#3a2c1c","#f8ecd8","海豚"),
"atreus":()=>kz("atreus","#0c0a08","#3a2c1c","#f8ecd8","金"),
"thyestes":()=>kz("thyestes","#0c0a08","#3a2c1c","#f8ecd8","宴"),
"aegisthus":()=>kz("aegisthus","#0c0a08","#3a2c1c","#f8ecd8","影"),
"oenomaus":()=>kz("oenomaus","#0c0a08","#3a2c1c","#f8ecd8","轍"),
"capaneus":()=>kz("capaneus","#0c0a08","#3a2c1c","#f8ecd8","梯"),
"tydeus":()=>kz("tydeus","#0c0a08","#3a2c1c","#f8ecd8","脳"),
"sigurd":()=>kz("sigurd","#0c0a08","#3a2c1c","#f8ecd8","剣"),
"sigmund":()=>kz("sigmund","#0c0a08","#3a2c1c","#f8ecd8","折"),
"andvari":()=>kz("andvari","#0c0a08","#3a2c1c","#f8ecd8","金"),
"beowulf":()=>kz("beowulf","#0c0a08","#3a2c1c","#f8ecd8","怪"),
"grendel":()=>kz("grendel","#0c0a08","#3a2c1c","#f8ecd8","沼"),
"arthur_king":()=>kz("arthur_king","#0c0a08","#3a2c1c","#f8ecd8","剣"),
"merlin":()=>kz("merlin","#0c0a08","#3a2c1c","#f8ecd8","杖"),
"lancelot":()=>kz("lancelot","#0c0a08","#3a2c1c","#f8ecd8","湖"),
"guinevere":()=>kz("guinevere","#0c0a08","#3a2c1c","#f8ecd8","冠"),
"gawain":()=>kz("gawain","#0c0a08","#3a2c1c","#f8ecd8","日"),
"tristan_isolde":()=>kz("tristan_isolde","#0c0a08","#3a2c1c","#f8ecd8","薬"),
"morgan_le_fay":()=>kz("morgan_le_fay","#0c0a08","#3a2c1c","#f8ecd8","魔"),
"fionn":()=>kz("fionn","#0c0a08","#3a2c1c","#f8ecd8","親"),
"oisin":()=>kz("oisin","#0c0a08","#3a2c1c","#f8ecd8","詩"),
"diarmuid":()=>kz("diarmuid","#0c0a08","#3a2c1c","#f8ecd8","痣"),
"conchobar":()=>kz("conchobar","#0c0a08","#3a2c1c","#f8ecd8","王"),
"fergus":()=>kz("fergus","#0c0a08","#3a2c1c","#f8ecd8","追"),
"emer":()=>kz("emer","#0c0a08","#3a2c1c","#f8ecd8","針"),
"ferdiad":()=>kz("ferdiad","#0c0a08","#3a2c1c","#f8ecd8","川"),
"galahad":()=>kz("galahad","#0c0a08","#3a2c1c","#f8ecd8","聖"),
"perceval_k":()=>kz("perceval_k","#0c0a08","#3a2c1c","#f8ecd8","槍"),
"mordred":()=>kz("mordred","#0c0a08","#3a2c1c","#f8ecd8","裏"),
"uther":()=>kz("uther","#0c0a08","#3a2c1c","#f8ecd8","竜"),
"bedivere":()=>kz("bedivere","#0c0a08","#3a2c1c","#f8ecd8","手"),
"taliesin":()=>kz("taliesin","#0c0a08","#3a2c1c","#f8ecd8","詩"),
"lleu":()=>kz("lleu","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
"pryderi":()=>kz("pryderi","#0c0a08","#3a2c1c","#f8ecd8","豚"),
"culhwch":()=>kz("culhwch","#0c0a08","#3a2c1c","#f8ecd8","恋"),
"math":()=>kz("math","#0c0a08","#3a2c1c","#f8ecd8","足"),
"mabon":()=>kz("mabon","#0c0a08","#3a2c1c","#f8ecd8","囚"),
"jamshid":()=>kz("jamshid","#0c0a08","#3a2c1c","#f8ecd8","光"),
"kaveh":()=>kz("kaveh","#0c0a08","#3a2c1c","#f8ecd8","旗"),
"sohrab":()=>kz("sohrab","#0c0a08","#3a2c1c","#f8ecd8","子"),
"rudabeh":()=>kz("rudabeh","#0c0a08","#3a2c1c","#f8ecd8","髪"),
"afrasiab":()=>kz("afrasiab","#0c0a08","#3a2c1c","#f8ecd8","敵"),
"esfandiyar":()=>kz("esfandiyar","#0c0a08","#3a2c1c","#f8ecd8","鎧"),
"kullervo":()=>kz("kullervo","#0c0a08","#3a2c1c","#f8ecd8","怒"),
"ilya_muromets":()=>kz("ilya_muromets","#0c0a08","#3a2c1c","#f8ecd8","勇"),
"zhar_ptitsa":()=>kz("zhar_ptitsa","#0c0a08","#3a2c1c","#f8ecd8","鳥"),
"vasilisa":()=>kz("vasilisa","#0c0a08","#3a2c1c","#f8ecd8","人形"),
"sinbad":()=>kz("sinbad","#0c0a08","#3a2c1c","#f8ecd8","航"),
"scheherazade":()=>kz("scheherazade","#0c0a08","#3a2c1c","#f8ecd8","語"),
"aladdin":()=>kz("aladdin","#0c0a08","#3a2c1c","#f8ecd8","灯"),
"alibaba":()=>kz("alibaba","#0c0a08","#3a2c1c","#f8ecd8","扉"),
"khidr":()=>kz("khidr","#0c0a08","#3a2c1c","#f8ecd8","緑"),
"savitri_satyavan":()=>kz("savitri_satyavan","#040e08","#1a4a2a","#c8f0d8","貞"),
"nala_damayanti":()=>kz("nala_damayanti","#040e08","#1a4a2a","#c8f0d8","鳥"),
"harishchandra":()=>kz("harishchandra","#040e08","#1a4a2a","#c8f0d8","真"),
"nachiketa":()=>kz("nachiketa","#040e08","#1a4a2a","#c8f0d8","問"),
"ekalavya":()=>kz("ekalavya","#040e08","#1a4a2a","#c8f0d8","弓"),
"utnapishtim":()=>kz("utnapishtim","#0c0a08","#3a2c1c","#f8ecd8","舟"),
"dhritarashtra":()=>kz("dhritarashtra","#040e08","#1a4a2a","#c8f0d8","盲"),
"shakuni":()=>kz("shakuni","#040e08","#1a4a2a","#c8f0d8","賭"),
"vidura":()=>kz("vidura","#040e08","#1a4a2a","#c8f0d8","諫"),
"dasharatha":()=>kz("dasharatha","#040e08","#1a4a2a","#c8f0d8","王"),
"kaikeyi":()=>kz("kaikeyi","#040e08","#1a4a2a","#c8f0d8","願"),
"audhumla":()=>kz("audhumla","#0c0a08","#3a2c1c","#f8ecd8","牛"),
"skirnir":()=>kz("skirnir","#0c0a08","#3a2c1c","#f8ecd8","使"),
"geirrodr":()=>kz("geirrodr","#0c0a08","#3a2c1c","#f8ecd8","槍"),
"ragnar_lodbrok":()=>kz("ragnar_lodbrok","#0c0a08","#3a2c1c","#f8ecd8","蛇"),
"lagertha":()=>kz("lagertha","#0c0a08","#3a2c1c","#f8ecd8","盾"),
"adapa":()=>kz("adapa","#0c0a08","#3a2c1c","#f8ecd8","賢"),
"etana":()=>kz("etana","#0c0a08","#3a2c1c","#f8ecd8","鷲"),
"lugalbanda":()=>kz("lugalbanda","#0c0a08","#3a2c1c","#f8ecd8","羊"),
"enmerkar":()=>kz("enmerkar","#0c0a08","#3a2c1c","#f8ecd8","字"),
"sargon":()=>kz("sargon","#0c0a08","#3a2c1c","#f8ecd8","籠"),
"yao":()=>kz("yao","#0c0a08","#3a2c1c","#f8ecd8","暦"),
"shun":()=>kz("shun","#0c0a08","#3a2c1c","#f8ecd8","孝"),
"mengjiangnu":()=>kz("mengjiangnu","#0c0a08","#3a2c1c","#f8ecd8","涙"),
"liangzhu":()=>kz("liangzhu","#0c0a08","#3a2c1c","#f8ecd8","蝶"),
"mulan":()=>kz("mulan","#0c0a08","#3a2c1c","#f8ecd8","孝"),
"xuanzang":()=>kz("xuanzang","#0c0a08","#3a2c1c","#f8ecd8","経"),
"jiangziya":()=>kz("jiangziya","#0c0a08","#3a2c1c","#f8ecd8","釣"),
"daji":()=>kz("daji","#0c0a08","#3a2c1c","#f8ecd8","狐"),
"luban":()=>kz("luban","#0c0a08","#3a2c1c","#f8ecd8","匠"),
"pengzu":()=>kz("pengzu","#0c0a08","#3a2c1c","#f8ecd8","寿"),
"jigong":()=>kz("jigong","#0c0a08","#3a2c1c","#f8ecd8","酒"),
"yuefei":()=>kz("yuefei","#0c0a08","#3a2c1c","#f8ecd8","忠"),
"kanaloa":()=>kz("kanaloa","#0c0a08","#3a2c1c","#f8ecd8","海"),
"wakea":()=>kz("wakea","#0c0a08","#3a2c1c","#f8ecd8","空"),
"tawhaki":()=>kz("tawhaki","#0c0a08","#3a2c1c","#f8ecd8","雷"),
"hinemoa":()=>kz("hinemoa","#0c0a08","#3a2c1c","#f8ecd8","泳"),
"hatupatu":()=>kz("hatupatu","#0c0a08","#3a2c1c","#f8ecd8","岩"),
"manco_capac":()=>kz("manco_capac","#0c0a08","#3a2c1c","#f8ecd8","杖"),
"hiawatha":()=>kz("hiawatha","#0c0a08","#3a2c1c","#f8ecd8","弁"),
"deganawida":()=>kz("deganawida","#0c0a08","#3a2c1c","#f8ecd8","平"),
"paul_bunyan":()=>kz("paul_bunyan","#0c0a08","#3a2c1c","#f8ecd8","斧"),
"john_henry":()=>kz("john_henry","#0c0a08","#3a2c1c","#f8ecd8","槌"),
"sundiata":()=>kz("sundiata","#0c0a08","#3a2c1c","#f8ecd8","獅"),
"shaka_zulu":()=>kz("shaka_zulu","#0c0a08","#3a2c1c","#f8ecd8","槍"),
"onuris":()=>kz("onuris","#0c0a08","#3a2c1c","#f8ecd8","槍"),
"maahes":()=>kz("maahes","#0c0a08","#3a2c1c","#f8ecd8","獅"),
"mafdet":()=>kz("mafdet","#0c0a08","#3a2c1c","#f8ecd8","豹"),
"shed":()=>kz("shed","#0c0a08","#3a2c1c","#f8ecd8","救"),
"ihy":()=>kz("ihy","#0c0a08","#3a2c1c","#f8ecd8","楽"),
"patroclus":()=>kz("patroclus","#0c0a08","#3a2c1c","#f8ecd8","友"),
"diomedes":()=>kz("diomedes","#0c0a08","#3a2c1c","#f8ecd8","盾"),
"nestor":()=>kz("nestor","#0c0a08","#3a2c1c","#f8ecd8","老"),
"briseis":()=>kz("briseis","#0c0a08","#3a2c1c","#f8ecd8","賞"),
"pirithous":()=>kz("pirithous","#0c0a08","#3a2c1c","#f8ecd8","友"),
"meleager":()=>kz("meleager","#0c0a08","#3a2c1c","#f8ecd8","薪"),
"polyphemus":()=>kz("polyphemus","#0c0a08","#3a2c1c","#f8ecd8","目"),
"telemachus":()=>kz("telemachus","#0c0a08","#3a2c1c","#f8ecd8","息"),
"calypso_ogygia":()=>kz("calypso_ogygia","#0c0a08","#3a2c1c","#f8ecd8","島"),
"nausicaa":()=>kz("nausicaa","#0c0a08","#3a2c1c","#f8ecd8","洗"),
"peleus":()=>kz("peleus","#0c0a08","#3a2c1c","#f8ecd8","婿"),
"procrustes":()=>kz("procrustes","#0c0a08","#3a2c1c","#f8ecd8","寝台"),
"manas":()=>kz("manas","#0c0a08","#3a2c1c","#f8ecd8","詩"),
"batraz":()=>kz("batraz","#0c0a08","#3a2c1c","#f8ecd8","鋼"),
"satanaya":()=>kz("satanaya","#0c0a08","#3a2c1c","#f8ecd8","母"),
"sosruko":()=>kz("sosruko","#0c0a08","#3a2c1c","#f8ecd8","火"),
"dede_korkut":()=>kz("dede_korkut","#0c0a08","#3a2c1c","#f8ecd8","語"),
"dioscuri":()=>kz("dioscuri","#0c0a08","#3a2c1c","#f8ecd8","双"),
"amphion_zethus":()=>kz("amphion_zethus","#0c0a08","#3a2c1c","#f8ecd8","壁"),
"consus":()=>kz("consus","#0c0a08","#3a2c1c","#f8ecd8","蔵"),
"meili":()=>kz("meili","#0c0a08","#3a2c1c","#f8ecd8","弟"),
"iusaaset":()=>kz("iusaaset","#0c0a08","#3a2c1c","#f8ecd8","樹"),
"nungal":()=>kz("nungal","#0c0a08","#3a2c1c","#f8ecd8","牢"),
"questing_beast":()=>kz("questing_beast","#0c0a08","#3a2c1c","#f8ecd8","獣"),
"onocentaur":()=>kz("onocentaur","#0c0a08","#3a2c1c","#f8ecd8","驢"),
"zouyu":()=>kz("zouyu","#0c0a08","#3a2c1c","#f8ecd8","虎"),
"tianlu":()=>kz("tianlu","#0c0a08","#3a2c1c","#f8ecd8","獅"),
"leanansidhe":()=>kz("leanansidhe","#060a0a","#1a2a2a","#e0ece8","妖"),
"elsombreron":()=>kz("elsombreron","#060a0a","#1a2a2a","#e0ece8","帽"),
"sprite":()=>kz("sprite","#060a0a","#1a2a2a","#e0ece8","精"),
"tokatsujigoku":()=>kz("tokatsujigoku","#0c0404","#4a1410","#ffb8a0","活"),
"kokujojigoku":()=>kz("kokujojigoku","#0c0404","#4a1410","#ffb8a0","縄"),
"shugojigoku":()=>kz("shugojigoku","#0c0404","#4a1410","#ffb8a0","合"),
"kyokanjigoku":()=>kz("kyokanjigoku","#0c0404","#4a1410","#ffb8a0","叫"),
"daikyokanjigoku":()=>kz("daikyokanjigoku","#0c0404","#4a1410","#ffb8a0","叫"),
"shonetsujigoku":()=>kz("shonetsujigoku","#0c0404","#4a1410","#ffb8a0","熱"),
"daishonetsujigoku":()=>kz("daishonetsujigoku","#0c0404","#4a1410","#ffb8a0","炎"),
"mugenjigoku":()=>kz("mugenjigoku","#0c0404","#4a1410","#ffb8a0","無"),
"abyzou":()=>kz("abyzou","#060406","#2a1a2a","#e8d0e8","女"),
"thistle":()=>kz("thistle","#0c0a08","#3a2028","#fbe8ee","薊"),
"mistletoe":()=>kz("mistletoe","#0c0a08","#3a2028","#fbe8ee","宿"),
"andalusite":()=>kz("andalusite","#0a0a0e","#2a2a3a","#f0f0ff","柱"),
"eudialyte":()=>kz("eudialyte","#0a0a0e","#2a2a3a","#f0f0ff","晶"),
"triquetra":()=>kz("triquetra","#040f0e","#123a35","#b8e0da","結"),
"ankh":()=>kz("ankh","#040f0e","#123a35","#b8e0da","命"),
"triskelion":()=>kz("triskelion","#040f0e","#123a35","#b8e0da","三"),
"valknut":()=>kz("valknut","#040f0e","#123a35","#b8e0da","結"),
"squareandcompasses":()=>kz("squareandcompasses","#040f0e","#123a35","#b8e0da","規"),
"labyrinth":()=>kz("labyrinth","#040f0e","#123a35","#b8e0da","迷"),
"onusa":()=>kz("onusa","#0c0a08","#3a2c1c","#f8ecd8","祓"),
"tamagushi":()=>kz("tamagushi","#0c0a08","#3a2c1c","#f8ecd8","串"),
"hossu":()=>kz("hossu","#0c0a08","#3a2c1c","#f8ecd8","払"),
"mokugyo":()=>kz("mokugyo","#0c0a08","#3a2c1c","#f8ecd8","魚"),
"phurba":()=>kz("phurba","#0c0a08","#3a2c1c","#f8ecd8","橛"),
"vegvisir":()=>kz("vegvisir","#0c0a08","#3a2c1c","#f8ecd8","導"),
"aufheben":()=>kz("aufheben","#05050a","#2a2a3a","#e8e0c8","揚"),
"aporia":()=>kz("aporia","#05050a","#2a2a3a","#e8e0c8","路"),
"chuyo":()=>kz("chuyo","#05050a","#2a2a3a","#e8e0c8","中"),
"chikogoitsu":()=>kz("chikogoitsu","#05050a","#2a2a3a","#e8e0c8","行"),
"thomasaquinas":()=>kz("thomasaquinas","#05050a","#2a2a3a","#e8e0c8","聖"),
"eurydice":()=>kz("eurydice","#0c0a08","#3a2c1c","#f8ecd8","妻"),
"ragnarok":()=>kz("ragnarok","#0c0a08","#3a2c1c","#f8ecd8","終"),
"fianna":()=>kz("fianna","#0c0a08","#3a2c1c","#f8ecd8","団"),
"helgi_hundingsbane":()=>kz("helgi_hundingsbane","#0c0a08","#3a2c1c","#f8ecd8","勇"),
"hobgoblin":()=>kz("hobgoblin","#060a0a","#1a2a2a","#e0ece8","炉"),
"snowdrop":()=>kz("snowdrop","#0c0a08","#3a2028","#fbe8ee","雪"),
"crocus":()=>kz("crocus","#0c0a08","#3a2028","#fbe8ee","咲"),
"foxglove":()=>kz("foxglove","#0c0a08","#3a2028","#fbe8ee","鐘"),
"mandrake":()=>kz("mandrake","#0c0a08","#3a2028","#fbe8ee","根"),
"belladonna":()=>kz("belladonna","#0c0a08","#3a2028","#fbe8ee","毒"),
"stjohnswort":()=>kz("stjohnswort","#0c0a08","#3a2028","#fbe8ee","陽"),
"wormwood":()=>kz("wormwood","#0c0a08","#3a2028","#fbe8ee","苦"),
"acanthus":()=>kz("acanthus","#0c0a08","#3a2028","#fbe8ee","葉"),
"rue":()=>kz("rue","#0c0a08","#3a2028","#fbe8ee","芸"),
"valerian":()=>kz("valerian","#0c0a08","#3a2028","#fbe8ee","眠"),
"hyssop":()=>kz("hyssop","#0c0a08","#3a2028","#fbe8ee","清"),
"cyclamen":()=>kz("cyclamen","#0c0a08","#3a2028","#fbe8ee","環"),
"lilac":()=>kz("lilac","#0c0a08","#3a2028","#fbe8ee","紫"),
"violet":()=>kz("violet","#0c0a08","#3a2028","#fbe8ee","菫"),
"pansy":()=>kz("pansy","#0c0a08","#3a2028","#fbe8ee","思"),
"daisy":()=>kz("daisy","#0c0a08","#3a2028","#fbe8ee","日"),
"columbine":()=>kz("columbine","#0c0a08","#3a2028","#fbe8ee","糸")
};

/* 龍体文字の筆文字（マッスラーさんがGPTで作った絵を、1字ずつ切り出して輪郭にしたもの）。五十音48字。[viewBox, path] */
const ryutaiOutlines={
 "あ": ["0 0 200 200","M51.5 144l-2.5 0-2-0.5-1.5-0.5-3-1-2.5-2-1.5-2-0.5-1.5-2-2 0-2.5-1-1.5-0.5-2.5-1-3-2-2-4-6-3.5-4 0.5-1 1 0 2 1.5 3 2.5 4 1 3.5 2 4 4 2 0.5 3 3 2.5-1 2-2 4-2 5.5-5 3.5-6 0-0.5-0.5-0.5-8.5 0-2-1-3.5-3.5-0.5-1.5-2-3 0-4.5-1-2-0.5-2-1-1.5 0-4-1-1.5-1.5-4-2-3 0-1 0.5-0.5 0.5 0 1 0 3 3 2 1 3 0.5 3.5 3.5 3 5.5 0 6.5 0 1.5 1.5 0 9.5 0 1-0.5 0.5-0.5 0-7-0.5-1.5 0.5-2 0-8 1-3.5-1-1-3 0-2-1-2.5-0.5-2.5-1.5-3.5-2-1-1-0.5-0.5 3-1.5 2-0.5 2-1 5.5 0 2-1 2 0 2-1 5 0 2.5-1 7.5-0.5 2-1 7.5 0 3.5-1 21.5 0 3.5-1 3 0 6.5 0 5 2 5.5 0 2.5 1 3.5 0.5 2 1 3 0 2 1.5 0 1.5-1.5 0.5-6-2-3 0-1 0.5-0.5 1-2.5 0.5-2 2-0.5 0.5 0.5 1 4.5 0.5-1.5 1 2 2.5-8.5 9-0.5 2.5 0 1 1.5 1.5 4.5 1.5 4 2 2 0.5 2.5 1.5 3.5 2 2 1.5 4.5 3 1.5 3 6 6.5 0.5 1.5 4 6 0.5 1.5 1 2 0 3 0 1.5-1 2-0.5 2.5-2.5 1.5-2.5 2-4 2.5-4 0.5-6.5 3-13.5 0-5.5-2.5-2-2-1.5-0.5-2-1.5-2-1-3-3-1.5-4-2-2-0.5-2-0.5-0.5-1 2-0.5 1.5-2 2-1.5 4-2 2-1.5 2.5-2.5 2.5-2.5 1-4 1-5.5-2-4.5-3-1.5-0.5-3.5-3-4-4-1-1.5-2-2-1.5-4-1.5-2-1 1-2 5-3 4.5-1.5 3.5-1 1.5-8.5 8-1.5 0.5-4.5 3-3 0.5zM145 126.5l2-0.5 2.5-0.5 2.5-1 1.5-1.5 3-3.5 0-4.5-3.5-6-4.5-5-1.5-1-1.5-0.5-2-1.5-3.5-2-3.5-2-4.5-4.5-1-2-3.5-4.5-2-2.5 0.5-5 2-4 2-2 0-0.5-23.5 0-3 1-11 0-3 1-7 0-1 0.5 0 0.5 1.5 2 2.5 4 0 3.5-1 2 0 8.5-1 1.5 1 1 0.5 0.5 1.5-1 4 0 1.5-1 3-0.5 1-0.5 2-4.5 0-2 2-3.5-3-6.5 0-0.5 0.5-0.5 1 0 1 0.5 1 1 0.5 1.5 5 4 3.5 3.5 1.5 2.5 0 3-1 2.5-0.5 8-0.5 1-1.5 1-2 0.5-1.5 1-5 0-2 1-3.5 0-2 1-4 0.5-0.5 0.5 0 1 3 3 2.5 3.5 0.5 2 4.5 4 2.5 1.5 1.5 0 2-2.5 1.5-2.5 3.5-4.5 4-2.5 1.5-1 3.5-3.5 1 0 0.5 1-1 3.5 0.5 0.5 1.5-1 1 0.5 0 1-0.5 1 0.5 1 3 0 2.5 1.5 3.5 3 3 0 1 0.5 1.5 2.5 2.5 1.5 2 0.5 2 1z"],
 "い": ["0 0 200 200","M141.5 150l-2-0.5-2.5-1.5-2-3-4.5-5-1.5-2.5-1.5-3-0.5-2.5-1-1.5 0-4.5-1-1.5-0.5-3-1-2 0-5.5-1-4 1-3.5-0.5-3.5-1-2.5 1-2.5-0.5-2 1-3 0-7.5-0.5-2 0.5-2 0-12.5 2.5-4 0.5-2.5 3-4 4-3.5 1-2 3-1.5 1.5 0 2 0 2.5 1 2.5 0.5 1.5 0.5 3 0.5 5 2.5 2.5 2.5 2 0.5 5.5 5.5 1 1 1 2 3 3.5 2.5 5.5 0.5 5 1 1.5 0.5 2.5 1 1.5 0 1 0 10-2.5 5 0 5-1.5 2.5 0 4.5-2 3.5-6 12-3.5 3.5-0.5 2-2 2-0.5 2-7 6.5-4 2.5-2.5 0zM49.5 152.5l-2-0.5-1-1.5-0.5-4-3.5-6.5-2-8-2-4-0.5-2.5-1-1.5-0.5-2.5-1-1.5 0-2.5-1-1.5-0.5-2.5-1-2 0-5.5-1.5-1.5 0-2.5-1-2-0.5-3.5-1-2 0-3-1.5-2 0-4.5-1-2.5-0.5-3-1-2 0-3-1-2 0-2 1.5-2.5 3-4 1.5-4 0.5-7 2-1.5 1.5 0 2.5 3 1 4 1.5 2.5 1 2 5.5 5.5 2.5 4.5 2 3 0 6-1 1.5-1.5 5 0 16.5 1 2.5 0.5 8.5-0.5 1.5-1 1.5 0 1.5 1.5 3-0.5 6 0.5 16 1 3.5zM100.5 107.5l-1 0.5-1-1-1.5-5-1-1.5 0-3.5-1.5-2 0-2.5-1-2-0.5-4-1-2 0-3.5-1.5-2.5 0-4-1-2.5 0-6 1.5-3.5 0.5-1.5 0.5-2.5 3-3 1.5-1 1.5 1 3.5 3.5 3.5 2 1.5 1.5 1.5 3.5 0 8.5-1.5 2.5 0 3-1 2.5-0.5 4-1 2-0.5 3-1 1.5 0 7-1 3.5 0 3.5zM69.5 108.5l-1 0 0-0.5-0.5-2-1-1.5 0-2.5-2.5-4-0.5-3-2-5.5-0.5-4.5-1-2 0-4.5-1.5-3 0.5-10 2-3 1-3 2-2.5 1-0.5 1.5 0.5 2 1.5 1.5 1 1.5 1 1 2.5 3 3 1.5 4.5 0 2.5-1 1.5-0.5 2.5-1 1.5 0 4.5-1 2.5-0.5 4-1 2.5 0 4.5-1.5 2 0 5.5-1 2zM144 126l8-8 0.5-2 2-2.5 2-4 1-1 0-2.5 1-2 0.5-3 1-2.5 0-4.5 1.5-3 0-6.5-0.5-6-0.5-1.5-3.5-7-2.5-2.5-6-3-2.5 0.5-3.5 3.5-2 4.5-2 4-0.5 3.5-1 2-0.5 3.5-1 1.5-0.5 2-0.5 0.5-1.5-1.5-1 2.5 0 2-2 8 0.5 1.5 2 2.5-1 3 1 2.5 0.5 3 0.5 0.5 0.5-0.5 0-3.5 0.5-0.5 0.5 0.5 1.5 2.5 0.5 3.5 1 1.5 1.5 4 2 2.5 1 1.5zM70.5 146.5l-3-1-8-7.5-1.5-3.5-0.5-2.5-1-2 0-1.5 0-6 1-2 0.5-3 1.5-3 3.5-2.5 3-0.5 2.5 1.5 1-0.5 0.5-1.5 0.5 0 5 2 4.5 2.5 0.5 2 2 2.5 3.5 7 0.5 1 0.5 1-0.5 3-2 2.5-0.5 1.5-3 4.5-2.5 2.5-5.5 2.5zM102.5 146l-2 0-3-2-5.5-5-1.5-4.5-1-1-1.5-4 0-4.5 4.5-9 3-1 4-3.5 5.5 0 1 0.5 3.5 3 2 1 4 3 1.5 3 0 3 1.5 2 0 3-3 6.5-5.5 5-1.5 1.5-1.5 0.5-3 2zM102.5 134l2-1.5 2-3.5-0.5-3.5-2-2-1 0.5-1.5 1-2 4 1 3.5 1 1.5zM70.5 135l4-4 0.5-1 0-3-1.5-1.5-1-0.5-2.5 0.5-2.5 2.5 0 0.5 0 4.5 2.5 1.5z"],
 "う": ["0 0 200 200","M158.5 144.5l-3 0-0.5-2-2-0.5-1-1-0.5-2-2-2.5-0.5-2-1-1.5 0-1 1-1.5 0-10.5 1.5-3 0-3.5 0-8-1-2.5-0.5-3.5-0.5-0.5-10 0-2.5-1-1.5 1-0.5 1 0 9 0.5 2-0.5 2 0 11-1 3.5 0 4.5-1.5 3-1.5 1-3-1.5-1-1-0.5-2.5-0.5-0.5-0.5 0.5 0 2-1 2-1 0-1-1.5-1-1.5-1.5-2 0.5-1.5-1-1.5 0.5-5.5-0.5-13.5-1-2.5 0-7-1-4-0.5-8-1-2 0-3.5-1-2.5 0-3.5-1-1-3 0-3 0-18.5 0-3 1.5-16.5 0-2.5 2-4.5 2.5-2 0.5-3 1.5-2.5 0.5-3.5 3-2.5 0.5-8 8-4 8 0 2-1 1.5 0 5.5 1 1.5 0 3 1.5 3 4.5 4.5 3 0.5 5.5 3.5 2.5 3 0.5 2-1 1.5 0 3 1 2.5-0.5 1-2.5 1-5.5 0-2-1.5-2.5-2.5-3-2-3-2.5-1.5-3-2.5-2-5-8-0.5-2.5-1-1.5 0-2-1-2 0-1.5 0-8 1-2 0-4.5 1-2 0.5-2 2-2.5 0.5-2.5 1.5-2.5 1-1.5 7-7 3.5-2.5 1.5-0.5 1-1 0-0.5-1.5-1-1-2 0.5-1.5 5.5-3 2.5-0.5 2-1 7 0 2-0.5 3.5-0.5 12 0 2-0.5 2 0.5 2.5-1 30.5 0 2.5-1.5 1.5 0 4.5 1.5 3.5 2 4 0.5 1.5 0.5 2 0.5 2 1 3-1 11 0 3 0 1.5 1 2-0.5 2 0.5 2.5-1 3.5 0 1.5 0 1.5 1 4.5 0 2.5 1.5 2.5 2.5 0.5 2-0.5 1-5 0-2.5-1-6 0-3-1-0.5 0.5-0.5 0.5 0.5 0.5 6.5 6.5 0.5 1 0 9-1.5 3 0 9.5-0.5 1-2 0.5-0.5 1 0.5 1.5 2.5 1.5 0 3 1 2-0.5 2-0.5 3.5 1.5 3 0 10 0 4-1 2-0.5 3-1.5 3-2 2-2 1zM92.5 66.5l0.5-0.5-0.5-1-1.5 0-0.5 0.5 0 0.5 0.5 0.5zM160 68l0.5-0.5-1-0.5-4 0-1 0.5 1 0.5zM139.5 71.5l2.5-1 0-0.5-1.5-1-3.5 2 0 0 0.5 0.5zM147.5 91l0.5-0.5-1-2.5 0-8-1.5-5.5-1-0.5-6.5 0.5-0.5 1 0 7-2 5 0 1 1 0.5 3.5 0.5 1.5 0.5 1.5 0zM81 123.5l-7 0-4.5-1.5-4.5-4.5-1.5-2-1-2.5-0.5-4-1-1.5 0-5 2.5-6 5-5 1 0 2 0 3.5-2 5 0 3 2 2.5 0 2.5 1.5 8 8.5 1.5 2.5 0.5 2.5 1 2-0.5 1.5-1.5 2.5-3 3.5-2 1-4.5 4zM152.5 105l1.5-1.5 0-1.5-0.5-0.5-0.5 0.5-1 2 0 1zM78.5 111.5l2.5-1.5 3.5-3.5-0.5-1.5-2-2.5-1 0-2 1-2 0-2.5 2-0.5 2-1 1.5 0 1 3 1.5zM126.5 111.5l0.5-6.5-0.5-1-0.5 1 0 5.5 0 1zM128.5 118l0.5-1 0-1.5-1-2.5-0.5 0-0.5 0.5 0 3 0.5 1zM156 122l0.5-2-0.5-0.5-0.5 0 0 1 0 1zM126.5 126.5l0.5-5-0.5-1.5-1 1.5 0.5 4z"],
 "え": ["0 0 200 200","M156 154.5l-8.5 0-4.5-1.5-1-1-3-0.5-2.5-1.5-1.5-2-4.5-5 0.5-1 2.5 0 0.5-0.5-2-2.5-0.5-2-0.5-1 0.5-2.5-1-3.5 0.5-1 3 1 2.5 2 5.5 4 6 3 2.5 0 4-2.5 1.5-0.5 1-1.5 2-3.5 0-7-1-2.5-0.5-3.5-1-1.5-2-4.5-3-3.5-1.5-2.5-1-1-2-0.5-3.5-3.5-5.5-2-2-1-5.5 0-2.5-1.5-4 0-3-2-3-2.5-0.5-0.5 0.5-10 2.5-5 2-1.5 2-1 4.5-5 3.5-2 2.5-2.5 0-1-14 0-4-0.5-7 0.5-22.5 0-3 1.5-8 0-3.5 1-10.5 0.5-3 1-8 0-3.5 1.5-4-1.5-3.5-2-5-5.5-0.5-1 0.5-1 4-1.5 7 0 3.5-1.5 9 0 3-1.5 12 0 3-1 8.5-0.5 3-1 11.5-0.5 3-1 6.5 0 3-1 20.5-0.5 3-1.5 15 0 2.5-1 2.5 1 4.5 0.5 9.5 4.5 1.5 1.5 1.5 2.5 0 5 1.5 2.5-0.5 1.5-1.5 1.5-3 2.5-3.5 1.5-3 0.5-5 2.5-2.5 0.5-7 4-3.5 3.5-3 0.5-4 3-3 3 0.5 0.5 5 1.5 1.5 1 2.5 0.5 3 1.5 3 1.5 2.5 2 2 1 7.5 7 3.5 2.5 3 4.5 4 8.5 0.5 2.5 1 2.5 0 2.5 1.5 3 0 4-1.5 2 0 2.5-2.5 2.5-0.5 2-3.5 3.5-0.5 2-1.5 1.5-2.5 1.5-2 0.5-4.5 2.5zM91 56l0-0.5-1 0-7-0.5-1 0.5 0.5 0.5 1 0.5zM98 61.5l3-1 6.5 0 0.5-0.5-1.5-0.5-11 0-7.5 1.5 1 0.5zM67.5 132l-1-0.5-3.5-3-3-0.5-2.5-1-0.5 0.5 0 2.5-0.5 1-1.5 0-3-1.5-2-2-2-1-2.5-2-1.5-0.5-1.5-1.5-13.5-13-2.5-2-2.5-4 0-6 0.5-2 1.5-0.5 4 0 4.5-3 2.5-2.5 3-2 3.5-3 2-1 2.5-2 2-1 1.5-1.5 1.5-3 3.5-1.5 1 0 3.5 1.5 2 2 3 2 1.5 1.5 1 2-0.5 8-0.5 1-3 1.5-4 3-2.5 3.5-1.5 0.5-2.5 2-2 1-4 2.5-0.5 1.5 0.5 0.5 2 1 6 5.5 2 1.5 3 2.5 0.5 1.5 2.5 2.5 0.5 3 3.5 4 0 1.5z"],
 "お": ["0 0 200 200","M159 154l-0.5 0-2.5-1-2-1.5-1.5-2-2-3-2.5-3-0.5-3-1-2 0-6 0-1.5 2-5 0-0.5-1-1-3-1-3-2-4.5-2-3-2.5-2 1-2 0-0.5 0.5-0.5 8.5-2.5 5-0.5 1.5-9.5 9-2.5 0.5-1.5 1-4 1.5-7.5 0.5-1.5 1-2 0.5-3.5-1-2.5 1-1.5-0.5-0.5-1 0-4-1.5-1.5-1 0.5 0 2-0.5 1-1 0-2.5-1.5-2-1.5-2-5-2-3-2-3.5 0-3.5-1.5-2 0-3.5-1-2 1-3.5 0-14.5-0.5-1-1-0.5-1 1 0 1 0 36-2.5 5-1 2.5-2 3.5-1 2.5-0.5 0.5-1.5-1-3-3-2-4 0-3.5-2-3.5-1 0.5-4.5 4.5-1.5 0.5-2 1.5-3.5 0-2 1-2 0.5-2-0.5-2-1-3-0.5-2.5-2-3-2-1-1 0-2.5-1.5-3 0.5-8 2-3.5 1-2.5 5-5 0.5-1.5 3-4.5 5.5-5.5 0.5-1.5 2-4.5 0.5-1.5 1.5-1.5 0-1.5-0.5-1.5-2-0.5-4 2-3 2-1.5 0-3.5-3.5 0-7 3.5-3.5 3-0.5 1.5-1 7.5-0.5 1 0.5 3.5 2 1.5 1 1.5 3 1 0.5 0.5 0 0-20.5 1.5-2 0.5-3.5 2-3 1-2 4.5-4.5 4.5-0.5 3-2.5 2 0 9.5 4.5 3 1.5 1 2 2.5 2.5 1.5 3.5 0.5 4.5-0.5 2.5-2.5 2.5-2 5-1 1.5-3 1-3.5 3.5-2 0.5-4 3-2.5 2-0.5 1 0.5 0.5 2.5 0.5 1.5 1 4.5 2 4.5 4.5 1.5 3.5 0.5 12.5-0.5 1.5-1 3 0 14.5 1.5 2 0 3 2 1.5 3 3 1.5 0.5 2 1.5 1.5 0 7-3.5 1.5-1.5 2-3.5 2-2 0.5-2 1-1.5 0.5-2.5 1-1.5 0.5-4-0.5-1-1 0-3 1-4.5 0-5-3-1.5-1.5-2-3.5-0.5-3-1-2.5 0-6 2-3.5 3-3 2-1 0.5-0.5-1-1.5-4.5 0-4-1.5-4-2.5-0.5-1.5 6.5-4.5 13.5-0.5 1 0 1-1 0-1-1-1.5 0-2.5-1-3-0.5-5 1.5-3.5 0-10.5 2-3 0.5-0.5 2.5 2 2 1 1.5 1 5.5 6 1 2 2.5 3 0 1.5 0 4 0 1.5-1 2.5 0 2 0 0.5 5 0.5 1.5 0.5 3 2.5 1 2.5 1.5 1.5 1.5 0 2.5-2.5 3-0.5 1.5-1 1.5-0.5 0.5-1.5 0-4-1-3-0.5-3.5-1-1.5-0.5-2-3.5-3.5-2.5-5-3.5-4 0.5-1.5 3.5-3.5 1 0 1.5 1 2.5 0.5 3 2 2 1 6 5.5 1.5 3 0.5 2 1 2.5 0.5 16.5 0.5 0.5 2.5 0 3 2 4 3.5 2 1 2 3 0.5 1.5 2.5 5 0 9-1 2.5-0.5 2.5-3 4.5-6.5 7-0.5 3.5-1 2-0.5 2-1 1.5-0.5 2.5-1 2-0.5 4.5 0 2 1.5 2 0.5 1.5 2 2.5 0.5 1-0.5 1-2 1zM71.5 71l2-1.5 0.5-2 4-4 0-3.5-1-1-1 0-2 1.5-1.5 1.5-1.5 2.5 0 5.5 0 0.5zM149.5 114.5l4-1.5 7-7 0.5-2 1-1.5 0-7-1.5-3-3-1.5-2 0-3-1-4 1-6 5.5-0.5 2-1 1.5-0.5 4.5 0.5 4 4 4.5 3 1.5zM129.5 109l0.5-1 0.5-1.5-1.5-3.5 0-5.5 1-2 1.5-4-1-1-4.5 0-1 0.5 0 1 0 5.5 0 2.5 0 2 0 3 0 1 3 2.5zM111.5 95l-0.5-2.5-0.5-0.5-6 0-1 0.5 3.5 2zM45.5 128l6-4 1.5 0 2 1 1-0.5 0-23.5-0.5-1.5-0.5 0.5-5.5 5.5-2 3-2.5 3-0.5 3-1 1.5-0.5 2.5-2.5 5 0 3 0.5 1 1 0.5zM112 109l1-1 0-1-0.5-2.5-0.5-0.5-4 0-2 2-0.5 2 1 1z"],
 "か": ["0 0 200 200","M163.5 156l-1.5-0.5-2.5-2-5-2-2-2-2 0-4-1-3-1.5-2.5-2-2-1-9.5-9.5-1-2-2.5-3-2.5-4-3-6-0.5-2.5-1-2.5 0-1.5 0-3 1-2 0.5-4 2.5-4 0.5-1.5 2.5-4.5 2-2 3-1.5 2-2 1-1-0.5-0.5-14.5-0.5-2.5 1-6 0.5-2 0-2-1.5-10 0-6.5 1.5-23 0-4.5 1.5-16.5 0-5-2-5-3-2-1.5 0-1.5 1-0.5 2.5-0.5 2-1 7.5-0.5 2-1 4-0.5 2-1 6.5 0 2-1.5 10.5 0 2-1.5 3.5 0 0-1-1-0.5-1.5-1.5-1.5-1.5-1.5-2-0.5-2.5-1-2 0-3.5 3-6 4-4.5 2-1.5 6-3 1 0 8 0 2 1 2.5 0.5 3.5 1.5 3.5 3.5 2 1 1.5 1 2 2 2.5 4 1.5 3.5 0 3-2 5 0.5 0.5 20 0 3.5-1 7.5 0 1 0 4.5 2.5 2.5 0.5 5 4.5 0.5 2.5 1 3 0 2.5-1.5 3 0 27-1 4.5 0 1.5 0 2 0.5 3-0.5 2.5 1 2.5 0.5 8 0.5 1 4 0 3.5 2 5 5.5 1.5 3-1 2-3 2-3.5 0-2 1zM94.5 73.5l3.5-1.5 2-1.5 1.5-2.5 0.5-2 1-2 0.5-4.5-0.5-1-5.5-2.5-5 2-2.5 0.5-1.5 1.5-0.5 1 0 6 2.5 4.5 0.5 1.5 1 0.5zM90 146l-1.5 0-1.5-1.5-5 0-3.5-1.5-1.5-1.5-3-3.5-0.5-4-0.5-1.5 0.5-2.5-0.5-0.5-1.5 1.5-1 2-5 5-4 2.5-5 0-2 1-2.5 0.5-2.5 1-4.5 0.5-2 0.5-3-0.5-6.5-0.5-1.5-1-2.5-0.5-1-0.5-1.5-1.5 0-4.5 0-1.5 1.5-1.5 2.5-1 3.5-3 2.5-1 1 0 1.5 1.5 4.5 0 9.5-4.5 5.5-5.5 1.5-2.5 0.5-2-0.5-1.5-4-4-3-1-2.5-1-5 0-3 3-1.5 2-4 1.5-1 0-3-2-2-1-3-2.5-0.5-2-2-2.5-1-3 0.5-1.5 2.5-2.5 1-2 4.5-3.5 10.5 0 2.5 1.5 5 0 9 4.5 4 3.5 4.5 3.5 1.5 2 0.5 1.5 4 7.5 0.5 3.5-0.5 2.5 0.5 4 6-4 2.5-0.5 2.5-1 5 0 1.5 1 2.5 0.5 4.5 2.5 2.5 0 0.5-0.5 0.5-2.5 1-2 0.5-2 1-2 0-3.5-0.5-1-4-4.5-3.5-1.5-4.5 0-1 0.5-2.5 2-1.5 2-1 2-1.5 2-1.5 0-3.5-1.5-1.5-2-0.5-1.5-1-1.5 0-1 0.5-1 4.5-4.5 1.5-1 3-0.5 1.5-1 5-0.5 3-1 3 0 2 0 8 4.5 1 2 2 2.5 2 4.5 1 1 0.5 3 1 2.5 0 4-1 2-0.5 3-1 1.5-1 2.5 0 1 3 2.5 4 2 3 2 2 1 2.5 3 0.5 1.5 0 1.5-2.5 2-2 0-2-1-4-0.5-1.5-1-3-0.5-3-1.5-2.5-2-1-0.5-3.5 1.5-2.5 2.5-2 1.5-2.5 0.5-1.5 1-2.5 0.5-1.5 1zM146.5 131.5l0-1-0.5-2.5-0.5-16-1-3 0-2 0-10.5-0.5-1-1-0.5-5 3-4.5 4.5-1.5 3.5 0 8.5 1 2.5 0.5 2.5 2.5 2.5 0.5 2.5 4.5 4 4 3zM91.5 135.5l1-1 2-0.5 1-1 1-1-0.5-1-4.5-2-1.5 0.5-1.5 1-2 2 0.5 1.5 1.5 1.5z"],
 "き": ["0 0 200 200","M141 146.5l-7.5-0.5-5-2.5-2-1.5-1.5-1-1.5-1.5-2.5-3.5-0.5-2.5-1-1.5 0-3 1-1 1 0 1 1.5 0.5 0 0-5 0.5-1 1 0.5 3 2.5 10.5 5 2-1 2 0 1.5-1 2-0.5 6-4 1.5-3.5 0-3.5-3.5-6-8.5-8.5-10-5-1.5-0.5-2-1-2 0-3-1.5-2.5-1.5-1.5-1.5-1-4 1-5.5 2.5-2.5 2.5-1 10-10 0-1-0.5-1-4.5-0.5-2.5-1-11-0.5-3 0-1 0 0 1 1.5 0.5 2.5 2.5 1.5 3.5-0.5 5.5-1 2 0 2.5-1 2-0.5 2.5-0.5 1.5-0.5 3 0.5 1 5.5 5.5 0.5 4-1 0.5-4 0-2.5-1-2-0.5-1.5 0.5-0.5 3-3.5 7-2.5 3.5-2 2.5-1.5 2.5-6 6.5-1.5 0.5-2 0-1.5 1-1.5 2-1.5 0.5-0.5 0 0-0.5 1.5-2 0-2-5 5-0.5 0-0.5-1 0.5-1 2.5-3 0.5-1.5 2-2 2-4 1.5-2 8.5-17.5 1-3.5-1-1-2-1-2-2.5-1 0-0.5 0.5 0 2.5-1 1.5-0.5 2.5-1 2.5-2.5 5-2 2-0.5 1.5-2.5 4-8.5 8.5-0.5 0-0.5-1 0-1 1-1-4.5 4-2 1-1.5 1.5-1 0.5-1.5-1-1 0-1.5 2-1.5 4.5-2 0-1.5 1-1-0.5 0.5-1 3-3.5 0.5-1.5 3-3 0.5-1.5 2-2.5 1.5-2.5 2-2 0.5-1.5 3-4.5 4-7.5 0-2 2.5-4 0-2.5 1-3.5 1-1.5 0.5-6.5 1-2 0-4 1-2 0-3.5 1-2-1-1-2 0.5-7 0-1 0.5-0.5 1 2 2 1.5 3 0 3-1 2-1 3-0.5 3-2.5 5-2 2-1.5 4-3 3-0.5 1.5-3 3-2 3-8.5 8.5-3 2-3 3-2 1-3 2.5-5.5 3-1-0.5 0-0.5 3-3 0.5-2 4-4 0-1-1.5 0.5-4 3.5-2 0-1.5 0.5-1.5 0.5-3.5 2-0.5 0 0-0.5 2-2.5 2-1 1-1 13-13 1-2 5.5-7 5-9.5 0-2.5 2-3.5 0.5-3.5 1-1.5 0-2 1-1.5 0.5-1.5-0.5-1-0.5-0.5-4.5 0-3.5 1.5-4 2-3 0.5-2 1-4 0-2.5 0.5-4-2-2.5-2.5-0.5-1.5-2-2.5 0-1.5 3.5-3.5 2.5-0.5 2-1 3 1 15.5 0 6.5-1 20.5 0 3.5-1.5 10 0 3.5-1 15.5 0 3-1 2.5-0.5 15.5 0 3.5-1 9 0 2 1 2.5 0.5 7.5 3.5 1.5 2.5 0.5 1 0 4.5-1.5 2.5-3.5 3.5-2 1-3 3-3 1.5-2 2-4 2-3 2.5-0.5 1 0.5 0.5 2 0 2 1 2 0.5 2 0.5 2 0.5 6.5 3.5 2 2 2 1 3 2.5 1.5 1 1.5 1 2 2.5 1 2 3 3 1.5 4 2 2 1.5 5 2.5 3 0 4-1.5 3-2 2-1.5 2.5-6 6-2 1.5-2.5 0.5-5.5 3.5-3 0-2.5 1-6.5 0zM100 87l1.5-1.5 0-6 1.5-2 0-9.5 0.5-2-0.5-1.5 1.5-2-1-0.5-2.5 0.5-2-0.5-6.5 0.5-0.5 0.5 0 1 2.5 4 1.5 5.5-0.5 4-1 2 0 3-1 2 0 1.5 0.5 0.5 2-0.5 2.5 1zM114 64.5l4-1.5 5.5 0 0.5-0.5-1-0.5-12 0-0.5 0.5 0.5 0.5 2 1zM81 65.5l1-1.5-0.5-0.5-4.5 0-1.5 1 0 0.5 1 0.5zM37.5 120.5l2-2.5-2.5 1.5 0 1zM67.5 120.5l1.5-1.5-0.5-1-0.5 0-1.5 1.5 0.5 1zM126 135.5l0.5-1-0.5-1-1.5-0.5-1 0.5-0.5 0.5 1 1z"],
 "く": ["0 0 200 200","M92 154.5l-12.5 0-1-1 0-1.5 1.5-3 2.5-1.5 0.5-5.5 1.5-2.5 3-3 1-2.5 0.5-2 3-4.5 0-2.5 1.5-2 0.5-2 1-1.5 0.5-2.5 2.5-3.5 0.5-4.5 1-1.5 0.5-2.5 1-2 0.5-5 1-2.5 0.5-3.5 1-2.5 0.5-3 1.5-2.5 0-5 1-2 0.5-2.5 1.5-2.5 0.5-3-0.5-1.5-1-0.5-2.5-0.5-2.5 0.5-6 0-5.5 2-0.5 0.5 1 2.5 0.5 3-3 5-0.5 2-1 2.5-0.5 3-1 1.5-0.5 2-2 2-1.5 0.5-1.5-1.5-0.5 0-2 3.5 0 5 1 3-0.5 2-2 3-0.5 5 1 6 1.5 0 1.5 1 2 4-2 2-1.5 0-0.5-0.5 0-0.5 1.5-1 0-0.5-0.5-1-0.5 0-3.5 3 0 1 0 7.5-1.5 2.5-0.5 2.5-1 2-0.5 3-2.5 3-2 5-1 0-1.5-1-2.5 0-1-0.5-2-5-1-1.5-0.5-1.5-1-1.5-0.5-8 1-2.5 0-0.5-1.5-0.5-8.5 0-2.5-1.5-3-0.5-7-6.5-4.5-7.5-1.5-5 0-8.5 3-5 0.5-2 1-1.5 0.5-1.5 1-1.5 0-4 1.5-2 0.5-3.5 1-1.5 0.5-4-0.5-0.5-3-0.5-2.5-1.5-6-6.5-1-2-1-1.5 0-3.5 2.5-1 2.5-2 1.5-0.5 4.5 0 3 1.5 6.5 0 3.5 1.5 8 0 2.5-0.5 2 0 6-2.5 10 0 2.5-1.5 1.5 0 11.5 0 3 0 1.5-0.5 2.5-1 8.5-0.5 3-1 6-0.5 3.5-1 7.5-0.5 4-1.5 10 0 4-1.5 3.5 0.5 5 2.5 5 2 3 3.5 1 2 2.5 2.5 2.5 5 0.5 2 0.5 5.5 1.5 2.5 0 23 1.5 3 0 10.5 0.5 2.5-0.5 2.5 0 4.5 1.5 3.5 0 4.5 1 2.5 0.5 5.5-0.5 5.5-3 7-2.5 1.5-1.5 2-1 0.5-1.5-0.5-5.5-4.5-3-7.5-0.5-5 1.5-3.5-1-3-0.5-3 2-3.5 0-3.5 0.5-0.5 0.5 0.5 0.5 2 1 1.5 3 1 1 0 1-1 0-4-1.5-2.5 0-1.5 0-4 0.5-3-1-1.5-0.5 0-0.5 1 0 11 0.5 2 0 0.5-1-0.5-1-1.5-0.5-16 1.5-3-1-3-0.5 0-0.5 0.5-1 9.5-0.5 0.5-0.5 0-1.5-1.5-0.5-8.5-1.5-3 0-7.5-1.5-3.5 0-10-1.5-4-1.5-0.5-7.5 0-4.5-0.5-9.5 0.5-6-1.5-1 0.5 0 1.5 7 8 0.5 4 1 2 0.5 4 1 2 0.5 3.5 1 2 0.5 2 1 1.5 0.5 2 1 2.5 0.5 3 1.5 2 0 3 1.5 2 0 2.5 3 5 0.5 3 1 2.5 0 3 1.5 2 0.5 3 2.5 5 0.5 2.5 1 2.5 0 1-1 1-2-1-2.5-4.5-1-3-0.5 0-0.5 0.5 0 1.5 1.5 2 0.5 3.5 1 2 0 4-0.5 0.5-0.5 0-2.5-2.5-2-0.5-2-1.5-0.5-1.5 0.5-2.5 2 0.5 0.5-0.5 0-0.5-1-3.5-0.5-2-1-1.5-0.5-2.5-1-2-0.5-3-0.5 0-0.5 0 0 2.5 1 2.5 0.5 3.5 1.5 2.5-0.5 3-0.5 0-0.5-0.5-0.5-3-1.5-2.5-1 0-1 1-0.5-0.5-1.5-2.5-0.5-3-1.5-1.5 0-1.5-1.5-1.5-0.5-1.5-1-2-0.5-2.5-1-2-0.5-2.5-1-2-0.5-3-1-1.5-2-5.5-0.5-0.5-2 4.5 0 3-1.5 2 0 2.5-1.5 2-0.5 4-1.5 5-2.5 4.5-0.5 2-1 1.5-0.5 3-2 4-2 3.5-0.5 1.5-2.5 3.5-1.5 1.5-2 1-3.5 3.5zM97.5 55.5l0 0 0-0.5-1.5-0.5-1 0-0.5 0.5 0.5 0.5zM62.5 66.5l0.5-1 0-1.5 2-1.5 0.5-1-1-0.5-3.5-0.5-2.5 0.5 0.5 1 2.5 0 1 1 0 0.5-1.5 1-0.5 1 0.5 1zM64 109l0.5-0.5 0-4 1-1.5 0.5-3 1.5-2.5 0-12.5 1.5-4 0-9.5-0.5-1-1-0.5-7.5 0-1 0.5-0.5 0.5 0 5.5-1.5 2-0.5 1.5-2.5 3-0.5 2-4 4-1.5 3-0.5 3.5-2.5 6 3.5 3.5 2.5 0.5 2.5 1 3.5 0.5 2 1 2.5 0.5zM45 91l1-1.5-0.5-0.5-0.5 0-1 0.5-0.5 1 0.5 0.5zM168.5 108l0.5-1 0-3-0.5-1-0.5 0-1.5 1-1 2zM107 107.5l1.5-3-0.5 0-1.5 1.5 0 1zM72 112l0-4 0-0.5-0.5 0-0.5 0.5-0.5 3 0.5 1zM168.5 117l0.5-1 0-4.5-0.5-1-0.5 0 0 1 0 4.5 0 0.5z"],
 "け": ["0 0 200 200","M172.5 149.5l-3.5 0-1.5-1-2 0-1.5-1-2 1-1 0-6.5-3.5-1.5-1.5-4-1.5-2.5-3-3.5-1.5-12-11.5-1.5-2.5-1.5-2-1.5-3.5-2-2-4.5-8.5-2-6-1-5 0-17 1-1.5 0-2.5 1-1.5 0-1.5 2.5-4.5 1.5-2.5 0-1-40 0-2.5 1-7.5 0-2 1-6.5 0-2.5 1-9 0-4 1-6 0-2 1-3 0-2 1-3 0-5.5-2-3-3.5-1.5-2.5 0-5.5 2-0.5 1-2.5 2-1.5 3-1 2.5 1 5 0 3 1 37 0 2.5-1 3.5 0 2.5 0 2 1 5 0 7-1 26.5 0 2.5-1 3-0.5 2-0.5 2-0.5 4 2 2 0.5 4.5 2 1.5 3.5 0 1.5-1 1.5 0 3.5-6 6.5-2.5 3-2 4.5 0 3-1 2-0.5 10.5 3.5 7 0 2 3 4.5 0.5 2 2 3.5 4 4 1.5 2.5 6 6 5 3 6 5.5 2.5 2 10 5 0 4-2-0.5-3-0.5-1.5-1-2 0.5-1 0.5-2 0-0.5-0.5 0.5 0 1.5-0.5-0.5-1.5-1-0.5-4 0-1.5-0.5 0 0.5 5.5 5 1.5 0.5 3 2 0 0.5zM123.5 86l1-0.5 1.5 0 1.5-1.5 0-3.5-0.5-1 0 0.5-0.5 4-1 0.5-2-0.5-0.5 2zM48 128l-1 0-2-1-5.5-3-3.5-5-0.5-3-0.5-1 0-1.5 1.5-4 0.5-2 1.5-1.5 8-3.5 3.5 0 3-1 11 0 0.5-0.5 1-3.5 0-1-2-0.5-4.5 0.5-3.5 2-4 1-1.5 1-1.5 0-2 1-3.5 0-2.5-1.5-4.5-4.5 0-1 0-1 3.5-2.5 10.5-5.5 2.5 0 1.5-1 1.5-0.5 1.5-0.5 2-0.5 3.5-2 2 1 1.5 0.5 1.5 0.5 3 0.5 5.5 4 1.5 0.5 4 5.5 0.5 3.5-2 4-0.5 2-2.5 3.5 1.5 0 2-0.5 6-1.5 1.5-0.5 1.5 0-2 1.5-3.5 0.5 0 1 0.5 1.5-2 2 0 0.5 1 0 2.5-1.5 0.5-1.5 1.5-1 2-1 2-0.5 4.5-2.5 1.5-0.5 1 0.5-2 1.5 0 1 0 0.5 0 1-2 0.5-1.5-0.5-2 0.5-1 1 0.5 0.5 3.5-1 0 0.5-1 1.5-2.5 2-5.5 2.5-2 2-1.5 0-3.5 2-2.5 0.5-1 0.5-2.5 0.5-4 2-2 0-1.5 1-2 0-1 1-3 0-1.5 1-2 0-1 1-3 0.5zM139.5 124.5l0-0.5-1.5-2.5-1-1-1-2.5-3.5-4.5 0-2-1 0.5-1-1 0-0.5 1-1 0-1-1-2-1.5-0.5 0.5-2.5-2-1.5-1-2.5 0-2.5-2-3.5-0.5 0-1.5 3 0 1.5 1 1.5 0 1.5-0.5 0.5-1.5-0.5 0 1 1.5 1.5 1.5-1.5 1 0-0.5 2.5-1.5 0.5 0 1.5 0.5 0 1-1 1.5 0.5 0.5 2.5 2.5 4 0.5 2.5 1.5 1.5 2 3.5 5 4.5zM125 111.5l0.5-2.5-0.5-0.5-0.5 2.5zM58 110.5l1.5-0.5 2.5 0 0-0.5-3-0.5-1.5 1 0 0.5zM142.5 117l1.5-1 0-0.5-4-4-1-0.5-0.5 0.5 1 2.5 1.5 1.5 1 1.5zM129 117.5l0-1-1-1 0 1.5zM146.5 120.5l0-1 0-0.5-1.5 0 0 0.5zM135 124.5l-2-3.5-1-0.5-0.5 1 0.5 1zM157.5 129.5l-0.5-2-1.5-0.5-2.5-2.5-1.5-1-2-0.5 0.5 1 3.5 3.5 3 2.5zM152.5 137l0.5-0.5 0-1-2.5-0.5-1 0 1 2z"],
 "こ": ["0 0 200 200","M33.5 83l-1.5 0-5.5-3-1.5-1.5-1.5-2.5 0-1.5 1-2.5 0.5-5.5 0-1 6.5-6.5 3-0.5 2.5-1 4.5 0 2 1 1 0.5 57 0 4-1.5 18 0 3-1 22 0 2-1.5 2 0 5 1.5 1.5 1 5.5 0.5 1.5 1.5 1 3.5 0 1-2 2-2.5 1-2.5 2.5 0 2 0.5 2-1 0.5-33.5 0-1.5 0-2-1-1.5 0-3.5 0.5-2-0.5-18.5 0-4.5 1-3-1-2.5 1-5.5 0-2.5 1-2 0.5-8 0-2.5 1-6.5 0-2.5 1.5-5 0-2.5 1-3 0.5-1.5 1-6 0-4.5 2.5zM111.5 65.5l2-0.5 0.5-0.5-0.5-0.5-12-0.5-4 0.5-8 0-1 0.5 0 0.5 1 0zM96 71l2.5-1 1.5-1 5 0 1-0.5-0.5-0.5-6-0.5-3.5-1-3.5 0-2.5 1-3 0.5-11.5 0-1 0.5 0 0.5 0.5 0 6 0 7 0 2.5 0.5 1.5-0.5 2 2zM84.5 71.5l1.5-0.5-0.5-0.5-4 0-0.5 0.5 0.5 0.5zM147.5 138l-4.5-1-5.5-2.5-5-5.5-1.5-3-0.5-3.5-2-4.5-0.5-9-2-2-2 1-3 0.5-6.5 7 0 7 2 2 2 1 1.5 0.5 0.5 0.5 0 2.5-0.5 2.5 0 1.5 0 0.5-1.5 1-2.5 0-3.5-1.5-4-2.5-2.5-2.5-4.5-8.5 0-2.5-0.5-2 0.5-2 0-3 1.5-4 2-3 3.5-3.5 1.5-0.5 5-3.5 2.5-0.5 1.5-1 5.5 0 2 1 2.5 0.5 2 2 2 0.5 7.5 6 1.5 3.5 0 5-1 2.5 0 2.5-1 1.5-0.5 3.5-1 1.5 0 1 2 1.5 4 0.5 6-3 1-1 2-3 3.5-3.5 2.5-6 0-7-1-1-0.5-1.5-1-1.5-3-2.5-3-2-0.5-1.5 0.5-1 1.5-2 2 0 2.5 1 6 0 3 2 7 7 2 3.5 0 2 1 2 0 3.5 0 1.5-1 3.5-3.5 4.5-0.5 2-6.5 6-4 2-2.5 2-1.5 0.5-2.5 2-2.5 1.5zM55.5 144.5l-3.5 0-5.5-2.5-2.5-2.5-2.5-4-2.5-5.5-1.5-6-1-1.5-0.5-2.5-2-3.5-1.5-3.5 0-7.5-1.5-2 0-2 1.5-3 2.5-2.5 3-1 2.5-1.5 3 2 5.5 0 2.5-1.5 11.5 0 3-1 3.5-0.5 1.5-1 1 0 7 6.5 1.5 3 0.5 4-1.5 1.5 0 2 0.5 1 1.5 2.5 1.5 0.5 5.5 1 2 3 0 17.5-3 3-3.5 1.5-4 0-2.5 1-2.5 0.5-2 1-4.5 0-1.5 1-3.5 0.5-2 1-3.5 0zM51.5 126.5l1.5-1 5 0 2.5-1 4 0 2-1.5 7 0 0.5-3 1-2 0-11 0-1-1-0.5-4 0.5-1.5 1-3.5 0-2 1-3 0.5-2 1-2 0-1.5 1-2.5 0.5-0.5 1 0 9.5-1 4 0 1z"],
 "さ": ["0 0 200 200","M172.5 140l-4.5-2.5-1.5-1.5-1-1.5-1.5-3.5-1-1.5-1 0-1 0-1 0-7-7-1-1.5-1-1.5-1.5-2-0.5-1.5-3-4-1.5 1.5-5 8.5-2.5 2.5-0.5 1.5-2.5 2.5-1.5 0.5-6.5 5-1.5 0-1-0.5 0-0.5 1-2-0.5-0.5 0 0-3.5 2.5-1.5 0.5-1 1.5-2 0.5-3 3-0.5-0.5-5-4.5-2-3-1-1-0.5 0-3.5 2-7 0-1.5-0.5-4-3.5-1-2-1.5-2.5-0.5-2-0.5 0-1.5 1-0.5 3.5-1 2-0.5 3.5-3.5 4-2.5 0-3-1.5-3-3 0-7 1-1.5 1-3-2 0-5.5-2.5-3-3-1-2-0.5-4-0.5-2 0.5-2.5 0-2-2 4.5 0.5 3-0.5 2 0 8.5 0.5 1.5-0.5 1.5 2 2.5 0.5 2.5 1.5 1.5 1.5 1 0.5 1 0 6-1.5 3-1 0.5-3-0.5-1-2-2.5-2-1.5-3-1-1-0.5 0.5-4.5 4-3.5 1.5-4.5 0-3.5-1.5-7.5-7.5-4-8 0-4 0-1.5 1-1.5 0.5-3 2-2 0.5-1.5 1.5-2 2.5-2 2.5-0.5 1.5-1 4 0 6.5 3.5 0.5-0.5 0.5-2-1.5-2.5 0-4.5-1-2-0.5 0-1.5 1-2 0-3 2-1 0-3-1-2-2.5-0.5-1.5 1.5-3 3-2.5 2-0.5 4.5-2 2.5-0.5 3 0.5 5 2.5 4 4 2.5 5.5 0.5 4 0.5 0.5 4.5-9 2-2 1.5-4 1.5-0.5 2 0.5 3.5 3.5 0.5 4.5-0.5 1-2 2-1 3-0.5 2-1 1.5 0 2-1 2 0 2.5 0.5 1 3.5 0.5 1.5-1 0.5-3 2-4 0-2.5 1.5-1.5 0-3 2-3 1.5-3.5 0-4 1-0.5 1 0 5.5 5.5 1 1.5 0.5 1.5 0 2-2.5 4-0.5 2-0.5 1.5-0.5 3-1 1.5 0 2.5-1 1.5 0 1 0.5 0 1-1 2.5-4 1-1.5 1.5-0.5 3.5-3 1.5-0.5 5 0 0.5-4.5 1.5-3.5 7-7.5 1 0 4.5 2.5 1.5 1 1.5 2 0 2-2 3-2.5 4-0.5 2-1 1 0 2-1 2-0.5 4 0.5 2.5 0 6.5 1 2 0 3 1.5 3 1 0.5 5.5-5.5 5-7.5 0.5-1.5 2-2 0.5-2 2-2 1-1.5 1.5-2 1.5-4 1-1 0.5-4 3-3 1.5-3 0-2.5 1-1 0.5-2.5 1-1.5 0-3 1-2-1-1-1.5-0.5-33.5 0-3 0.5-2.5-0.5-3 1-14 0.5-2.5 1-3 0-1.5 1-3.5 0.5-3.5 1-7.5 0-2.5 1-25 0-1-0.5-4-2.5-1.5-4.5 0-5 1-2 0.5-3 1.5-2 5-2.5 2.5-0.5 2.5-1 1.5 0.5 0.5 1.5 2 1-1 2.5 0 1 0.5 1 3 0 2.5 1 8.5 0.5 4 1 20 0 4-1 5-0.5 1.5-0.5 10-0.5 2.5-1 10-0.5 3-1 9.5 0 3-1 9-0.5 5-2 1 0 2 2 2 0.5 3 1 4 4.5 0.5 1 2 4 0.5 4-2.5 4.5-0.5 2.5-2 2.5-1 2.5-0.5 2-3.5 5.5 0 3 4.5 7 0.5 2 3 3.5 1 3 2 3.5 2 2 2 4 2 2-0.5 2 2 2 1 2 0.5 2 2.5 3.5 0 1-1.5 0zM99 121l2-1.5 1-4 0-3-1.5-1.5-4 2.5-2 2-0.5 1 0 3.5 0.5 1 1 0.5zM41.5 124l3.5-0.5 1.5-1 0.5-1-0.5-6.5-2-2.5-1-0.5-3 0-3 1.5-1.5 1 0 2-1 2 0 1 1.5 2.5 3 1.5z"],
 "し": ["0 0 200 200","M99.5 166.5l-3 0-3.5-3-4-1-7.5-1-14-3.5-11.5-5-5-3.5-8-5.5-5.5-5-5.5-8-3-6-2.5-6-2.5-10 0-2.5 0.5-6 1-3 3-5 7-9.5 7-6 6.5-1.5 1.5-0.5 4.5 1 7 0.5 5 1 2.5 0.5 5.5-0.5 1-0.5 0.5-1-0.5-2.5-3-7-0.5-8-0.5-2-2.5-1-10-0.5-4-1-5-2.5-2-2-1.5-2.5 0.5-2 2-2.5 3.5-2 14-4 14.5-0.5 7-1.5 14.5 0 7-1.5 8.5 0 5 1 3 0.5 14.5 0 6-1 11.5 3.5 3 2 7 5 3.5 3 2.5 5 0.5 4.5-0.5 2.5-2 5.5-2 6.5-0.5 4.5 1 3.5 0 2-2 4-2.5 10.5-2.5 5.5-1 5-2 5-3.5 3-3 4.5-2 5 0 2.5 2 4.5-1 3-2.5 4.5-6 8-2 1.5-5.5 4-9 4.5-6.5 2-12 3.5-6 1-1.5 1-1.5 2zM110.5 76l1.5 0 1.5-1 0.5-1 0-1-1.5-9.5 0-5.5-1.5-4.5-2-1.5-3.5 0-9 2-1 1-0.5 1 0 8.5-2.5 7-0.5 2 0.5 1 1.5 1 2 0.5zM136.5 71l4.5-1.5 6 0 2-1.5 1-2-0.5-9-0.5-1.5-1-1.5-4-1.5-3-0.5-4.5 0-2 1.5-0.5 2 0 5.5-2.5 6.5 0 1.5 0.5 1 1 1zM111 143.5l9.5-2 5-0.5 1 0 5.5-6.5 5-2 4.5-4.5 1-1.5 2-8 3-5 2-6 0-15.5-0.5-1.5-0.5-1.5-1-1-2-0.5-6.5-1-5-1-11-0.5-5-1-3.5-0.5-20 0-8.5 2.5-7-0.5-7.5 2-1 1 0 1 2.5 4.5 0 3-1 3-3.5 4.5-2.5 5-0.5 2.5-0.5 3 0.5 4.5 1.5 4.5 4 7 2.5 2.5 5.5 3 4 3.5 2 1 8 1.5 11 0.5 5 0.5zM111 136.5l-3.5 0.5-3-0.5-5-1.5-2.5-1.5-2.5-2.5-1.5-2.5-2.5-5.5-1-3.5 0-3 0.5-2.5 4-8 6-5.5 5-3.5 3-0.5 2.5 0 5.5 2 3 1.5 2.5 2 3.5 3.5 2 2.5 1 3 2 6-0.5 2-0.5 2-4 7.5-2 2.5-2.5 2zM80 152l1.5-0.5 0-0.5-3.5-3-4-1.5-1 0-1 0.5 0 2 1.5 1.5 4 1.5z"],
 "す": ["0 0 200 200","M62.5 161l-6-0.5-2.5-1-3.5-0.5-3.5-2.5-2-1-4-3.5-2.5-1-1.5-1.5-3-3-5-8 0-3-1.5-2 0-4-1.5-2-1-3 0.5-0.5 1 0 4.5 2.5 3.5 0.5 3 1.5 2 2 1 2 3 3 7 3.5 4-0.5 3.5-3.5 0-10.5 0.5-3-0.5-2 0-5.5-1-0.5-2 1-1.5 0-6.5 0-3.5-2-1.5-1.5-4.5-4.5-1-1.5 0.5-3.5 3.5-4 14.5 0 1-0.5 0.5-0.5 0-2.5-1-2.5-0.5-6-0.5-1-3-2-3.5-0.5-1-1-5-2-3-2.5-3-2-1-1.5 0.5-1 0.5-0.5 6-0.5 2-1 4-0.5 2.5-1 5-0.5 2-1.5 0-1-1-2 0-2.5 0.5-1.5 1-1.5 0-1-4-4.5-0.5-3.5-1.5-1.5 0-6.5 0.5-1.5 1.5-0.5 1 0.5 0.5 4.5 0.5 1 4 0 2.5 1.5 3.5 0.5 2.5 1.5 8 7.5 1.5 2 0.5 1.5 0 4 0.5 1 4.5 2 7 0 4-1.5 12.5 0 1.5-0.5 0.5-0.5 0-2.5 1.5-2.5 0-4.5-1-1-4.5 0-3.5 1.5-4.5 2.5-5.5 0-1-0.5-0.5-0.5 3-5 3.5-2.5 2-2 3.5-0.5 2-1 3-1.5 1.5 0 3 1 4.5 0.5 3 2.5 2.5 1 4.5 4.5 0.5 2 2.5 2.5 0.5 2 2 3.5 6.5 0 3 1.5 2.5 0.5 4.5 2.5 2.5 0.5 2.5 2.5 1.5 1 2 1 2 5.5 3 4.5 0 5-0.5 1-4 4.5 0 3-0.5 1-4.5 4.5-4 1.5-1.5 0-2.5-1-1.5 2.5-1.5 0-1-0.5-1-2-2-1-1-1.5 1-3.5 1-1 2-5 1-1.5 0.5-3 1-1.5 0-0.5-1.5-2.5-1.5-0.5-6-0.5-1.5 0.5-1 0.5 0 1.5 0.5 2-0.5 3 0 9.5-1 3.5 1 0.5 2.5 1.5 0.5 1.5-0.5 1.5-2.5 1.5-1.5 1 0 1 1 3 0.5 11 1 3-1 3 0 3.5 1 2.5 0.5 2.5 0.5 0.5 5 2 9 0 6.5-3.5 7-7 3.5-1 1.5-1.5 2.5-5 1.5-2 0.5 0 0.5 1.5 0.5 5.5 4 8 0.5 2.5-2.5 3.5-3.5 3-2.5 5-4 4.5-8.5 4-1.5 1-3.5 0.5-2 1-2 0-1.5 0-2-1-3-0.5-4.5-2.5-2.5-0.5-2.5-1.5-4.5-5-1-2-2.5-2.5-0.5-3-3-4-5.5-10.5-0.5-3-1.5-2.5 0-12-0.5-2-1.5-1-2.5 0-2-1.5-3-0.5-1-0.5 0-1.5-0.5-1-2-1-2 0-0.5 0-0.5 0.5 3.5 1 1 1.5-1 1-1.5 0.5-2.5-0.5-1.5 0-5.5 3-6 0.5-3 1.5-5 0-1 0.5-1 1-0.5 2.5 0 4 1.5 2 0 3 0.5 2.5 1 2 0.5 3 1.5 2 0 3 1.5 2.5 0 9-1.5 2-0.5 3.5-1.5 1.5-3 3-2.5 2-2.5 0.5-1.5 1zM109 101l1.5-1.5 0.5-2.5-0.5-14.5-0.5-1-1-0.5-7.5 0-4 1.5-14 0-2.5 0.5-2 0-2 2.5 0 3.5-1.5 2-0.5 2-1 2.5 0 1 1 1 5 0 3 1.5 21.5 0 1.5 0.5 1.5 1.5zM69 125l0.5-7-0.5-3.5-1-2-1-0.5-1 1 0 3.5-1 2-0.5 1 2 4 1.5 1.5z"],
 "せ": ["0 0 200 200","M88 154.5l-28.5 0-1 0-2-1.5-3-0.5-4.5-2.5-3.5-2.5-3-1-12.5-13-1-2.5-1.5-2-0.5-3.5-1.5-2.5 0-1.5 1.5-4 0-13 2-6 0-5.5 2-3.5 0-7 1.5-2.5 0.5-2.5 1.5-2.5 0.5-2.5 3.5-4 0-3.5 1.5-2 0.5-3.5 1.5-2.5 0.5-4 1.5-3 0.5-2.5 0.5-0.5 0.5 0 2 2 1 3 1.5 1.5 0.5 2.5 3 3 0.5 5.5 1.5 2.5 0.5 6.5 0 54 0 1.5 1.5 0.5 4 0.5 3.5 1.5 20.5 0 7.5 1 4 1 2.5 0 0.5-1-0.5-1-1.5-1-2-0.5-3.5-2.5-4.5-3.5-2-2-1-2.5-3-3.5 0-4.5 0.5-2 2.5-1 3.5 1 3.5 3 2.5 1 3.5 2.5 3.5 1 2.5 1.5 6.5 0 3.5-1.5 2.5-0.5 2.5-1.5 2-0.5 5-3 2.5-1 4-4 0-2 0-1.5-2.5-2.5-6-4-10 0-1 0-2.5 1.5-3 0.5-2 1.5-3.5 0.5-6 3-3.5 0.5-2.5 1.5-8 0.5-2.5 1-1.5 0.5-5.5 0-1.5-0.5-2-2.5-0.5-5 3.5-6 0.5-2 1-1 2.5-1.5 4-2 3-1 1.5-1 6-2.5 1.5-1.5 2.5-0.5 2.5-1 3-0.5 2.5-1.5 3-0.5 2-1.5 3-1 3 0 1-1 0.5-1-0.5-0.5-1.5 0-33-0.5-3-1.5-5-0.5-2.5-2-0.5-0.5 0.5-1 4-3.5 2.5-1 2.5-1 6-0.5 3.5-1.5 9.5-0.5 4.5-1.5 14 0 3.5-2 6.5 0 3-1.5 2.5-0.5 11 0 2.5 0.5 3.5 3 3 1 3.5 4 1 2.5 1.5 2.5 0 2-0.5 1.5-3 1-5 4.5-4 1-1.5 1-2.5 1-2 1-3 0.5-2 1.5-2.5 0.5-2 1.5-3 0.5-2.5 1.5-3.5 0.5-1.5 0.5-0.5 1.5 0.5 0.5 1 0 2.5-1 2.5 1 4 0.5 2.5 1.5 4 0.5 2 1.5 2.5 0.5 6.5 5 3 1 3.5 3.5 1 2.5 3 3.5 0.5 1.5 0 6-2.5 2.5-8 8-6.5 4-3 0.5-1.5 1-2.5 1-2 1-3 0.5-0.5 1 1.5 0.5 12 0 1 0.5 0 0.5-1 1.5 0 0.5 1 0.5 7 0.5 1.5-0.5 1.5-1.5 1.5 0 2.5 1.5 4.5 0.5 3 1.5 7 0.5 2.5 2 0 1-3 1.5-0.5 2.5-1.5 0.5-6.5 0-4-1.5-3 1-1 0-3-0.5-2-1.5-3 0.5-13.5 0-4.5 2-7.5 0-4 1.5-7 0.5-4 1.5-12.5 0.5-3 1.5zM150 145.5l1-0.5 0-1-1-0.5-1.5 0.5 0 1 1 0.5z"],
 "そ": ["0 0 200 200","M47.5 142l-8-0.5-6-2.5-3-3.5-3-4-0.5-2.5-2-4-0.5-2.5-1-2 0-1.5 1-0.5 1 1.5 1.5 2 0.5 0 1.5-1 2.5 1 4.5 5.5 4.5 1.5 2-1 2.5 0 1.5-1.5 1.5-1.5 1.5-5-0.5-1-2-2.5-1.5-2.5-2.5-2.5-2.5-0.5-4-2-2.5-0.5-1-0.5-1.5-1.5-4.5-4.5-2-4-1.5-3.5 0-4.5 2.5-6 4.5-3.5 2-0.5 4.5-2.5 3.5-0.5-0.5 0-3-0.5-1.5-1-2.5 1-2.5-3-1.5-1-1.5-3 0-1 1.5-1.5 5.5-2.5 2-0.5 2-1 19.5 0 6-1 4.5 0 3 1 3.5-1.5 15 0 4.5-1 21.5 0 3.5-1.5 15 0 2.5-1 2.5 0 4 1 2-1 5 0 4 2 2.5 0.5 3 1.5 1 1.5 0.5 1.5-2.5 2.5 0 2 0.5 1.5 0 0.5-3 3.5-2.5 1-1 1 13.5 14 2 0.5 3.5 3 2 0.5 0.5 0.5 0.5 1.5-0.5 1.5-1.5 0-3.5 0.5-1.5 2-3.5 0-2.5-1-2.5 0-5-3-7-6.5-2-1.5-2-2.5-7.5-7.5-2-4.5-6-0.5-0.5 1 19 19 0.5 2 3 3 1 2 4.5 4.5 1.5 2.5 3 3.5 0.5 1.5 2 2.5 5.5 4.5 1.5 1.5 2.5 0.5 2.5 1.5 1 1.5 0 0.5-3 0-4-2-3.5-0.5-2.5-2-3 0-2-1-0.5 0.5 0.5 0.5 2 1.5 2.5 2.5-1 1-2.5 0-1.5-1-2.5-0.5-7.5-5-9.5-10-2.5-4.5-5.5-5.5-2-3-17-17-1.5-1-1-1.5-2-2.5-2.5-1.5-2.5 0-2.5-1-3 1-15 0-4.5 1-9.5 0-3.5 1.5-11 0-2.5 1-6 0-1 0.5 3.5 0.5 1.5 1 2.5 0.5 6.5 4 1 2 3 3 1 2.5 0.5 2.5 1 1.5-0.5 1-4.5 3.5-1.5 0-2 1-1 0-2.5-2.5-0.5-2-1.5-1 0.5-2.5-0.5-1.5-3.5-1.5-2.5 0-2 1-2 0.5-2.5 2.5-0.5 1 0 2.5 2 2.5 2 2 4 1.5 2.5 2 2 0.5 4.5 2.5 4.5 5 1 1.5 2 3 0.5 4.5-0.5 1.5 0 4.5-2.5 5-4 5.5-5 3.5zM98 70l0.5-1 0-1-2.5 0-1.5 0.5 2 1.5zM85.5 71.5l0.5-0.5-1-0.5-3 0.5 0.5 0.5zM97 139l-1.5 0-4-3-1.5-2-2.5-6 0-5-1-3.5 1-2.5 0-12-0.5-1-1.5-1.5-2.5 0.5-5 5-1.5 3 0 5-1 2.5 0 5.5-2.5 3.5-0.5 3-1 1-1-0.5-0.5-3-1-2 0-4.5 0.5-1 0.5 0 2 1.5 0.5-0.5 0-1-1.5-3.5-3.5 0-1-1 0-21-1-3 0-6-1.5-3 0.5-1 1.5-2.5 2-2.5 1 0.5 3 2.5 2 0.5 3.5 4 0.5 1.5 0 8.5 0.5 0 3-2 5.5 0 2.5 1.5 1.5 1 5 5 1.5 3 1 2.5 0.5 2.5 1 1 0 4 0 1-1 1.5-0.5 4-1 2-0.5 4.5 0.5 2.5 1.5 2 2.5 0 1 1-0.5 1-3 2-0.5 3zM163.5 120.5l0-1-0.5-1-1.5 0-3-2.5-1.5 0.5 0.5 0.5 1 1 2.5 0.5 2 2z"],
 "た": ["0 0 200 200","M25 145.5l-1.5-0.5 0.5-1 9-9 5-7.5 2.5-4.5 2-2 2.5-7 2-3 0.5-2 0.5-1.5 1.5-3.5-0.5-3-9-9.5-0.5-1.5 0-1.5 1-2 0.5-2 1-2.5 1-1 4 1.5 2 0.5 3.5 3 0.5 0 0.5-0.5 0.5-6-3-2.5-2.5-3-1-3 0.5-3 0.5-3.5 0.5-2-0.5-2.5 0-4 0.5-1 1 0.5 0.5 0.5 0.5 3.5 3.5 1.5 2 2 1.5 0.5 3 2.5 2.5 2 8 7.5 1 0.5 11 0 2.5-0.5 10-0.5 3.5-1 11.5 0 2.5-1 16 0 4.5-1 12 0 3.5-1 7.5 0 7 2 2.5 1.5 1.5 2 0 3.5 2 2 1 3-1 1-2.5 1-5-1.5-5-0.5-0.5 1.5 1 1.5 0 2.5 0 1.5-1 1.5 0 4 0.5 0.5 3.5 1.5 2 2 2 0.5 5 3 2.5 2.5 0 4.5 3 1 1 1 0 1-1 1-4.5 0-1.5 1-1.5 0-2-1-2-0.5-6.5-3.5-0.5 0 0 9 1 2.5-1 4.5-3.5 4-1.5 0.5-2 4-1-0.5 0-3.5-2-1-2-0.5-1.5-2 0-19.5-1-2.5 0-3.5-1-3 0.5-5-0.5-2.5-0.5-8.5-0.5-0.5-3.5 0-2-1-1.5 0-0.5 0.5 0 1 2 2.5 0 6-2 3 0 2.5-1 1.5-0.5 2.5-0.5 2-0.5 5.5-0.5 0.5-1-0.5 0-1.5-1 0.5-1-0.5-0.5 0.5 1 5 1 1.5-1 4 1.5 1.5 1.5 0 5-5 0-1-0.5-1.5 1-1 1 0 2.5 3 1.5 0.5 1.5 3 0 3.5-1 3-4.5 4.5-2.5 0.5-2 0.5-2.5-1.5-4.5-3-2.5-3.5-1-2.5-0.5-3-1-4 0-13-1-2.5 0-4.5-1-3 0-6-1.5-0.5-10.5 0-0.5 0.5 0 0.5 2.5 5 2.5 6 0.5 2.5-0.5 2 0.5 2 0 2 1.5 3 1.5 4.5 2 4.5 3 4 0.5 1.5 2.5 3 2 3.5 1.5 2 2.5 3 1 3-0.5 1-1 0-3.5-1.5-4.5-2-1-1 0.5-2.5-2-2-1.5-1-0.5 0 0 1 1.5 2 0 0.5-0.5 0-1.5-1-2.5-3.5-2-3.5-1.5-2.5-1.5-4-1-1.5 0-2-2-3-1.5-4.5-2-4-0.5-0.5-1 1-1 1.5-1.5 2-0.5 1.5-1.5 1.5-1.5 2.5 3 4 1.5 3.5 1.5 2 1.5 2.5 0 2 1 1.5 0.5 2 1.5 1 0.5 4.5-0.5 1.5-1.5 1-2.5 0.5-6.5-6-1.5-3 0-4-1-1.5 0-1.5-1-1.5 0-2-0.5 0-0.5 1.5-2 1.5-0.5 1.5-2.5 3-1.5 2.5-3.5 3.5-2 0.5-2.5 3-2.5 0-1.5 1-1.5 0-4.5 4.5-1.5 0 0-1 3.5-5 3-5.5 6-9 0.5-2 1.5-2 1.5-3-0.5-0.5-2-1.5-1 0-1.5 1-0.5-0.5-3-3-1.5-2.5 0-2-1-1.5 0-5-0.5-1-1.5 2.5 0 2.5-1.5 2.5-1.5 2-2.5 4.5-0.5 1.5-6 10.5-1.5 1-0.5-1.5-1-0.5-1 1-0.5-0.5 1-1 0-1-1 0-1 0-1 1.5 0 2-0.5 2-1.5 1-0.5 2-1 0-2-1-1 0-1 1.5-1 2.5-1 1-1.5 0.5-2 2.5-1.5 2.5 0.5 1 1.5 1-1 2.5-5 2.5-3 0zM81 107.5l1-1 3.5-6 1.5-4 0.5-1 0.5-2 2-4.5 3-4.5 0.5-1 1.5-2.5 0-1-1.5-1 0.5-1-0.5-0.5-1.5 0.5 0 1.5-0.5 1-1 1-4 0.5-1.5 1.5 0 0.5 2 0.5-1 1 0 0.5 1 2-0.5 3.5-4.5 6.5-2 2.5-1.5 0.5-1.5 1.5 0.5 2 1.5 0.5 0.5 2zM89.5 79l0-0.5 0-1-2.5 0.5 1 1zM107 83l3.5-0.5 0.5-1-1-0.5-2 0.5-3.5-1-1 0.5 0.5 0.5 1.5 1.5zM69.5 92.5l3-4.5-0.5-1.5-0.5 0-0.5 0.5-0.5 2-1 1 0 2zM51 117.5l0.5-0.5 0-2-1 0.5-0.5 1 0.5 1zM76.5 131l0.5-1-0.5-1-1.5 1.5 0.5 0.5z"],
 "ち": ["0 0 200 200","M33.5 136l-2.5-0.5-0.5-2.5-2 0.5-1.5 0-2 1.5-1 0 0-0.5 3-3.5 1.5-0.5 4-2.5 2-2.5 0.5-1-1 0-4.5 3.5-1.5 1-1.5 2-3-0.5-0.5-0.5 0-1 3.5-3.5 2 0 1-1.5 0.5-1.5 2.5-4.5 3.5-5.5 0.5-2 3-5.5 1.5-4.5 0.5-1 0.5-2.5 1-2 0-4 1-2 0-3.5 0.5-2-0.5-2.5 1-2-1-2.5 0-1.5 3-4 0.5-1.5 2.5-1.5 2.5-0.5 1.5 0.5 8.5 0 2.5 1 12 0 2 1 2.5 0 2.5-1 5.5 0 2-1 10 0 2.5-1.5 9 0 3.5-1 11.5 0 2.5-1 6.5 0 2-1 4.5 0 2 1 2.5 0 1.5 1 2 0 7 3.5 6 6 0 2 1 2-1 1.5 0 2-1.5 2-3.5 0-1 1-0.5 1.5 0 4.5 2 5 0.5 3 4.5 9 4 5.5 4 2.5 3.5 3.5-0.5 1.5 0.5 1-0.5 0.5-3-1-2.5-1.5-2-1.5-2.5-0.5-2-1.5 2 4.5 1.5 1 1.5 2.5-0.5 1-1 0.5-3-2-4-1.5-3-3-2.5-1.5-3.5-3-0.5-2-5-7.5-2-5.5 0-1 1.5-3.5-2 0-1-1-0.5-3.5-1-3 0.5-1 0.5-1.5 0-2-0.5-2-0.5-2-0.5-1-12 0-4-2-4 1-12 0 0 1 2 3 0.5 3-1 6.5-0.5 1.5-0.5 2-2 3.5-3.5 3.5-3.5 1-2 0-2.5-1-1.5-1-2.5 1.5-1 0 0-1 3-3 1-3.5-0.5-1.5 1-2 0-2.5-1-2-0.5-8 0-1-1 0-2 0.5-5 0.5-2 1-4.5 0-1.5 1-4.5 0.5-2 1-4.5 0-1 0 1 2.5 0 3-1 2.5-0.5 2-1 1.5 0 2.5-1 2 0 2-2 3.5-0.5 2-1.5 3.5-0.5 1.5-1 3-2 2-2.5 5.5-2.5 3.5-2 2-2 1-4 4-3 2-2.5 0.5zM89 73l1-1-0.5-0.5-1 0-2 1 0.5 1zM111 73l0-0.5-1 0-5 0-1 0.5 1 0.5zM109.5 76.5l1-1-0.5-0.5-3.5-0.5-1 0.5 0.5 0.5 2.5 1zM145.5 83l0.5-2.5-0.5-0.5-1.5 0.5-0.5 0.5 0.5 1 0.5 1zM152.5 96l0.5-1 0.5-4-1-2-0.5-2-1-1-1 3 0.5 5.5 0.5 1 1 0.5zM148.5 97l0.5-2-1-1.5-0.5-1.5 0-0.5-0.5 1 0 2.5 1 2zM151.5 107.5l1-1-0.5-2.5-1-2.5-1.5-0.5-2 1.5 0.5 1.5 0 2 1.5 1.5zM158 109.5l-0.5-1.5-2-3-0.5 0-0.5 0.5 1 1.5 0.5 2 0.5 0.5zM31.5 132.5l3-2.5 0.5-1-1.5 0-1 1-1.5 2.5 0 0.5z"],
 "つ": ["0 0 200 200","M134.5 112.5l-2 0-2.5-1-6-0.5-2-1-3 0-3.5-1.5-1.5-1-2.5 0-5-3-2-2-3-1.5-5.5-5.5-2-1-1-2-4-4-2-3.5-4.5-4-0.5-2-6-6-3-1.5-5.5-1.5-11.5 0-2 1-2 0.5-1.5 1-2.5 0-3 1.5-6 6-1.5 4 0 7 0.5 2-1.5 1 0 1 0 1 3.5 6.5-0.5 1-1 0-3.5-1.5-3.5-3.5-1.5-1.5-2.5-5-1.5-3 0-2-1-1.5-0.5-4.5-1-2.5 0-1.5 1-2 0.5-2.5 3-5 7.5-7.5 5-2.5 3-0.5 2-1 3.5 0 2.5-1 8 0 3.5 2 3.5 0.5 4 2 2.5 0.5 8 4 4 4 2 1 2 1.5 5.5 5.5 1 2.5 4.5 4.5 2 1 3 3 6.5 5 4 1.5 3.5 0 2 1 9 0 2-1 2.5 0 3.5-2 6-3 4.5-4 1-3 0-2-2.5-5.5-3.5-3.5-0.5-2.5 0.5-3.5 2.5-4 1.5-1.5 5 1 6 2.5 2 2 2 1 5 5 2 1 1.5 1 2 4.5 3 3.5 0 7.5-7 7-1.5 3-2.5 1-3 3.5-7.5 3.5-5 1.5-4 2.5-4.5 0-2 1-3.5 0.5zM83 69.5l0-0.5-0.5-1-5-2-2-2-1.5 0-1 0 0.5 0.5 4 1.5 1.5 2 2 1.5zM73 68.5l0-1-2-1.5-2-0.5-1 0.5 0 1 2 0.5 2 1zM48.5 145l-2.5 0-4-2-2 0.5-2-0.5-5-6-3-5 0-1.5 0-6 1-2 0-3 1.5-3 6.5-6.5 2.5-1.5 2.5 0 4-2 1 0 1.5 2 4.5 0 3 1.5 2 2-0.5 2.5-7.5 8-0.5 0.5 1 0.5 3 0 5-2.5 5-3.5 7.5-3 0.5 0.5 0 0.5-2 1-3.5 4 1.5 1-0.5 1.5 0.5 0.5 1 0 1.5-1 2 0 5-3.5 4.5-1 0-5.5 0.5-1 1-0.5 4.5 0 6.5 3 5 5 0.5 3 0.5 2 0 5 0.5 0.5 1.5 0.5 10 0 1.5 1 3-2.5 1 0.5 0.5 0.5-1.5 2-1.5 2-4.5 2-2 2.5-2 1.5-3.5 1.5-1 0-3.5-1.5-2.5-1.5-1.5-1-2.5-2-3-5.5-1-3.5-0.5-1.5-2-2.5-1.5-0.5-2.5 0-3 2-3 2-5.5 5.5-3 1.5-2 2.5-7.5 5-10 5zM111.5 133.5l0.5-1-0.5-1-1 0.5-0.5 1 0.5 0.5z"],
 "て": ["0 0 200 200","M49.5 138.5l-3 0-3-1.5-2-1.5-2-2-0.5-4-2-2.5-0.5-2.5-1-2 0-2.5-1-2-0.5-9-1-0.5-4.5 0-2-1.5-1.5-1.5-1.5-3.5 0-1 1-1.5 0-2.5 0.5-0.5 2 0 2 0.5 2-0.5 4-0.5 0.5-4 1-2.5 0.5-2.5 1.5-3-0.5-0.5-2.5-0.5-3.5-1.5-2.5-2.5-2.5-5-0.5-5 3.5-4.5 5 2.5 3.5 0.5 4-1.5 23 0 3.5-1 19.5 0 3.5-1.5 18 0 4-1 12 0 2-1 2.5 0 17.5 0 5.5 0 1.5 0 2.5 2 4 1.5 2 2 5 1.5 2.5 1.5 1.5 1.5 0.5 1.5 2 2.5 1.5 4.5 0 1-1.5 3-6 6-5.5 3.5-1.5 0.5-5.5 0-2.5-1-1.5 1-4.5 1-7 2.5-5.5 0-2 0.5-0.5-0.5 0.5-1.5 5.5-3 2.5 0 2 2 1 0 0.5-1 0-1-1-1-0.5-2 1.5-3 2-2 0.5-2 1-1.5 0-6-1-0.5-3.5-0.5-2.5-1-46 0-3.5 1-8.5 0.5-2.5 1-5 0-2.5 1-5 0-2 1.5-5 0-2 1-5 0-2 1-4 0.5-1.5 1-2 0-0.5 1 0.5 0.5 2.5 1 3.5 4 0.5 2.5-1 2 0 0.5 10.5 0.5 5.5 2.5 1.5 1.5-1 2 1 2-0.5 1.5-2.5 1-2.5 0.5-2 1-5 0-1.5 1-2 0.5-1.5 1-0.5 1.5 0 10 0.5 1 2.5 0.5 6.5-3.5 2-0.5 3.5-1 2.5 0.5 2-0.5 2.5-4.5 4.5 0 3 1.5 3 2.5 1 3 0.5 5.5 0.5 0.5 1.5 0 1-0.5 3.5-3.5 1.5-2.5 0.5-3.5 0.5 0 1 0.5 0.5 1.5 0 1.5-1 2-0.5 9-5 5-5.5 0.5-5-3-2-2.5-1.5-2.5 0-2.5-1-1.5-0.5-3-1.5-1.5-0.5 0.5-0.5 2-1.5 1-2 4-9.5 10-1.5 1-3.5 0.5-1.5 1zM100 72l1.5-0.5 2.5-0.5 10 0 2.5-1.5 0.5-0.5-1 0-4.5 0-3 0.5-4 0.5-11.5 0-3 1-3 0.5-0.5 0 0.5 0.5zM114.5 138.5l-1.5-0.5-3-2.5-1-1.5-0.5-2-1-2 1-3 0.5-3.5 1-1.5 0-1 0-16.5-1-3 0-13.5-1-2 2-2 0.5-2 1 0 1.5 0 2.5 1.5 4.5 4 2 1 0.5 2.5 1 2-1 3 0 8 1 0 3-2.5 2-0.5 2-1 1.5 0 2 1 3 0 1.5 1 2 0.5 4 2.5 1.5 2.5 0.5 1.5 2 2.5 0 1.5 0 5 0 2-2 2-0.5 2-2.5 2-2 1-1 1-0.5 1.5-1.5 1.5-5 2.5-2 0.5-1.5 1-1.5 0-4.5-1.5-3-3-0.5 0-1 3-3 3-0.5 1.5zM127.5 125l1.5 0 1-1.5 1-1.5 1.5-2 1.5-3 0-1-2.5-2.5-2 0-1 0.5-1 1-1 1.5-3 3-1 2.5 0.5 0.5 2 2.5z"],
 "と": ["0 0 200 200","M57.5 167.5l-4-3-1-1.5-1-2.5-3.5-4.5-1.5-1-2-3.5-2-2-1.5-3-2-1.5-1-2.5-2-2.5-1.5-4.5-2-4-0.5-4.5 1.5-6.5 0-5.5 3.5-6 0.5 0 0.5 1 0.5 3.5 0 3.5-1 3.5 0.5 3 1.5 2.5 4 4.5 3.5 2.5 1-0.5 0.5-2 0-9.5-0.5-1.5-2-2.5-1.5-4-2-3 0-2-1-3-0.5-8.5-1-0.5-4-1-1-0.5-4.5-4-2.5-2-2-2.5-1.5-2.5-2-2.5-0.5-2 0-2.5 0.5-1 3-3.5 1.5-1 6 2 3 2.5 4 2.5 1 0 0-0.5 0-11-1-1-7-3-4.5-4.5-2.5-4.5 0.5-3 2-2.5 1-2 3-3 1.5-0.5 4 2.5 9 0 5-2 5 0 5.5-1 8.5-1 6-2 7 0 4.5-1 3 0 5-2 7.5-0.5 3-1 3.5-0.5 36.5 0 4-1.5 2.5 0 2.5 0 2 0.5 1.5 1.5 3 1.5 1.5 1.5 5 1.5 5.5 4 1.5 2 0.5 2.5 1.5 2.5 0 2-0.5 1.5-3 5-2.5 2.5-1 1-4 0.5-6.5 0-1.5 1-3 7 0 2-1 4-0.5 3.5-2.5 7-2 2-2 5-2 2-1 4.5-2.5 3.5 0 4.5 1 1.5 2 2.5 3 4.5 0.5 3.5 0 6.5-0.5 5-2 2.5-1.5 3.5-2.5 3-6 3.5-5.5 0-2-0.5-1.5-0.5 0-3 0.5-0.5 3.5-1.5 2-2 2.5-1.5 2.5-2.5 0.5-1.5 0-1.5-0.5-2.5-1.5-1-2 0.5-4.5 3.5-0.5 1-1 3-2.5 1.5-2 2.5-4 2-3 1-3.5 1.5-2.5 0-1.5 0.5-3.5 5-2.5 1-2.5 0.5-13.5 0-7-1.5-2-1.5-4-1.5-3-1.5-3.5-1.5-3.5-3-4.5-1.5-0.5 0.5-1 2.5 0.5 3.5 2 2.5 1.5 4.5-1 2.5 0 3.5-2 3-1.5 5.5zM87 52.5l4-2 0-0.5-1-0.5-3.5-1-1 0.5-5 0-1 0.5 0.5 1.5 1 0.5 3 1zM104 136l3-0.5 1.5-1.5-3-3-1-2-1.5-1.5-1.5-6.5 0-3 1-5.5 3.5-6 2-1.5 1.5-2.5 2-1 2-2 2.5-1 4.5-1 3 0 7 1.5 1.5-1.5 1.5-7-4.5-4.5-0.5-1.5 0-17.5 0.5-6.5-1-1-1.5-1-36.5 0-8 1.5-5.5 0.5-3.5 1.5-2 0-3 1-0.5 1 0.5 3.5-1.5 2-1 4.5-0.5 6.5-2 3.5-1 6 0 4.5-2 4.5-0.5 2.5 0 2.5 2.5 3.5 1.5 7 2 3 2.5 2.5 1.5 1.5 3.5 3 2 1 2.5 2.5 3.5 1 5 2.5 1.5 1 3 0 3 2.5 1.5 0.5 2.5 0.5zM97.5 93l-4.5 0-2.5-0.5-2-2-2.5-3.5-0.5-3.5-3.5-6-1-3.5-1.5-3 0-1 2-3.5 3-4 3.5 0.5 2 1.5 3.5 1 2 1 5.5 4.5 2.5 1.5 1.5 2.5 2 5.5-1 4.5-1.5 2.5-3.5 4zM137.5 102.5l0.5-0.5 0-2-0.5-0.5-0.5-0.5-1 1 0 1 0.5 1zM124.5 128.5l2-0.5 1-1 3-3 1-3 0.5-0.5-1-1.5-3.5-3.5-4 0-2.5 1-1 1-1.5 2.5 0 3.5 1.5 3 1 1.5z"],
 "な": ["0 0 200 200","M162 139l-9 0-1.5-0.5-6.5-5-3-2.5-1-1.5-1.5-3-0.5-3-1-2 0-4.5 2.5-5 3-4 1-1 4-2 2-1.5 0-5-0.5-1.5-9.5 0-2-1-4-0.5-2-1-4-0.5-2.5-0.5-39.5-0.5-3.5-1.5-1-1 0-1 0.5 0 3.5-0.5 2.5-1 15 0 2.5-1 2 0 16.5 0 5-1.5 8.5 0 3-1 6 0 1.5 0.5 0.5-0.5 0-3-1.5-3-3.5-3-2.5 0.5-5 0-2 0-4-1-45 0-6.5 1-11.5 0 0 1 1.5 0 6 3 2.5 2.5 1.5 1.5 0 4.5 1 2-1 2-0.5 2.5-3.5 5-8 5-2 0.5-3 2 1.5 0 9 0.5 4 4 0 2.5-2 2-2 0.5-2 1-3 0-2 1-4 0-2.5 1.5-9.5 0-6-3-2.5-2.5-1.5-2.5 0-4 1.5-1.5 1.5-0.5 1.5 0 2 1.5 9.5 0 1.5-0.5 0.5-0.5-0.5-0.5-0.5-0.5-2-1-3.5-3.5-3.5-5.5-2 0-1.5 1-2.5 0-1.5 1-2 0.5-1.5 1-2 0-6-3-4.5-6-0.5-1 1-1 3-0.5 2-1 5.5 0 1.5-0.5 2 0.5 9 0 0.5-0.5 0.5-2.5 2-2.5 0.5-1.5 1-1.5 2-0.5 1-1.5-4-1-8.5 0.5-5-2.5-4-3-1.5-1.5-0.5-3 0-1 2-2.5 1.5-0.5 66 0 2.5-0.5 7-0.5 17.5 0 3-1 4 0 1.5 0 2.5 1.5 3 3 3.5 0.5 3 1 4.5 4.5 2 0.5 2.5 2.5 2.5 2.5 1.5 3 0 2.5 1 1.5 0.5 4.5 1.5 2.5 1.5 2.5-1 3.5 0.5 10 0.5 1 5 4.5 1 2 3 3.5 0 2.5 1 2.5 0.5 5.5-0.5 1-1.5 1.5-1.5 0.5-2 3-2.5 2.5-2 1.5zM62.5 95.5l2.5-1.5 2.5-2.5 0-3-1-1-2.5-1-2 1-2 1-1.5 3-0.5 2.5 0.5 1 1 0.5zM69.5 140l-1.5-0.5 0-1 0-2 2-2-0.5-0.5-2.5 0-2 1-3.5 0-1.5 1-3.5 0.5-2 1-2 0-3 1-3 0-2.5-1-2.5 0-10-5.5-1-1.5-2-2-1-3-0.5-2.5 0.5-1.5 2-2 1-0.5 3.5 2 5.5 0.5 2 1 5 0 2.5 1 29 0 3.5-3 2-1 2-2.5 4-4.5 1-2 1.5-2 0.5-1.5 2-2 2-2.5 2-1.5 1.5-1.5 3.5-1.5 4.5 0 10 5 1 1.5 5 5 1 2 3 3 0.5 1.5 4.5 4.5 1.5 3 2.5 2 1.5 3 2 2.5 0 1-0.5 0.5-2.5-1-2 0.5-1-0.5 0-2-1 0-1.5-1.5-1 0 0 1 0 1.5 1.5 2.5 2 2.5-0.5 1-1 0-3.5-3-20.5-20.5-1-1-3.5 3-2 1-5.5 5-5 0.5-2.5 1.5-1 2-1.5 2-0.5 1.5-1.5 2.5-3 0.5-2.5 2-2.5 0.5-3.5 3.5zM156 126.5l4-2 1-1 0.5-1.5 1-1.5 0-1 0-1-1.5-1.5-8-0.5-1 0.5-1.5 3 0 4.5 2 1.5z"],
 "に": ["0 0 200 200","M120.5 143.5l-4.5-0.5-1.5-0.5-2.5 0-2-1.5-4.5 0-2-2-3-1-2.5-2.5-2.5-5.5-0.5-1.5 0.5-7 1-3 0-5.5 1-2 0-3.5-1.5-4.5-3.5-4-2.5-1-1-0.5-1.5 1-3 0.5-1 0.5 0 13-1 2.5-0.5 2.5-1 2 0 10-2.5 4-0.5 2.5-2 4-0.5 2.5-0.5 1-1-0.5-1-1.5-0.5-1.5-1-1-0.5-2.5-1-2 0-25-0.5-1-7 4.5-7 0-4.5-2-4.5 2-3 0.5-3 1-11.5 0-6.5-3.5-1-1 0.5-0.5 2.5-1.5 3.5-1.5 8 0 2.5-1.5 7.5 0 1-0.5-0.5-2 0.5-2-0.5-0.5-1 0-2 1-4.5 0.5-6 0-2.5-1.5-3 1-4-1-1-1 0.5-1.5 3.5-1.5 3-0.5 1.5-1 4 0 2-1 3.5-0.5 2-0.5 5 1 2 0.5 4-3.5 5.5-0.5 3.5 1 4.5 3 2 2.5 1 0 0-22.5 1-2.5-0.5-1-1-0.5-3 1-7 0-2.5 0.5-2.5-0.5-5 0-4-1.5-5-3-0.5-0.5 1.5-1.5 1.5-1.5 3-0.5 2.5-1 3.5 0 3-1.5 12.5 0 2.5-1 4-0.5 2-0.5 2 0.5 2.5-0.5 3 1 15.5 0 2.5 1 1.5 0 5.5-1 39.5-0.5 1 0 2.5-2 1-0.5 4.5 0.5 6.5 3.5 1.5 2 1.5 1.5 0 2.5-1.5 3.5-3.5 2 0 2.5-2.5 3.5-0.5 2 2 1.5 3 0.5 5.5 2.5 2.5 2.5 2.5 0.5 1 1 0.5 1-1.5 0.5-16 0-1.5-0.5-1-0.5-1.5 0-0.5 0.5 0.5 1.5 2.5 1 2.5 0.5 3 1.5 1.5 1 4.5 4.5 0 3-1 0.5-8.5 0-2.5 1.5-1.5-0.5-5-2-1 0.5-1 1 0.5 0.5 2 1.5 2.5 0 6 3 1.5 1.5 2.5 5.5 0 1.5-1 0.5-2-1-3.5-0.5-2-1-2.5 0-1.5-1-2-0.5-4.5-2-1 0-0.5 0.5 0 1 4.5 5 1.5 3 0.5 3.5-0.5 1.5-6 4-4.5 4-2 1.5-3.5 3zM122 66.5l0.5-0.5-1-0.5-3 0.5 0.5 0.5zM114 66.5l0.5-0.5-1.5-0.5-8 0-1.5 0.5 1.5 0.5zM108.5 133l0.5-1-0.5-1.5-0.5-4.5 0.5-4 2.5-4.5 0-2.5 2.5-2.5 2-4.5 1.5-1.5 1.5 0 7 0 2 1 2.5 0.5 1.5 0.5 1.5-1-0.5-0.5-3-0.5-5.5-3.5-2-0.5-5-4.5-0.5-1 0-0.5 2-2 6 0 4 1.5 4.5 2 1.5 0.5 1-0.5 0-0.5-1.5-1-2.5-0.5-3-1.5-2-2-2-1-1.5-1.5 0-2 0.5-1 1-0.5 5 0 4.5 1.5 2 1 3.5 0-0.5-1-6-2.5-2.5-2-2-1.5 0-1 4.5-8.5 2.5-0.5 4 2.5 3 1 1.5-4.5-0.5-1-21-0.5-4-1-18.5 0-1.5 0-2 1-9 0-1 0.5 0 0.5 2 5.5-1 2 0 3.5-1.5 2 0 2.5-1 1.5-0.5 5 1 0.5 3 0.5 2 1 4 0 8.5 4.5 5.5 5 1 5-1 2 0 2.5-1 1.5-0.5 3-1 1.5 0 3.5-2.5 3 0 2.5 0 1.5 1.5 1zM60 105l2.5-2 0.5-1-2-2.5-1-0.5-2.5 1.5-1.5 3 0.5 0.5 1 1zM122.5 132.5l3.5-3.5 3-1.5 3.5-3.5 4.5-2 0-0.5 0-1-3-2-3 0-3.5-2.5-2 0-1.5-1-0.5 0-0.5 2.5-1 2-0.5 2-1 2.5 0 7.5 0.5 1z"],
 "ぬ": ["0 0 200 200","M162 161.5l-1.5 0-1-1 0-8.5-2-4-1-0.5-2 1-2-0.5-0.5-1 0-3-1.5-2.5 0-2.5 1-2.5-1-2.5 0-1.5 1.5-3 0-1.5-1.5-3.5-0.5-11-1.5-3 0-6.5-2-3 0-8.5-2.5-4-5-0.5-2-1.5-1.5 0-26.5-0.5-2.5 0-2.5-1-1 0.5 0 7.5 0.5 1.5 1.5 0.5 5 0 3.5-1.5 2.5 0 4 1.5 5 0.5 2 1 2.5 0.5 2 2 1 3 3 3 0.5 3.5-1 1.5-3 3-1.5 0.5-13.5 0.5-5-0.5-7.5 0.5-1 0.5-0.5 1 0 10-1 6 1 4-0.5 7.5-2 4.5-3 2-0.5 5.5-2.5 4.5-1 0-1 0-3.5-3-2.5-1-2-5-0.5-4-2-3.5 0-27.5-0.5-1.5-1-0.5-18 0.5-1.5 0-2 1.5-6 0-1 0.5-0.5 1.5-0.5 10.5-2 5-1 1.5-0.5 2.5-1.5 2-0.5 4.5-1.5 3 0 8.5-0.5 0.5-1 0.5-2-0.5-1-2.5-1-1.5-1-2-2.5-3-1-2.5-1-1.5-0.5-2-1.5-2-0.5-5-1.5-2.5-0.5-3.5-1.5-3.5 0-7-1.5-4-0.5-6.5 0.5-1.5 2-2 1-0.5 14 0 3.5-1.5 5.5-0.5 2-1.5 6.5-2 11.5 0 4-1.5 4 0.5 2-1 0.5-1.5 0-6-0.5-1-1.5-1-4.5 0.5-21 0.5-3 1.5-2 0-3-1.5-2-0.5-2-1.5-2.5-0.5-3-1.5-4-4.5 0-1 0.5-1 1.5-2 1.5-1 6 0 4-1.5 7-0.5 4-1.5 12-0.5 3-1.5 6 0 1.5-1 0.5-1.5 0-10-0.5-1-0.5-0.5-2-0.5-1.5 0.5-5.5 4.5-3 3.5-1 0.5-3.5 0-4.5-4-0.5-2.5-1.5-2 0-8 1-1.5 5-5.5 1.5-0.5 4 0 2.5 1.5 5 0.5 2.5 1.5 5 0.5 2 1.5 2.5 0.5 3 3 4.5 2.5 2 2.5 3.5 5 0.5 2.5 1.5 1.5 0.5 3.5 0.5 1 38.5 0.5 5 4.5 4.5 3 3 2.5 3 1.5 5.5 5.5 2.5 4 5 5.5 0.5 2 1.5 2 0.5 4.5 1.5 2.5 0 2.5-0.5 1.5-1 1.5-0.5 2.5-1.5 4 0 8 1 3 0.5 3 0 10-1.5 2.5-0.5 2-1.5 2-0.5 4-2 2-2 0.5-1 1-0.5 6.5 0 0.5z"],
 "ね": ["0 0 200 200","M147 142l-8-0.5-3.5-1-5-2.5-3.5-3-1-1.5-3-3-2.5-4 0-1 0-7 3-5.5 4-2 2-2 2.5-0.5 4-2 3 0 1-1 0-2 2-4 0.5-2 2-2.5 1-2.5 0.5-2 1-1.5 0-2 1-2 0-3-1-2.5-4-4-5-0.5-5-1-25.5 0-3.5 1-9.5 0.5-0.5 0.5 0 3.5-1.5 1.5-7.5 3.5-3 0.5-2 2-2 0.5-2.5 3-3 2-2 2-3 0-4 2.5-2 0-4.5-2.5-3.5 0-5.5-4-2.5-2.5-0.5-1.5-2-2-3-6.5-10-0.5-1.5-0.5-2.5-2.5-0.5-1.5-2-3.5 0-1.5 0-1 4-3.5 1-0.5 3.5 1 17 0 2.5-1 2 0 15 0 2-1 1.5-0.5 20.5 0 2.5-0.5 9.5-0.5 24.5 0 2-1 2-0.5 1.5-1 1.5 0 8 0 1.5 1 5 1.5 6 3.5 2 0 5.5 3 2 1.5 1.5 0.5 2 2 1.5 0.5 3.5 3.5 0.5 1 0 3 1.5 2 0 1.5-2.5 4 0 2.5-0.5 0.5-1.5 1-2.5 1.5-2.5 0.5-3.5 2.5-8.5 8-1.5 2.5-1.5 5 3.5 5 2.5 5.5 0.5 2 1 1 0 4.5-2.5 4 0 2-0.5 1-3.5 3.5zM65.5 85.5l7.5-7.5 1-1-0.5-0.5-6.5 0-3 1-6 0-1.5 0.5 0 4 0.5 1 5 2.5zM74 88.5l0.5-0.5 0.5-0.5-1 0-1 0-0.5 1zM97 137l-1.5 0-5-3-0.5-4.5-1-3 0-4.5-0.5-0.5-0.5 0.5-0.5 1-0.5 0-3-0.5-4.5 0-2.5 1-3 0.5-1 0.5-1.5 0.5 0 0.5 0.5 0 0.5 0 1-1 3 0 4.5 0.5 0.5 0 0 0.5-5 0.5-1.5 1-2.5 0.5-1.5 1-2 0-2 1-4 0.5-2 1-4 0-2.5 1-6 0-2 1.5-6 0-4.5-1.5-6-3-1.5-2.5-0.5-5.5-0.5-2 3.5-3.5 2.5-0.5 2-1 2 0 1.5 1 2 0 1.5 1 3.5 0.5 2 1 24 0 3.5-1.5 5.5 0 4-2.5 1-2 3 0 2 1 3 0 5.5 2.5 3 3 0 5.5 1 2.5 0 4-1.5 3zM141.5 128l3-2.5 0-2-0.5-1-4-3.5-0.5 0-1.5 1-2.5 0.5-1.5 1 0 1-0.5 1.5 0.5 1.5 2 1.5 2 0 1.5 1z"],
 "の": ["0 0 200 200","M134.5 82l-4-0.5-3.5-1.5 0.5-1 2-0.5 3.5-3 1.5-1 0-0.5-0.5 0-84.5 0-8.5-1.5-2-1.5-3.5 0-2-1-4.5-0.5-3.5-1.5-0.5-1.5 1-1 5 0 2-1.5 6 0 2-1 6-0.5 3.5-1 13.5 0 5-1.5 18 0 3-1 4.5 0 22-0.5 4-1 20 0 5-1.5 11.5 0 1 0.5 2 2 2 0.5 1.5 2 0.5 7-0.5 1.5-5.5 5-3 2-5.5 1.5-4.5 2.5-6 0-2 1zM74.5 123.5l-4 0-1.5-1-2-0.5-4.5-2.5-2-0.5-5-5.5-3.5-6 0-11.5 0.5-1.5 2-2.5 0.5-2 2.5-2.5 3.5-1.5 2.5-0.5 2-1 7 0 4.5 2.5 3 0.5 3.5 3 2 1 3 2.5 1 2.5 0.5 2 2.5 4.5 0 6-3 6-5.5 5.5-3.5 1.5-3 0.5-1.5 1zM144 143.5l-15 0-2.5-1-5 0-2.5-1.5-3 0-5.5-3-3-1.5-2.5-2.5-3-4.5-0.5-2.5-1-2.5 0-5.5 2.5-4.5 5-4.5 4.5-1.5 5-0.5 3 0.5 3.5 1.5 1.5 1 2.5 0.5 3 1.5 1.5 1 8 8.5 0.5 3.5 1.5 2 0 2.5 0.5 0.5 1.5-1 2.5 0 8-4.5 3-4 0.5-3 1-2.5-3-5.5-3.5-4.5-3.5-2.5-2.5-1.5-3 0-1.5-1-4.5-0.5-2-1-8.5 0-2.5 1-4.5 0.5-2 1-5 0-2.5 1.5-4.5-0.5-3-1.5-2.5-2.5-0.5-1 0.5-2.5 4-4 6-3 4.5 0 2.5-1.5 10.5 0 2.5-1 2 1 2.5-1 3.5 1 4.5 0 2.5 1 3.5 0.5 1.5 1 3 0.5 6.5 4.5 6 5 1.5 3 2.5 2.5 0.5 1.5 0.5 1.5 0.5 2.5 2.5 3 0 3.5 1.5 2 0 2.5-2.5 5.5-0.5 3.5-4 3.5-2 0.5-2 2-8.5 4.5-2.5 0-2 1.5-5 0-1.5 1zM73 111l3-1.5 1-1 3-5 0-1.5-4-3.5-1-0.5-2 0-5.5 3-0.5 3-1 2 0 3 1.5 2 1 0zM129.5 132.5l0.5-0.5-0.5-1.5-2-2.5-2-3-2.5-2.5-2.5-1.5-1.5 0-1.5 0-1.5 1.5-0.5 1 0 2.5 0.5 3.5 4.5 0.5 2 1 3.5 0.5 2 1z"],
 "は": ["0 0 200 200","M42 142l-9.5 0-2.5-1.5-1.5-3.5 0-1.5 0-7 1-3 0-2.5 1-0.5 1.5 0 1 1.5 2 4 4 1.5 2.5-1.5 6-6 0.5-1.5 3-5-1 0-2.5 1-3.5 0-2 1-5.5 0-2.5-2-2-0.5-2-1-2.5-3-0.5-1.5-2-3-0.5-4-0.5-2 0.5-2 0.5-3 1-3 5-7.5 2.5-2.5 2-1.5 7.5-1 2 0.5 2.5 0.5 2 2 5 2-0.5-2.5-2-2-1-1.5-2-2.5-2-0.5-1.5-1.5 0-4 1.5-1.5 2.5-0.5 2-1 16 0 4.5-1.5 28 0 3-1 2.5 0 36.5 0 0.5-0.5-0.5-2 0-4 0.5-0.5 1.5-0.5 6 3 5 3 1.5 0.5 7 7.5 0.5 1.5 0 3.5-3.5 4-0.5 2-1.5 2.5-3 6.5-1 1-0.5 4.5-1 3-2.5 1-2 2-2 0-0.5-0.5-1-1.5-1-2.5-1-0.5-5.5 3-2 2 0 0.5 3 0.5 2.5 1.5 19.5-0.5 1-0.5 0-5.5 0.5-1 1 0 1.5 1 2.5 0.5 5 2.5 2 4 2 3 0.5 1-0.5 1-3 3-0.5 2-1.5 1.5-2 1.5-1-0.5-1-1-4-3.5-0.5-2-1-0.5-5.5 0-2 1-2.5 0.5-4.5 2-2 0.5-2.5 1-7.5 0-2-1-0.5 1 0 1.5 1 1.5 0.5 2.5 1.5 1.5 5 2.5 5.5 0 3-1.5 3.5-3 1.5-0.5 1 0.5 2 4 2 2.5 0 4 0 1-1 1.5-2 0.5-2.5 2-5.5 2.5-8.5 0-2 0-5-2.5-4-4-2.5-2-4.5-5.5-2.5-4.5-0.5-2.5-1-2 0-5.5-3-5.5 0-1 1-1 3-1 2-2 2-4.5 5-5 2-0.5 2.5-2 2-0.5 1.5-1 6 0 1.5-0.5 0-1 0-6.5-0.5-1.5-1 0-12 0-4.5-1.5-20 0.5-0.5 0.5 1 1.5 0 7-1.5 3.5-1 1.5 0 3.5-1 1-1 0.5-2.5-2.5-1-2-1.5-2-1.5-2.5-0.5-4.5-1-2 0-3.5-2.5-1 0-1-0.5-0.5-4 0-1 0-1 1.5-0.5 0-3-0.5-1.5 1-2.5 0.5-1.5 1-4 0-2 1-8.5 0-1.5 0.5 0 1.5 0 3.5 1 0.5 2.5 0.5 1 1.5 0.5 3 1 2 0.5 3.5 0.5 1 0.5 2 2 4 0 1.5-1 2 0 4-1 1.5 0 3-1 2-0.5 2-1 1.5-1.5 5.5-5.5 8-5.5 5-5.5 2.5zM62 91l0.5-0.5 0-1.5-1.5-3-0.5 0.5 0 1 1 1.5 0 2zM44 106.5l9.5-5.5 0-2.5-2-2.5-3-1.5-5.5 0-3 1.5-1.5 1.5-0.5 1.5-2 2 0 2.5 1.5 1.5 2 0.5 2 1z"],
 "ひ": ["0 0 200 200","M159.5 143l-0.5 0 0-1-0.5-5.5-3-3-3-6.5 0.5-14.5 0-3.5 1.5-4.5-0.5-2.5 0-5 1-4 0-15.5 0-1-1-1.5 0-3.5-1.5-1-0.5 0-1.5 1 0 2.5-3 4-21 21.5-1 2-1.5 0.5-1 1-1 2-5 6.5-2.5 2-2 1-3 6.5-2.5 2.5-1.5 1-2.5 2-2.5 0-2.5 2-1 0-0.5-1-1 0.5-2.5 1.5-0.5 1.5-0.5 0.5-4.5 1-2.5-1.5-2.5 2-1-0.5 0-1 3.5-3.5-1-1-1-2-1.5-4.5-0.5-49-1-0.5-4 0-1 0.5-0.5 0.5 0 0.5 1 2 0 8-1 2.5-0.5 2.5-1 1.5 0 4.5-1.5 3 0 5.5-1 2 0 17.5-3 4.5-2 1 0 3.5-1 0.5-1-1.5 0-2.5-1.5-2.5-0.5-2.5-1-2.5 0-2 1-2-1-2.5 0-6.5-1-2 1-3.5 0-1.5-1.5-4 0-8.5-0.5-2.5-0.5-5 0-7.5-0.5-0.5-2 0.5-4 0-5.5-2.5-1.5-1.5 0-1.5 3-2.5 3-1 4.5-0.5 5.5-0.5 3-1 12 0 3.5-1 7.5-0.5 2.5-0.5 3-0.5 18 0 2-1 3 0 21.5 0 2.5-1.5 2.5 0 4.5 1.5 2.5 1.5 3.5 3 2.5 0.5 5 2.5 8.5 5.5 1.5 1 5.5 5 0 2.5 1 3 0.5 6.5-1.5 1.5 0 3-1 2.5-0.5 4-2 4.5 1 3-2.5 4.5 0 19.5-1.5 2.5-1.5 1.5-1.5 1-2.5 0.5-1 1zM111 98.5l3.5-4.5 0.5-2 2-2 0-1.5 2.5-3.5 3.5-3.5 0.5-1.5 2-2 0.5-2 3-3 0.5-1-0.5-0.5-13.5-0.5-3.5-1-0.5 0.5-0.5 1 2.5 4 0 2.5 0 1.5-1.5 3.5-1 1 0 6.5-1 2.5 0 5 0.5 0.5zM89.5 123.5l3.5-3.5 1-2 3-3 1.5-3 0.5-4 0.5-2.5 0.5-15-1-2.5-0.5-3 0-12.5-0.5-1-0.5-0.5-4.5 0-0.5 0.5 0.5 1.5 2 2.5 0 4.5-1 1.5 0 3.5-1.5 2.5 0 3.5-1.5 3-1.5-0.5-0.5 0.5-1.5 2.5 0.5 2 1.5 0 0.5 1 0 7.5-0.5 1.5-1 1-0.5 0-0.5-1-0.5 0-0.5 3 0.5 0.5 2-0.5 1 1 0 4-1 2.5 0 4zM34.5 115.5l-6.5-0.5-3-2.5-1.5-2.5 0-6 1-1.5 0.5-2.5 1-2.5 1.5-3 3-3 2-3 1-1.5 2-0.5 3-3 2-0.5 9.5 0.5 6.5 6 1.5 3 0 8.5-2 2.5-1.5 1-4 4.5-2 0.5-3.5 3-2.5 0.5-1.5 1-4 0.5zM41.5 102.5l2.5-2.5 0.5-1-1.5-1.5-1.5-0.5-1.5 0-2.5 1.5-1 2.5 1.5 1.5zM83.5 106l0-3-0.5-0.5-0.5 1 0.5 2zM158.5 117l0.5-3-0.5-0.5-0.5 0.5 0 2.5 0 0.5zM87 127.5l1.5-3 0-0.5-1.5-0.5-0.5 0 0 2-1 2z"],
 "ふ": ["0 0 200 200","M142 153l-1 0 0-1 1-2 0-2.5 1-1.5 0.5-3 4.5-10.5 2-2 1.5-3 0.5-8.5 2-5.5 0.5-6 1-3 0-8.5-1.5-3.5 0-8-1-2 0-2-1-2-0.5-2-5-8.5-5-5-1 0-2 0-2.5 1-6.5 0-2 0-2.5-1-3.5 0-3.5 1-20 0-4.5 1.5 0 1-0.5 6-1 2 0 4-1 2.5 1 6 0 2-1 2 0 23-4 8-0.5 0-0.5-0.5-0.5-4-0.5-0.5-1.5 2.5-0.5 3.5-1 0.5-0.5-0.5-3-4.5-1-3-0.5-2 0-6.5 1-2-0.5-2-0.5-5 0-10-1-3 0-7-1-2-0.5-4-1-1.5 0-3.5-0.5-1-1.5-1-6.5 0.5-3.5 1-4 0-2.5 1-4 0.5-2 0.5-3 0.5-1.5 1-2 0-1.5 1-10 0-2-1-4-4-1.5-3 0-1 2-2.5 1.5-2.5 1-0.5 2-0.5 1-1.5 1-0.5 2 1 4 0 2.5-1 12.5 0 2.5-1 10-0.5 4.5-1 29 0 3-1 2.5 0 20.5 0 2.5-1 2.5-0.5 2-1 3.5 1.5 3.5 2.5 2.5 2 4.5 2 2 1 0 0.5-1.5 0.5 0 1 4.5 3.5 5.5 2.5 1-0.5-0.5-1.5 1.5-0.5 2.5 2 1.5 1 5 5 2.5 3.5 1.5 4 1 1 0.5 2.5 1.5 4 0.5 5.5 1.5 2.5 0 6.5-1.5 2.5 0 3.5-0.5 1-1.5 0-0.5 0.5 0.5 1 1.5 0.5 0 0.5-0.5 2 0 3.5-1.5 2.5 0 3-5 9-2.5 2.5-3.5 0.5-2.5-2-1 0-0.5 2-1.5 3-2 5-2 1-2 1.5-2 1-3.5 3.5-1 2-0.5 2.5zM121 122.5l-5.5 0-2.5-1.5-2-2-3-6-0.5-3-1-2.5 0-5-1-2.5-0.5-4.5-1-2.5 0-4-1-2 0-10 0.5-1 3.5-3.5 2.5-0.5 1.5-1 2 0 1.5 1 2 0.5 1.5 1 2 0 3 1.5 12.5 6 6.5 6.5 2.5 6 0 7.5-4 8-2 2-0.5 1-2 1-5.5 5.5-5 2zM166 90l2.5-3.5 0.5-2-2.5-4.5 0-1 0.5-1.5-2.5-2.5-0.5-2.5-1-1-1 3 2 0.5 0.5 1.5 1.5 1.5-1 2.5 0.5 2 1 2-1 2.5-0.5 1.5 0.5 1.5zM44.5 123.5l-2 0-2.5-2.5-0.5-0.5-0.5-3.5-2.5-1-1.5-1-2.5-4.5-1.5-2.5-0.5-2.5-1-1.5 0-4-1-1.5 0-3-1.5-2.5 0-5 1-1.5 0.5-3 1.5-3.5 5-5 2.5-1.5 3.5-0.5 4.5 1 2 0.5 2 0.5 5.5 2.5 2 2 3 0.5 2.5 2.5 2 4.5 2 2 2 1 1.5 3.5 0 5-2 3.5-0.5 1.5-2.5 4-1.5 1.5-3 2-4.5 4-6.5 3-1 1.5-1 1.5zM119.5 109l1.5-1 2.5-0.5 4.5-5 1.5-2.5 0.5-3.5 0.5-1.5-1-2.5-1-1.5-5.5-2.5-3.5-1-0.5 0.5 0 5-1 2-0.5 13 0.5 1zM43 109.5l2-1 7.5-7 1.5-3 0-2 1-1.5 0-3 0-1-5.5-2.5-2.5 0.5-4.5 4.5-0.5 0.5 0 2-1 2 0 8.5 1 3zM164.5 101.5l0.5-1-0.5-1-1 0.5 0 1 0 0.5z"],
 "へ": ["0 0 200 200","M122 133.5l-1.5 0-5.5-2.5-4.5-3-6-3-1.5-2-2-1-2-1-6-5-1 1-1 1.5-2 2-1.5 3-3.5 2-3 3-6.5 0.5-4.5-0.5-1.5-1.5-3 0.5-1 1-1.5 0-3.5-3.5-1.5-2 0-2 1.5-3 0.5 0 1 0 3 2 2.5-1 2-0.5 2-2 2-0.5 2.5-2.5 4-7-0.5-1-2.5-1-4-0.5-2-2-2-0.5-2-2.5-0.5-0.5 2-1.5 3.5-0.5 4-2 2-0.5 1.5-1 4-0.5 1-5 0.5-4.5 1-2 0-1.5-0.5-0.5-0.5-0.5-13 0-1.5 0-2.5 1-7 0-1.5-1-2-0.5-5.5-3.5-0.5-1.5 0-2 0.5-1 2-1.5 7.5 0 3-1.5 9.5 0 2-0.5 4.5-0.5 12 0 4-1 12-0.5 4.5-1 15 0 2.5-1 4 0 2.5 2 2 0.5 4.5 5 3 5.5-0.5 1.5-1.5 1.5-1.5 0.5-1 1-2 5-1 1.5 0 2 0.5 0.5 5-4.5 4.5-2.5 2 1 3 0.5 2 1 3.5 3.5 1 0 1.5-1.5 0.5-1.5 1-1 0-2.5 1-2 0.5-5-1.5-2 0.5-1 1-0.5 2.5 0 3.5 1.5 3.5 3.5 1.5 3.5 0 6.5 1 2.5-1 2 0 5-0.5 1-1.5 1.5-2.5 1.5-3.5-1.5-1.5 0.5-1.5 1-1.5 0-6.5-3-3.5-3-1.5 0-1.5 1.5-0.5 1.5-4 5-5 5-5.5 4-1.5-0.5-6-6.5 0-1.5 0.5-2-1.5-2.5-0.5-2.5-1-2 0-12.5-0.5-0.5-1-0.5-8 0-3-1-19 0 0 0.5 1.5 1 1.5 1.5 1.5 2.5 0 2.5 1 2 0 2.5 0.5 0.5 8 0.5 2-1 2.5 1 3 1.5 5 5 0 2.5-2 2-7 0-3 1-5.5 0.5-1 0 0 1 4 5.5 5 5 3 2 5 4.5 0 0.5 0 0.5-1.5-0.5-1 0-0.5 2-3 0-0.5 0.5 0 1 1 0.5 3 1.5 2.5 0.5 1 0 1.5-1.5 1 0.5 1 1-0.5 2 1 1.5 0 0.5zM25.5 137.5l-1 0-0.5-0.5-0.5-0.5 0.5-1 2.5-1.5 2-0.5 2-2 2-1 2-2.5 0-1-0.5 0-3.5 3-2.5 1-2.5-0.5 0.5-2 3.5-4 2-4 1.5-2 0.5-1.5 3.5-5 4-11 1-1 0-2.5 2.5-4 0-3 1-2.5 0.5-10.5 1-1 1-0.5 3.5 1 5 3 2.5 4 1.5 3 0 11-1 2 0 3-1 2-0.5 2.5-5 9.5-2 2.5-2 4-9.5 10-5.5 2.5-0.5-1.5 1-2.5 0-0.5-1-0.5-2 2.5zM108 123.5l0.5-0.5-0.5-1-0.5-0.5-1 0.5-0.5 0.5 0.5 1 0.5 0z"],
 "ほ": ["0 0 200 200","M21 140.5l-1 0 0-2.5 2-0.5 2.5-1 2.5-2 2-0.5 0.5 0 2.5 1 1.5 0.5 4.5-4.5 1.5-2-0.5-0.5-1.5 0.5-3 1-0.5-0.5 0-1 3.5-3.5 2.5-3 0.5-1.5 4.5-4.5 0.5-2 3-4.5 3-6.5 1-1.5 0.5-2 1-1.5 0-3 1-2 0.5-4 1-2.5 0.5-15 1.5-3 2.5-2.5 2.5-1.5 21.5-0.5 4-1 5 0 2-0.5 2 0.5 7.5-1.5 8.5 0 5.5-1 23.5 0 2.5-1 4 1 2.5-1 2.5-0.5 14.5 0.5 4 1 3 3 0 0.5-1.5 2.5-4.5 3.5-0.5 2.5-0.5 0.5-4.5 0.5-2 1-2 0-10.5 0-1 0.5 0.5 2-1 2.5 0 4 0 0.5 1 0.5 5.5 0 8 4.5 6.5 6 2 4.5 2 2 1 4-1 3-2 2.5-1 2.5-1 1.5-2 0.5-2.5 2-3.5 0.5-2 1-4.5 0.5-1.5-0.5-2.5 0-3.5-2.5-1.5 0-0.5 1.5 0 11.5-2 4-1 2.5-4 3-1 0.5-0.5-1-0.5-2.5-0.5-1-3-1.5-2.5-5.5 0-14.5 1-3 0-2 1.5-2.5-1-2-0.5-3 0-11.5-1-2-0.5-3-0.5-2 0.5-3-1-2.5 0-3-1-0.5-7.5-0.5-2.5-0.5-3.5 0.5-0.5 1-0.5 4-2 1-7.5 7-5 7-2.5 3.5-0.5 3-1.5 1.5-1.5 0.5-0.5 0.5 0 1 0.5 0 5-2 5 0 5 3.5 2 1 3 3 3 2 3 4 0 6-0.5 2-3 3-0.5 2-2.5 2.5-2 1-2 2-3.5 1-4.5 1-4.5-1-3.5-1.5-4-3.5-0.5-3-2-2.5-0.5-1.5-3-4.5-0.5-1.5-1-1.5-0.5-1 0.5-2.5 1-2.5 0-12.5 1-2 0.5-3.5 1-1.5 0-2 1-2 0.5-2.5 7-10-0.5-0.5-4 0-2.5 1-5.5 0.5-2.5 1-3.5 0-1 0.5 0 1.5 1 2 0 10.5-2.5 6.5 0 6-1 1.5-0.5 2.5-2 4-1.5 5-1.5 2.5-2 2.5-0.5 2-4.5 4.5-3 4-3.5 2-4.5 4.5-3 1.5-3.5 0-0.5-1 0.5-1-1-0.5-5 3.5-1 0-0.5-2-2 1-3 0-2 2-2.5-0.5-1.5 1zM120 70.5l1-1 0-1-0.5 0-3.5 0-1 0.5 0 1 1 0.5zM128.5 70.5l0.5-1-1-1-3 0-1 0.5 0 1 1 0.5zM91.5 70.5l0.5-1-1-0.5-3 0.5-0.5 0.5 1 0.5zM135.5 95.5l0-1.5-0.5-1.5-0.5 0.5 0 1.5 0 1zM154 108.5l2.5-1.5 2.5-4 0.5-3 1-1.5 0-1-1.5-1-2.5-0.5-2-1-4 0-2 1-2 0.5-0.5 1 1 3-0.5 3.5 6 4.5zM137.5 110l0-1-1-1-0.5 0-0.5 0.5 0.5 1 1 0.5zM100 124l1-0.5 6-6.5 0.5-3.5-2-2-3.5 0-2.5 1.5-1.5 1.5-1.5 1-4 4 0 1.5 1.5 1.5 3 1.5zM137.5 114.5l0.5-2-1-0.5 0 2 0 1zM44.5 129l0-1-1-0.5 0-1.5-1.5 1 0 0.5 1 1.5zM39.5 134l0.5-1 0-1-0.5 0-1 0.5-0.5 0.5 0.5 1z"],
 "ま": ["0 0 200 200","M156 138l-5.5-0.5-1.5-0.5-2.5-0.5-2.5-2-1.5-0.5-3.5-3.5-1-2-3-3.5-1.5-2.5-1.5-4 0.5-5.5 2.5-5.5 4.5-4.5 0-2.5-2-2-1-2-0.5 0-3 0-1.5 1-2 0-1.5 1-1.5 0-2.5-2.5-0.5-2 0.5-1 1-1.5 4-2.5 6-0.5 0.5-0.5 0-2-1-1.5-10.5-0.5-3-1-14.5 0-4 1-10.5 0-3 1.5-9.5 0-3.5 1-5 0-2 1-4 0.5-2 1-2 0-2 1-5 0.5-2 0-6-3-1.5-1.5-1.5-2 0.5-3 2-3 3-1.5 2.5 0 2.5-1 7 0 4-1.5 14 0 5.5-1 16.5 0 4.5-1.5 17.5 0 3-1 9.5 0 3.5-0.5 5 0.5 10.5 0 0.5-0.5 0-0.5-2 0-1.5-1-3.5-0.5-3-1.5 0-1 0-2.5 0.5-0.5 0.5-0.5 11 0 2 1 2.5 0.5 2.5 1 8 8 2 1 2.5 5 0 3.5-0.5 0.5-1.5 1-1 3.5-0.5 3-2 3.5-0.5 3-1 1.5 0 2.5-4 8-1.5 1-1 0-3.5-3-1.5-0.5-1.5 0.5-1.5 1-3.5 0-6 6.5-0.5 7 0.5 0.5 1.5 1.5 2 0 1.5 1 2.5 0.5 1.5 0.5 2-0.5 2.5-0.5 1.5-1 3.5 0 1-2 2-2.5 3-0.5 1.5-1.5 0.5-1.5 1.5-1 0.5 0.5 0.5 1-1 2-0.5 2 1.5 2 0 3-3 5.5-3.5 3.5-5.5 3-2.5 0.5zM159 99l0.5-9 0.5-2.5 0-1.5-0.5-1-2-1-11.5 0-1 0.5-0.5 1.5 2 2 1.5 3.5-2 4 0 1.5 1 0.5 9 0 2 1.5zM109 134l-2 0-1.5-1-1-1.5-1.5-3 0-4.5 2-4 0-0.5-2.5 0-1.5 1-2 0.5-2 1-2.5 0-3.5-1.5-3.5-2.5-2.5-4-1-2.5-2.5 1-1.5 1.5-0.5 1.5-2.5 2.5-5 4-3.5 0-1.5 1-2.5 0.5-5 2-0.5-0.5 0-1 1-2 0.5-3.5 2-1 2-2 1-2 2.5-2.5 0-1-5.5 0-2.5 1-5 0-2 1-5 0.5-2.5 1-5.5 0-0.5 0.5 0.5 1.5 5 5.5 0.5 0.5-0.5 1.5-2 1-1 0.5-5.5 0-1.5-1-5-1.5-2-2-1.5-1-1.5-1.5-0.5-2-1-1.5 0-3 3-4.5 2.5-1.5 1.5-0.5 1-1 1-2 5-5.5 1-1.5 1-0.5 3-0.5 2-1 2 0.5 2 2 0.5 0.5-3 3.5-0.5 2-1.5 1.5-0.5 0.5 0.5 0.5 12.5 0 3.5-1 8-0.5 0-0.5 0-0.5-2.5-3-2.5-1-0.5-1.5 1.5-0.5 5.5 0 1 0 2.5 1.5 5 3.5 3.5 3 3.5 2 1.5-0.5 1-2 7.5-7.5 3-1.5 5.5 0.5 3 1 4.5 4 1 2 3 3 1.5 3 0 5-5 10 0 2.5 1 1.5 1 3-1 2.5-2.5 2.5zM98.5 112l1.5-1 2.5-0.5 1.5-1.5 0-3.5-2-1.5-1.5-0.5-1 0.5-3.5 3.5-1.5 3 0 1 1 0.5z"],
 "み": ["0 0 200 200","M161 97.5l-2.5 0-2-1.5-3.5 0-2-1.5-2.5-0.5-2-1-6.5-0.5-6.5-1.5-5 0.5-2.5 1-1.5 0-27.5 0.5-3.5-0.5-6.5-1-10.5-0.5-1.5 0.5-2.5 1.5-11 0-4 1.5-7 0-4.5-2-5-3-1.5-2.5-0.5-1 1-1.5 5.5-3 10 0 6.5-2 0.5-1-4-4.5-0.5-3-1-2 0-1.5 1-1.5 0-3 4-6.5 3.5-2 1.5-0.5 1.5-1 4-2 2 0 2 1.5 2.5 0.5 4 1.5 2.5 2 4.5 4.5 2 4 0 2.5 1.5 3-2.5 6 0 1 0 0.5 2 0 22 0 7-7 0.5-4.5-0.5-2-1-1.5-2-0.5-3.5 0-3.5 3-0.5 1.5 1 3 0 4-0.5 1-4.5 2-1.5-0.5-1-0.5-1.5-1.5-1.5-1.5-2-3.5 0-4.5 1-2 0.5-3.5 5-5 2-1.5 4.5-2 7.5 0 4.5 2 6.5 6.5 2.5 5 1 1.5 1 3.5-1 3.5-1.5 1.5 0.5 1.5 1.5 0.5 9 0 5-1.5 4.5 0 8 3.5 4.5 4.5 0.5 1.5 0.5 4 1 2.5 0 2.5-2 2-4 2zM72 79.5l1.5-1 1.5-0.5 1.5-1.5 1-2.5 3-3.5 0-4.5-1.5-1.5-2.5-2-2 0.5-4 4-1 1.5 0 5 0.5 2.5-0.5 2.5 1 1zM65 149l-13.5 0-2-1.5-2.5-0.5-3.5-2-3.5-2-2-1-3-2.5-3.5-2.5-5-5-0.5-1.5-1.5-2 0-1.5 0-9.5 0.5-2.5 1-2.5 0-6 1.5-2 0.5-3.5 1.5-4.5 2.5-3.5 1-4 1.5-0.5 0.5 0 1 1 0.5 4 7 7.5 2 4 0 4-1.5 4.5 0 2 1 4-1 3 0 3.5 0.5 1.5 3 1.5 7.5 0.5 3.5 1.5 10.5 0 1-0.5 0.5-0.5-0.5-0.5-8-8-1-2 0-1 0.5-1 1.5-2 1.5-0.5 3 0 1.5 0.5 3.5 3 1 2.5 3 1.5 2.5 0.5 1.5-0.5 2.5-3 0-1-2-1.5-4.5-0.5-1.5-1-2-0.5-4.5-3.5-2.5-4 0-4.5 2.5-3.5 5.5-3.5 13 0 6 3 2 2.5 1.5 4 0 1-2 1.5-3 2-1 0-3-3-1-2.5-1.5-1.5-1-0.5-4 0-1.5 1.5-2 0.5-0.5 1 0.5 1 3 1.5 3.5 0.5 5 3 3 0.5 5 3 0.5 1 1 3-2 3-0.5 2.5-3.5 3-5 2.5 0 0.5 0 0 70.5 0.5 4.5 2 3 2.5 2 0.5 4.5 3 3.5 3.5 0.5 1-0.5 2-2 0.5-1.5 1-1 0-2 0-2-1.5-3 0-1.5-1-1-0.5-44 0-1.5 0-4 1.5-21 0-4.5 1.5-14.5 0.5-3.5 1zM142 140.5l0.5-1-1.5 0-8.5 0-1.5 0 0 1 1.5 0z"],
 "む": ["0 0 200 200","M148 135.5l-1.5 0-3.5-2-4.5-1.5-4.5 0-0.5-0.5-0.5-0.5 0.5-1 2.5-1.5 2.5-1 2.5-0.5 2-2 2-0.5 2-1 4.5-5 1.5-2.5 0-2-0.5 0-1.5 0.5-4.5 0-3.5-1.5-3-2.5-2-1-2-2-1-2-3-3-1-2.5-0.5-2.5 0.5-1.5 2.5-5.5 3.5-4 5.5-2.5 6 0 1.5 0.5-1-3.5-1.5-1.5-10 0-2.5-1-7.5-0.5-3-0.5-10 0-3 1-3.5 0 0 0.5 0.5 2 0 1.5-1 3.5-1 1 0 2-1 2 1.5 1 1.5 0.5 2 1 3 3 2 0.5 1 1 2.5 7 0 2-2.5 6-3.5 3.5-6 4-3 1-3 0-2.5 1-4.5-1-1.5-1-2 0-3-1.5-5.5-6-1.5-2.5 0-2.5-1-2.5 0-2 1-1.5 0-2 2-2 0.5-2 1-1 3-2.5 1.5-0.5 3-2 3 0 1-0.5 0-1-2-4.5 0-2.5 0.5-2.5-1-0.5-13 0-3 1-5 0.5-1 1.5-1 1.5-3 1.5-2 2-1.5 0.5-2 1.5-2 1-2 2-1 3-0.5 4.5 0.5 10 1 1.5 0 2 1 1.5 0.5 2.5 2 2 2 1.5 2.5 4.5 0 2 1 1.5 0 2.5-1.5 1.5-1 0-4 0-2-1-9.5-9.5-2-4-2-2.5-2.5-6.5 0-2.5-1-1.5-1 0-2 1-5.5-0.5-5-2.5-1-1-2-2.5-1-3.5 0-6.5 2.5-5 0.5-0.5 6.5 5 7 3.5 1.5 0 2-5 1.5-2.5 5-6 0-1-1-1-4-2-1.5-1 0-0.5 0-1 4-3 4 0 2.5-1.5 3 0.5 2.5 1 2-0.5 1.5-1 2 1 1.5-0.5 2.5 1 11 0 3.5-1 25.5-0.5 3.5-1 45 0 2 0 4-2 2 0.5 3 0.5 1.5 1 2 0 3 1.5 1.5 2-0.5 1-1.5 2-1.5 2 0 3-2 1.5-2 0-2 1-2 0-1 1 0.5 1.5 0.5 2 1 1.5 0 3 1.5 2.5 3 3 1.5 2.5 2 2.5 1.5 2.5-0.5 3-0.5 0.5-3.5 2-1.5 1 0 9.5-2.5 4-3 3-5.5 5-7.5 3.5-2 0.5zM146.5 105l4.5-2 2.5-0.5 1-1 0.5-1-1.5-3-1.5-0.5-3 0-2.5 1.5-2.5 1.5-1 2 0 1 2.5 2zM101 112l2.5-1.5 1-1 3-5 0-1-2-2.5-3-0.5-2-1-2.5 0-3 1.5-2.5 2.5-1 3.5 0 2 0.5 0.5 4.5 2.5z"],
 "め": ["0 0 200 200","M159 142.5l-1.5-0.5-0.5-2 2-3 1.5-1 0.5-1-3.5-2.5-0.5-2-2-2-0.5-1 0-7.5 1.5-2.5 0-13 1-2 0-4-1-2.5 1-2.5-1-2.5 0-4-1.5-2 0-3-2.5-4 0-2.5-1-2-0.5-2-1.5-3-3 0-2.5-1-3-0.5-1 0.5 1 1.5-0.5 1.5-0.5 2 1.5 3 0 3.5-1 2.5-0.5 4-1 2.5 0 4-1.5 3.5-1 0.5-2.5 0.5-1 0 0 1 2 2-0.5 1.5-1 0.5-3-0.5-1-2-1.5 0.5-2.5 0.5-2 1-4 0.5-4.5 2-2.5 0.5-1 0-0.5 8.5-2 4.5-0.5 2.5-1 1.5 0 2.5-1 2.5-0.5 3-0.5 0.5-1 0-0.5-0.5-0.5-2-1-1-0.5-1.5-2-2.5-0.5-2.5-1-2 0-19 1-2 0-3-1-2.5 0-5-1.5-2 0-4.5-1-2 0-2.5 0-1.5 1-2.5 0-3 1-1 1.5-0.5 0-1-0.5-0.5-2.5-0.5-1-0.5-1 0.5 0.5 0.5-0.5 0.5-1-1.5-2 0-1.5-0.5-2 1-2 1.5-6.5 0-0.5 0.5 0.5 0.5 4 0.5 6 0 1 0.5 0.5 1-1.5 0.5-7.5 0.5-0.5 0.5 0.5 2 0.5 4.5-0.5 1-1 1.5 0 6-1.5 3 0.5 7.5 1 2.5-1 2.5-0.5 9.5 0.5 1.5 1 2 0.5 5.5-0.5 2.5-2 3-0.5 2-1.5 3-1.5 1-1 0.5-1.5-0.5-1.5-1-3-2.5-1.5-3.5-0.5-2-1-1.5 0-14 0-1-1-0.5-11.5 0-4 3.5-2 1-1 1-0.5 2.5-1 1.5 0.5 2.5-0.5 2.5-3.5 3 0 0.5 1 2-0.5 1.5-2.5 0-4 2.5-1 0-1.5-1-3-0.5-4-4.5-1.5-2.5 0-9 0-2 1.5-2 0-5 3-6 4-4.5 1-2 1-1 1.5-0.5 17.5 0 1.5 0 1.5 1 5.5 0 2 1 0.5-1 0-11-1-2-1-2.5-4.5-0.5-2.5 1-5 0.5-2 1-2 0-2.5 1.5-2.5 0-1.5-1.5-2.5 0-2-1.5-1-3.5 0-7 0.5-0.5 4-0.5 2-1 6 0 4-1 40-0.5 4-1 14.5 0 2-0.5 1.5 0 3-1 10 0 2-1 2.5 0 4 1 6 0.5 2.5 2 6.5 3 2.5 2 6.5 3 2.5 2 2.5 2 2.5 2.5 5.5 6.5 0.5 1.5 2 3 0.5 6 2 5 0 1.5 0 18-1 2 0 2.5-1 1.5-0.5 3-1 1.5 0 2.5-9 9-3 0.5-1 3zM114 67l0-0.5-1-0.5-5 0-1 1 1 0zM128 97l0.5-1-1.5-1.5-1.5-3.5 0-8.5-1-3-0.5-9-1-0.5-7.5-0.5-3-1-3.5 1.5-0.5 0.5 2 2 1.5 3.5 0 7-1.5 3 0.5 5.5 1 0.5 5.5 0 5 0.5 1.5 1.5-0.5 1.5 0.5 0.5 2.5 1z"],
 "も": ["0 0 200 200","M144.5 141l-2.5-0.5-6.5 0-2.5-1-2.5-0.5-3.5-1.5-4.5-4.5-3-6 0-3.5-0.5-0.5-1 0-2 2-14 7-1 0-2-1-5 0-4-2-1-1.5 1-2-0.5-1-3.5-2.5-0.5-1 0.5-1 1-0.5 1 0.5 2.5 2 3 1.5 3 0 5.5-4.5 4.5-7.5 0-1-1-1.5-0.5-1.5-1-2.5-3-3.5-3 0-4 1.5-0.5 1-1 2.5-1.5 2-3 1.5-2.5 2.5-3 0.5-2 1-9 0-1.5 0-3.5-3-1.5-4 0.5-1 0.5 0 3 3 2 0.5 2-1 2.5-0.5 4.5-3.5-0.5-1-3.5 0.5-4-1.5-2.5-3-1-2-3.5-3.5-1-3 1-4.5 3.5-4.5 2.5-2 4 0 2-1 1.5 0 2.5 1 2.5 0.5 3.5 1.5 3.5 3.5 2 1 1.5 2.5 0.5 3 0.5 0.5 1.5 0.5 7 0 6 3 3.5 3.5 2 0.5 1 2.5 3.5 2 3 6 0 3.5 0.5 0.5 0.5 0 2-2 3.5-2 3.5-3 2-1 1.5-1.5 0-0.5-3-0.5-3-1.5-2-1.5-1.5-3.5 0-7 0-1.5 1-1 2-4.5 7-7.5 0.5-0.5 0-0.5-29.5-0.5-5-1-18 0-5 1-27.5 0.5-1 0-0.5 2-0.5 0.5-5.5 0-2.5 1.5-2.5 3.5 0.5 5.5 3.5 4 2 2 2 0.5 4 3.5 2 1 4 4 2 4.5 1 1.5 0.5 2.5 1 2.5 0 3-1 2-0.5 3-4.5 6.5-4.5 3.5-2 0.5-6-0.5-6.5-3-4.5-4.5-1-2-1-2.5-2-2-1-2.5-2-2-1-4.5 1-0.5 1 0 6 4.5 5.5 6 2 1.5 1.5 0.5 1.5-0.5 1.5-1.5 2-5 0-3-0.5-1-4-4-3.5-2-3.5-3.5-2-1-1.5-1-1.5-2-3-5.5-1.5-4.5 0-7 0-1.5 1-1.5 0.5-1.5 3-4 2-1 1.5-1.5 0-2 1-1.5 4-0.5 2-1 3.5-0.5 2-1 2 0 37.5 0 5-1.5 23.5 0 5.5-1.5 25 0 2.5-1 1.5-0.5 1.5 0.5 1.5 1 2.5 0.5 5.5 2.5 2 2.5 0.5 3.5 1 2 0.5 4-0.5 1-3.5 2.5-4.5 2-3.5 3.5-2 0.5-3.5 3.5-2 0.5-2.5 2.5-2 0.5-3 3 0 2.5 1 1 10 0 1-0.5 0.5-2.5 0.5-0.5 2.5-0.5 1 0.5 0.5 1.5 1 1.5 1 0 1.5 0 0.5 1 0 4.5-2 3-3 2.5-1 2.5-1 2-5 4.5-4.5 3.5-1.5 1.5 0 1 0.5 1 5 0.5 4.5-0.5 3-1.5 4.5-4 0.5-2 1-1.5 0-2-0.5-2 1-2 1.5-1.5 1 0 1.5 0 2.5 1 2.5-2.5 0.5 0.5 1.5 2 2.5 0.5 3 4.5 0.5 1.5-0.5 4-1.5 3.5-2 2.5-1 2-6.5 6.5-3.5 3-6 3-3.5 0.5-2.5 1-3 0.5zM79.5 96l4-0.5 2-2 0-1-1.5-2-2-1.5-1 0-3 1.5-3 3 0 1 0.5 1z"],
 "や": ["0 0 200 200","M169 141.5l-4 0-2-1-2.5-0.5-4.5-4-1.5-3-1.5-3.5 0-3-1.5-2 0-1.5 0-5.5 1.5-2.5 0-4.5 1-2.5 0-5.5 0-1-3-2.5-4 1-1.5 1-1 0-1.5-0.5-0.5 0.5 1 4.5 0 25 0 1-2.5 4-2 3-1.5 0-1.5-1.5-1-2-4.5-4.5-0.5-3-1.5-1.5 0-2.5 0.5-2 1-2.5 0-7 1-2 0.5-3 0-13.5-1.5-5 0-6-1-3 0.5-3-1-1.5-1.5-0.5-5 0-1 0.5 0 0.5 1 3 0 7 0 2-1 2.5 0 10-1 3 0.5 2 0.5 7.5 1 2 0 12-1 2.5-0.5 2-1 2 0 1.5-2 2.5-0.5 0-2.5-2.5-3-4-0.5-3-1-2 0-4.5 1-2.5 0.5-10-0.5-4-1-2.5 0-8.5-1-1-1 0.5-1.5 2-1 2-3.5 4-1.5 0.5-2.5 0-1.5-0.5-2.5-3 0-1.5 1-1.5-0.5-1.5-3-0.5-1.5-1.5-1 0 1 3-0.5 1.5-1 2.5 0 22.5 0.5 1.5 1 2-0.5 1-0.5 2-2 5.5-1 1.5-0.5 2-0.5 0.5-1 0.5-1.5 0-4.5-4.5-1.5-2-0.5-2.5-1-2 0-4-1-2 1-3 0-13-1.5-4.5 0-23-1.5-2-1.5-0.5-1.5 0-2 1-6 0.5 0 0.5 1.5 2 0.5 1.5 0 5.5-2 2-8-2.5-3-2.5-2 0-2 0.5-3.5 3-1 1.5 0 3 0.5 1 2.5 0.5 4.5 2 2.5 0.5 5.5 3 2 2 2.5 1 2.5 4 0.5 1.5 2.5 4 0 3.5 1 2.5-1 2 0 2.5-1 1.5-0.5 2-1.5 3.5-1.5 1.5-1.5 1.5-2 1-3 3-5.5 3-5.5 0-2-1-5-0.5-3-1.5-3-2.5-3-4.5-3.5-4-0.5-3-1-2.5 0-7 1 0 1 1.5 1 3 1 1 0.5 0.5 2-0.5 2.5 1.5 4.5 3 6 0 5.5-3 1.5-1 0-1.5 0-5-1.5-2-1.5-1.5-3-1.5-2-0.5-3-2-3.5-1-9-9-2-3.5 0-6 1.5-2 0-2.5 3.5-4 3.5-3 2-0.5 0.5-1-0.5-1-1-1.5 0-3 1-2 1-3 1.5-2 4 0 6 3 3.5 2.5 2.5 2.5 1.5 0 17 0 3-1 10.5 0 3-1.5 6.5 0 2.5-1.5 12 0 2.5-1 2.5 1 2-1 1.5 0 11 0 3 1 1.5 0 15 0 2.5-1 1.5 0 6 2.5 4.5 4.5 1.5 1.5 0.5 2 4.5 4.5 0.5 0.5-0.5 1-1 2-1 0.5-8.5 0-1.5-0.5-4.5-3.5-9 0-1 1.5 0.5 3-0.5 2 0 9 1 1 4.5-2 2.5 0 1.5 0 3.5 1.5 1.5 1.5 1 2 1 1 1.5 1.5 2 1 2.5 4 1.5 5-1 2 0 2.5-1 1.5-1.5 5.5 0 9 1.5 2 1.5 0.5 2.5-0.5 4-2 1-0.5 1 1 0.5 1.5 0 8-5 3zM98.5 86l2.5-4.5 1.5-2 1-2 1.5-2 0-1-6 0-2.5 1-4 0.5-0.5 0 0 1 1.5 2 0.5 1.5 2.5 2 0.5 2.5 1 1z"],
 "ゆ": ["0 0 200 200","M145.5 133.5l-0.5-0.5-1-1-0.5-5.5-3.5-2-2.5-3.5 0-2 1-1.5 0-5.5 0-7-1-3-0.5-0.5-2 0.5-4.5 0-1.5 1-4 0.5-2 0.5-4.5 0.5-4.5 2-1-0.5 0-1.5-0.5-0.5-4 0.5-4 1-3.5 2-3 0-1.5 1-2 0.5-1.5 0.5-2 0.5-2 1-2-1-2.5 1-5 0-1.5-1-2-0.5-1-0.5-2-0.5-1.5-1-2 0-0.5 0.5-0.5 2.5-4 4.5-7.5 3.5-4.5 0-1.5 1-1.5 0-2-1-2.5 0-2-1-1.5-0.5-5-2-2-1.5-3.5-2-1.5-1.5-3-1.5-1-1-1-2.5-0.5-2.5-1-2 0-1.5 1-2 0.5-2 1-2.5 4.5-4.5 3.5-1 8.5 0 2.5 1 3 0 1.5 1 2 0 10 5 4 0.5 1 2 2.5 2 4.5 2.5 2 0 1 1 2 0 1.5 1 2.5 0.5 4 1.5 9.5 0 1-0.5 2.5-0.5 2.5-2 5-1 1-1 4.5-1.5 1-0.5 2-0.5 1.5-1 2 0 3-1 2.5-2 2-0.5 1.5-1.5 3.5-0.5 2-1 3 0 0-1 0-1.5-0.5-2-0.5-4-0.5-1-52.5 0-3 1-10 0-3 1-11.5 0-3 1-4.5 0-3-1-2.5-3-1.5-1-0.5-1 0-3.5 0.5-1 3-3 1-0.5 2.5 0 2 1 44 0 3-1 15.5 0 3.5-1 10-0.5 2-0.5 3.5-0.5 1.5-1 1 0 5.5 3 4.5 1.5 2 1.5 2.5 2 2.5 2 1 3 0 2 1 2 0.5 6.5 2 0.5 1.5 1 4 0 7 3.5 4 4 1.5 0.5 1 1 0.5 3.5 3 3.5-0.5 0.5-1 0.5-1.5-0.5-7 0-9-6.5-5.5 0.5-0.5 2 1 1.5 0.5 2.5 0 12.5-1 1-1 3.5-2 1.5-2 0-0.5 0.5 0 6zM48 106l6.5-3 0-1.5-1-0.5-6-0.5-4.5 1-1.5 1 0.5 1.5 2.5 1z"],
 "よ": ["0 0 200 200","M163 141.5l-8 0-1.5-1.5-2-0.5-5-2.5-2-2-2-1-2-1-7.5-8-1.5-2.5-1-2.5-3.5-6.5 0-3-1.5-2.5 0-5-0.5-2.5-0.5-3 1-3.5 0-6 1-2 0.5-2.5 1-2 0.5-2 1-1.5 0.5-2-0.5-1-6 0-3-1.5-16 0-2.5-1-2-0.5-4.5 1.5-16.5 0-3 1.5-9 0-2.5 1-2.5 0-2-1-2 0-2.5 1-5 0.5-2.5 1-7.5 0-4-1.5-2-2-2-1-1.5-1-1.5-3 0-3 3-3 3-1.5 1-0.5 4.5 0 3.5 1.5 45.5 0 5-1.5 19.5 0 3.5-1 18.5-0.5 3-1 2 1 2.5 0.5 6 5.5 1 2.5 1 3.5-0.5 4-1 1.5-2 6-1 2 0 3.5-1.5 2 0 5.5-1 3 0 5.5 1 2.5 0 3.5 1.5 2 0 2 1 1.5 3.5 7 7 7 9 0.5 4.5 2.5 3.5 0 1 0.5-0.5 1-2.5 0.5-3 1-1 1.5-2-0.5-2.5 0.5 0 0.5 1.5 0.5 0 1-3 1.5zM97.5 134l-2.5-0.5-2.5-0.5-3-1.5-3-3-1.5-2-1-3.5 1-3 2.5-4 0.5-2 1-2 0-1.5-0.5-1.5-2-1.5-8 0-3-1.5-2.5 0.5-6 6-2 0.5-1.5 1.5-4.5 4.5-2 1-2.5 2.5-3 1.5-2.5 2-1.5 0.5-2 2.5-3 1.5-3 0-1.5 1.5-4 0-7-3-1-2-2-1 0.5-1 1-1 2-1.5 4-0.5 2.5-2 4.5-2 2-2.5 2-0.5 6-6 3.5-2 1-1.5-0.5-0.5-4 0-2.5 0.5-2.5-0.5-2.5-0.5-3-1.5-4-2.5-7-7.5-1.5-3.5 1.5-3.5 5.5-5.5 2.5-0.5 6 3 2 1.5 1 2 0.5 1.5 0 2-2.5 3 0.5 0.5 1 1.5 7.5 0 3-1 3.5-0.5 4.5 0 2.5 0.5 2-0.5 1.5-1 12.5-6 0.5-1 0-3.5 3-3 3 0 3 1.5 4 4 2 3 0 1.5-2 2-4.5 2-2.5 2-2.5 2-0.5 0.5 0 1 0.5 0.5 2.5 0.5 3 1.5 2.5 2 1.5 0.5 4 4 1.5 2 0.5 2 0 4.5-4 7 0.5 1.5 1.5 1.5 2 0.5 2 1 6 0 1 0.5 0 1-1 1-2.5 1.5-3 1.5-3 0.5zM139 116.5l0.5-1.5-0.5-4-1.5-3 0-8 0 0-0.5 0-0.5 2.5-1 1.5-1.5-3-0.5-2-0.5-0.5-0.5 2.5-1.5 2 0.5 9 1.5 1.5 0.5-1-1-2.5 0-1 0-2.5 0.5-1 1 2.5 2 0 0.5 0.5 0.5 3 1 2 0 2zM144.5 127l0-1-1-2-0.5-2.5-1.5-1.5-1.5-0.5-0.5 1 1 2.5 1 1 1.5 2.5 1 0.5zM140 127l0.5-1-0.5-1.5-1-0.5-1-0.5 0 2.5 1.5 1z"],
 "ら": ["0 0 200 200","M154.5 135l-1.5 0-4-1-2-1-2.5 0-2.5-1.5-7.5-7.5-2-3 0-4.5 1.5-3.5 2.5-3 2-1.5 4-4-0.5-1-4-0.5-3-2.5-1-1-0.5-2.5-1-2.5 0-3 1.5-3 3-3.5 3-2.5 0-1-0.5-0.5-20 0-4.5-1.5-34 0-2 0-2 1-2 0.5-16 0 0 0.5 2 3 0 2.5-3 6-1 1-2 1-2 1.5-4 2-1 2-3 3 0.5 0.5 2 2 4.5 2.5 6 6 1.5 1.5 0 1 0 6.5-2.5 5-4 4-2.5 0.5-2.5 1-1.5 0-5-2.5-1.5-1.5-0.5-1.5-2-2-1.5-3 0-4.5 0-0.5 1-0.5 7 4.5 3.5 0 0.5 0 1.5-1.5 0-4-1.5-1.5-5-2.5-3.5 0-3-2.5-2 0-5.5-4-3-4-2.5-5.5 0-5.5 2-3.5 2-2 3-1.5 3-1 2.5-0.5 6 3-1.5 3-3 3.5 0 4 0.5 1 1 0.5 3.5-1.5 2.5-2 1.5-0.5 1.5-1 1.5-3 0-1.5-2.5-4.5-2-2.5-1-2-4-4-1.5-3.5 1.5-3.5 5.5-2.5 4.5 2 4.5 0 2.5 1.5 12 0.5 18-0.5 3.5-1.5 11.5 0 2.5-1 43 0 4.5-2.5 1 0 5.5 2.5 3.5 4 0.5 1 0 3.5-1.5 3.5-3 3-2 3-4 3-1.5 0.5-6.5 6.5 0 1 1 1.5 3.5 1.5 1 0 2.5-2 1 0 0.5 0.5 0.5 1.5 1 1 1 0 1-0.5 0.5 1 0 2-1 1.5-0.5 4.5-4 3.5-1 2-3 3 0 1 0 1.5 2.5 2 3 0 6-2.5 1.5-1.5 0.5-2 2-2 1-1.5 0.5-3.5 3-3 3.5 0 2-1 1 0 0.5 1 0 4 1 1.5 0.5 1-0.5 6-2 3-2 5-10.5 6.5-2 0.5-1.5 1-2 0zM84 121.5l-3.5 0-3-2-1.5-0.5-1-1.5-2-3 0-7 4-8 2-2 0-3.5-0.5-0.5-1 0-2.5 1-2 2-3.5 1.5-2 0-1.5-2 0-1.5 2.5-2.5 3-2 2-1.5 3-1.5 4.5 0 3.5 1.5 3.5 4 0.5 4 0.5 1 2.5-2.5 1-1.5 3.5-4 4-2.5 2.5-1.5 4-0.5 3 0.5 5.5 2.5 1.5 1.5 3.5 4 1.5 3.5 0 5.5-4.5 8.5 0 1.5 1.5 0.5 1.5-0.5 4.5-4 2-2 3-5.5 0.5 0 1 1 1 2 1.5 2-1 2.5-0.5 1.5-1 2.5-6 6-3 2-5 0-2.5-1.5-2.5-2.5-3-5.5 0-2 1-2 0.5-2 2-4 0.5-4-0.5-1-2.5-2.5-2.5 0-6.5 3.5-3.5 4-3 5-1.5 5.5-2.5 6-2.5 2.5zM82.5 111.5l1.5-1.5 1.5-3 0-2 1-1.5 0-1-1 0-0.5 1-2 4-2 3 0.5 1z"],
 "り": ["0 0 200 200","M123 148.5l-3 0-2.5-1.5-3.5 0-2-1.5-3 0-0.5-1 1-1 5 0 2-1.5 4.5 0 0.5-1-0.5-1.5 1-1.5 7-7.5 1-1.5 1-2 0-1.5-1-0.5-4.5 0-1 0.5-2.5 1-6 0-2.5-1-3-0.5-3-2-3-2-3-5 0-1.5 0-5.5 1.5-4 2.5-2.5 1-2.5 2-1.5 5-2 3-3 6-0.5 4.5 0.5 5 3 1.5-0.5 0.5-1 0-4.5-0.5-1-1-1.5-1 0-3 1-7-0.5-5 0.5-7.5-0.5-6 0.5-25 0-2 0-2-1-7.5 6.5-3.5 2-8 4-2 1.5 0 0.5 0.5 0 9.5 0.5 1.5-0.5 2.5-1 11 0 3-1.5 4.5-0.5 1 0.5 5 3 5 5 0.5 1.5-0.5 2.5-8 8-3.5 0.5-1.5 1.5-1.5 0-3-2-1-1.5 0-1 2.5-2.5 0.5-2 1.5-1.5 0-2-0.5-1-1-0.5-3 0-3.5 1.5-5.5 0-1 0.5-0.5 0.5 2 3 0.5 2 0 9-1 3 0 1.5 1 1 9.5-0.5 3.5 1.5 1.5 0 2 0 2-1 2-0.5 11 0 1 1 0 2 2 1 1 1 0.5 1-1 0.5-1.5 1-2 0.5-17.5 0-5 3-3.5 0.5-2.5 1-5 0.5-2.5 1.5-6.5 0-2.5 1.5-4 0-2.5 1-2 0-2.5-1-3-0.5-6.5-3-1.5-1.5-2-2-0.5-2-1-1 0-2.5 0.5-1.5 1.5-0.5 19 0 1.5-0.5 0.5-1-1.5-3 0-7.5 0.5-1 1-2 0-2.5-0.5-0.5-1.5 1-3 0.5-2.5 1-5 0.5-5.5 2.5-2.5 0-2.5-1.5-1.5-2.5-0.5-8 0.5-1.5 1.5-1.5 2.5-1 4.5-3 4-4 2.5-1 4-4 0.5-1-1.5-0.5-14.5 0-4-4-2.5-1.5-2-3.5 0-2 0.5-1.5 2-1.5 7-0.5 3.5-1.5 5 0.5 5.5-0.5 12.5 0 1-0.5 0.5-1 0-5-1.5-3-1-1-1.5 0.5-5.5 5.5-2 1-2-1-2-2.5 0-4 1-2 1-2 6-6.5 1.5-0.5 4 0.5 1.5 1 5 2 2.5 2.5 2 1 2 1.5 3 3 2.5 5 1 1.5 0 1.5-1 2 0.5 1 23.5-0.5 1.5-0.5 0.5-1 0.5-5.5-0.5-1.5-0.5-0.5-2 0.5-4.5 3-2.5 2.5-2 0-1.5 0-1-0.5-1.5-2-0.5-2.5 0-1.5 1.5-2 1-2.5 4.5-4 3.5-2 1-0.5 3.5 0 2 1.5 3 0.5 3.5 2 6 5 3.5 6 0.5 4.5 1 1 6 0.5 3 1 1-1 0.5-1-1-2.5 0.5-4 1-2.5 1-3 0.5-1 1-0.5 4 2 4.5 5 1 1.5 1 1.5 1 3-0.5 2 1.5 1.5 3.5 1 2 1 2.5 0.5 2 1 2 0 1 0 0-0.5-1-4 1.5-3-1.5-2.5-0.5-2.5 0.5-1 1.5 0.5 3 3 4.5 4.5 2 4 0.5 9 0.5 1 2 2 0.5 1 0 6.5-0.5 1.5-1 1-2 0.5-1 0-2-1.5-5.5 0-4-2.5 0-5.5-1-1-8-0.5-1.5 0.5-0.5 1.5 0 16 0 2.5 0.5 1 4 4 1.5 2.5 0.5 1.5 0 2.5-1 1-4.5 0-1.5 1-1 1.5 0 5-1.5 2.5 0 1.5-1.5 1.5-0.5 2.5-4.5 4.5-5.5 2-1.5 1.5-1.5 0.5-1.5 1-3 0-1.5 1.5zM124 113.5l2-1 3-0.5 4.5-2.5 0.5-1-2-3.5-3-0.5-2-1-3.5-0.5-4 2-3 2.5-2 2.5-0.5 2.5 0.5 1 1.5 0.5z"],
 "る": ["0 0 200 200","M86.5 145.5l-3.5-1-1.5-1-0.5-2-2.5-0.5-1.5-1 0-1 0-2 4-3.5 1.5-1 3.5-0.5 0.5-0.5-2.5-0.5-1-1.5 2-1.5 1.5-0.5 0-0.5-7-0.5-1.5-1.5 0-1 1.5-0.5 1.5 0.5 1 0.5 2-1 3-0.5 0.5 0-0.5-2.5 0.5-2.5-2.5-2.5-2.5-6 0-17-0.5-1-5-0.5-2.5-2-1-0.5-1 0.5 0 1.5-1.5 1.5-4.5 0.5-1.5 1 0 1-0.5 7-1 3 0 4.5-1.5 3-1.5 2 0 4.5-1 1-0.5-1 0-4.5-1.5-2.5-1-0.5-1.5 0.5 0 1-0.5 0.5-1.5-0.5-0.5-1-0.5-2 0-2-0.5-1.5-0.5-4-1-2 0-6.5-0.5-1-3 1-8 0 0 0.5 0.5 2-0.5 1.5-3 2-3 1.5-1 0-3.5-2.5-1-1-1-2-1.5-1.5-1-3.5 1-3.5 1.5-2.5 6.5-6.5 2.5-1.5 3 0 1.5-1 2-0.5 3 3 0 1-0.5 1-1 1-4 1.5-1.5 2 0 0.5 3 0 2-1 6.5 0 2.5-1 0.5-0.5 0-4-0.5-2-0.5-5.5 0-1-5.5 0-2 1-3 0-3.5-1.5-3.5-2.5 0-3 2-3 0.5-3 2-0.5 33.5 0 6 0 4 0 13 0 7.5-1.5 18.5 0 3-0.5 10.5-0.5 7 0 1.5 1 3 0.5 3 1 2 2.5 1.5 3 0 4-2 2-2.5 6 0 10.5-1 2 1 2.5 0 3.5 1 1.5 0.5 3.5 3.5 6.5 8.5 10 3 1.5 3 0.5 5.5 3 3 0 0.5 1-1 0.5-4.5 0-2.5 1-2-0.5-1.5-0.5-2 0-0.5 0.5 1 2-1.5 1.5-0.5 0-3-1-2.5 0-4-2-3-3-2-1-2-2-2-2.5-3.5-4.5-1.5-2.5-0.5-2-1.5-3.5-0.5-2-1-1.5 0-4-1-1.5 0-3-1-2.5-0.5-0.5-2 0-2-1-5 0-0.5 0 2.5 2.5 3 5 0 13-1 3-0.5 8-1.5 2-1 0-0.5-0.5-4.5-7-0.5-3.5-0.5 0.5 0 2-1 1-0.5 2.5-1.5 2.5-1.5 0-2-2.5-2.5-4.5-0.5-6.5-1-2 0-4.5-1-2.5 0-3.5-1-0.5-6 0-1.5 1.5-0.5 6.5-2 4 0 8-1.5 3-2 3 0 2.5-1 1.5 0.5 1 2.5 1.5 0.5 1-0.5 1.5-2.5 2 0 1 1.5 1 2-1 3 0 1 0.5 0 2-2 1.5-2-1.5-1 0-1.5 0-1 1.5 0.5 1 1 0.5 5.5 0 1.5 0.5 2 2 1 2.5 0 3-2 2.5-1 0.5-1.5-1.5 0-4.5-1.5-2-1.5-0.5-5 0-3.5 3-1 0.5-0.5 1 0.5 0.5 1 0 4.5-0.5 1 1 0.5 0.5-3 2.5zM102 65l0.5-0.5-0.5-0.5-2-1-5 0.5 3 1.5zM72.5 82l0.5-0.5 0-0.5-2.5-2.5-1.5-3.5 0.5-1 3.5-3 0.5 0.5 1.5 1 4 2 1 1.5 2 3 3.5-2 0.5-1 0-6.5-1-2.5-0.5-0.5-0.5-0.5-8 0.5-2.5 1-8 0-1.5 1 0 0.5 1 2 0 5.5-0.5 2-1 2 0.5 1 1 0.5zM114 82l11 0 3-1 3.5 1 1-0.5 0.5-0.5 0-8 1-2.5-0.5-1.5-1-0.5-11.5 0-4 0-2-1-9 0-4.5-1-5 0-1 0.5 0.5 2 0 4 0.5 1 1 0 2.5-2 2-0.5 1.5-0.5 2 0 2.5 1.5 3 3.5-0.5 1-3.5 4-0.5 0.5 1 0.5zM137.5 91.5l1.5-0.5 0.5-0.5-0.5-3.5 0-0.5-1 0.5-1.5 2.5 0 1.5zM116.5 91.5l0.5-0.5 0-1.5-0.5-0.5-1 0-0.5 0.5 0.5 1 0.5 1zM142 105l1.5-1 0.5-1-1-1.5 0-2-0.5-0.5-1-0.5-1 1.5-0.5 0-0.5-2.5 1.5-1 0.5-0.5-1-0.5-1.5 0-0.5-0.5 0-1.5-0.5 0-0.5 1 0.5 3.5-0.5 2 0 1.5 1.5 1.5 1.5 0.5 0.5 1.5zM82 139l1-2.5 0-0.5-1 0-1 2 0 1z"],
 "れ": ["0 0 200 200","M158 138l-1.5-0.5-1.5-0.5-3-0.5-2.5-1-4.5-2.5-5-3-6.5-7-0.5-1.5-1.5-2-1-1.5-2.5-4-2.5-5-0.5-2-0.5-1-0.5-3-1-2 0-5.5-1-2.5 1-3 0-7 1-1.5 0.5-3 1-1.5-0.5-1.5-45 0-3 1-8.5 0-3 1-6.5 0.5-2.5 1-8 0-2 1-3 0-2-1-3-0.5-2-1-3-3.5-0.5-3 1-2-0.5-1.5 0-0.5 1-1.5 1 0 3.5 1 1.5 0 1.5-1 6 0 3.5 0 2.5 1 4.5 0 3-1 19.5 0 4.5-1 29-0.5 3.5-1 10.5 0 2-1 1.5 0.5 5 3.5 3.5 2 2.5 2.5 0.5 4 0.5 2-0.5 2.5 0 22 1 2.5 0 2.5 2.5 5.5 2.5 3 1 2 6.5 6.5 10 5 1.5 0.5 5.5 0.5 2 1.5-0.5 0.5-3.5 0-2 1-3 1-3.5-0.5-2 0 0 0.5 2 2 2 0.5 0.5 1-1 0-3.5 0zM100.5 128.5l-4.5-1-2.5-1.5-4.5-4-0.5-1.5-2-2-1-3 0-2.5 2-4.5 0-17-1-2.5 0-3 1.5-2.5 4.5-1.5 4-2 4 2 2 0 1.5 1 2.5 0.5 2 1 2.5 2.5 1 2.5 0 5-1 3-3.5 3.5-0.5 0.5 2.5 2 5 4.5 1 1.5 1 3.5 0 2-3.5 7-6 4.5zM61.5 127l-1.5-0.5-1.5-4-2-2-1-2.5 0-26.5-0.5-2.5 1.5-4 1.5-1.5 5.5-0.5 3-1 3 0 7 3.5 5.5 6 1.5 2.5 0 5-1.5 3-2.5 2-3 2-1.5 1.5-2.5 1-4 0.5-2-2-1 0.5 0 11.5-3 4.5-0.5 3zM100.5 97.5l3-3 0.5-1 0-2.5-2.5-2-3 1-0.5 1 1 2 0 4 0.5 0.5zM36.5 118l-4-0.5-4.5-2-2.5-2.5-2-4.5-0.5-1.5 0-5 2-4 1-2.5 4.5-4 4.5-1.5 1.5 0 2 1 2.5 0 2 1 2 0 2 2 1.5 0.5 2.5 2.5 0.5 1.5 1.5 2.5 1.5 3.5 0 1.5-2 2.5-5.5 6-4.5 2-4 0zM70.5 99.5l1.5-1 2-5-2.5-2-3-0.5-0.5 0.5-1 2.5-0.5 5 1 1zM38.5 108.5l2-1.5 2.5-3.5 0-2-1.5-1.5-3 0-2.5 1.5-2.5 2.5 0 2.5 0 1 3 1zM140.5 108.5l0.5-0.5 0-2-2-2-0.5-1.5-1.5-1 0 0.5 0.5 2-0.5 2 2 2.5zM100.5 117.5l3.5-2.5 1-1.5 0.5-2.5-1.5-2-1 0-1 0.5-2.5 3-1.5 2.5 0 1 0.5 1 1 0.5zM136 116l0.5-1-1.5-3.5-1-0.5-0.5 0.5 0 1 2 3.5zM145.5 123l0-1.5-1-0.5-1.5-1.5-0.5-0.5 0 1.5 1.5 0.5 0.5 1.5z"],
 "ろ": ["0 0 200 200","M46.5 82.5l-7.5 0-6.5-4-2-2.5-2-3-0.5-2 0.5-1 1-1 4.5-0.5 2-0.5 22-0.5 38.5 0 5.5-1 5 0 5 0.5 4.5-0.5 21 0 3.5-1 2 0.5 2.5 0.5 4 2 5 1.5 1 2 2 1 1 1 1.5 3.5 0 1-2 1.5-5 0-2.5-1-6 0-3-1.5-13 0-7 0-2.5-1-18 0-1-0.5 0.5-1.5-1.5-0.5-3 1.5-0.5-1-1 0 0 0.5 1 0.5-0.5 1.5-1 0.5-19.5 0-2.5 1.5-8.5 0-2.5 1-7 0-2 1-3 0.5-1.5 1zM98.5 72.5l3.5-1 2.5 1 4-1 4.5 0 2-0.5 0-0.5-1.5 0-14.5 0-2 1-3 0-1.5 0.5 0.5 0.5zM118.5 71.5l2-0.5 0.5-0.5-0.5 0-3 0-1 0.5zM155 134.5l-6.5 0-2.5-2-4-2-3-2.5-3-5-4 3.5-0.5 1.5-1.5 1.5-1.5 0.5-2.5 2.5-1.5 0.5-3.5-1-3-2.5-1.5-3-2-2-0.5-3-1-0.5-5 0-2.5 1-4.5 0.5-2.5 1-4.5 0-2.5-1.5-8.5-10.5 0-3-1-1.5-1-3.5 0.5-2 0.5-2.5 0-3 0-3 2-2 2.5 0 2-1 3.5 0 2.5-1.5 15.5 0 2.5-0.5 5 2.5 6.5 6 0.5 3 1 2 0 6.5-1.5 3.5 1 3.5-0.5 1.5-0.5 2.5-1 2 0.5 0.5 0.5 0.5 1-0.5 7.5-7 0.5-1.5-0.5-2.5 1.5-2.5 1-0.5 3.5 1.5 4 3.5 0.5 3 1 1 0.5 1.5 3.5 3.5 0.5 0 5-2 1-1.5 0.5-1.5 2.5-3.5 0-2.5 1-1.5 1.5-3.5 0-3-1.5-2.5 0.5-3.5 2-2.5 2-0.5 3.5 0 3 1.5 5 5 1.5 3 0 10.5-1 2-2 2.5-2 3.5-1.5 2.5-1.5 1.5-2 3-3 1.5-3.5 3-2 0.5zM48 127.5l-10-0.5-1.5-1-2-0.5-2.5-1.5-2-0.5-4-4-2.5-6.5 0-8.5 2.5-4 0.5-3 4-3.5 2-0.5 2 1 2 0.5 4.5 4 1 3 0.5 2.5-1.5 2.5 0 2.5-1 3.5 0.5 1 1 0.5 12 0 3-1.5 0.5-1 0-5 2.5-3.5-1-3 2-3 2.5 0 1 0 3.5 3 2 2.5 1.5 3.5 1 1.5 1 3.5-4 8-2.5 2.5-3.5 1.5-2.5 0-1.5 1-2.5 0.5-2 1-4 0zM102 115l2-0.5 6.5 0 1.5-0.5-0.5-3.5-1-3 0-3 0.5-1.5 0-0.5-10.5 0-2 1-3 0.5-0.5 2-1.5 3.5 0 3.5 0.5 0.5 2.5 0 2.5 1z"],
 "わ": ["0 0 200 200","M146.5 139l-3 0-1.5-1-3.5-0.5-8-4-2-3-2.5-2.5-3.5-8 0-12.5 2-2.5 2-3 5.5-6-1-2 0-7.5-0.5-2 0.5-3-1-2.5-0.5-5-0.5-0.5-2.5 0-3.5 0-1.5-1.5 0.5-1.5-1-0.5-1 0.5-1 1.5-1.5 0.5-12 0-1 0.5-0.5 0.5 0.5 1.5 1.5 2.5 0 7.5-0.5 1-2 4 0 2 0.5 0.5 4 2 3.5 2.5 1 1.5 3 3.5 0.5 1.5-0.5 8-2.5 4-3 3.5-1 1.5-5 3-2.5 0.5-1.5 1-6.5 0-1 0-4-2.5-1.5-0.5-2.5-2.5-1-2-2-2-2.5-5.5-0.5-3.5 1.5-4 1.5-3 6.5-6.5 2-0.5 2.5-1.5 0-2.5-1-3.5 0-9-1.5-1-9.5 0-3 1-7.5 0.5-1 0.5 1 1.5 0 5.5-0.5 2.5-1 2.5 0.5 5.5 1.5 2 2 0.5 3.5 1.5 2.5 2.5 0.5 2-0.5 1-0.5 0.5-2 0-2.5-1.5-4 0-1 1 0 15.5 1.5 3 0 2.5-1 3-0.5 2.5-1.5 3-2.5 2.5-1 0-1.5-1.5-2-1-1.5-1-3.5-4-1.5-1.5-0.5-1.5 0-2.5-1-2.5-0.5-13.5 0-1-1 0-3 0-1.5 1-2 0-0.5 0.5-0.5 18-3.5 3.5-0.5 2-1.5 1-1.5 0.5-1.5 0-3-3-1.5-2-1-5-0.5-5.5-1-2 0-3.5-1-2.5-0.5-3.5-1-1.5-1-3 3-3 2.5-0.5 7.5 0.5 1.5-1 2.5-1.5 2.5-0.5 3-1 3.5 0 0.5-0.5 0.5-1-0.5-15.5-1.5-0.5-6.5-0.5-4-2.5-2-4 0-3 1.5-1.5 1.5-0.5 54.5 0 6-1 18.5 0 3.5-1.5 29.5 0 2.5-1 1-0.5 1.5 0.5 2 2 7 3.5 1.5 1.5 2.5 4 0.5 1.5-0.5 12-1 4 0 7 1 2.5-1 3.5-1 0.5-2 0.5-3 1.5-5-2-8.5 0.5-2 1-3.5 0-3 2-2.5 1-2.5 2.5-1.5 3 0 4 1 2 0.5 3 2.5 2.5 10 0 2-1 2.5 0 2.5-1.5 2.5-2 2.5-2 1-2 4-3.5 1-0.5 1.5 1 1 0 3-2 1.5-0.5 1.5 1-1 1.5 0 3 2.5 4.5 0 1-2.5 4.5-5 4.5-2 1-2.5 2-1.5 0.5-2.5 2-3.5 0.5-2.5 1-5 0.5-1.5 1zM155 92.5l0.5-1 0-2.5-1-2-0.5-2 0-10.5-1.5-0.5-7.5 0-0.5 0.5 2 4.5 0 5-1 2.5 0 4.5 1 0.5 4 0 2 1zM46.5 101l0.5-0.5 0-1 0-1-1-0.5-0.5 0.5-0.5 1.5 0.5 0.5zM95 115.5l1-1 3-0.5 3.5-3.5 1.5-3 0-1-1.5-3-1-1.5-1.5-0.5-2.5 0.5-3 1.5-2.5 3-1 5 2.5 3.5 0.5 0.5z"],
 "ゐ": ["0 0 200 200","M169 141.5l-1.5-0.5-3-3.5-0.5-1.5-1-1-4.5-2.5-1.5-2-0.5-1.5 0-6 1-2.5 0.5-3 1-2.5 0-6-1-1.5-0.5-2.5-1-2 0-2-2.5-4 0-2-3-4-2.5-3-5.5-2.5-2.5 1-0.5 0.5 0 5-1 1.5-0.5 2-1 2 0 5.5-1.5 2.5 0 5.5-1 2-0.5 2.5-1 1.5 0 3-1 2-0.5 2.5-1 1.5 0 2-2 2-3 0.5-1 2-0.5 0-1.5-1.5 0-2.5-1-1.5-1-4 0.5-1.5 0.5-4.5 1-2 0-10.5-1-3.5-0.5-6-1-2.5 0-6.5-1-0.5-5.5-0.5-2 1.5-7 0-2 1-4.5 0.5-3 1-5 0-2.5 1-6.5 0.5-3 1-7 0-1 1-0.5 4.5-1 2 0.5 1 1.5 0.5 4.5-2.5 3-0.5 2-1 4 0 6 3 2.5 2.5 0.5 1 0 4.5-3.5 7-0.5 4-1 2.5 0 2 1.5 1.5 2 0.5 2.5-1 3-0.5 2-1 1 0 1.5 0.5 1 1.5-1 1.5-6 6.5-1 0.5-3.5 0.5-5-1-2-1.5-5-5-0.5-4-1-2 0-3.5 0-1 1-1.5 0-4 1.5-2.5 0-1-0.5-0.5-4.5 2-2.5 0.5-4 2 0 9.5-1 2.5-0.5 9.5-3 5.5-1 0.5-0.5-0.5-1.5-1-1-2-2.5-0.5-2-2 0-4.5-1-1.5-0.5-1.5 0-3.5 1.5-2.5 0-5-0.5-1-1 0-6.5 0-2.5 1-5.5 0-1.5 1-5 2-7 6.5-1 0.5-0.5-1 0-9-1.5-3 0-4 2-3 5-5 2-1 2.5-2 5-2 1-1-0.5-1-3.5 0-4-4 0-1.5 1-1.5 3-1.5 5-3 3-0.5 2.5-1 6 0 1-0.5 0-5.5-0.5-1-2.5 1-5 4.5-2.5 1.5-1-0.5-1-1.5-0.5-4 2-4.5 4-3.5 2.5-0.5 3-1.5 2-4 0.5-0.5 3 0 2 2 2 1 3.5 3.5 2 3 2 2.5 0.5 6.5 0.5 1 2.5 0 3.5 1 4-1.5 11.5 0 3-1 9.5 0 3.5-1.5 7 0 2.5-1 4.5-0.5 2.5-1.5 3.5 0.5 2 1 2.5 0.5 2.5 1 3.5 0 1.5 1.5 2.5 0 1.5 1 2.5 0.5 3 1.5 3.5 2.5 7.5 7 1.5 1 1 1.5 4.5 5 0.5 2.5 2 2.5 0.5 1.5 2 2.5 0.5 2.5 1 1.5 0.5 12.5 0.5 2.5-0.5 2-0.5 6-1.5 3-2 2-1.5 4.5zM49.5 106.5l4.5-1 1.5-1.5 0.5-1 0-3-0.5-1.5-1.5-0.5-3.5 2.5-1.5 0.5-2.5 2-2 0.5-2 2.5 0 0.5 0.5 0.5z"],
 "ゑ": ["0 0 200 200","M124.5 139l-8 0-4.5-2.5-2.5-0.5-2-1.5-2.5-3-0.5-2.5-1-1.5-0.5-1.5 2-3 3-1.5 5.5 3 5 4.5 1 0 2-1 3-0.5 4-4 0-1 0-1-2-1-4-0.5-2.5-1-4-0.5-1.5-1-2.5 0-1.5-1-2-0.5-2.5-1.5-4-4.5 0-5.5 0-1.5 2-2.5 2.5-2 0-0.5-1-0.5-1.5 1-5 1.5-6-1.5-3-3-2-4.5-3-3.5-1-2-2-2-1-2-3.5-3.5-1 0-0.5 1.5-1 1-2.5 1-4.5 4.5-3 1-7 4-0.5 0.5 0 2-0.5 1-3 1.5-3.5 0-2.5 1.5-1-1-0.5-2.5-0.5-1-2 0-2-1-2 0-2-1.5-3 0-3-1.5-3.5-4-1-2-2-2.5-1.5-3 0-3 3.5-4 3-0.5 2-1 4-0.5 2-1 3.5 0 2-1.5 4.5 0 3.5-1 11-0.5 2.5-1 3.5 0 3-1.5 19 0 2-0.5 1.5 0.5 2.5-1 6.5-0.5 4-1 1.5 0 2 1 2 0.5 2 1 3.5 0 2.5 1.5 11 0 3.5 1.5 14.5 0 4 1 12 0 7 3 3 3.5-1 2 0 2-1 4-2.5 2-2 0.5-2 2-3.5 2-3.5 3.5-1.5 0.5-3 2-1 0 0-0.5 1.5-2.5-0.5-0.5-0.5 0-3.5 2-2.5 0.5-2 2-1 0-5-2.5-4-2.5-5.5-4-6.5-6-1 0.5-3 3-1 2.5-8.5 8.5 0 0.5 1 0.5 3-0.5 2 0.5 6 0 2.5 1 2.5 0.5 3.5 1.5 6.5 3.5 4.5 5 0 1.5-1 1.5 0 2-1.5 1-2.5-1-4 0.5-3.5-3-6-3-7 0-1 0.5-1 1 0 0.5 2.5 1.5 2.5 0.5 5.5 2 4 0.5 2 1 2.5 0.5 4 2.5 3.5 3.5 0 5-1.5 1.5-0.5 2-1.5 2.5-2.5 3-11 5.5zM98.5 85l6-6.5 1-0.5-0.5-0.5-7-1-7.5 1 0.5 1 5.5 6 1 0.5zM148 86.5l2-2 2.5-4 0.5-1-0.5-0.5-1-0.5-11 0-3.5-1.5-1 0.5 0.5 1.5 6 5.5 3.5 2zM49.5 86l1-1 4-0.5 2.5-4.5-13.5 0 0 0.5 1 1.5 3.5 3.5zM76 140.5l-7.5 0-3.5-1.5-1.5-1-2.5-1-4.5-4-3-4-1.5-3.5 0-11.5 1.5-4.5 4-4.5 4.5-3.5 3.5-1.5 5.5-1.5 8.5 0 5.5 3 1.5 2 3 3.5 1.5 3 0 1-1 1.5-1 1-6 0-2.5-1.5-2.5-3-1-0.5-3 2-2.5 0.5-3.5 3.5-2 0.5-1.5 3 0 3.5 1 2 3 1.5 2 0.5 1.5 1 1.5 0 5-1.5 4-2 1.5-0.5 4.5-2.5 4.5 0 2 1.5 0.5 1-0.5 2.5-2 2.5-2 4.5-4 4-2 0.5-3 2-3.5 0.5z"],
 "を": ["0 0 200 200","M51 152.5l-8 0-5.5-4.5-2-3.5-0.5-2-3-3-0.5-11 0.5-1.5 3.5-5 5.5-5.5 4-2.5 5.5-5.5 1.5-2 0-1.5-1-0.5-2.5 0-3.5 3-2 0.5-5 3-7 0-2 0-1.5-2-2.5-4.5 0-4.5 3-3.5 1.5-2 6.5-5.5 2.5-1 4-4 2.5-1 2-2 1.5-3 0-1-1.5-1-2-1-2 0.5-5 3-1.5 0-1-0.5-0.5-1.5 0.5-4 3.5-4 2.5-1 4.5-3 1 0.5 1.5 1 3 0.5 2 1 2 1 3.5 3 2 5-0.5 2-1 4-2 2.5-2 2-7 4.5-3.5 2-2.5 1-5 5 0.5 1 0.5 0 2.5 0 3.5-3 2-0.5 1.5-1.5 2-0.5 2-1 2.5-0.5 3 0.5 3 1.5 1 1 1.5 3 0 5-1.5 2.5-0.5 2-13 13-3.5 5-2 4 0 3.5 0 1.5 2 2 2.5 1 5-1 11.5-11.5 1.5-3 2.5-3 2.5-5.5 1-1.5 0.5-4.5 1.5-3 0.5-8.5-0.5-8.5-1.5-1.5-2.5-1.5-1-2 0-3 2-2.5 6-3.5 17.5-0.5 3.5-1.5 9.5 0 3-1.5 8.5-0.5 3-1.5 5 0 1-1 2-2.5 1-2.5 3-3 2.5-4 5-5 3-2 2.5-1 2.5-1 4.5 0 2 1 2 0.5 1.5 1.5 3.5 0.5 2 2 2 2 2 5 0 3.5-1.5 2-1 2.5-5 5-2 0.5-1.5 1.5-2 0.5-2 1-3.5 0.5-2 1.5-4.5 0-1.5 1.5-2 0.5-0.5 1 0 2.5 1.5 3.5 2 2 2 2 2 0.5 1.5 1.5 5.5 0.5 4 1.5 3-0.5 3-1 1.5 0 1 0.5 0 2.5-0.5 2-2 1.5-2 1-2.5 2.5-2 0.5-1 0.5 0.5 2 2.5 2 0.5 2.5-1.5 2.5-1 2-2.5 2.5-0.5 2-1.5 2 0 3-1.5 2.5 0 4 0.5 1 1.5 2.5 2 1 3 0.5 4-0.5 1.5-1 2-1 1.5-1.5 1-2.5 3-3.5 1.5-3 0.5-2 3.5-3.5 1-0.5 2 1.5 0 17.5-1 1-0.5 2-3 2.5-1 2.5-3.5 2-2 0.5-2.5 1.5-4 0.5-2.5-0.5-5.5 0-5-2.5-6.5-6.5-1-2.5-1.5-2 0.5-9 1-2.5 0.5-3.5 1.5-1.5 2-5.5 4-5 2.5-1.5 0-2-1-0.5-6-0.5-7.5-3.5-9.5-9-1.5-3.5-0.5-4-1 0-2-0.5-5 2-9 0-3.5 1.5-10 0-2.5 1.5-3.5 1-0.5 1-0.5 9-1 2-0.5 3.5-1.5 2-0.5 2.5-1 2.5-0.5 3-5 9-3 3-2.5 4.5-3 2.5-0.5 2.5-2.5 3-3 4-6.5 7zM145.5 67.5l1.5-1 2.5-0.5 2-1.5 2-0.5 2-2 0-1.5-1.5-1-2 0-4.5 2.5-3.5 4 0 1.5zM101.5 151l-5-0.5-5.5-3-1.5-0.5-2-1.5-2-2-1-2.5-2.5-4-0.5-2.5 0.5-3 1.5-3 2-1.5 6-3.5 2-0.5 5 0 1-0.5 0.5-0.5-1-2 0-5 0.5-1.5 1-1.5 0.5-3.5 1-1.5 1-2.5 4.5-5 4.5-2.5 6.5 0.5 2 1 2.5 1 8 8 1 1.5 0 2.5-1.5 1-2.5 0.5-2 1.5-1.5 0-1.5-0.5-5-5.5-1 0-5 3-1 2.5-1.5 1.5 0 1 0 5.5 1.5 2 0.5 2 4.5 4 1.5 0.5 2.5-0.5 6-4 6-6 1-0.5 1.5 0.5 2 2 0.5 2 0 1.5-6.5 7-0.5 3.5-2.5 4-2 1-1.5 1-1.5 0-2.5 0-3-1.5-2 0-6.5 6.5-5.5 3.5zM101.5 138l2-1.5 0.5-1-0.5-1.5-2-2-1 0-3.5 0-1.5 0.5-1 1-0.5 3 0 1 1 0.5 3.5 0.5z"],
 "ん": ["0 0 200 200","M85 147l-2-0.5-1.5-1.5-0.5-1.5-1.5-2 0-4-1-2-1-2.5-3 1-2 1-5 0-3 1-4-1-4.5-4.5-0.5-1 0-4.5 1-1.5 5.5-6.5 3 0 0.5-1-0.5-0.5-2.5 0.5-1 1-3.5 0-2.5-2-1-2 0-1 2-2 2.5-0.5 2-1.5 1 0 8 0 3 2 1.5 1.5 2 2 0.5 1.5 0 3.5-0.5 1.5-5 4.5-6 0.5-0.5 1 0.5 1 1 0.5 4.5 0 2 1 3 0.5 1.5 1 1-0.5 1-1.5 0-43.5-0.5-1.5-4.5-1.5-1.5 0-1.5 1-2 0.5-3-1.5-7.5 0-2.5-1-5.5 5-2.5 0.5-3 2-4 4 0 0.5 0.5 0.5 10 0 3 1.5 2.5 3.5 0 5.5-2 4-2.5 2.5-0.5 2-6.5 5-2 2.5-2.5 5.5 1 2 0 2.5 1 1.5 2 5 2 1.5 4 0.5 1 0.5 0.5 1-0.5 2.5-1 1.5-2 3-1.5 0.5-6.5-3-5-5-3.5-7.5-1-1.5-0.5-1.5 0.5-9 1-1.5 0.5-2 2.5-2.5 0-1.5-0.5-0.5-5-2-4.5-5-0.5-3-1-2.5 0-3 1.5-5.5 7.5-7.5 1.5-1.5 2-1 5.5-3.5 2-1 2-1.5 0-4-1-1-2.5 0-5.5 3.5-1-0.5-1-1-1-1.5 0.5-2 3.5-5.5 4-3.5 4-2 1 0.5 3 2.5 2 0.5 6 6.5 1.5 4-2 6 0 1 1.5 0 11.5 0 3-1.5 5.5 0 1-0.5 0.5-1 0-6.5 1.5-3 0.5-6 4.5-5 2.5-2 1 0.5 2.5 1 13.5 0 1.5 0 2.5-1 3-0.5 4 2 2 2 0 2.5-1.5 2-2 1 0 0.5 2 1 3 3.5 0 1.5-1.5 2.5 0.5 0.5 0.5 0.5 17.5 0 0.5-1-1-2.5 0-3 1.5-3 0-3 1-0.5 1 0 2 1 1.5 0.5 4.5 3 2 1.5 1 2.5 1 4 3 1 3.5 1.5 3 3 0.5 1 0 1.5-1.5 2.5 0.5 1.5 3 3 5 2.5 1.5 1.5 1.5 2.5 2 3.5 0 16-1.5 3-0.5 7.5-2.5 5.5 0 6.5-2 4.5-1.5 1-2 1-0.5 2-1 0-5-4.5-1.5-4.5 0-1.5 1.5-2.5 0-4 1-3 0.5-6 1.5-3.5-0.5-16.5-2-3-4-3.5-0.5-0.5-0.5 0.5 0 4-1.5 5.5 0 2 0.5 2-0.5 2 0 11-1.5 4 0 9.5-2.5 5-0.5 3-5 4.5-1.5 0.5-1-0.5-0.5-1.5-1-1.5 0-3-1.5-3.5 0-7 1-3 0-2 0.5-2 0-3-1-2.5 1-2 0-5.5-0.5-1.5-0.5-2 0.5-2 0.5-4-1-2.5-0.5-9-1-1-1.5-0.5-18.5 0-4 1-12 0.5-1.5 0.5-0.5 7-1 2-0.5 3-1 1.5-0.5 5.5-1 2-0.5 4.5-1 3-0.5 11-2.5 4-0.5 3.5-1 2.5-0.5 3-2 1.5-0.5 1-0.5 4.5zM110 73.5l0-0.5-1-0.5-4 0-1 0.5 0.5 0.5 0.5 0zM43 104.5l1.5-3-1-1.5-3-0.5-2.5 0-1 0.5-0.5 1.5 0.5 1.5 3 2z"]
};
/* Noto Sans Siddham, Runic, Ogham and Noto Serif Hebrew — static glyph outlines.
   SIL Open Font License 1.1, see docs/work_1212/Noto-LICENSE.txt.
   Complete syllables are shaped together to preserve conjuncts and vowel marks. */
const letterOutlines={
 "𑖀": [
  "-52 -707 845 845",
  "M111 -638Q111 -652 123 -659Q144 -646 168 -637Q186 -666 221 -666Q245 -666 266 -656Q287 -645 315 -645Q361 -645 394 -683L484 -619L304 -411Q369 -404 435 -368Q501 -331 558 -274V-586Q558 -622 566 -642Q573 -663 589 -680L679 -616Q661 -596 654 -576Q648 -557 648 -525V-62Q648 -8 622 9L710 88L687 114L580 18Q559 16 540 6Q521 -4 496 -27Q474 -47 465 -62Q456 -78 456 -88Q456 -107 475 -107Q483 -107 492 -104Q501 -100 511 -91L541 -64Q550 -68 554 -78Q558 -87 558 -107V-232Q522 -265 476 -286Q431 -307 383 -313Q410 -288 424 -258Q439 -227 439 -189Q439 -138 415 -95Q391 -52 348 -26Q306 0 249 0Q214 0 181 -12Q148 -25 111 -54Q67 -89 48 -126Q30 -164 30 -197Q30 -251 75 -290L165 -226Q142 -202 132 -180Q123 -159 123 -137Q123 -76 189 -76Q237 -76 273 -102Q309 -129 329 -169Q349 -209 349 -248Q349 -289 331 -310Q313 -331 286 -331Q249 -331 216 -299L126 -363L251 -507Q192 -546 162 -570Q132 -595 122 -610Q111 -626 111 -638Z"
 ],
 "𑖪𑖽": [
  "-223 -925 1065 1065",
  "M424 110Q350 59 322 20Q295 -20 295 -58Q230 -92 172 -131Q113 -170 76 -216Q40 -262 40 -318Q40 -356 74 -387Q107 -418 160 -448Q214 -478 274 -514Q220 -550 192 -573Q165 -596 155 -611Q145 -626 145 -638Q145 -652 157 -659Q178 -646 202 -637Q220 -666 255 -666Q284 -666 308 -656Q333 -645 367 -645Q400 -645 432 -654Q465 -664 490 -683L580 -620Q539 -573 488 -536Q437 -498 385 -465V-50Q385 -3 399 26Q413 56 447 84ZM130 -257Q130 -219 168 -185Q207 -151 295 -100V-412Q249 -385 212 -360Q174 -335 152 -310Q130 -284 130 -257ZM333 -759 242 -821 336 -895 426 -832Z"
 ],
 "𑖮𑖿𑖨𑖱𑖾": [
  "-31 -908 1171 1171",
  "M666 -86Q625 -111 593 -132Q561 -152 544 -176Q526 -200 526 -233Q526 -259 538 -275Q549 -291 549 -307Q549 -327 532 -341Q514 -355 482 -355Q427 -355 398 -309Q370 -263 370 -178V-129Q370 -116 360 -116Q349 -116 330 -124Q310 -132 295 -143Q280 -154 280 -163V-241Q214 -285 143 -322Q72 -359 20 -377V-403Q82 -428 138 -455Q193 -482 246 -514Q192 -550 164 -573Q137 -596 127 -611Q117 -626 117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q527 -590 482 -555Q437 -520 384 -485Q331 -450 276 -418Q220 -387 168 -363Q199 -345 228 -326Q258 -306 283 -287Q292 -349 328 -386Q365 -422 422 -422Q457 -422 494 -408Q531 -395 563 -372Q595 -348 615 -318Q635 -288 635 -256Q635 -231 625 -215Q615 -199 615 -180Q615 -163 630 -148Q645 -134 682 -112ZM370 -129V80L346 91L2 -74L18 -106L280 19V-163Q280 -176 290 -176Q302 -176 321 -168Q340 -160 355 -149Q370 -138 370 -129ZM840 142Q805 110 782 82Q758 54 744 22Q730 -10 724 -53Q718 -96 718 -158V-551Q718 -601 700 -636Q683 -671 656 -690Q630 -709 601 -709Q576 -709 562 -696Q548 -684 548 -665Q548 -638 572 -620L489 -647Q474 -661 468 -674Q462 -687 462 -703Q462 -738 486 -762Q509 -787 560 -787Q595 -787 630 -768Q665 -748 709 -704Q753 -661 776 -623Q800 -585 809 -545Q818 -505 818 -455V-120Q818 -39 822 6Q827 52 837 76Q847 101 863 119ZM1014 -403 923 -465 1017 -539 1107 -476ZM1014 -83 923 -145 1017 -219 1107 -156Z"
 ],
 "𑖭": [
  "-72 -707 837 837",
  "M373 -20Q319 -57 280 -88Q241 -119 220 -156Q200 -192 200 -245Q200 -268 207 -289Q203 -289 199 -289Q148 -289 104 -315Q59 -341 10 -392L36 -415Q71 -382 94 -368Q118 -355 144 -355Q187 -355 220 -393Q254 -431 285 -495Q214 -540 178 -568Q143 -596 130 -613Q118 -630 118 -643Q118 -657 130 -664Q151 -651 175 -642Q193 -671 228 -671Q249 -671 268 -663Q286 -655 311 -655Q349 -655 379 -683L469 -620Q426 -538 393 -480Q360 -423 333 -385Q343 -386 354 -386Q400 -386 447 -366Q494 -347 532 -313V-586Q532 -622 540 -642Q547 -663 563 -680L653 -617Q635 -597 628 -578Q622 -558 622 -526V-122Q622 -56 628 -18Q634 19 648 41Q661 63 684 81L661 107Q612 73 584 43Q555 13 544 -27Q532 -67 532 -130V-257Q501 -283 471 -297Q441 -311 408 -311Q355 -311 324 -280Q294 -249 294 -197Q294 -157 315 -124Q336 -91 396 -46Z"
 ],
 "𑖎": [
  "-36 -706 806 806",
  "M148 -638Q148 -652 160 -659Q181 -646 205 -637Q223 -666 258 -666Q288 -666 314 -656Q340 -645 376 -645Q409 -645 442 -654Q474 -664 499 -683L589 -620Q572 -598 541 -581Q510 -564 478 -550Q445 -535 422 -518Q400 -500 400 -476V-447Q444 -443 481 -428Q518 -412 559 -384Q600 -355 621 -327Q642 -299 650 -268Q657 -237 657 -199Q657 -163 654 -123Q651 -83 651 -54Q651 -25 662 0Q674 25 703 51L680 77Q635 44 609 18Q583 -9 572 -38Q561 -66 561 -102Q561 -131 564 -168Q567 -204 567 -241Q567 -310 538 -344Q508 -379 443 -379Q421 -379 400 -376V14L375 21Q312 -14 245 -43Q178 -72 118 -91L30 -133Q71 -275 144 -350Q218 -425 310 -442V-492Q242 -537 207 -564Q172 -591 160 -608Q148 -625 148 -638ZM129 -127Q171 -119 220 -106Q268 -92 310 -78V-350Q251 -322 204 -266Q156 -211 129 -127Z"
 ],
 "𑖝𑖿𑖨𑖯𑖾": [
  "-28 -854 989 989",
  "M368 -256Q368 -243 358 -243Q347 -243 328 -251Q308 -259 293 -270Q278 -281 278 -290V-395Q235 -367 192 -344Q149 -321 110 -305L20 -368Q86 -400 145 -434Q204 -467 261 -507Q203 -546 173 -570Q143 -595 132 -610Q122 -626 122 -638Q122 -652 134 -659Q155 -646 179 -637Q197 -666 232 -666Q262 -666 288 -656Q314 -645 350 -645Q383 -645 416 -654Q448 -664 473 -683L563 -620Q529 -583 478 -540Q427 -496 368 -455ZM368 -256V-47L344 -36L0 -201L16 -233L278 -108V-290Q278 -303 288 -303Q300 -303 319 -295Q338 -287 353 -276Q368 -265 368 -256ZM676 -299Q609 -347 564 -388Q519 -428 496 -467Q473 -506 473 -551Q473 -592 493 -622Q513 -651 555 -680L646 -616Q607 -591 586 -564Q564 -536 564 -500Q564 -461 594 -422Q624 -382 699 -325ZM840 -403 749 -465 843 -539 933 -476ZM840 -83 749 -145 843 -219 933 -156Z"
 ],
 "𑖦𑖽": [
  "-177 -924 1018 1018",
  "M608 65Q559 31 530 0Q502 -30 490 -64Q479 -99 479 -145V-171Q432 -203 379 -227Q326 -251 273 -263Q249 -247 220 -238Q191 -228 160 -228Q131 -228 102 -246Q72 -263 52 -286Q33 -310 33 -329Q33 -346 53 -354Q73 -361 117 -361Q160 -361 206 -351Q236 -368 252 -390Q267 -412 267 -434Q267 -456 250 -474Q234 -492 210 -508Q186 -525 162 -542Q137 -558 120 -578Q104 -597 104 -621Q104 -643 118 -657Q132 -671 156 -671Q181 -671 202 -663Q224 -655 254 -655Q301 -655 337 -683L427 -620Q418 -605 398 -590Q379 -574 358 -558Q337 -542 322 -526Q307 -511 307 -496Q307 -481 320 -464Q332 -446 344 -426Q357 -406 357 -382Q357 -348 327 -310Q368 -292 406 -268Q445 -244 479 -217V-586Q479 -622 486 -642Q494 -663 510 -680L600 -617Q582 -597 576 -578Q569 -558 569 -526V-137Q569 -85 575 -53Q581 -21 594 0Q608 20 631 39ZM317 -759 226 -821 320 -895 410 -832Z"
 ],
 "𑖀𑖽": [
  "-165 -925 1070 1070",
  "M111 -638Q111 -652 123 -659Q144 -646 168 -637Q186 -666 221 -666Q245 -666 266 -656Q287 -645 315 -645Q361 -645 394 -683L484 -619L304 -411Q369 -404 435 -368Q501 -331 558 -274V-586Q558 -622 566 -642Q573 -663 589 -680L679 -616Q661 -596 654 -576Q648 -557 648 -525V-62Q648 -8 622 9L710 88L687 114L580 18Q559 16 540 6Q521 -4 496 -27Q474 -47 465 -62Q456 -78 456 -88Q456 -107 475 -107Q483 -107 492 -104Q501 -100 511 -91L541 -64Q550 -68 554 -78Q558 -87 558 -107V-232Q522 -265 476 -286Q431 -307 383 -313Q410 -288 424 -258Q439 -227 439 -189Q439 -138 415 -95Q391 -52 348 -26Q306 0 249 0Q214 0 181 -12Q148 -25 111 -54Q67 -89 48 -126Q30 -164 30 -197Q30 -251 75 -290L165 -226Q142 -202 132 -180Q123 -159 123 -137Q123 -76 189 -76Q237 -76 273 -102Q309 -129 329 -169Q349 -209 349 -248Q349 -289 331 -310Q313 -331 286 -331Q249 -331 216 -299L126 -363L251 -507Q192 -546 162 -570Q132 -595 122 -610Q111 -626 111 -638ZM352 -759 261 -821 355 -895 445 -832Z"
 ],
 "𑖭𑖾": [
  "-18 -780 984 984",
  "M373 -20Q319 -57 280 -88Q241 -119 220 -156Q200 -192 200 -245Q200 -268 207 -289Q203 -289 199 -289Q148 -289 104 -315Q59 -341 10 -392L36 -415Q71 -382 94 -368Q118 -355 144 -355Q187 -355 220 -393Q254 -431 285 -495Q214 -540 178 -568Q143 -596 130 -613Q118 -630 118 -643Q118 -657 130 -664Q151 -651 175 -642Q193 -671 228 -671Q249 -671 268 -663Q286 -655 311 -655Q349 -655 379 -683L469 -620Q426 -538 393 -480Q360 -423 333 -385Q343 -386 354 -386Q400 -386 447 -366Q494 -347 532 -313V-586Q532 -622 540 -642Q547 -663 563 -680L653 -617Q635 -597 628 -578Q622 -558 622 -526V-122Q622 -56 628 -18Q634 19 648 41Q661 63 684 81L661 107Q612 73 584 43Q555 13 544 -27Q532 -67 532 -130V-257Q501 -283 471 -297Q441 -311 408 -311Q355 -311 324 -280Q294 -249 294 -197Q294 -157 315 -124Q336 -91 396 -46ZM845 -403 754 -465 848 -539 938 -476ZM845 -83 754 -145 848 -219 938 -156Z"
 ],
 "𑖮𑖯𑖽": [
  "-158 -925 1058 1058",
  "M117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q526 -584 480 -542Q434 -501 380 -459Q325 -417 268 -380Q211 -342 158 -313Q191 -284 224 -252Q256 -221 282 -192Q292 -278 334 -328Q377 -379 444 -379Q479 -379 516 -364Q552 -350 584 -325Q616 -300 636 -268Q655 -236 655 -202Q655 -175 646 -152Q637 -130 625 -110Q613 -89 604 -66Q595 -44 595 -17Q595 6 611 26Q627 45 665 77L642 103Q623 87 602 70Q580 52 565 39Q533 10 519 -16Q505 -41 505 -70Q505 -100 514 -124Q524 -147 537 -168Q550 -188 560 -208Q569 -229 569 -253Q569 -278 552 -295Q535 -312 504 -312Q438 -312 404 -250Q370 -188 370 -75V-31L356 -25L280 -79V-138Q236 -179 189 -216Q142 -254 98 -284Q55 -314 20 -331V-357Q84 -391 142 -428Q199 -464 255 -508Q197 -546 168 -570Q138 -595 128 -610Q117 -626 117 -638ZM323 -759 232 -821 326 -895 416 -832ZM698 -299Q631 -347 586 -388Q541 -428 518 -467Q495 -506 495 -551Q495 -592 515 -622Q535 -651 577 -680L668 -616Q629 -591 608 -564Q586 -536 586 -500Q586 -461 616 -422Q646 -382 721 -325Z"
 ],
 "𑖮": [
  "-74 -707 833 833",
  "M117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q526 -584 480 -542Q434 -501 380 -459Q325 -417 268 -380Q211 -342 158 -313Q191 -284 224 -252Q256 -221 282 -192Q292 -278 334 -328Q377 -379 444 -379Q479 -379 516 -364Q552 -350 584 -325Q616 -300 636 -268Q655 -236 655 -202Q655 -175 646 -152Q637 -130 625 -110Q613 -89 604 -66Q595 -44 595 -17Q595 6 611 26Q627 45 665 77L642 103Q623 87 602 70Q580 52 565 39Q533 10 519 -16Q505 -41 505 -70Q505 -100 514 -124Q524 -147 537 -168Q550 -188 560 -208Q569 -229 569 -253Q569 -278 552 -295Q535 -312 504 -312Q438 -312 404 -250Q370 -188 370 -75V-31L356 -25L280 -79V-138Q236 -179 189 -216Q142 -254 98 -284Q55 -314 20 -331V-357Q84 -391 142 -428Q199 -464 255 -508Q197 -546 168 -570Q138 -595 128 -610Q117 -626 117 -638Z"
 ],
 "𑖥𑖹": [
  "-169 -893 1021 1021",
  "M108 -737Q154 -737 186 -712Q217 -688 256 -644Q262 -638 262 -633Q262 -617 247 -617Q244 -617 239 -620Q214 -646 194 -658Q175 -669 157 -669Q136 -669 126 -656Q115 -643 115 -621Q115 -602 125 -583Q135 -564 154 -550L141 -529Q83 -549 52 -580Q20 -611 20 -655Q20 -693 42 -715Q65 -737 108 -737ZM461 -113Q461 -155 472 -196Q484 -236 496 -274Q507 -311 507 -342Q507 -365 494 -378Q481 -391 458 -391Q424 -391 396 -334Q369 -278 347 -159L257 -222Q265 -268 274 -304Q284 -340 295 -366Q249 -372 207 -399Q165 -426 120 -475L146 -498Q181 -465 204 -452Q228 -438 254 -438Q324 -438 390 -494Q323 -538 289 -565Q255 -592 243 -608Q231 -625 231 -638Q231 -652 243 -659Q264 -646 288 -637Q306 -666 341 -666Q371 -666 397 -656Q423 -645 459 -645Q489 -645 519 -654Q549 -664 572 -683L662 -620Q618 -559 575 -512Q532 -464 488 -431Q533 -405 565 -364Q597 -324 597 -285Q597 -248 586 -210Q574 -172 562 -135Q551 -98 551 -62Q551 -43 558 -26Q566 -10 588 12Q611 35 655 73L632 99Q555 41 508 -8Q461 -58 461 -113ZM347 -626Q289 -685 269 -722Q249 -759 249 -789Q249 -826 270 -845Q290 -864 324 -864Q362 -864 389 -838Q416 -813 439 -766L419 -748Q390 -783 354 -783Q311 -783 311 -742Q311 -720 325 -696Q339 -672 364 -643Q369 -638 369 -633Q369 -621 356 -621Q352 -621 347 -626Z"
 ],
 "𑖧𑖲": [
  "-57 -707 854 854",
  "M317 -209Q261 -209 211 -224Q161 -240 122 -266Q84 -292 62 -324Q40 -357 40 -390Q40 -425 70 -442Q99 -458 152 -458Q172 -458 190 -456V-521Q133 -556 104 -578Q74 -601 64 -616Q53 -631 53 -643Q53 -657 65 -664Q86 -651 110 -642Q128 -671 163 -671Q184 -671 202 -663Q221 -655 246 -655Q284 -655 314 -683L404 -620Q389 -596 368 -579Q347 -562 327 -547Q307 -532 294 -516Q280 -501 280 -481V-381Q269 -383 256 -384Q243 -385 229 -385Q131 -385 131 -337Q131 -312 158 -297Q186 -282 251 -282Q304 -282 359 -296Q414 -309 466 -338V-586Q466 -622 474 -642Q481 -663 497 -680L587 -617Q569 -597 562 -578Q556 -558 556 -526V-172Q556 -159 546 -159Q535 -159 516 -167Q496 -175 481 -186Q466 -197 466 -206V-231Q388 -209 317 -209ZM556 -172V-158Q590 -143 624 -118Q657 -93 678 -61Q700 -29 700 7Q700 55 660 89Q620 123 544 123Q473 123 406 91Q338 59 267 -2Q196 -62 114 -147L136 -170Q222 -95 286 -50Q350 -4 402 16Q453 37 501 37Q555 37 582 16Q608 -6 608 -41Q608 -73 590 -89Q572 -105 548 -105Q524 -105 508 -90Q493 -75 493 -55Q493 -44 499 -33L486 -17Q446 -33 424 -54Q403 -75 403 -105Q403 -131 420 -150Q436 -170 466 -175V-206Q466 -219 476 -219Q488 -219 507 -211Q526 -203 541 -192Q556 -181 556 -172Z"
 ],
 "𑖥𑖾": [
  "-41 -706 829 829",
  "M351 -113Q351 -155 362 -196Q374 -236 386 -274Q397 -311 397 -342Q397 -365 384 -378Q371 -391 348 -391Q314 -391 286 -334Q259 -278 237 -159L147 -222Q155 -268 164 -304Q174 -340 185 -366Q139 -372 97 -399Q55 -426 10 -475L36 -498Q71 -465 94 -452Q118 -438 144 -438Q214 -438 280 -494Q213 -538 179 -565Q145 -592 133 -608Q121 -625 121 -638Q121 -652 133 -659Q154 -646 178 -637Q196 -666 231 -666Q261 -666 287 -656Q313 -645 349 -645Q379 -645 409 -654Q439 -664 462 -683L552 -620Q508 -559 465 -512Q422 -464 378 -431Q423 -405 455 -364Q487 -324 487 -285Q487 -248 476 -210Q464 -172 452 -135Q441 -98 441 -62Q441 -43 448 -26Q456 -10 478 12Q501 35 545 73L522 99Q445 41 398 -8Q351 -58 351 -113ZM643 -403 552 -465 646 -539 736 -476ZM643 -83 552 -145 646 -219 736 -156Z"
 ],
 "𑖮𑖳𑖽": [
  "-274 -928 1158 1158",
  "M666 -86Q625 -111 593 -132Q561 -152 544 -176Q526 -200 526 -233Q526 -259 538 -275Q549 -291 549 -307Q549 -327 532 -341Q514 -355 482 -355Q427 -355 398 -309Q370 -263 370 -178V-129Q370 -116 360 -116Q349 -116 330 -124Q310 -132 295 -143Q280 -154 280 -163V-241Q214 -285 143 -322Q72 -359 20 -377V-403Q82 -428 138 -455Q193 -482 246 -514Q192 -550 164 -573Q137 -596 127 -611Q117 -626 117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q527 -590 482 -555Q437 -520 384 -485Q331 -450 276 -418Q220 -387 168 -363Q199 -345 228 -326Q258 -306 283 -287Q292 -349 328 -386Q365 -422 422 -422Q457 -422 494 -408Q531 -395 563 -372Q595 -348 615 -318Q635 -288 635 -256Q635 -231 625 -215Q615 -199 615 -180Q615 -163 630 -148Q645 -134 682 -112ZM370 -129V-115Q408 -98 444 -70Q481 -41 499 -5Q554 -1 594 26Q635 52 658 96Q681 141 681 197L572 155Q572 109 556 80Q540 50 514 40Q514 45 514 50Q514 98 474 132Q434 166 358 166Q287 166 220 134Q152 102 81 42Q10 -19 -72 -104L-50 -127Q36 -52 100 -6Q164 39 216 60Q267 80 315 80Q369 80 396 58Q422 37 422 2Q422 -30 404 -46Q386 -62 362 -62Q338 -62 322 -47Q307 -32 307 -12Q307 -1 313 10L300 26Q260 10 238 -11Q217 -32 217 -62Q217 -88 234 -108Q250 -127 280 -132V-163Q280 -176 290 -176Q302 -176 321 -168Q340 -160 355 -149Q370 -138 370 -129ZM344 -759 253 -821 347 -895 437 -832Z"
 ],
 "𑖭𑖲": [
  "-44 -707 864 864",
  "M379 -200Q324 -227 285 -250Q246 -274 225 -302Q204 -331 204 -371V-373Q202 -373 199 -373Q148 -373 104 -399Q59 -425 10 -476L36 -499Q71 -466 94 -452Q118 -439 144 -439Q180 -439 210 -458Q239 -476 265 -507Q203 -548 172 -574Q140 -599 129 -615Q118 -631 118 -643Q118 -657 130 -664Q151 -651 175 -642Q193 -671 228 -671Q249 -671 268 -663Q286 -655 311 -655Q349 -655 379 -683L469 -620Q436 -573 408 -536Q381 -500 358 -473Q404 -469 450 -450Q495 -430 532 -399V-586Q532 -622 540 -642Q547 -663 563 -680L653 -617Q635 -597 628 -578Q622 -558 622 -526V-163Q622 -150 612 -150Q601 -150 582 -158Q562 -166 547 -177Q532 -188 532 -197V-346Q496 -371 461 -385Q426 -399 388 -399Q346 -399 322 -380Q298 -362 298 -331Q298 -304 319 -281Q340 -258 398 -227ZM622 -163V-149Q656 -134 690 -109Q723 -84 744 -52Q766 -20 766 16Q766 64 726 98Q686 132 610 132Q539 132 472 100Q404 68 333 8Q262 -53 180 -138L202 -161Q288 -86 352 -40Q416 5 468 26Q519 46 567 46Q621 46 648 24Q674 3 674 -32Q674 -64 656 -80Q638 -96 614 -96Q590 -96 574 -81Q559 -66 559 -46Q559 -35 565 -24L552 -8Q512 -24 490 -45Q469 -66 469 -96Q469 -122 486 -142Q502 -161 532 -166V-197Q532 -210 542 -210Q554 -210 573 -202Q592 -194 607 -183Q622 -172 622 -163Z"
 ],
 "𑖪𑖹": [
  "-171 -893 1032 1032",
  "M108 -737Q154 -737 186 -712Q217 -688 256 -644Q262 -638 262 -633Q262 -617 247 -617Q244 -617 239 -620Q214 -646 194 -658Q175 -669 157 -669Q136 -669 126 -656Q115 -643 115 -621Q115 -602 125 -583Q135 -564 154 -550L141 -529Q83 -549 52 -580Q20 -611 20 -655Q20 -693 42 -715Q65 -737 108 -737ZM514 110Q440 59 412 20Q385 -20 385 -58Q320 -92 262 -131Q203 -170 166 -216Q130 -262 130 -318Q130 -356 164 -387Q197 -418 250 -448Q304 -478 364 -514Q310 -550 282 -573Q255 -596 245 -611Q235 -626 235 -638Q235 -652 247 -659Q268 -646 292 -637Q310 -666 345 -666Q374 -666 398 -656Q423 -645 457 -645Q490 -645 522 -654Q555 -664 580 -683L670 -620Q629 -573 578 -536Q527 -498 475 -465V-50Q475 -3 489 26Q503 56 537 84ZM220 -257Q220 -219 258 -185Q297 -151 385 -100V-412Q339 -385 302 -360Q264 -335 242 -310Q220 -284 220 -257ZM345 -626Q287 -685 267 -722Q247 -759 247 -789Q247 -826 268 -845Q288 -864 322 -864Q360 -864 387 -838Q414 -813 437 -766L417 -748Q388 -783 352 -783Q309 -783 309 -742Q309 -720 323 -696Q337 -672 362 -643Q367 -638 367 -633Q367 -621 354 -621Q350 -621 345 -626Z"
 ],
 "𑖦": [
  "-64 -705 793 793",
  "M608 65Q559 31 530 0Q502 -30 490 -64Q479 -99 479 -145V-171Q432 -203 379 -227Q326 -251 273 -263Q249 -247 220 -238Q191 -228 160 -228Q131 -228 102 -246Q72 -263 52 -286Q33 -310 33 -329Q33 -346 53 -354Q73 -361 117 -361Q160 -361 206 -351Q236 -368 252 -390Q267 -412 267 -434Q267 -456 250 -474Q234 -492 210 -508Q186 -525 162 -542Q137 -558 120 -578Q104 -597 104 -621Q104 -643 118 -657Q132 -671 156 -671Q181 -671 202 -663Q224 -655 254 -655Q301 -655 337 -683L427 -620Q418 -605 398 -590Q379 -574 358 -558Q337 -542 322 -526Q307 -511 307 -496Q307 -481 320 -464Q332 -446 344 -426Q357 -406 357 -382Q357 -348 327 -310Q368 -292 406 -268Q445 -244 479 -217V-586Q479 -622 486 -642Q494 -663 510 -680L600 -617Q582 -597 576 -578Q569 -558 569 -526V-137Q569 -85 575 -53Q581 -21 594 0Q608 20 631 39Z"
 ],
 "𑖫𑖿𑖨𑖱": [
  "12 -823 1001 1001",
  "M213 -172 123 -235Q164 -265 185 -292Q206 -319 206 -344Q206 -360 199 -375Q166 -354 130 -339L40 -402Q104 -432 145 -463Q67 -518 67 -579Q67 -622 104 -656Q140 -690 210 -690Q267 -690 320 -666Q374 -643 414 -606Q454 -569 470 -528Q530 -566 588 -604Q645 -643 696 -680L774 -619V-606Q746 -586 713 -564Q680 -541 645 -517V-162Q645 -149 635 -149Q624 -149 604 -157Q585 -165 570 -176Q555 -187 555 -196V-460Q485 -417 425 -383L335 -446Q398 -486 398 -532Q398 -569 366 -592Q335 -614 275 -614Q217 -614 186 -592Q154 -571 154 -536Q154 -510 173 -487Q205 -519 220 -556L312 -499Q286 -446 236 -404Q269 -373 282 -346Q296 -319 296 -292Q296 -261 274 -232Q253 -202 213 -172ZM645 -162V47L621 58L277 -107L293 -139L555 -14V-196Q555 -209 565 -209Q577 -209 596 -201Q615 -193 630 -182Q645 -171 645 -162ZM939 -515V-120Q939 -39 944 6Q948 52 958 76Q968 101 984 119L961 142Q926 110 902 82Q879 54 865 22Q851 -10 845 -53Q839 -96 839 -158V-641Q839 -678 824 -694Q809 -709 792 -709Q771 -709 760 -696Q749 -684 749 -665Q749 -638 773 -620L690 -647Q675 -663 669 -678Q663 -694 663 -713Q663 -744 682 -766Q701 -787 741 -787Q778 -787 814 -764Q849 -742 877 -704Q905 -665 922 -616Q939 -568 939 -515Z"
 ],
 "𑖧𑖽": [
  "-199 -925 1057 1057",
  "M313 -129Q261 -129 212 -146Q163 -164 124 -194Q86 -224 63 -260Q40 -297 40 -335Q40 -378 70 -398Q101 -418 156 -418Q174 -418 190 -416V-514Q133 -552 104 -576Q74 -600 64 -616Q53 -631 53 -643Q53 -657 65 -664Q86 -651 110 -642Q128 -671 163 -671Q184 -671 202 -663Q221 -655 246 -655Q284 -655 314 -683L404 -620Q389 -596 368 -579Q347 -562 327 -547Q307 -532 294 -516Q280 -501 280 -481V-339Q270 -341 259 -342Q248 -343 237 -343Q131 -343 131 -276Q131 -243 158 -222Q186 -202 251 -202Q304 -202 359 -218Q414 -234 466 -267V-586Q466 -622 474 -642Q481 -663 497 -680L587 -617Q569 -597 562 -578Q556 -558 556 -526V-100Q556 -48 562 -16Q568 16 582 36Q595 57 618 76L595 102Q546 68 518 38Q489 7 478 -28Q466 -62 466 -108V-154Q428 -142 389 -136Q350 -129 313 -129ZM326 -759 235 -821 329 -895 419 -832Z"
 ],
 "ᚠ": [
  "3 -735 757 757",
  "M97 0V-714H187V-520Q237 -520 274 -546Q310 -572 330 -614Q350 -656 350 -704V-714H445V-703Q445 -648 424 -600Q404 -553 368 -517Q332 -481 286 -460Q239 -440 187 -440V-329Q267 -329 336 -355Q406 -381 458 -430Q511 -479 541 -548Q571 -617 571 -704V-714H666V-703Q666 -597 630 -513Q594 -429 529 -370Q464 -311 376 -280Q289 -249 187 -249V0Z"
 ],
 "ᚢ": [
  "-31 -735 757 757",
  "M97 0V-714H192Q266 -714 338 -694Q410 -674 468 -632Q527 -589 562 -522Q597 -454 597 -358V0H504V-353Q504 -447 461 -506Q418 -564 346 -592Q274 -619 187 -619V0Z"
 ],
 "ᚦ": [
  "-92 -735 757 757",
  "M97 0V-714H182V-626Q325 -609 400 -548Q475 -487 475 -367Q475 -289 450 -238Q426 -186 384 -156Q342 -125 290 -110Q238 -94 182 -88V0ZM182 -164Q247 -175 291 -194Q335 -212 358 -252Q380 -291 380 -364Q380 -453 332 -494Q283 -534 182 -546Z"
 ],
 "ᚨ": [
  "-152 -735 757 757",
  "M97 0V-714H187L355 -615L320 -555L187 -632V-553L355 -454L320 -394L187 -471V0Z"
 ],
 "ᚱ": [
  "-97 -735 757 757",
  "M97 0V-714H187L417 -584V-486L335 -345L466 0H370L240 -350L341 -525L187 -612V0Z"
 ],
 "ᚲ": [
  "-33 -573 399 399",
  "M235 -186 97 -335V-427L236 -562V-452L163 -382V-376L235 -300Z"
 ],
 "ᚷ": [
  "-85 -735 757 757",
  "M4 0 241 -372 19 -714H119L294 -434L470 -714H565L344 -374L582 0H480L291 -310L99 0Z"
 ],
 "ᚹ": [
  "-128 -735 757 757",
  "M97 0V-714H187L404 -520V-436L187 -228V0ZM187 -336 330 -479 187 -614Z"
 ],
 "ᚺ": [
  "-13 -735 757 757",
  "M97 0V-714H187V-510L543 -299V-714H633V0H543V-209L187 -416V0Z"
 ],
 "ᚾ": [
  "-125 -735 757 757",
  "M209 0V-348L40 -447L76 -510L209 -431V-714H299V-378L467 -279L432 -219L299 -296V0Z"
 ],
 "ᛁ": [
  "-236 -735 757 757",
  "M96 0V-714H188V0Z"
 ],
 "ᛃ": [
  "-1 -739 511 511",
  "M172 -393 97 -498V-590L236 -725V-625L166 -555V-549L241 -445ZM272 -243V-343L342 -413V-419L267 -523L336 -575L411 -470V-378Z"
 ],
 "ᛇ": [
  "-125 -735 757 757",
  "M209 0 40 -99 76 -162 209 -83V-714H299L467 -615L432 -555L299 -632V0Z"
 ],
 "ᛈ": [
  "-106 -735 757 757",
  "M97 0V-714H187L312 -598L448 -714V-619L313 -503L187 -614V-97L313 -211L448 -95V0L312 -116L187 0Z"
 ],
 "ᛉ": [
  "-75 -735 757 757",
  "M258 0V-346L0 -714H108L258 -478V-714H348V-478L498 -714H606L348 -346V0Z"
 ],
 "ᛊ": [
  "-187 -735 757 757",
  "M203 0 38 -180V-184L213 -364V-368L38 -530V-534L223 -714H345L158 -534V-530L335 -369V-364L158 -184V-180L325 0Z"
 ],
 "ᛏ": [
  "-122 -735 757 757",
  "M214 0V-635L76 -561L40 -621L214 -714H304L472 -615L437 -555L304 -632V0Z"
 ],
 "ᛒ": [
  "-98 -735 757 757",
  "M97 0V-714H187L464 -550V-466L295 -361L464 -260V-176L187 0ZM187 -386 380 -509 187 -624ZM187 -96 380 -219 187 -334Z"
 ],
 "ᛖ": [
  "-11 -735 757 757",
  "M97 0V-714H187L363 -588L548 -714H638V0H548V-615L363 -491L187 -614V0Z"
 ],
 "ᛗ": [
  "3 -735 757 757",
  "M97 0V-714H184L381 -530L579 -714H666V0H579V-245L382 -428L184 -244V0ZM579 -347V-611L437 -479ZM184 -347 326 -480 184 -610Z"
 ],
 "ᛚ": [
  "-152 -735 757 757",
  "M97 0V-714H188L356 -615L321 -553L190 -630V0Z"
 ],
 "ᛜ": [
  "87 -554 356 356",
  "M215 -209 97 -335V-427L215 -542H315L433 -427V-335L315 -209ZM250 -284H280L367 -376V-382L280 -467H250L163 -382V-376Z"
 ],
 "ᛟ": [
  "-87 -735 757 757",
  "M38 0 233 -230 38 -461 242 -714H336L544 -461L349 -230L544 0H435L291 -175L147 0ZM291 -286 441 -463 289 -648 141 -463Z"
 ],
 "ᛞ": [
  "-13 -735 757 757",
  "M97 0V-714H180L366 -423L555 -714H633V0H555L366 -290L180 0ZM551 -129H555V-584H551L409 -357ZM180 -135H184L323 -357L184 -578H180Z"
 ],
 "א": [
  "-48 -667 696 696",
  "M52 0V-46H61Q84 -46 92 -54Q99 -63 94 -82L77 -155Q66 -204 68 -244Q70 -283 95 -323L143 -402L86 -467Q61 -495 56 -522Q52 -548 52 -558Q52 -587 60 -606Q68 -625 77 -647H101V-643Q101 -628 109 -607Q117 -586 145 -554L356 -314Q358 -330 366 -352Q375 -374 384 -391L435 -485L412 -489Q387 -493 374 -504Q362 -516 362 -553Q362 -570 368 -594Q373 -618 386 -647H413V-641Q413 -618 424 -608Q435 -597 455 -593L510 -584Q549 -578 549 -530Q549 -520 548 -508Q546 -495 541 -468L478 -478L428 -385Q411 -352 404 -322Q398 -292 398 -266L502 -147Q522 -124 529 -104Q536 -84 536 -64Q536 -32 524 -16Q513 -1 501 10H487Q486 -3 478 -16Q470 -30 450 -52L171 -370L149 -329Q131 -295 129 -266Q127 -237 144 -199L182 -115Q208 -56 182 0Z"
 ],
 "ב": [
  "-79 -666 686 686",
  "M34 0 62 -109H378Q384 -125 387 -138Q390 -150 391 -166Q392 -182 392 -209V-391Q392 -442 370 -462Q349 -483 305 -483H99Q75 -483 62 -500Q50 -516 50 -555Q50 -572 53 -591Q56 -610 64 -647H91V-644Q91 -620 104 -606Q118 -592 144 -592H325Q383 -592 412 -562Q442 -532 442 -476V-242Q442 -192 438 -162Q435 -133 427 -109H494V0Z"
 ],
 "ג": [
  "-163 -667 695 695",
  "M304 9Q285 -35 272 -60Q259 -86 244 -111L216 -41Q200 0 164 0H12L39 -109H142Q161 -109 181 -116Q201 -123 215 -136Q229 -150 229 -167V-447Q229 -467 224 -475Q219 -483 202 -483H136Q112 -483 100 -500Q87 -516 87 -555Q87 -572 90 -591Q93 -610 101 -647H128V-644Q128 -620 142 -606Q155 -592 181 -592H236Q262 -592 272 -580Q283 -567 283 -535V-231Q283 -207 286 -190Q290 -173 297 -156Q304 -138 315 -113L357 -16Q351 -6 336 1Q322 8 313 9Z"
 ],
 "ד": [
  "-120 -667 693 693",
  "M320 7V-304Q320 -371 327 -414Q334 -457 339 -482V-483H61Q38 -483 25 -499Q12 -515 12 -552Q12 -572 15 -591Q18 -610 26 -647H53V-644Q53 -620 66 -606Q80 -592 106 -592H412Q429 -592 436 -585Q442 -578 442 -559V-483H375L389 -29Q367 -7 335 7Z"
 ],
 "ה": [
  "-52 -667 693 693",
  "M448 7V-300Q448 -369 455 -412Q462 -455 467 -480V-483H109Q86 -483 73 -499Q60 -515 60 -552Q60 -572 63 -591Q66 -610 74 -647H101V-637Q101 -613 116 -602Q131 -592 154 -592H500Q517 -592 524 -585Q530 -578 530 -559V-492L504 -483L517 -29Q495 -7 463 7ZM78 7V-262Q78 -296 85 -313Q92 -330 108 -334L140 -343L146 -336L147 -29Q125 -7 93 7Z"
 ],
 "ו": [
  "-201 -667 693 693",
  "M182 7V-447Q182 -467 177 -475Q172 -483 155 -483H89Q65 -483 52 -500Q40 -516 40 -555Q40 -572 43 -591Q46 -610 54 -647H81V-644Q81 -620 94 -606Q108 -592 134 -592H191Q217 -592 227 -580Q237 -567 238 -535L251 -30Q240 -18 228 -10Q217 -1 197 7Z"
 ],
 "ז": [
  "-190 -667 692 692",
  "M145 6Q138 -34 130 -86Q121 -138 116 -190Q110 -241 110 -277Q110 -311 115 -350Q120 -388 128 -424Q136 -459 143 -484L100 -490Q72 -494 61 -506Q50 -519 50 -548Q50 -570 56 -590Q62 -610 77 -647H104V-639Q104 -617 114 -607Q123 -597 143 -594L223 -583Q262 -577 262 -530Q262 -520 260 -507Q259 -494 254 -469L188 -478Q178 -425 174 -386Q170 -347 170 -315Q170 -242 184 -176Q199 -109 224 -30Q203 -9 160 6Z"
 ],
 "ח": [
  "-27 -667 693 693",
  "M122 7V-299Q122 -366 129 -410Q136 -455 141 -480V-483H124Q100 -483 88 -500Q75 -516 75 -555Q75 -572 78 -591Q81 -610 89 -647H116V-644Q116 -620 130 -606Q143 -592 169 -592H535Q552 -592 558 -585Q565 -578 565 -559V-492L539 -483L552 -29Q530 -7 498 7H483V-299Q483 -366 490 -410Q497 -455 502 -480V-483H181L191 -29Q169 -7 137 7Z"
 ],
 "ט": [
  "-27 -666 686 686",
  "M133 0Q116 -110 108 -181Q99 -252 99 -286Q99 -330 110 -384Q122 -439 136 -485L100 -490Q73 -494 62 -506Q50 -519 50 -552Q50 -570 56 -590Q62 -610 77 -647H104V-642Q104 -599 143 -593L213 -584Q252 -578 252 -530Q252 -520 250 -507Q249 -494 244 -469L178 -479Q169 -433 164 -386Q159 -338 159 -303Q159 -272 165 -226Q171 -180 192 -109H382Q418 -109 446 -127Q474 -145 493 -178Q527 -238 527 -330Q527 -399 510 -435Q493 -471 468 -484Q443 -497 420 -497Q386 -497 368 -476Q351 -455 341 -415H311Q324 -507 361 -556Q398 -604 456 -604Q522 -604 552 -542Q582 -481 582 -371Q582 -344 578 -298Q574 -251 558 -190Q543 -128 509 -55Q499 -34 489 -22Q479 -10 460 -5Q440 0 400 0Z"
 ],
 "י": [
  "-47 -659 407 407",
  "M146 -263 111 -300 142 -336Q178 -378 190 -402Q203 -427 203 -452Q203 -466 198 -474Q193 -483 177 -483H89Q65 -483 52 -500Q40 -516 40 -555Q40 -572 43 -588Q46 -605 54 -647H81V-643Q81 -617 95 -604Q109 -592 134 -592H200Q238 -592 256 -568Q274 -545 274 -502Q274 -456 256 -414Q237 -371 211 -340Z"
 ],
 "כ": [
  "-76 -666 686 686",
  "M49 0 76 -109H296Q358 -109 394 -139Q431 -169 431 -227V-376Q431 -415 414 -438Q398 -462 374 -472Q350 -483 325 -483H107Q83 -483 70 -500Q58 -516 58 -555Q58 -572 61 -591Q64 -610 72 -647H99V-644Q99 -620 112 -606Q126 -592 152 -592H324Q398 -592 442 -550Q485 -507 485 -444V-192Q485 -125 464 -82Q442 -40 410 -20Q377 0 343 0Z"
 ],
 "ל": [
  "-237 -899 933 933",
  "M215 7Q197 7 190 -4Q182 -14 182 -41V-65Q182 -89 192 -108Q201 -126 223 -150L370 -313Q383 -327 388 -336Q393 -346 393 -358V-437Q393 -483 347 -483H84Q59 -483 47 -500Q35 -517 35 -548Q35 -565 40 -592Q46 -618 54 -647Q62 -676 70 -702Q78 -728 82 -743Q87 -762 70 -765L40 -769Q21 -771 16 -783Q12 -795 12 -810Q12 -824 18 -844Q25 -865 28 -873H48V-870Q48 -842 70 -839L105 -834Q125 -831 131 -814Q137 -797 126 -758L96 -643Q83 -592 135 -592H360Q399 -592 418 -576Q436 -561 442 -538Q447 -516 447 -493L446 -359Q446 -340 440 -322Q433 -303 413 -281L271 -125Q259 -113 255 -100Q251 -87 251 -67V-41Q251 7 215 7Z"
 ],
 "מ": [
  "-33 -666 686 686",
  "M61 0 95 -241Q106 -316 127 -360Q148 -405 163 -432Q171 -447 174 -456Q177 -465 177 -470Q177 -483 151 -483H94Q70 -483 58 -500Q45 -516 45 -555Q45 -572 48 -588Q51 -605 59 -647H86V-644Q86 -619 100 -606Q115 -592 139 -592H157Q192 -592 206 -581Q219 -570 219 -541V-499L222 -498L314 -598H321Q419 -598 474 -560Q529 -521 552 -446Q574 -372 574 -263Q574 -239 573 -217Q572 -195 568 -168Q565 -140 559 -100Q553 -60 543 0H233L249 -109H465Q488 -109 496 -115Q504 -121 510 -144Q515 -161 518 -184Q520 -206 520 -239Q520 -353 482 -420Q445 -487 365 -487Q320 -487 283 -467Q246 -447 218 -414Q191 -380 174 -340Q157 -300 151 -260L115 0Z"
 ],
 "נ": [
  "-179 -666 686 686",
  "M25 0 53 -109H181Q222 -109 235 -126Q248 -142 248 -179V-393Q248 -443 233 -463Q218 -483 188 -483H137Q114 -483 101 -499Q88 -515 88 -552Q88 -565 89 -576Q90 -587 94 -603Q97 -619 102 -647H129V-644Q129 -619 143 -606Q157 -592 182 -592H214Q255 -592 278 -572Q302 -553 302 -503V-124Q302 -59 278 -30Q255 0 195 0Z"
 ],
 "ס": [
  "-56 -667 695 695",
  "M282 9Q198 9 148 -28Q99 -66 77 -129Q55 -192 55 -266Q55 -331 76 -384Q98 -437 120 -481V-483H104Q88 -483 72 -498Q55 -514 55 -557Q55 -571 58 -588Q61 -605 69 -647H96V-642Q96 -617 110 -604Q124 -592 148 -592H367Q429 -592 462 -564Q494 -535 511 -477Q523 -437 526 -402Q528 -366 528 -346Q528 -303 523 -254Q518 -205 504 -158Q490 -112 462 -74Q435 -36 391 -14Q347 9 282 9ZM109 -285Q109 -191 153 -146Q197 -100 285 -100Q476 -100 476 -308Q476 -353 466 -393Q455 -433 428 -458Q400 -483 350 -483H154Q148 -469 138 -442Q127 -414 118 -374Q109 -335 109 -285Z"
 ],
 "ע": [
  "-125 -669 777 777",
  "M34 86V-35L205 -133L134 -292Q118 -328 114 -382Q109 -436 115 -485L80 -490Q53 -494 42 -506Q30 -518 30 -548Q30 -570 36 -592Q41 -613 54 -647H81V-643Q81 -599 123 -593L193 -584Q232 -578 232 -530Q232 -520 230 -508Q229 -496 224 -469L152 -479Q150 -444 157 -406Q164 -369 178 -342L263 -175Q312 -217 348 -272Q384 -327 406 -380Q429 -433 436 -468L438 -478L352 -490Q327 -494 314 -506Q302 -517 302 -551Q302 -570 307 -589Q312 -608 326 -647H353V-643Q353 -619 364 -608Q375 -596 395 -593L455 -584Q476 -581 488 -568Q499 -555 495 -532L487 -483Q480 -443 460 -382Q441 -320 407 -252Q373 -185 324 -122Q276 -60 212 -18L55 86Z"
 ],
 "פ": [
  "-66 -666 686 686",
  "M49 0 76 -109H316Q378 -109 414 -139Q451 -169 451 -227V-376Q451 -416 434 -439Q418 -462 394 -472Q370 -483 345 -483H180Q168 -459 154 -426Q140 -392 140 -347V-341Q150 -347 164 -354Q178 -361 199 -361Q223 -361 244 -348Q265 -334 265 -303Q265 -281 256 -266Q246 -250 241 -242Q227 -257 212 -266Q198 -275 175 -275Q156 -275 140 -269Q125 -263 102 -252H75V-265Q75 -329 94 -388Q112 -447 135 -481V-483H107Q83 -483 70 -499Q58 -515 58 -555Q58 -572 61 -588Q64 -605 72 -647H99V-645Q99 -619 114 -606Q130 -592 150 -592H344Q418 -592 462 -550Q505 -507 505 -444V-192Q505 -125 484 -82Q462 -40 430 -20Q397 0 363 0Z"
 ],
 "צ": [
  "-77 -666 686 686",
  "M30 0 50 -109H337Q349 -109 357 -116Q366 -123 366 -138Q366 -148 360 -156Q355 -165 340 -178L227 -280Q197 -307 186 -343Q176 -379 176 -419V-453Q176 -473 173 -478Q170 -483 150 -483H94Q70 -483 58 -498Q45 -512 45 -552Q45 -569 48 -587Q51 -605 59 -647H86V-643Q86 -618 102 -605Q117 -592 137 -592H174Q210 -592 220 -574Q229 -555 229 -514V-433Q229 -406 236 -388Q243 -371 258 -356Q273 -340 297 -318L308 -307Q310 -325 320 -350Q329 -374 337 -389L391 -487L365 -491Q340 -495 328 -506Q315 -516 315 -552Q315 -564 317 -574Q319 -585 324 -602Q329 -618 339 -647H366V-643Q366 -620 376 -609Q387 -598 408 -595L462 -588Q501 -583 501 -538Q501 -525 498 -502Q495 -480 493 -473L435 -481L381 -381Q366 -353 359 -324Q352 -296 351 -268L411 -212Q427 -197 442 -174Q457 -152 458 -117Q459 -94 445 -62Q431 -31 418 0Z"
 ],
 "ק": [
  "-176 -674 940 940",
  "M316 7Q282 7 282 -24V-56Q282 -91 288 -110Q295 -130 315 -149L422 -247Q436 -260 444 -270Q453 -279 456 -294Q460 -310 460 -338V-437Q460 -483 408 -483H124Q100 -483 88 -499Q75 -515 75 -555Q75 -572 78 -588Q81 -605 89 -647H116V-644Q116 -619 132 -606Q147 -592 167 -592H413Q514 -592 514 -488V-347Q514 -311 510 -288Q506 -265 496 -250Q487 -234 469 -217L371 -126Q357 -113 354 -96Q351 -79 351 -56V-24Q351 7 316 7ZM86 240V-273Q86 -306 93 -322Q100 -339 116 -346L135 -354L141 -347L155 204Q133 226 101 240Z"
 ],
 "ר": [
  "-131 -667 693 693",
  "M350 7V-417Q350 -444 337 -464Q324 -483 280 -483H61Q37 -483 24 -499Q12 -515 12 -555Q12 -572 15 -588Q18 -605 26 -647H53V-644Q53 -619 68 -606Q84 -592 104 -592H281Q316 -592 344 -580Q371 -568 388 -538Q405 -508 406 -454L419 -29Q397 -7 365 7Z"
 ],
 "ש": [
  "25 -666 686 686",
  "M117 0Q100 -101 90 -176Q81 -251 81 -287Q81 -331 93 -386Q105 -442 119 -488L100 -491Q75 -495 62 -506Q50 -517 50 -549Q50 -568 56 -590Q61 -613 74 -647H101V-644Q101 -620 112 -610Q122 -599 143 -595L187 -588Q216 -584 221 -572Q226 -559 226 -550Q226 -530 222 -508Q219 -487 216 -473L161 -482Q151 -436 146 -388Q141 -339 141 -303Q141 -272 147 -226Q153 -179 173 -109H296L360 -488L338 -491Q313 -495 300 -506Q288 -517 288 -548Q288 -570 294 -593Q300 -616 312 -647H339V-644Q339 -620 350 -610Q360 -599 381 -595L425 -588Q454 -584 459 -572Q464 -559 464 -550Q464 -530 460 -508Q457 -487 454 -473L407 -480L344 -109H438Q474 -109 502 -130Q530 -151 551 -186Q572 -221 587 -262Q602 -303 612 -344Q621 -385 626 -418Q631 -451 632 -469L633 -482L574 -487Q547 -489 536 -502Q524 -515 524 -549Q524 -567 528 -586Q533 -604 548 -647H575V-644Q575 -629 581 -614Q587 -598 612 -596L650 -593Q689 -590 686 -534L683 -473Q682 -448 677 -404Q672 -360 662 -306Q652 -253 634 -199Q617 -145 590 -100Q564 -55 526 -28Q489 0 439 0Z"
 ],
 "ת": [
  "-64 -667 693 693",
  "M25 0 34 -109H89Q109 -109 116 -116Q124 -122 123 -141L117 -268Q115 -314 125 -362Q135 -410 157 -481V-483H121Q97 -483 84 -499Q72 -515 72 -555Q72 -572 75 -588Q78 -605 86 -647H113V-643Q113 -618 128 -605Q144 -592 164 -592H403Q438 -592 466 -580Q493 -568 510 -538Q527 -508 528 -454L541 -29Q519 -7 487 7H472V-417Q472 -445 459 -464Q446 -483 402 -483H196Q195 -473 188 -442Q182 -411 176 -374Q171 -336 171 -303Q171 -267 178 -220Q185 -173 192 -128Q198 -84 198 -55Q198 -38 195 -26Q192 -14 187 0Z"
 ],
 "ᚁ": [
  "-52 -326 439 439",
  "M114 100V-281H0V-314H335V-281H187V100Z"
 ],
 "ᚂ": [
  "-14 -361 508 508",
  "M114 100V-281H0V-314H479V-281H331V100H258V-281H187V100Z"
 ],
 "ᚃ": [
  "-19 -437 660 660",
  "M114 100V-281H0V-314H623V-281H475V100H402V-281H331V100H258V-281H187V100Z"
 ],
 "ᚄ": [
  "-23 -514 813 813",
  "M114 100V-281H0V-314H767V-281H619V100H546V-281H475V100H402V-281H331V100H258V-281H187V100Z"
 ],
 "ᚅ": [
  "-27 -590 966 966",
  "M114 100V-281H0V-314H911V-281H763V100H690V-281H619V100H546V-281H475V100H402V-281H331V100H258V-281H187V100Z"
 ],
 "ᚆ": [
  "-52 -707 439 439",
  "M0 -281V-314H114V-695H187V-314H335V-281Z"
 ],
 "ᚇ": [
  "-14 -742 508 508",
  "M0 -281V-314H114V-695H187V-314H258V-695H331V-314H479V-281Z"
 ],
 "ᚈ": [
  "-19 -818 660 660",
  "M0 -281V-314H114V-695H187V-314H258V-695H331V-314H402V-695H475V-314H623V-281Z"
 ],
 "ᚉ": [
  "-23 -895 813 813",
  "M0 -281V-314H114V-695H187V-314H258V-695H331V-314H402V-695H475V-314H546V-695H619V-314H767V-281Z"
 ],
 "ᚊ": [
  "-27 -971 966 966",
  "M0 -281V-314H114V-695H187V-314H258V-695H331V-314H402V-695H475V-314H546V-695H619V-314H690V-695H763V-314H911V-281Z"
 ],
 "ᚋ": [
  "-254 -719 843 843",
  "M15 100 110 -281H0V-314H118L214 -695H287L191 -314H335V-281H183L88 100Z"
 ],
 "ᚌ": [
  "-182 -719 843 843",
  "M15 100 110 -281H0V-314H118L214 -695H287L191 -314H262L358 -695H431L335 -314H479V-281H327L232 100H159L254 -281H183L88 100Z"
 ],
 "ᚍ": [
  "-110 -719 843 843",
  "M15 100 110 -281H0V-314H118L214 -695H287L191 -314H262L358 -695H431L335 -314H406L502 -695H575L479 -314H623V-281H471L376 100H303L398 -281H327L232 100H159L254 -281H183L88 100Z"
 ],
 "ᚎ": [
  "-38 -719 843 843",
  "M15 100 110 -281H0V-314H118L214 -695H287L191 -314H262L358 -695H431L335 -314H406L502 -695H575L479 -314H550L646 -695H719L623 -314H767V-281H615L520 100H447L542 -281H471L376 100H303L398 -281H327L232 100H159L254 -281H183L88 100Z"
 ],
 "ᚏ": [
  "-27 -780 966 966",
  "M15 100 110 -281H0V-314H118L214 -695H287L191 -314H262L358 -695H431L335 -314H406L502 -695H575L479 -314H550L646 -695H719L623 -314H694L790 -695H863L767 -314H911V-281H759L664 100H591L686 -281H615L520 100H447L542 -281H471L376 100H303L398 -281H327L232 100H159L254 -281H183L88 100Z"
 ],
 "ᚐ": [
  "-10 -476 355 355",
  "M151 -210 77 -281H0V-314H77L151 -386L224 -314H335V-281H224Z"
 ],
 "ᚑ": [
  "-14 -552 508 508",
  "M151 -210 77 -281H0V-314H77L151 -386L222 -315L295 -386L368 -314H479V-281H368L295 -210L222 -279Z"
 ],
 "ᚒ": [
  "-19 -628 660 660",
  "M151 -210 77 -281H0V-314H77L151 -386L222 -315L295 -386L366 -315L439 -386L512 -314H623V-281H512L439 -210L366 -279L295 -210L222 -279Z"
 ],
 "ᚓ": [
  "-23 -705 813 813",
  "M151 -210 77 -281H0V-314H77L151 -386L222 -315L295 -386L366 -315L439 -386L510 -315L583 -386L656 -314H767V-281H656L583 -210L510 -279L439 -210L366 -279L295 -210L222 -279Z"
 ],
 "ᚔ": [
  "-27 -781 966 966",
  "M151 -210 77 -281H0V-314H77L151 -386L222 -315L295 -386L366 -315L439 -386L510 -315L583 -386L654 -315L727 -386L800 -314H911V-281H800L727 -210L654 -279L583 -210L510 -279L439 -210L366 -279L295 -210L222 -279Z"
 ]
};
/* 文字の輪郭を返す。龍体文字は仮名1字ごとの自作アウトライン、ヲシテ文字は対象外（従来の絵のまま）。 */
const letterGlyph=e=>{
 if(!e.scriptType)return null;
 if(e.scriptType==="kana")return /龍体文字/.test(e.name)&&Object.hasOwn(ryutaiOutlines,e.ch)?ryutaiOutlines[e.ch]:null;/* ヲシテ文字は対象外 */
 return Object.hasOwn(letterOutlines,e.ch)?letterOutlines[e.ch]:null;
};
const letterArt=e=>{
 const g=letterGlyph(e);if(!g)return "";
 const [viewBox,path]=g;
 return `<svg class="letter-art" role="img" aria-label="${esc(e.translit)}" viewBox="${viewBox}"><path d="${path}"/></svg>`;
};

/* 文字ごとの透かし。オガムの樹枝、ルーンの菱形、梵字の蓮弁、ヘブライ文字の星形。 */
const letterScene=e=>{
 const ink=esc(e.col),glyph=letterGlyph(e),id="aura"+e.id;
 const motifs={
  siddham:'M0 -110 Q-43 -147 0 -189 Q43 -147 0 -110Z',
  runic:'M0 -117 L-18 -152 L0 -192 L18 -152Z M0 -132V-179',
  ogham:'M0 -121V-185 M0 -145Q-28 -146 -22 -170Q-3 -163 0 -145 M0 -156Q24 -160 19 -181Q4 -177 0 -156',
  hebrew:'M-26 -150 L0 -190 L26 -150 L0 -111Z M-23 -141H23',
  kana:'M0 -118 Q-26 -150 0 -190 Q26 -150 0 -118Z M0 -132V-180'
 };
 const count=e.scriptType==="hebrew"?12:16;
 const band=Array.from({length:count},(_,i)=>`<path transform="rotate(${i*360/count})" d="${motifs[e.scriptType]}"/>`).join("");
 return `<defs><radialGradient id="${id}" cx="68%" cy="50%" r="56%"><stop stop-color="${ink}" stop-opacity=".32"/><stop offset="1" stop-color="#07070c"/></radialGradient></defs>
 <rect width="1200" height="560" fill="#080a10"/><rect width="1200" height="560" fill="url(#${id})"/>
 <g transform="translate(820 272)" fill="none" stroke="${ink}"><g opacity=".42">${band}</g>
 <circle r="202" stroke-opacity=".32"/><circle r="196" stroke-dasharray="1 7"/><circle r="109" fill="#100f12" stroke-opacity=".6"/><circle r="103" stroke-opacity=".45"/>
 <svg x="-76" y="-76" width="152" height="152" viewBox="${glyph[0]}"><path fill="${ink}" stroke="none" d="${glyph[1]}"/></svg></g>`;
};
/* 一覧の分類タブ：トップの山水の絵（山の重なりと日輪）と同じ作りで、分類ごとに描いた小さな風景。
   120×72。空・遠い山・中の山・手前の山の4色と、分類を表す図案で構成する。 */
const CAT_SCENE={
 "すべて":{sky:["#f3e8d2","#e8d6b4"],far:"#cdb89a",mid:"#9fb3a0",near:"#3f6a5c",sun:"#d98b5f",acc:"#c9a66f",m:"sun",trees:1},
 "神・仏":{sky:["#f6e7bf","#efd28e"],far:"#d9bd7a",mid:"#b9984e",near:"#7a5a2a",sun:"#e9b94a",acc:"#b8903a",m:"lotus"},
 "神獣・神使":{sky:["#dff0e4","#bfe0cb"],far:"#9cc9b0",mid:"#5f9d84",near:"#2f6a58",sun:"#f6f3e6",acc:"#2f6a58",m:"fox"},
 "霊":{sky:["#cfc8e6","#a79dcb"],far:"#8a7fb4",mid:"#675c97",near:"#3d3566",sun:"#f4efd8",acc:"#e5dfff",m:"moon"},
 "宇宙":{sky:["#20315f","#3f5fa8"],far:"#3a4f8c",mid:"#28396f",near:"#172349",sun:"#9bb8ee",acc:"#cfe0ff",m:"planet"},
 "自然":{sky:["#e9f0d8","#cfe2b4"],far:"#b2cf94",mid:"#78a965",near:"#386a3f",sun:"#f0c875",acc:"#386a3f",m:"sun",trees:2},
 "神秘":{sky:["#e5d9f2","#c6b0e3"],far:"#a68cd0",mid:"#7f64b3",near:"#4c3a82",sun:"#f0e6ff",acc:"#6a4fa6",m:"eye"},
 "異界":{sky:["#d9d4ee","#b3accf"],far:"#9a93c4",mid:"#6f6aa3",near:"#3a3768",sun:"#f3e9d2",acc:"#a93a3a",m:"torii"},
 "概念":{sky:["#efe2d0","#e2c9a8"],far:"#d1b48e",mid:"#b28f68",near:"#7c5a3c",sun:"#fff6e6",acc:"#ae8957",m:"rings"},
 "哲学":{sky:["#d9e6ec","#b6cfdb"],far:"#9dbac9",mid:"#6f96ab",near:"#3b6479",sun:"#f4efe0",acc:"#558da3",m:"book"},
 "エネルギー":{sky:["#d5eeee","#a9dbdc"],far:"#83c3c5",mid:"#4fa0a4",near:"#23696f",sun:"#f6ffff",acc:"#2a9aa0",m:"pulse"},
 "科学":{sky:["#d8e4f6","#b3c9ec"],far:"#92b0e0",mid:"#6489cb",near:"#36579a",sun:"#f2f7ff",acc:"#4a8ad8",m:"atom"},
 "占い":{sky:["#f7e0c6","#f0c08e"],far:"#e0a56d",mid:"#c27a3e",near:"#7d4a22",sun:"#fff2d6",acc:"#d07a1a",m:"star"}
};
let catArtN=0;
const FRONT=new Set(["lotus","fox","eye","torii","book"]);
const catArt=n=>{const s=CAT_SCENE[n]||CAT_SCENE["すべて"],id="cg"+(catArtN++),sun=(cx=60,cy=34,r=11)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.sun}"/><circle cx="${cx}" cy="${cy}" r="${r+6}" fill="none" stroke="${s.acc}" stroke-width=".7" opacity=".45"/><circle cx="${cx}" cy="${cy}" r="${r+13}" fill="none" stroke="${s.acc}" stroke-width=".6" opacity=".28"/>`;
 const M={
  sun:()=>sun(),
  lotus:()=>`<g stroke="${s.acc}" stroke-width=".8" stroke-linecap="round">${[...Array(8)].map((_,i)=>`<path d="M60 34v-23" transform="rotate(${i*45+22.5} 60 34)" opacity=".5"/>`).join("")}</g>`+sun(60,34,10)+`<g fill="#fff8ea" stroke="${s.acc}" stroke-width=".9" transform="translate(0 -13)"><path d="M60 64q-8-9 0-20 8 11 0 20Z"/><path d="M60 64q-13-2-17-12 11-1 17 12Z"/><path d="M60 64q13-2 17-12-11-1-17 12Z"/></g>`,
  fox:()=>sun(60,32,12)+`<g transform="translate(0 -9)"><path d="M46 54l2-16 8 7q4-1.500 8 0l8-7 2 16q-4 9-14 10-10-1-14-10Z" fill="${s.near}"/><path d="M56 53h.01M64 53h.01" stroke="${s.sun}" stroke-width="2.400" stroke-linecap="round"/></g>`,
  moon:()=>`<path d="M66 18a15 15 0 1 0 8 27 12 12 0 0 1-8-27Z" fill="${s.sun}"/>`+`<g fill="#fff" opacity=".75"><path d="M26 50c-4-3-3-9 1-12 1 4 5 5 4 9-.5 2-2.500 4-5 3Z"/><path d="M92 44c-3-3-2-8 1-10 1 3 4 4 3 7-.5 2-2.500 4-4 3Z"/><path d="M84 58c-3-2-2-6 0-8 1 2 3 3 2 5-.5 2-1.500 3-2 3Z"/></g>`,
  planet:()=>`<g fill="${s.acc}"><circle cx="14" cy="14" r="1"/><circle cx="30" cy="26" r=".8"/><circle cx="96" cy="12" r="1.100"/><circle cx="108" cy="30" r=".8"/><circle cx="78" cy="20" r=".7"/><circle cx="44" cy="10" r=".7"/></g><circle cx="60" cy="34" r="12" fill="${s.sun}"/><ellipse cx="60" cy="34" rx="22" ry="5.500" fill="none" stroke="${s.acc}" stroke-width="1.600" transform="rotate(-18 60 34)"/>`,
  eye:()=>`<g stroke="${s.acc}" stroke-width=".8" opacity=".6">${[...Array(7)].map((_,i)=>`<path d="M60 34v-26" transform="rotate(${-60+i*20} 60 34)"/>`).join("")}</g><path d="M38 34q22-19 44 0-22 19-44 0Z" fill="#fff9ee"/><circle cx="60" cy="34" r="7" fill="${s.near}"/><circle cx="60" cy="34" r="2.800" fill="${s.sun}"/>`,
  torii:()=>`<circle cx="86" cy="20" r="7" fill="${s.sun}"/><g fill="${s.acc}"><rect x="46" y="32" width="3.500" height="26"/><rect x="70.500" y="32" width="3.500" height="26"/><path d="M40 29q20 4 40 0l-1.500 4q-18.500 3-37 0Z"/><rect x="45" y="37" width="30" height="2.600"/></g>`,
  rings:()=>`<circle cx="51" cy="34" r="15" fill="${s.sun}" opacity=".7" stroke="${s.acc}" stroke-width="1"/><circle cx="69" cy="34" r="15" fill="${s.sun}" opacity=".7" stroke="${s.acc}" stroke-width="1"/>`,
  book:()=>sun(60,24,9)+`<path d="M42 56q18-6 36 0V40q-18-6-36 0Z" fill="#fffaf0"/><path d="M60 37v17" stroke="${s.acc}" stroke-width="1"/><path d="M47 43q6-1 10 .5M47 48q6-1 10 .5M63 43.500q4-1.500 10-.5M63 48.500q4-1.500 10-.5" stroke="${s.acc}" stroke-width=".7" fill="none"/>`,
  pulse:()=>`<circle cx="60" cy="34" r="22" fill="${s.sun}" opacity=".35"/><circle cx="60" cy="34" r="13" fill="${s.sun}" opacity=".8"/><path d="M8 40h28l6-16 9 32 7-22 6 6h48" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`,
  atom:()=>`<g fill="none" stroke="${s.sun}" stroke-width="1.400">${[0,60,120].map(r=>`<ellipse cx="60" cy="34" rx="22" ry="8" transform="rotate(${r} 60 34)"/>`).join("")}</g><circle cx="60" cy="34" r="4" fill="${s.sun}"/>`,
  star:()=>`<path d="M60 14l4 15 15 5-15 5-4 15-4-15-15-5 15-5Z" fill="${s.sun}"/><path d="M90 16a8 8 0 1 0 5 13 6.500 6.500 0 0 1-5-13Z" fill="${s.sun}" opacity=".85"/><g fill="${s.sun}"><circle cx="24" cy="20" r="1.200"/><circle cx="34" cy="38" r=".9"/><circle cx="100" cy="44" r="1"/></g>`
 };
 let trees="";if(s.trees){const k=s.trees===2?16:9;for(let i=0;i<k;i++){const x=(i*127%112)+4,y=56+(i*53%10),h=7+(i*31%6);trees+=`<path d="M${x} ${y}l-3 ${h}h6Z"/>`}trees=`<g fill="${s.near}">${trees}</g>`}
 return `<svg class="cat-art" viewBox="0 0 120 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient></defs><rect width="120" height="72" fill="url(#${id})"/>${FRONT.has(s.m)?"":M[s.m]()}<path d="M0 46Q16 34 32 41T62 37 92 42 120 35V72H0Z" fill="${s.far}"/>${FRONT.has(s.m)?M[s.m]():""}<path d="M0 54Q22 44 42 51T82 49 120 51V72H0Z" fill="${s.mid}"/><path d="M0 62Q26 55 52 59T104 57 120 59V72H0Z" fill="${s.near}"/>${trees}</svg>`};
/* ---------- top page ---------- */
/* 悩みは一覧と検索ダイアログで同じ開閉部品を使用する。 */
const needPicker=(prefix,selected)=>{
 if(prefix==="top")return moodPicker(selected);
 const groups=[["光（陽）","エネルギーを求める",NAYAMI.slice(0,12)],["影（陰）","感情と向き合う",NAYAMI.slice(12)]];
 return '<div class="need-picker"><div class="need-switch">'+groups.map(([title,desc,items],i)=>
  `<button type="button" aria-expanded="${items.some(t=>t.name===selected)}" aria-controls="${prefix}-needs-${i}" data-need="${i}"><strong>${title}</strong><span>${desc}</span></button>`).join("")+'</div>'+
 groups.map(([title,,items],i)=>`<div id="${prefix}-needs-${i}" class="${prefix==="top"?"nyb":"snyg"}" role="group" aria-label="${title}" ${items.some(t=>t.name===selected)?"":"hidden"}>${items.map(t=>`<button type="button" data-ny="${esc(t.name)}" aria-pressed="${t.name===selected}" style="--nc:${t.col}">${esc(t.name)}</button>`).join("")}</div>`).join("")+'</div>';
};
const toggleNeed=ev=>{
 const b=ev.target.closest("button[data-need]");
 if(!b)return false;
 const expand=b.getAttribute("aria-expanded")!=="true";
 for(const item of b.closest(".need-switch").children){
  const open=item===b&&expand;
  item.setAttribute("aria-expanded",String(open));
  $(item.getAttribute("aria-controls")).hidden=!open;
 }
 return true;
};
const kd=e=>e.kind==="世界の神話"?"神":e.kind;
const has=(e,t)=>e.tags.some(x=>x.includes(t));
const cls=(e,t)=>!!e.facts[0]&&e.facts[0][1].includes(t);
const shinto=e=>e.facts[0]&&e.facts[0][1].includes("神道");
const splitOther=(eligible,groups)=>{
 const byName=new Map(Object.entries(groups).flatMap(([group,names])=>names.map(name=>[name,group])));
 return [...Object.keys(groups),"そのほか"].map(group=>[group,e=>eligible(e)&&(byName.get(e.name)||"そのほか")===group]);
};
const extraKinds={"感情":["感情"],"時間・運命":["存在の流れ"],"心・意識":["意識の働き"],"人生・価値":["価値・原理"],"思想・智慧":["東洋哲学","西洋哲学","深層心理・象徴"],"哲学者":["古代ギリシャ・西洋","近代・現代西洋","東洋思想","神秘思想・錬金術"],"文字":["梵字（種子）","神代文字","ヘブライ文字","オガム文字"],"ルーン文字":["フレイのアエッティル","ヘイムダルのアエッティル","テュールのアエッティル"]};
const MSUB=e=>{const t=e.tags;return ["ryokaimandara","kongokai","taizokai","taizokyusonmandara","nihonmikkyomandara"].includes(e.id)?"両界曼荼羅":t.includes("四種曼荼羅")||e.id==="rittaimandara"?"四種曼荼羅":t.includes("別尊曼荼羅")||["hoshimandara","shakamandara","kokuzomandara"].includes(e.id)?"別尊曼荼羅":t.includes("浄土曼荼羅")||e.id==="amidamandara"?"浄土曼荼羅":t.includes("垂迹曼荼羅")?"垂迹曼荼羅":t.includes("チベット仏教")?"チベット仏教":"そのほか"};
const TABS=[
 ["すべて",e=>true,[]],
 ["神",e=>e.kind==="神"||e.kind==="世界の神話",[["日本神話",e=>e.kind==="神"&&(shinto(e)||cls(e,"神仏習合")||e.id==="ebisu")],["ギリシャ神話",e=>e.tags.includes("ギリシャ神話")],["北欧神話",e=>e.tags.includes("北欧神話")],["エジプト神話",e=>e.tags.includes("エジプト神話")],["ケルト神話",e=>e.tags.includes("ケルト神話")],["インド神話",e=>cls(e,"ヒンドゥー")||e.tags.includes("インド神話")],["メソポタミア神話",e=>e.tags.includes("メソポタミア神話")],["中国神話",e=>e.tags.includes("中国神話")||["fukurokuju","jurojin"].includes(e.id)],["朝鮮・チベット",e=>e.tags.includes("朝鮮神話")||e.tags.includes("チベット")],["中央アジア・シベリア",e=>e.tags.includes("中央アジア・シベリア神話")],["アイヌ",e=>e.tags.includes("アイヌ神話")],["東南アジア",e=>e.tags.includes("東南アジア神話")],["オセアニア",e=>e.tags.some(t=>/ハワイ|ポリネシア|マオリ|アボリジニ|メラネシア/.test(t))],["南北アメリカ",e=>(e.tags.includes("中南米・太平洋")&&!e.tags.some(t=>/ハワイ|ポリネシア|マオリ|アボリジニ|メラネシア/.test(t)))||e.tags.includes("北米先住民")||e.tags.includes("イヌイット神話")],["アフリカ",e=>e.tags.includes("アフリカ神話")],["中東・西アジア",e=>["ペルシャ神話","カナン神話","ヒッタイト神話","フェニキア神話","アルメニア神話","アラビア神話"].some(t=>e.tags.includes(t))],["ヨーロッパ各地",e=>["スラヴ神話","バルト神話","フィンランド神話","ローマ神話","エトルリア神話"].some(t=>e.tags.includes(t))],["人神",e=>e.tags.includes("人神")]]],
 ["仏",e=>e.kind==="仏"&&!isMandala(e),[["如来",e=>cls(e,"如来")],["菩薩",e=>cls(e,"菩薩")],["明王",e=>cls(e,"明王")],["天部",e=>cls(e,"天部")],["羅漢",e=>cls(e,"羅漢")||cls(e,"仏弟子")],["祖師・高僧",e=>cls(e,"祖師")],["お経",e=>cls(e,"お経")]]],
 ["天使",e=>kd(e)==="天使",[["聖書の三大天使",e=>["michael","gabriel","raphael"].includes(e.id)],["エノク書",e=>has(e,"エノク書")],["天使の九階級",e=>has(e,"天使の九階級")],...splitOther(e=>!["michael","gabriel","raphael"].includes(e.id)&&!has(e,"エノク書")&&!has(e,"天使の九階級"),{"大天使・七大天使":["メタトロン","サンダルフォン","ジョフィエル","チャミュエル","ザドキエル","ハニエル","ラジエル","アリエル","バラキエル","イェフディエル","ザフキエル（ツァフキエル）"],"イスラムの天使":["アズラエル","イスラーフィール","マーリク","ハールートとマールート","ムンカルとナキール"],"カバラの72天使":["ヴェフヤー","イェリエル","シタエル","エレミヤー","マハシア","レラエル","アカイヤー","カヘテル","ハジエル","アラディア","ラウヴィヤー","ハハイヤー","イェザレル","メバヘル","ハリエル","ハカミヤー","ラヴィヤー","カリエル","レウヴィヤー","パハリヤー","ネラカエル","イェイアイエル","メラヘル","ハフイヤー","ニターイヤー","ハーイヤー","イェラテル","セエヒヤー","レイイエル","オマエル","レカベル","ヴァサリアー","イェフヤー","レハヒヤー","カヴァキヤー","メナデル","アニエル","ハアミヤー","レハエル","イェイアゼル","ハハヘル","ミカエル（72の守護天使）","ヴェウリアー","イェラヒヤー","セアリヤー","アリエル（72の守護天使）","アサリアー","ミハエル","ヴェフエル","ダニエル（72の守護天使）","ハハシヤー","イマミヤー","ナナエル","ニタエル","メバヒヤー","ポイエル","ネマミヤー","イェイアレル","ハラヘル","ミツラエル","ウマベル","イアハヘル","アナウエル","メヒエル","ダマビヤー","マナケル","エイアエル","ハブイヤー","ロシェル","ジャバミヤー","ハイアイエル","ムミヤー"]})]],
 ["悪魔",e=>kd(e)==="悪魔",[["ソロモン72柱",e=>has(e,"ソロモン72柱")],["キリスト教悪魔",e=>e.tags.includes("キリスト教")],["グリモワール系",e=>e.tags.includes("グリモワール")],["堕天使",e=>e.tags.includes("堕天使")],["世界の悪魔",e=>e.tags.includes("世界の悪魔")]]],
 ["宇宙的存在",e=>kd(e)==="宇宙的存在",[["星の存在",e=>has(e,"宇宙的存在（スピリチュアル）")],["UFO・伝説",e=>!has(e,"宇宙的存在（スピリチュアル）")]]],
 ["妖怪",e=>e.kind==="妖怪",[["日本妖怪",e=>!["西洋の妖精","中国妖怪","世界の妖怪","都市伝説","精霊"].some(t=>e.tags.includes(t))],["中国妖怪",e=>e.tags.includes("中国妖怪")],["世界の妖怪",e=>e.tags.includes("世界の妖怪")],["欧州妖精",e=>e.tags.includes("西洋の妖精")&&!e.tags.includes("精霊")],["都市伝説",e=>e.tags.includes("都市伝説")],["精霊",e=>e.tags.includes("精霊")]]],
 ["神獣・霊獣",e=>e.kind==="神獣・霊獣",[["四神",e=>e.tags.includes("四神")],["東洋",e=>e.tags.includes("東洋")&&!e.tags.includes("四神")],["西洋",e=>e.tags.includes("西洋")]]],
 ["神使",e=>e.kind==="神使",[["獣",e=>e.tags.includes("獣")],["鳥",e=>e.tags.includes("鳥")],["水辺・その他",e=>e.tags.includes("水辺・その他")]]],
 ["花",e=>e.kind==="花",[["日本の花",e=>e.tags.includes("日本の花")],["仏教の花",e=>e.tags.includes("仏教の花")],["世界の花",e=>e.tags.includes("世界の花")]]],
 ["パワーストーン",e=>e.kind==="パワーストーン",[["誕生石",e=>e.tags.some(t=>t.endsWith("月の誕生石"))],...splitOther(e=>!e.tags.some(t=>t.endsWith("月の誕生石")),{"水晶・クォーツ・瑪瑙系":["水晶","ローズクォーツ","タイガーアイ","カーネリアン","オニキス","ルチルクォーツ","アベンチュリン","ブラッドストーン","天眼石","ブルーレースアゲート","モスアゲート","ジャスパー","スモーキークォーツ","アメトリン","モリオン","スーパーセブン"],"隕石・天然ガラス系":["黒曜石","モルダバイト","ギベオン","リビアングラス"],"鉱物・宝石系":["ラブラドライト","マラカイト","インカローズ","フローライト","アイオライト","セレナイト","アズライト","クリソコラ","ラリマー","スギライト","チャロアイト","ヘマタイト","パイライト","アマゾナイト","アパタイト","カイヤナイト","プレナイト","ソーダライト","タンザナイト","スピネル","ジルコン","ロードナイト","レピドライト","アポフィライト","シュンガイト","ユナカイト","ルビーインゾイサイト","アレキサンドライト","クンツァイト","モルガナイト","サンストーン","アラゴナイト","サーペンティン","エンジェライト","セレスタイト","ハウライト","ネフライト（軟玉）","パパラチアサファイア"],"有機・化石系":["琥珀","アンモライト","マザーオブパール","ジェット（黒玉）"],"伝説の宝石・護符石":["コ・イ・ヌール","ホープダイヤモンド","黒太子のルビー","トードストーン（蟇石）","鷲石（アエティテス）"]})]],
 ["惑星",e=>e.kind==="惑星",[["太陽系",e=>!e.tags.includes("恒星")],["星",e=>e.tags.includes("恒星")]]],
 ["星座",e=>e.kind==="星座",[["火",e=>e.tags.includes("火のサイン")],["地",e=>e.tags.includes("地のサイン")],["風",e=>e.tags.includes("風のサイン")],["水",e=>e.tags.includes("水のサイン")],["88星座",e=>e.tags.includes("88星座")]]],
 ["数字",e=>e.kind==="数字",[["一けたの数",e=>/^n[0-9]$/.test(e.id)],["縁起の良い数",e=>["n1","n3","n5","n7","n8"].includes(e.id)],["忌み数",e=>["n4","n9","n13","n666"].includes(e.id)],["宗教・スピリチュアル",e=>["n108","n666","angelnum","n11","n12","n22","n33"].includes(e.id)]]],
 ["音・周波数",e=>e.kind==="音・周波数",[["音",e=>e.tags.includes("音")],["周波数",e=>e.tags.includes("周波数")]]],
 ["チャクラ",e=>e.kind==="チャクラ",[]],
 ["気・オーラ",e=>e.kind==="気・オーラ",[]],
 ["図形",e=>e.kind==="図形",[["神聖幾何学",e=>e.tags.includes("神聖幾何学")],["聖なるしるし",e=>e.tags.includes("聖なるしるし")]]],
 ["神具・法具",e=>e.kind==="神具・法具",[["神道の神具",e=>e.tags.includes("神具")],["仏教の法具",e=>e.tags.includes("法具")]]],
 ...IKAI.map(k=>[k,e=>e.kind===k,["日本・アイヌ","仏教・インド","北欧","ギリシャ・ローマ","中国","ケルト","一神教","エジプト・メソポタミア","中南米"].filter(n=>E.some(x=>x.kind===k&&x.tags.includes(n))).map(n=>[n,e=>e.tags.includes(n)])]),
 ["曼荼羅",isMandala,[["両界曼荼羅",e=>MSUB(e)==="両界曼荼羅"],["四種曼荼羅",e=>MSUB(e)==="四種曼荼羅"],["別尊曼荼羅",e=>MSUB(e)==="別尊曼荼羅"],["浄土曼荼羅",e=>MSUB(e)==="浄土曼荼羅"],["垂迹曼荼羅",e=>MSUB(e)==="垂迹曼荼羅"],["チベット仏教",e=>MSUB(e)==="チベット仏教"],["そのほか",e=>MSUB(e)==="そのほか"]]],
 ["縁起物",e=>e.kind==="縁起物",[["日本の縁起物",e=>e.tags.includes("日本の縁起物")],["世界のお守り",e=>e.tags.includes("世界のお守り")]]],
 ...Object.entries(extraKinds).map(([k,subs])=>[k,e=>kd(e)===k,subs.map(n=>[n,e=>e.tags.includes(n)||e.sub===n])]),
 ...FORTUNE_SOURCES.map(src=>[src.cat,e=>!!e.fortune&&e.fortune.src===src,src.subs.map(n=>[n,e=>!!e.fortune&&e.fortune.src===src&&e.fsub===n])])
];
const ENI={"開運":["開","#e0a020"],"願いごと":["願","#c98a1a"],"守り本尊":["尊","#a8762a"],"厄除け":["守","#5a5a6a"],"勝運":["勝","#d23a1c"],"商売繁盛":["商","#c99a00"],"学業":["学","#2f6fd6"],"縁結び":["縁","#d6489a"],"健康":["健","#3f9b3a"],"心の安らぎ":["安","#3f9b8a"],"未来":["未","#8e3fa8"]};
const GOOD=["開運","願いごと","守り本尊","厄除け","勝運","商売繁盛","学業","縁結び","健康","心の安らぎ","未来"];
let tab="すべて",sub="",good="",q="",gs=[],gn="";
let ga=[];const gmatch=e=>(!gs.length||gs.every(g=>e.en.includes(g)||e.sh.includes(g)))&&(!ga.length||ga.some(a=>e.at.includes(a)))&&(!gn||nyOf(e).includes(gn));
/* 今の状態・お悩みを選んでいるときは、分類ごとの件数もそのタグに当てはまるものだけで数える */
const nyPool=()=>gn?allEntries().filter(e=>nyOf(e).includes(gn)):allEntries();const setA=a=>{ga=a;good=[...ga,...gs].join("・")};const setG=a=>{gs=a;good=[...ga,...gs].join("・")};
let grp="すべて";
try{const v=JSON.parse(localStorage.getItem("kz-tab")||"null");if(v)v.t=displayKind(v.t);if(v&&TABS.some(t=>t[0]===v.t)){tab=v.t;sub=v.s||"";grp=v.g&&GROUPS.some(g=>g[0]===v.g)?v.g:"すべて"}}catch(_){}
const save=()=>{try{localStorage.setItem("kz-tab",JSON.stringify({t:tab,s:sub,g:grp}))}catch(_){}};
const CBG=new Set([]);
const cbg=e=>{if(!CBG.has(e.id)||!SC[e.id])return"";const sv=seed;seed=11;const g=SC[e.id]();seed=sv;return `<svg class="cbg" viewBox="560 40 520 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`};
const vlen=t=>[...t].reduce((a,c)=>a+(/[ -~｡-ﾟ]/.test(c)?.55:1),0);
const fitName=(t,max=9)=>{t=t.replace(/（.+?）/,"");const n=vlen(t);if(n<=max)return `<span class="fit" style="--n:${Math.max(n,4).toFixed(2)}">${esc(t)}</span>`;
 const ch=[...t];let best=-1,bd=1e9;const kind=c=>/[ァ-ヿ]/.test(c)?"k":/[ぁ-ゟ]/.test(c)?"h":/[一-龯々]/.test(c)?"j":"o";
 for(let i=1;i<ch.length;i++){const a=ch[i-1],b=ch[i];let ok=/[・／ 　＝=]/.test(a)||b==="（";let w=ok?0:(kind(a)!==kind(b)&&kind(a)!=="o"&&kind(b)!=="o"?3:99);if(w>=99)continue;const d=Math.abs(vlen(ch.slice(0,i).join(""))-n/2)+w;if(d<bd){bd=d;best=i}}
 if(best<0)best=Math.ceil(ch.length/2);
 const l1=ch.slice(0,best).join("").replace(/[ 　]$/,""),l2=ch.slice(best).join("").replace(/^[ 　]/,"");
 return `<span class="fit two" style="--n:${Math.max(vlen(l1),vlen(l2),4).toFixed(2)}">${esc(l1)}<br>${esc(l2)}</span>`};
const cardDesign=(()=>{
const T={"文字":["#c9a66f","#221810","geometry"],"ルーン文字":["#91b7c5","#10202b","diamond"],"哲学者":["#93b8ad","#12211f","cloud"],"思想・智慧":["#95b9cb","#112331","geometry"],"感情":["#d89b9e","#321920","lotus"],"時間・運命":["#cba16c","#241d11","sun"],"人生・運命":["#b29ccf","#211832","diamond"],"人生・価値":["#d5b776","#231d10","sun"],"心・意識":["#af9ace","#1d1732","lotus"],"すべて":["#d4b77e","#211910","diamond"],"神":["#dabc7d","#211910","sun"],"仏":["#d7b36a","#41212c","lotus"],"神獣・霊獣":["#89c1a7","#10251f","cloud"],"神使":["#e0d3b3","#222222","gate"],"天使":["#c4d9ef","#192332","wing"],"悪魔":["#bd667a","#260c17","gothic"],"妖怪":["#aaa7c7","#171a28","moon"],"宇宙的存在":["#b1a0e7","#1b1731","galaxy"],"惑星":["#8baedb","#111d30","orbit"],"花":["#d5a9b7","#271922","flower"],"パワーストーン":["#b4a1d5","#22192c","gem"],"星座":["#a3b7eb","#151d32","star"],"数字":["#d4b687","#251e18","kazu"],"音・周波数":["#9fd2d4","#0f2224","orbit"],"チャクラ":["#d6a2c4","#2a1626","lotus"],"気・オーラ":["#a8d8c0","#0f2420","cloud"],"図形":["#c8b0ec","#1c1530","geometry"],"神具・法具":["#e0cc98","#221a10","gate"],"縁起物":["#eab0a0","#2a1414","flower"],"曼荼羅":["#d8b070","#241a0e","lotus"],"天界・神域":["#e8d28a","#262010","sun"],"浄土・仏国土":["#f0b8d0","#2a1420","lotus"],"冥界・死後世界":["#9a9ad0","#141428","moon"],"地獄・刑罰世界":["#e07a68","#2a1210","gothic"],"理想郷・楽園":["#98d8a8","#12261a","flower"],"魔境・精霊界":["#88c0b8","#102422","cloud"],"狭間・境界領域":["#c0b0e0","#1c1630","gate"],"宇宙・世界構造":["#90b0f0","#10183a","orbit"],"異界":["#b8a8e8","#1c1830","gate"],"神秘":["#c8b0ec","#1c1530","geometry"],"元素":["#a8c4ec","#101a2c","geometry"],"神・仏":["#e6ca8b","#211910","lotus"],"神獣・神使":["#89c5ac","#10251f","cloud"],"霊":["#bea2d8","#21172a","moon"],"宇宙":["#91b7e8","#111d30","orbit"],"自然":["#a8c88e","#1c2817","flower"],"エネルギー":["#9fd2d4","#0f2224","orbit"],"科学":["#a8c4ec","#101a2c","geometry"],"占い":["#d8acd9","#2b192d","geometry"]};const theme=k=>T[k]||T['すべて'];const style=k=>`--c:${theme(k)[0]};--b:${theme(k)[1]}`;
const cpaths={"sun": "M0 24V0H24 M3 10A7 7 0 0 0 10 3 M11.9 4.3L21.8 5.6 M11.3 6.4L16.0 8.2 M10.3 8.3L18.4 14.2 M8.8 9.9L12.0 13.7 M6.9 11.1L11.3 20.1 M4.9 11.8L5.9 16.7", "lotus": "M0 25V0H25 M3 3Q17 4 16 16Q4 17 3 3Z M3 3L12 12 M8 3Q20 2 22 10 M3 8Q2 20 10 22", "cloud": "M0 24V0H24 M4 11Q4 4 11 4Q16 4 16 9Q16 13 12 13Q9 13 9 10.5Q9 8.5 11 8.5 M16 9Q21 9 22 4 M4 11Q4 17 9 21", "gate": "M0 24V0H24 M4 4H21 M7 4V19 M4 9H17 M12 9V21", "wing": "M0 26V0H26 M3 3Q9 15 23 8 M3 3Q15 9 8 23 M6 6Q13 11 18 10 M6 6Q11 13 10 18", "gothic": "M0 25V0H25 M4 22V12Q4 4 12 4H22 M9 22V14Q9 9 14 9H22 M14.5 14.5L18.5 18.5 M18.5 14.5L14.5 18.5", "moon": "M0 24V0H24 M10.78 5.11A7 7 0 1 0 18.89 13.22A5.6 5.6 0 0 1 10.78 5.11Z M20 17.6L20.6 19.4L22.4 20L20.6 20.6L20 22.4L19.4 20.6L17.6 20L19.4 19.4Z", "galaxy": "M0 22V0H22 M3 13A10 10 0 0 0 13 3 M3 19A16 16 0 0 0 19 3 M9 5.6L9.85 8.15L12.4 9L9.85 9.85L9 12.4L8.15 9.85L5.6 9L8.15 8.15Z", "orbit": "M0 24V0H24 M3 13A10 10 0 0 0 13 3 M3 20A17 17 0 0 0 20 3 M13 11a2 2 0 1 0 0.01 0 M7.5 17.5a1.5 1.5 0 1 0 0.01 0", "flower": "M0 25V0H25 M11 11Q12.63 6.27 15.57 4.93L15.53 6.47L17.07 6.43Q15.73 9.37 11 11M11 11Q16.0 11.09 18.19 13.47L16.7 13.91L17.23 15.36Q14.01 14.99 11 11M11 11Q12.46 15.78 10.87 18.6L10.0 17.32L8.78 18.27Q8.13 15.1 11 11M11 11Q6.9 13.87 3.73 13.22L4.68 12.0L3.4 11.13Q6.22 9.54 11 11M11 11Q7.01 7.99 6.64 4.77L8.09 5.3L8.53 3.81Q10.91 6.0 11 11", "gem": "M0 25V0H25 M3 3L13 7L17 17L7 13Z M3 3L17 17 M13 7L7 13", "star": "M0 25V0H25 M11 5L12.5 9.5L17 11L12.5 12.5L11 17L9.5 12.5L5 11L9.5 9.5Z M20 2L20.5 3.5L22 4L20.5 4.5L20 6L19.5 4.5L18 4L19.5 3.5Z M4 18L4.5 19.5L6 20L4.5 20.5L4 22L3.5 20.5L2 20L3.5 19.5Z", "geometry": "M0 25V0H25 M3 18A15 15 0 0 0 18 3 M3 11A8 8 0 0 0 11 3 M13 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "diamond": "M0 24V0H24 M3 3L15 7L15 15L7 15Z M3 3L15 15", "kazu": "M0 24V0H24 M4 4H20 M4 8.5H15 M4 13H10 M4 4V20 M8.5 4V15 M13 4V10"};
function frame(k,plate=false){const motif=theme(k)[2], w=plate?400:120,h=plate?185:190,scale=plate?1.5:1;return `<svg class="frame" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><path d="M12 4H${w-12}L${w-4} 12V${h-12}L${w-12} ${h-4}H12L4 ${h-12}V12Z" stroke-width="${plate?1.5:.8}" vector-effect="non-scaling-stroke"/><path d="M15 8H${w-15}L${w-8} 15V${h-15}L${w-15} ${h-8}H15L8 ${h-15}V15Z" stroke-width=".5" opacity=".65" vector-effect="non-scaling-stroke"/>${[[9,9,0],[w-9,9,90],[w-9,h-9,180],[9,h-9,270]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${scale})" stroke-width=".8" opacity=".8"><path d="${cpaths[motif]||cpaths.diamond}"/></g>`).join('')}<path d="M${w/2-5} ${h-7}L${w/2} ${h-12}L${w/2+5} ${h-7}L${w/2} ${h-2}Z" fill="currentColor" opacity=".85"/></svg>`}
/* 一覧カードの紋章用：カテゴリ紋様（角飾りから外側のL字を除いたもの） */
const glyph=k=>(cpaths[theme(k)[2]]||cpaths.diamond).replace(/^M0 \d+V0H\d+ ?/,"");
return {theme,frame,glyph};
})();
const sevenBuddhaSeals={
  bibashi:{ink:"#ecc28c",wash:"#9a594e66",art:'<path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(64 128) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(86 113) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(108 98) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(130 83) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(152 68) rotate(31.51)"/><path d="M59 157 Q88 142 151 64" fill="none"/>'},
  shiki:{ink:"#ebe2ef",wash:"#75729a66",art:'<path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(0.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(45.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(90.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(135.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(180.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(225.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(270.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(315.00)"/><circle cx="110" cy="104" r="7" fill="currentColor" fill-opacity=".15"/>'},
  bishafu:{ink:"#d5df9c",wash:"#6d813f66",art:'<path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(-63.03)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(-63.03)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(-31.51)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(-31.51)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(0.00)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(0.00)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(31.51)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(31.51)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(63.03)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(63.03)"/><path d="M107 136 Q111 149 101 155" fill="none"/>'},
  kuruson:{ink:"#bbe1cb",wash:"#47796566",art:'<path d="M60 145 Q102 147 156 75" fill="none"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(72 140) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(72 140) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(87 128) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(87 128) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(102 116) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(102 116) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(117 104) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(117 104) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(132 92) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(132 92) rotate(78.50)"/>'},
  kunagon:{ink:"#f0b0a0",wash:"#a7465366",art:'<path d="M67 138 Q106 127 143 69 M111 111 Q129 113 153 107 M97 120 Q89 95 77 82" fill="none"/><circle cx="83" cy="106" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="83" cy="106" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="116" cy="131" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="116" cy="131" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="147" cy="117" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="147" cy="117" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="145" cy="85" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="145" cy="85" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="94" cy="83" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="94" cy="83" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="111" cy="97" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="111" cy="97" r="2" fill="currentColor" fill-opacity=".15"/>'},
  kashobutsu:{ink:"#dcc39f",wash:"#8d694b66",art:'<path d="M108 151 Q117 121 109 97 M61 99 Q109 78 160 99 M85 96 Q102 73 109 71 Q135 78 143 96 M72 102 V132 M91 94 V123 M139 94 V135 M152 98 V121 M109 146 Q89 148 80 155 M110 145 Q130 149 140 157" fill="none"/><circle cx="61" cy="94" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="80" cy="85" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="97" cy="78" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="121" cy="78" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="146" cy="86" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="160" cy="93" r="4" fill="currentColor" fill-opacity=".15"/>'},
  shaka:{ink:"#f7dda0",wash:"#92783c70",art:'<path d="M110 167 Q113 141 110 121 M110 143 C97 125 61 115 66 86 C70 66 95 64 110 86 C125 64 150 66 154 86 C159 115 123 125 110 143Z" fill="currentColor" fill-opacity=".15"/><path d="M110 82 V142 M110 112 L83 93 M110 123 L137 101" fill="none"/>'}
};
/* 如来のシンボル（既存データの持物・印・名の意味にもとづく）。大日如来は金剛界の種子 vaṃ（Noto Sans Siddham, SIL OFL 1.1 の字形） */
Object.assign(sevenBuddhaSeals,{
  amida:{ink:"#f2d79a",wash:"#9a7a3a66",art:"<circle cx=\"110\" cy=\"104\" r=\"24\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"14\"/><path d=\"M110 70L110 44M118.8 71.2L122.9 55.7M127 74.6L140 52M134 80L145.4 68.6M139.4 87L162 74M142.8 95.2L158.3 91.1M144 104L170 104M142.8 112.8L158.3 116.9M139.4 121L162 134M134 128L145.4 139.4M127 133.4L140 156M118.8 136.8L122.9 152.3M110 138L110 164M101.2 136.8L97.1 152.3M93 133.4L80 156M86 128L74.6 139.4M80.6 121L58 134M77.2 112.8L61.7 116.9M76 104L50 104M77.2 95.2L61.7 91.1M80.6 87L58 74M86 80L74.6 68.6M93 74.6L80 52M101.2 71.2L97.1 55.7\"/>"},
  yakushi:{ink:"#b9d4ef",wash:"#3f5f8a66",art:"<path d=\"M94 92Q76 104 82 126Q88 142 110 142Q132 142 138 126Q144 104 126 92Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M96 92H124V82H96Z\"/><path d=\"M93 82Q110 64 127 82\"/><circle cx=\"110\" cy=\"68\" r=\"4\"/><path d=\"M88 112Q110 120 132 112M86 124Q110 132 134 124\"/>"},
  ashuku:{ink:"#c6d8f0",wash:"#46608f66",art:"<circle cx=\"110\" cy=\"108\" r=\"40\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"108\" r=\"33\"/><path d=\"M90 96Q96 86 108 82M88 106Q90 100 93 96\"/><path d=\"M110 68V60\"/><circle cx=\"110\" cy=\"55\" r=\"5\"/><path d=\"M106 59Q98 66 96 76M114 59Q122 66 124 76\"/>"},
  hosho:{ink:"#f3d38a",wash:"#a07a2a66",art:"<path d=\"M110 56C104 72 80 84 80 108C80 128 95 138 110 138C125 138 140 128 140 108C140 84 116 72 110 56Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 70C106 84 94 94 94 110C94 120 101 126 110 126\"/><path d=\"M76.3 79.7Q62.9 79.7 62.5 68.1Q73.9 66.5 76.3 79.7Z\"/><path d=\"M91.4 68.1Q79.2 62.4 83.8 51.8Q94.8 55.1 91.4 68.1Z\"/><path d=\"M128.6 68.1Q125.2 55.1 136.2 51.8Q140.8 62.4 128.6 68.1Z\"/><path d=\"M143.7 79.7Q146.1 66.5 157.5 68.1Q157.1 79.7 143.7 79.7Z\"/><path d=\"M86 146H134M94 152H126\"/>"},
  fukujoju:{ink:"#bfe3c8",wash:"#3f7a5566",art:"<path d=\"M118.5 95.5L138.3 75.7M138.3 75.7Q135.8 61.1 151 63M138.3 75.7L155.3 58.7M138.3 75.7Q152.9 78.2 151 63\"/><path d=\"M118.5 112.5L138.3 132.3M138.3 132.3Q152.9 129.8 151 145M138.3 132.3L155.3 149.3M138.3 132.3Q135.8 146.9 151 145\"/><path d=\"M101.5 112.5L81.7 132.3M81.7 132.3Q84.2 146.9 69 145M81.7 132.3L64.7 149.3M81.7 132.3Q67.1 129.8 69 145\"/><path d=\"M101.5 95.5L81.7 75.7M81.7 75.7Q67.1 78.2 69 63M81.7 75.7L64.7 58.7M81.7 75.7Q84.2 61.1 69 63\"/><circle cx=\"110\" cy=\"104\" r=\"12\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"6\"/><circle cx=\"138.2842712474619\" cy=\"75.7157287525381\" r=\"3.5\"/><circle cx=\"138.2842712474619\" cy=\"132.2842712474619\" r=\"3.5\"/><circle cx=\"81.7157287525381\" cy=\"132.2842712474619\" r=\"3.5\"/><circle cx=\"81.7157287525381\" cy=\"75.7157287525381\" r=\"3.5\"/>"},
  rushana:{ink:"#f5dfa6",wash:"#9a7a3c66",art:"<path d=\"M110 76Q105 56.3 110 40Q115 56.3 110 76Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M119.6 77.7Q121.6 57.4 131.9 43.9Q131 60.9 119.6 77.7Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M128 82.6Q136.8 64.2 151.1 55Q144.5 70.7 128 82.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M134.2 90Q148.8 75.8 165.4 72Q153.9 84.5 134.2 90Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M137.6 99.1Q156.1 90.8 173 92.9Q157.9 100.7 137.6 99.1Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M137.6 108.9Q157.9 107.3 173 115.1Q156.1 117.2 137.6 108.9Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M134.2 118Q153.9 123.5 165.4 136Q148.8 132.2 134.2 118Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M128 125.4Q144.5 137.3 151.1 153Q136.8 143.8 128 125.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M119.6 130.3Q131 147.1 131.9 164.1Q121.6 150.6 119.6 130.3Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 132Q115 151.7 110 168Q105 151.7 110 132Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M100.4 130.3Q98.4 150.6 88.1 164.1Q89 147.1 100.4 130.3Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M92 125.4Q83.2 143.8 68.9 153Q75.5 137.3 92 125.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M85.8 118Q71.2 132.2 54.6 136Q66.1 123.5 85.8 118Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M82.4 108.9Q63.9 117.2 47 115.1Q62.1 107.3 82.4 108.9Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M82.4 99.1Q62.1 100.7 47 92.9Q63.9 90.8 82.4 99.1Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M85.8 90Q66.1 84.5 54.6 72Q71.2 75.8 85.8 90Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M92 82.6Q75.5 70.7 68.9 55Q83.2 64.2 92 82.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M100.4 77.7Q89 60.9 88.1 43.9Q98.4 57.4 100.4 77.7Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M112.8 88.2Q110.5 73 117.3 62.6Q120.1 74.7 112.8 88.2Z\"/><path d=\"M122.3 93.7Q130.3 80.6 142.2 77Q136.6 88 122.3 93.7Z\"/><path d=\"M126 104Q140.6 99.2 152 104Q140.6 108.8 126 104Z\"/><path d=\"M122.3 114.3Q136.6 120 142.2 131Q130.3 127.4 122.3 114.3Z\"/><path d=\"M112.8 119.8Q120.1 133.3 117.3 145.4Q110.5 135 112.8 119.8Z\"/><path d=\"M102 117.9Q98.9 132.9 89 140.4Q90.5 128.1 102 117.9Z\"/><path d=\"M95 109.5Q82.9 119 70.5 118.4Q79.6 109.9 95 109.5Z\"/><path d=\"M95 98.5Q79.6 98.1 70.5 89.6Q82.9 89 95 98.5Z\"/><path d=\"M102 90.1Q90.5 79.9 89 67.6Q98.9 75.1 102 90.1Z\"/><circle cx=\"110\" cy=\"104\" r=\"12\" fill=\"currentColor\" fill-opacity=\".15\"/>"},
  taho:{ink:"#ecc89a",wash:"#8a5e3a66",art:"<path d=\"M80 150H140M86 150V142H134V150\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M90 142V120H130V142\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M78 120Q110 104 142 120Z\"/><path d=\"M96 112Q96 92 110 92Q124 92 124 112\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M84 92Q110 80 136 92Z\"/><path d=\"M110 80V48M104 74H116M104 68H116M104 62H116M104 56H116\"/><circle cx=\"110\" cy=\"46\" r=\"3\"/>"},
  hodo:{ink:"#f0c4a8",wash:"#9a4e3a66",art:"<path d=\"M110 54V156\"/><circle cx=\"110\" cy=\"48\" r=\"5\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M88 66Q110 58 132 66L128 74Q110 68 92 74Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M94 74V128L100 122L106 130V72M114 72V130L120 122L126 128V74\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M88 66L84 84M132 66L136 84\"/>"},
  kaifuke:{ink:"#f2c2cc",wash:"#9a4a5e66",art:"<path d=\"M110 130C94 112 96 86 110 70C124 86 126 112 110 130Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 130C88 128 76 106 80 86C96 92 108 110 110 130Z\"/><path d=\"M110 130C132 128 144 106 140 86C124 92 112 110 110 130Z\"/><path d=\"M110 132C82 138 62 122 58 106C78 102 100 114 110 132Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 132C138 138 158 122 162 106C142 102 120 114 110 132Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M78 142Q110 154 142 142\"/>"},
  tenkurai:{ink:"#c8c6f0",wash:"#4e4a8a66",art:"<path d=\"M70 80V128Q110 148 150 128V80\" fill=\"currentColor\" fill-opacity=\".15\"/><ellipse cx=\"110\" cy=\"80\" rx=\"40\" ry=\"12\"/><ellipse cx=\"110\" cy=\"80\" rx=\"34\" ry=\"9\"/><path d=\"M70 128Q110 148 150 128\"/><path d=\"M82 92Q110 104 138 92M82 116Q110 128 138 116\"/><path d=\"M94 64L84 48M126 64L136 48\"/>"},
  issaichiin:{ink:"#f4ead2",wash:"#9a6a3a66",art:"<path d=\"M110 70L144 130H76Z\" fill=\"currentColor\" fill-opacity=\".38\"/><path d=\"M110 84L132 122H88Z\"/><path d=\"M87 149.8Q88.1 161.5 79 163.7Q76.3 154.7 87 149.8Z\"/><path d=\"M70.2 133Q65.3 143.7 56.3 141Q58.5 131.9 70.2 133Z\"/><path d=\"M64 110Q54.4 116.8 48 110Q54.4 103.2 64 110Z\"/><path d=\"M70.2 87Q58.5 88.1 56.3 79Q65.3 76.3 70.2 87Z\"/><path d=\"M87 70.2Q76.3 65.3 79 56.3Q88.1 58.5 87 70.2Z\"/><path d=\"M110 64Q103.2 54.4 110 48Q116.8 54.4 110 64Z\"/><path d=\"M133 70.2Q131.9 58.5 141 56.3Q143.7 65.3 133 70.2Z\"/><path d=\"M149.8 87Q154.7 76.3 163.7 79Q161.5 88.1 149.8 87Z\"/><path d=\"M156 110Q165.6 103.2 172 110Q165.6 116.8 156 110Z\"/><path d=\"M149.8 133Q161.5 131.9 163.7 141Q154.7 143.7 149.8 133Z\"/><path d=\"M133 149.8Q143.7 154.7 141 163.7Q131.9 161.5 133 149.8Z\"/>"},
  shijoko:{ink:"#f6c88a",wash:"#a0562a66",art:"<circle cx=\"110\" cy=\"104\" r=\"26\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 66L122.4 57.6L129 71.1L143.9 70.1L142.9 85L156.4 91.6L148 104L156.4 116.4L142.9 123L143.9 137.9L129 136.9L122.4 150.4L110 142L97.6 150.4L91 136.9L76.1 137.9L77.1 123L63.6 116.4L72 104L63.6 91.6L77.1 85L76.1 70.1L91 71.1L97.6 57.6L110 66Z\"/><circle cx=\"110\" cy=\"42\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"158.2\" cy=\"65\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"170.6\" cy=\"116.9\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"138.1\" cy=\"159.2\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"84.8\" cy=\"160.6\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"50.1\" cy=\"120\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"59.8\" cy=\"67.6\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"106.8\" cy=\"42.1\" r=\"2.4\" fill=\"currentColor\" fill-opacity=\".15\"/>"},
  tanjobutsu:{ink:"#f2d8a8",wash:"#8a6a3a66",art:"<circle cx=\"110\" cy=\"62\" r=\"9\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 72V112M110 112L102 134M110 112L118 134M110 80L94 64L92 46M110 80L126 96L130 112\"/><path d=\"M80 146Q110 132 140 146Q110 158 80 146Z\" fill=\"currentColor\" fill-opacity=\".15\"/>"},
  seiryojishaka:{ink:"#e6d2b0",wash:"#7a604466",art:"<circle cx=\"110\" cy=\"104\" r=\"26\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"30\"/><circle cx=\"110\" cy=\"104\" r=\"54\"/><path d=\"M110 74Q115.6 64.4 122.6 53.5\"/><path d=\"M120.3 75.8Q128.8 68.7 139.1 60.9\"/><path d=\"M129.3 81Q139.7 77.2 152.1 73.4\"/><path d=\"M136 89Q147.1 89 160 89.7\"/><path d=\"M139.5 98.8Q150 102.6 161.9 107.6\"/><path d=\"M139.5 109.2Q148 116.4 157.5 125.2\"/><path d=\"M136 119Q141.5 128.6 147.4 140.1\"/><path d=\"M129.3 127Q131.2 137.9 132.8 150.7\"/><path d=\"M120.3 132.2Q118.3 143.1 115.4 155.7\"/><path d=\"M110 134Q104.4 143.6 97.4 154.5\"/><path d=\"M99.7 132.2Q91.2 139.3 80.9 147.1\"/><path d=\"M90.7 127Q80.3 130.8 67.9 134.6\"/><path d=\"M84 119Q72.9 119 60 118.3\"/><path d=\"M80.5 109.2Q70 105.4 58.1 100.4\"/><path d=\"M80.5 98.8Q72 91.6 62.5 82.8\"/><path d=\"M84 89Q78.5 79.4 72.6 67.9\"/><path d=\"M90.7 81Q88.8 70.1 87.2 57.3\"/><path d=\"M99.7 75.8Q101.7 64.9 104.6 52.3\"/>"},
  kakoshichibutsu:{ink:"#f0dca8",wash:"#7a6a4466",art:"<circle cx=\"70\" cy=\"118\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"70\" cy=\"118\" r=\"3.5\"/><circle cx=\"75.4\" cy=\"98\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"75.4\" cy=\"98\" r=\"3.5\"/><circle cx=\"90\" cy=\"83.4\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"90\" cy=\"83.4\" r=\"3.5\"/><circle cx=\"110\" cy=\"78\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"78\" r=\"3.5\"/><circle cx=\"130\" cy=\"83.4\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"130\" cy=\"83.4\" r=\"3.5\"/><circle cx=\"144.6\" cy=\"98\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"144.6\" cy=\"98\" r=\"3.5\"/><circle cx=\"150\" cy=\"118\" r=\"8\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"150\" cy=\"118\" r=\"3.5\"/><path d=\"M66 136Q110 160 154 136\"/>"},
  ichijikinrin:{ink:"#f6d47e",wash:"#9a7a2a66",art:"<circle cx=\"110\" cy=\"104\" r=\"44\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"36\"/><circle cx=\"110\" cy=\"104\" r=\"9\"/><path d=\"M110 95L110 68M116.4 97.6L135.5 78.5M119 104L146 104M116.4 110.4L135.5 129.5M110 113L110 140M103.6 110.4L84.5 129.5M101 104L74 104M103.6 97.6L84.5 78.5\"/><path d=\"M104.6 60.3L110 46L115.4 60.3\"/><path d=\"M137.1 69.3L151 63L144.7 76.9\"/><path d=\"M153.7 98.6L168 104L153.7 109.4\"/><path d=\"M144.7 131.1L151 145L137.1 138.7\"/><path d=\"M115.4 147.7L110 162L104.6 147.7\"/><path d=\"M82.9 138.7L69 145L75.3 131.1\"/><path d=\"M66.3 109.4L52 104L66.3 98.6\"/><path d=\"M75.3 76.9L69 63L82.9 69.3\"/>"},
  sonsho:{ink:"#efe2c0",wash:"#7a6a5066",art:"<path d=\"M74 140Q74 100 110 100Q146 100 146 140Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M94 102Q94 80 110 80Q126 80 126 102\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M80.6 71L66.7 63M88.1 62L77.9 49.7M98.4 56.1L92.9 41M110 54L110 38M121.6 56.1L127.1 41M131.9 62L142.1 49.7M139.4 71L153.3 63\"/><path d=\"M70 140H150\"/>"},
  byakusangai:{ink:"#f4f0e6",wash:"#6a6a7a66",art:"<path d=\"M62 98Q110 50 158 98Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M62 98Q70 106 78 98Q86 106 94 98Q102 106 110 98Q118 106 126 98Q134 106 142 98Q150 106 158 98\"/><path d=\"M110 62V152M110 152Q110 158 104 158\"/><circle cx=\"110\" cy=\"58\" r=\"3.5\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M86 70L110 98L134 70\"/>"},
  gokoshiyui:{ink:"#e8c890",wash:"#7a5a3a66",art:"<circle cx=\"110\" cy=\"104\" r=\"54\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"5.2\"/><path d=\"M107.8 104a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"88\" r=\"5.2\"/><path d=\"M107.8 88a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"123.9\" cy=\"96\" r=\"5.2\"/><path d=\"M121.7 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"123.9\" cy=\"112\" r=\"5.2\"/><path d=\"M121.7 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"120\" r=\"5.2\"/><path d=\"M107.8 120a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"96.1\" cy=\"112\" r=\"5.2\"/><path d=\"M93.9 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"96.1\" cy=\"96\" r=\"5.2\"/><path d=\"M93.9 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"118\" cy=\"74.1\" r=\"5.2\"/><path d=\"M115.8 74.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"131.9\" cy=\"82.1\" r=\"5.2\"/><path d=\"M129.7 82.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.9\" cy=\"96\" r=\"5.2\"/><path d=\"M137.7 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.9\" cy=\"112\" r=\"5.2\"/><path d=\"M137.7 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"131.9\" cy=\"125.9\" r=\"5.2\"/><path d=\"M129.7 125.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"118\" cy=\"133.9\" r=\"5.2\"/><path d=\"M115.8 133.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"102\" cy=\"133.9\" r=\"5.2\"/><path d=\"M99.8 133.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"88.1\" cy=\"125.9\" r=\"5.2\"/><path d=\"M85.9 125.9a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.1\" cy=\"112\" r=\"5.2\"/><path d=\"M77.9 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.1\" cy=\"96\" r=\"5.2\"/><path d=\"M77.9 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"88.1\" cy=\"82.1\" r=\"5.2\"/><path d=\"M85.9 82.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"102\" cy=\"74.1\" r=\"5.2\"/><path d=\"M99.8 74.1a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"58\" r=\"5.2\"/><path d=\"M107.8 58a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"125.7\" cy=\"60.8\" r=\"5.2\"/><path d=\"M123.5 60.8a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.6\" cy=\"68.8\" r=\"5.2\"/><path d=\"M137.4 68.8a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"149.8\" cy=\"81\" r=\"5.2\"/><path d=\"M147.6 81a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"155.3\" cy=\"96\" r=\"5.2\"/><path d=\"M153.1 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"155.3\" cy=\"112\" r=\"5.2\"/><path d=\"M153.1 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"149.8\" cy=\"127\" r=\"5.2\"/><path d=\"M147.6 127a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"139.6\" cy=\"139.2\" r=\"5.2\"/><path d=\"M137.4 139.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"125.7\" cy=\"147.2\" r=\"5.2\"/><path d=\"M123.5 147.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"110\" cy=\"150\" r=\"5.2\"/><path d=\"M107.8 150a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"94.3\" cy=\"147.2\" r=\"5.2\"/><path d=\"M92.1 147.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.4\" cy=\"139.2\" r=\"5.2\"/><path d=\"M78.2 139.2a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"70.2\" cy=\"127\" r=\"5.2\"/><path d=\"M68 127a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"64.7\" cy=\"112\" r=\"5.2\"/><path d=\"M62.5 112a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"64.7\" cy=\"96\" r=\"5.2\"/><path d=\"M62.5 96a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"70.2\" cy=\"81\" r=\"5.2\"/><path d=\"M68 81a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"80.4\" cy=\"68.8\" r=\"5.2\"/><path d=\"M78.2 68.8a2.2 2.2 0 1 1 2.2 2.2\"/><circle cx=\"94.3\" cy=\"60.8\" r=\"5.2\"/><path d=\"M92.1 60.8a2.2 2.2 0 1 1 2.2 2.2\"/>"},
  shakasanzon:{ink:"#f2dca2",wash:"#8a6a3a66",art:"<circle cx=\"110\" cy=\"98\" r=\"24\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"98\" r=\"15\"/><circle cx=\"70\" cy=\"116\" r=\"15\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"70\" cy=\"116\" r=\"9\"/><circle cx=\"150\" cy=\"116\" r=\"15\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"150\" cy=\"116\" r=\"9\"/><path d=\"M58 146H162M78 146V136H142V146\"/>"},
  mikaeri:{ink:"#f2a888",wash:"#a0402a66",art:"<path d=\"M101.9 123.9L93.1 129.4L76.5 123.9L90.2 113.1L100.4 115.2M100.2 115.9L83.2 111.3L73.8 89.7L97 93.6L105.6 109M105.6 109L96.3 87.3L110 62L123.7 87.3L114.4 109M114.4 109L123 93.6L146.2 89.7L136.8 111.3L119.8 115.9M119.6 115.2L129.8 113.1L143.5 123.9L126.9 129.4L118.1 123.9Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 118L83.2 122.7M110 118L81 95.3M110 118L110 73.2M110 118L139 95.3M110 118L136.8 122.7\"/><path d=\"M110 118Q112 136 106 150\"/>"},
  shichibutsuyakushi:{ink:"#bcd6f0",wash:"#3f5a8a66",art:"<path d=\"M70.4 149.6Q64.4 141.6 70.4 133.6Q76.4 141.6 70.4 149.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M54 110Q48 102 54 94Q60 102 54 110Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M70.4 70.4Q64.4 62.4 70.4 54.4Q76.4 62.4 70.4 70.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 54Q104 46 110 38Q116 46 110 54Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M149.6 70.4Q143.6 62.4 149.6 54.4Q155.6 62.4 149.6 70.4Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M166 110Q160 102 166 94Q172 102 166 110Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M149.6 149.6Q143.6 141.6 149.6 133.6Q155.6 141.6 149.6 149.6Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M98 100Q88 108 92 122Q96 132 110 132Q124 132 128 122Q132 108 122 100Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M100 100H120V92H100Z\"/>"},
  nentobutsu:{ink:"#f6cf88",wash:"#9a5a2a66",art:"<path d=\"M110 96Q96 80 110 56Q124 80 110 96Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 92Q104 84 110 72Q116 84 110 92Z\"/><path d=\"M84 100Q110 112 136 100Z\" fill=\"currentColor\" fill-opacity=\".15\"/><path d=\"M110 106V140M96 140H124M90 148H130\"/>"},
  jusanbutsu:{ink:"#e6d6b2",wash:"#6a5a4a66",art:"<circle cx=\"110\" cy=\"54\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"133.2\" cy=\"59.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"151.1\" cy=\"75.6\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"159.6\" cy=\"98\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"156.8\" cy=\"121.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"143.2\" cy=\"141.4\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"122\" cy=\"152.5\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"98\" cy=\"152.5\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"76.8\" cy=\"141.4\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"63.2\" cy=\"121.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"60.4\" cy=\"98\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"68.9\" cy=\"75.6\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"86.8\" cy=\"59.7\" r=\"6.5\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"20\" fill=\"currentColor\" fill-opacity=\".15\"/><circle cx=\"110\" cy=\"104\" r=\"12\"/>"},
  dainichi:{ink:"#f7dda0",wash:"#8a2a2a70",art:"<g transform=\"translate(110 104) scale(.112) translate(-310 392.5)\" stroke=\"none\" fill=\"currentColor\"><path d=\"M424 110Q350 59 322.5 19.5Q295 -20 295 -58Q230 -92 171.5 -131.0Q113 -170 76.5 -216.0Q40 -262 40 -318Q40 -356 73.5 -387.0Q107 -418 160.5 -448.0Q214 -478 274 -514Q220 -550 192.5 -573.0Q165 -596 155.0 -611.0Q145 -626 145 -638Q145 -652 157 -659Q178 -646 202 -637Q220 -666 255 -666Q284 -666 308.5 -655.5Q333 -645 367 -645Q400 -645 432.5 -654.5Q465 -664 490 -683L580 -620Q539 -573 488.0 -535.5Q437 -498 385 -465V-50Q385 -3 399.0 26.5Q413 56 447 84ZM130 -257Q130 -219 168.5 -185.0Q207 -151 295 -100V-412Q249 -385 211.5 -360.0Q174 -335 152.0 -309.5Q130 -284 130 -257ZM333 -759 242 -821 336 -895 426 -832Z\"/></g>"}
});
/* 一覧カード：キャラクター画像は使わず、印の漢字・紋章・カテゴリ紋様で表す（詳細画面の画像は別） */
const cardHash=t=>[...t].reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,7);
const cardRing=e=>{
 const g=cardDesign.glyph(kd(e)),h=cardHash(e.id),n=8,a0=h%45;
 let o="";for(let i=0;i<n;i++){const a=a0+i*360/n;
  o+=`<g transform="rotate(${a}) translate(0 -81) rotate(-135) scale(.44) translate(-12 -12)"><path d="${g}"/></g><circle r="1.6" transform="rotate(${a+180/n}) translate(0 -88)" fill="currentColor" stroke="none"/>`}
 return `<svg class="emb-ring" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle r="95" stroke-width=".9" opacity=".6"/><circle r="91" stroke-width=".5" opacity=".35"/><g stroke-width="1.6" opacity=".8">${o}</g><circle r="71" style="stroke:var(--c)" stroke-width="1.2" opacity=".75"/><circle r="75" style="stroke:var(--c)" stroke-width=".5" opacity=".5"/></svg>`};
/* テーマのシンボル（24×24・線画）。色は vocab.js の NE の色を使う */
const THEME_ICON={
 "感謝":'<path d="M12 19 4 11a4.5 4.5 0 0 1 8-5 4.5 4.5 0 0 1 8 5Z"/>',
 "希望":'<path d="m12 2 2.5 7L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-3Z"/>',
 "安らぎ":'<path d="M3 11q4-5 9 0t9 0M3 16q4-5 9 0t9 0"/>',
 "愛":'<path d="M12 20C5 15 3 11.5 4.5 8.5 6 5.5 10 5.5 12 9c2-3.5 6-3.5 7.5-.5C21 11.5 19 15 12 20Z"/>',
 "慈悲":'<path d="M12 19C8 16 7 12 12 5c5 7 4 11 0 14Z"/><path d="M12 19C6 19 3 15 3 11c4 0 7 3 9 8Zm0 0c6 0 9-4 9-8-4 0-7 3-9 8Z"/>',
 "癒やし":'<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14Z"/><path d="M5 19 14 10"/>',
 "勇気":'<path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-11 3 2 5 5 5 8 1-1 1.5-2 1.5-3 1.5 1.5 1.5 3.5 1.5 6 0 3-2 6-6 6Z"/>',
 "守護":'<path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6Z"/><path d="M12 8v8M9 11h6"/>',
 "浄化":'<path d="M12 3C9 8 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 8 12 3Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
 "豊かさ":'<path d="M12 21V8"/><path d="M12 8c-2-1-3-3-2-5 2 1 3 3 2 5Zm0 0c2-1 3-3 2-5-2 1-3 3-2 5Z"/><path d="M12 13c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Zm0 4c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Z"/>',
 "調和":'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a4.25 4.25 0 0 1 0 8.5 4.25 4.25 0 0 0 0 8.5"/><circle cx="12" cy="7.75" r="1" fill="currentColor"/><circle cx="12" cy="16.25" r="1"/>',
 "智慧":'<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/>',
 "自由":'<path d="M2.5 8.5c3.5-.5 7 1.5 9.5 5.5 2.5-4 6-6 9.5-5.5-4 1.5-7 4.5-9.5 9.5C9.5 13 6.5 10 2.5 8.5Z"/><path d="M12 14v-3.5"/><circle cx="12" cy="9" r="1.2"/>',
 "変容":'<path d="M12 7v12"/><path d="M12 11C9 5 4 5 4 8s3 4 8 3Zm0 0c3-6 8-6 8-3s-3 4-8 3Zm0 1c-4 0-7 2-6 5s4 1 6-5Zm0 0c4 0 7 2 6 5s-4 1-6-5Z"/>',
 "成長":'<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6Zm0-2c0-4 3-6 7-6 0 4-3 6-7 6Z"/><path d="M8 21h8"/>',
 "決断力":'<path d="M12 2.5 14 5v11h-4V5Z"/><path d="M7 16h10M12 16v5M10.5 21h3"/>',
 "生命力":'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
 "直感":'<path d="M15 3.5a8.5 8.5 0 1 0 5.5 14A7 7 0 0 1 15 3.5Z"/><path d="M18 6.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6Z" fill="currentColor"/>',
 "恐れ":'<circle cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01" stroke-width="2.6"/><path d="M8.5 16c1-1 2-1 2.5 0s1.5 1 2.5 0 2-1 2.5 0"/>',
 "不安":'<path d="M7 14a4 4 0 1 1 .8-7.9A5.5 5.5 0 0 1 18.5 7 3.5 3.5 0 0 1 18 14Z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
 "執着":'<rect x="2.5" y="9" width="10" height="6" rx="3"/><rect x="11.5" y="9" width="10" height="6" rx="3"/>',
 "孤独":'<circle cx="12" cy="7" r="3"/><path d="M6.5 21c0-4 2.5-7 5.5-7s5.5 3 5.5 7"/><path d="M2 21h20"/>',
 "自己否定":'<circle cx="12" cy="8" r="3"/><path d="M6.5 20c0-3.5 2.5-6 5.5-6s5.5 2.5 5.5 6"/><path d="M4 4l16 16"/>',
 "自己受容":'<path d="M12 20C5 15 3 11.5 4.5 8.5 6 5.5 10 5.5 12 9c2-3.5 6-3.5 7.5-.5C21 11.5 19 15 12 20Z"/><circle cx="12" cy="12" r="10"/>',
 "怒り":'<path d="M9 3v4c0 1-1 2-2 2H3M15 3v4c0 1 1 2 2 2h4M9 21v-4c0-1-1-2-2-2H3M15 21v-4c0-1 1-2 2-2h4"/>',
 "嫉妬":'<path d="M2.5 13S6 8 12 8s9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5Z"/><circle cx="12" cy="13" r="2.6"/><path d="M5 7l3 2M19 7l-3 2"/>',
 "欲望":'<path d="M9 4h6l-1.5 3c4 1.5 6 5 6 8.5 0 3-2 4.5-7.5 4.5S4.5 18.5 4.5 15.5c0-3.5 2-7 6-8.5Z"/><path d="M10 13.5c0-1 1-1.5 2-1.5s2 .5 2 1.5-4 1-4 2.5 1 1.5 2 1.5 2-.5 2-1.5M12 10.5v1.5M12 17v1"/>',
 "依存":'<path d="M8 3v5M12 3v5M6 8h8v3a4 4 0 0 1-8 0Z"/><path d="M10 15v3c0 2 1.5 3 3.5 3H20"/>',
 "傲慢":'<path d="M3 9l4 3 5-7 5 7 4-3-2 10H5Z"/><path d="M5 19h14"/>',
 "怠惰":'<path d="M4 6h6l-6 7h6M13 11h4l-4 5h4M18 4h3l-3 3.5h3"/>',
 "人間関係":'<circle cx="8" cy="8" r="2.8"/><circle cx="16" cy="8" r="2.8"/><path d="M3 20c0-4 2.2-7 5-7 1.6 0 3 1 4 2.5 1-1.5 2.4-2.5 4-2.5 2.8 0 5 3 5 7"/>',
 "過去":'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path d="M9 19h6"/>',
 "試練":'<path d="M3 20h4v-4h4v-4h4V8h4V4"/><path d="M19 4v-.5M19 4l2-1"/>',
 "迷い":'<path d="M12 22V3"/><path d="M12 5h7l2 2-2 2h-7M12 11H5l-2 2 2 2h7"/>',
 "悲しみ":'<path d="M4 9c2 2 6 2 8 0M12 9c2 2 6 2 8 0"/><path d="M8 13c-1.5 2.5-2.5 4-2.5 5.2a2.5 2.5 0 0 0 5 0c0-1.2-1-2.7-2.5-5.2Z"/>',
 "幸運":'<path d="M12 12C9 12 6 10 7 7s5-2 5 5Zm0 0c0-3 2-6 5-5s2 5-5 5Zm0 0c3 0 6 2 5 5s-5 2-5-5Zm0 0c0 3-2 6-5 5s-2-5 5-5Z"/><path d="M12 12c1 3 2 6 5 9"/>'
};
const THEME_COL=Object.fromEntries([...NE,...NT].map(([n,,c])=>[n,c]));
const themeSvg=(n,cls="")=>`<svg${cls?` class="${cls}"`:""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="--tc:${THEME_COL[n]}" aria-hidden="true">${THEME_ICON[n]}</svg>`;
const themeIcons=e=>{const t=(e.en||[]).filter(n=>THEME_ICON[n]).slice(0,4);return t.length?`<span class="thm" aria-label="テーマ：${t.join("・")}">${t.map(n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="--tc:${THEME_COL[n]}"><title>${n}</title>${THEME_ICON[n]}</svg>`).join("")}</span>`:`<span class="thm" aria-hidden="true"></span>`};
const card=e=>{
 const seal=Object.hasOwn(sevenBuddhaSeals,e.id)?sevenBuddhaSeals[e.id]:null;
 const stamp=letterArt(e)|| (seal?`<svg viewBox="22 16 176 176" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g stroke-width="1.65">${seal.art}</g></svg>`:e.id==="satan"?`<span class="stamp-satan-glyph">${e.ch}</span>`:esc(e.ch));
 const yomi=String(e.yomi||"").split("／")[0].trim(),art=cardArt(e);
 return `<a class="card vc em${e.scriptType?" letter-card":""}${seal?" seven-buddha-card":""}${art?" has-art":""}" data-kind="${esc(kd(e))}" data-script="${esc(e.scriptType||"")}" href="#${e.id}" title="${esc(e.name)}${yomi?`（${esc(yomi)}）`:""}${(e.en||[]).length?`\nテーマ：${esc(e.en.join("・"))}`:""}" style="--c:${seal?seal.wash.slice(0,7):e.col};--k:${(TICON[kd(e)]||["","#c9a24a"])[1]};--frame-color:${cardDesign.theme(kd(e))[0]}${seal?`;--seal-ink:${seal.ink};--seal-wash:${seal.wash}`:""}">${cardDesign.frame(kd(e))}${art?`<img class="cart" src="${art.s}" alt="" width="240" height="320" loading="lazy" decoding="async">`:""}<span class="thumb emb" aria-hidden="true">${cardRing(e)}<span class="stamp" style="--c:${seal?seal.wash.slice(0,7):e.col}">${stamp}</span>${yomi?`<span class="emb-yomi${[...yomi].length>11?" long":""}">${esc(yomi)}</span>`:""}</span><small class="no">${e.no}</small>${bonji(e)}${entSym(e)}<b>${fitName(e.name)}</b>${searchMatchNote(e)}</a>`;
};
/* スマートフォン版の一覧行：シンボル・読み・名前・分類／中分類・矢印（カード絵がある項目だけ小さな画像を遅延読み込み） */
const rowCls=new Map();
const rowClass=e=>{if(rowCls.has(e.id))return rowCls.get(e.id);let v;
 if(e.fortune)v=e.kind+(e.fsub?"／"+e.fsub:"");
 else{const T=TABS.find(t=>t[0]!=="すべて"&&t[1](e)),S=T&&T[2].find(x=>x[1](e));v=T?T[0]+(S?"／"+S[0]:""):kd(e)}
 rowCls.set(e.id,v);return v};
const ROW_ARROW='<svg class="ri-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const row=e=>{
 if(e.fortune){const x=e.fortune.item,c=x.color||"#d8acd9";
  return `<a class="ri" href="#${esc(e.id)}" data-kind="${esc(e.kind)}" style="--rc:${c};--sc:${c}"><span class="ri-sym" aria-hidden="true">${esc(x.symbol||"札")}</span><span class="ri-txt"><b class="ri-name">${esc(e.name)}</b><small class="ri-cat">${esc(rowClass(e))}</small></span>${ROW_ARROW}</a>`}
 const k=kd(e),seal=Object.hasOwn(sevenBuddhaSeals,e.id)?sevenBuddhaSeals[e.id]:null;
 const sym=letterArt(e)||(seal?`<svg viewBox="22 16 176 176" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="2.4">${seal.art}</g></svg>`:esc(e.ch||""));
 const yomi=String(e.yomi||"").split("／")[0].trim(),art=cardArt(e);
 return `<a class="ri" href="#${esc(e.id)}" data-kind="${esc(k)}" style="--rc:${cardDesign.theme(k)[0]};--sc:${seal?seal.wash.slice(0,7):e.col}${seal?`;--si:${seal.ink}`:""}"><span class="ri-sym${seal?" seal":""}${art?" has-art":""}" aria-hidden="true">${art?`<img src="${art.s}" alt="" width="240" height="320" loading="lazy" decoding="async">`:sym}</span><span class="ri-txt">${yomi?`<small class="ri-yomi">${esc(yomi)}</small>`:""}<b class="ri-name">${esc(e.name)}</b><small class="ri-cat">${esc(rowClass(e))}</small>${searchMatchNote(e)}</span>${ROW_ARROW}</a>`;
};
const curTab=()=>TABS.find(t=>t[0]===tab)||TABS[0];
const TICON={"すべて":["全","#c9361b"],"神":["神","#c98a1a"],"仏":["仏","#b8862a"],"天使":["翼","#6a8ad0"],"悪魔":["魔","#a8203a"],"宇宙的存在":["星","#6a5ad0","宇宙"],"妖怪":["妖","#d0602a"],"神獣・霊獣":["獣","#2f9a6a","神獣"],"パワーストーン":["石","#9a5ad0","石"],"惑星":["惑","#3a6ad8"],"星座":["座","#4a5ab0"],"数字":["数","#d07a1a"],"タロットカード":["札","#b99ad9"],"神使":["使","#c87a3a"],"花":["花","#d06a9a"],"音・周波数":["音","#2a9aa0"],"チャクラ":["輪","#b0508a"],"気・オーラ":["気","#3fa88a"],"図形":["図","#8a6ad0"],"神具・法具":["具","#b8902a"],"縁起物":["福","#d0503a"],"曼荼羅":["曼","#b8862a"],"天界・神域":["天","#e8d28a"],"浄土・仏国土":["浄","#f0b8d0"],"冥界・死後世界":["冥","#9a9ad0"],"地獄・刑罰世界":["獄","#e07a68"],"理想郷・楽園":["楽","#98d8a8"],"魔境・精霊界":["境","#88c0b8"],"狭間・境界領域":["狭","#c0b0e0"],"宇宙・世界構造":["宇","#90b0f0"],"元素":["元","#4a8ad8"]};
const CAT={"すべて":"all","神":"kami","天使":"kami","仏":"hotoke","悪魔":"akuma","妖怪":"yokai","神獣・霊獣":"shinju","惑星":"cosmos","星座":"cosmos","宇宙的存在":"cosmos","数字":"kazu","タロットカード":"kazu","パワーストーン":"all","神使":"kami","花":"all","音・周波数":"cosmos","チャクラ":"cosmos","気・オーラ":"cosmos","図形":"kazu","神具・法具":"kami","縁起物":"kami","曼荼羅":"hotoke","天界・神域":"kami","浄土・仏国土":"hotoke","冥界・死後世界":"yokai","地獄・刑罰世界":"akuma","理想郷・楽園":"all","魔境・精霊界":"yokai","狭間・境界領域":"yokai","宇宙・世界構造":"cosmos","元素":"cosmos"};
const GCAT={"神・仏":"kami","神獣・神使":"shinju","霊":"yokai","宇宙":"cosmos","自然":"all","占い":"kazu","エネルギー":"cosmos","神秘":"kazu","異界":"yokai","科学":"cosmos"};
let sub2="";
const inGroup=(e,g)=>g==="すべて"||GROUPS.find(x=>x[0]===g)[1].includes(kindOf(e));
const foldKana=s=>s.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const textOf=e=>e.fortune?e.text:[e.name,e.yomi,e.ch,e.short,...e.tags,...e.keys,...e.en,...e.sh,...e.cardText.map(([title])=>title)].join(" ");
const compactSearch=s=>foldKana(s).replace(/\s+/g,"").replace(/賣/g,"売");
const kanaRomanValues="a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po vu".split(" ");
const kanaRoman=Object.fromEntries([...("あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゔ")].map((kana,i)=>[kana,
 kanaRomanValues[i]]));
const latinSearch=s=>s.normalize("NFD").replace(/\p{M}/gu,"").replace(/[^a-z0-9]/gi,"").toLowerCase();
const readingRoman=s=>{
 const kana=compactSearch(s);
 if(!/^[ぁ-ゖー]+$/.test(kana))return "";
 let geminate=false,result="";
 for(const token of kana.match(/[ぁ-ゖ][ゃゅょぁぃぅぇぉ]?|ー/g)||[]){
  if(token==="っ"){geminate=true;continue}
  if(token==="ー"){result+=result.match(/[aiueo]$/)?.[0]||"";continue}
  const base=kanaRoman[token[0]];
  if(!base)return "";
  let part=base;
  if(token.length===2){
   const vowel="ゃぁゅぅょぉぇぃ".includes(token[1])?["a","a","u","u","o","o","e","i"]["ゃぁゅぅょぉぇぃ".indexOf(token[1])]:"";
   const stem=base.slice(0,-1);
   part=stem+(/[ゃゅょ]/.test(token[1])&&!/^(sh|ch|j)$/.test(stem)?"y":"")+vowel;
  }
  result+=(geminate?(part.startsWith("ch")?"t":part[0]):"")+part;
  geminate=false;
 }
 return result;
};
const romanLongVowels=s=>s.replace(/ou|oo/g,"o").replace(/uu/g,"u");
const searchAliasLabel=/^(別名|異名|異称|呼び名|別の呼び名|別の書き方|別表記|表記|原表記|日本書紀での表記|古事記での名|ローマでの名|アッカド語名|シュメール名|漢訳名|梵名|サンスクリット名|正式名|中国語|英語名|略称|和名)$/;
const searchNameCache=new WeakMap();
const searchNames=e=>{
 let fields=searchNameCache.get(e);
 if(fields)return fields;
 const readings=String(e.yomi||"").split(/[／/、]/);
 const facts=e.facts||[];
 const english=facts.filter(([label,value])=>/^(英語|英語名|原語)$/.test(label)&&typeof value==="string")
  .flatMap(([label,value])=>value.split(/[、／\n()（）]/).map(name=>name.trim())
   .filter(name=>/^[\p{Script=Latin}\d]/u.test(name)).map(name=>[name,label==="原語"?"原語":"英語名"]));
 if(e.fortune?.item.en)english.push([e.fortune.item.en,"英語名"]);
 const aliases=facts.filter(([label,value])=>searchAliasLabel.test(label)&&typeof value==="string")
  .flatMap(([,value])=>value.replace(/<[^>]*>/g,"").split(/[、／\n]/));
 const field=(value,label)=>({value:value.trim(),label,key:compactSearch(value)});
 fields=[field(e.name,""),...readings.map(value=>field(value,"読み")),...aliases.map(value=>field(value,"別名"))];
 for(const [name,label] of english)fields.push({...field(name,label),latin:latinSearch(name)});
 for(const reading of readings){
  const roman=readingRoman(reading);
  if(roman)fields.push({...field(roman,"ローマ字"),latin:roman,roman:true});
 }
 searchNameCache.set(e,fields);
 return fields;
};
const searchMatch=(e,keyword,compact)=>{
 const fields=searchNames(e);
 const latin=/^[\p{Script=Latin}\p{M}0-9\s'’.-]+$/u.test(keyword)?latinSearch(keyword):"";
 const keyFor=field=>field.roman?romanLongVowels(latin):latin;
 const fieldKey=field=>field.roman?romanLongVowels(field.latin):field.latin;
 if(foldKana(e.name)===keyword)return {rank:-1,field:fields[0]};
 const exact=fields.findIndex(field=>field.key===compact||(latin&&field.latin&&fieldKey(field)===keyFor(field)));
 if(exact>=0)return {rank:exact===0?0:1,field:fields[exact]};
 const partial=fields.findIndex(field=>field.key.includes(compact)||(latin&&field.latin&&fieldKey(field).includes(keyFor(field))));
 if(partial>=0)return {rank:partial===0?2:3,field:fields[partial]};
 return foldKana(textOf(e)).includes(keyword)?{rank:4}:null;
};
const searchMatchNote=e=>{
 if(!q.trim()||vdFavMode)return "";
 const field=searchMatch(e,foldKana(q.trim()),compactSearch(q))?.field;
 if(field&&!field.label&&/[売賣]/.test(q)&&!foldKana(field.value).replace(/\s+/g,"").includes(foldKana(q).replace(/\s+/g,"")))return '<small class="search-match-note">表記ゆれで一致</small>';
 return field?.label?`<small class="search-match-note">${field.label}で一致 · ${esc(field.value)}</small>`: "";
};
/* 現在の条件（大分類・中分類・下位分類・内訳・テーマ/属性・フリーワード）に当てはまる項目 */
const selected=({query=q,group=grp,category=tab,subcategory=sub,detail=sub2,
 themes=gs,attributes=ga,need=gn}={})=>{
 const keyword=foldKana(query.trim()),compact=compactSearch(keyword);
 const [,matchesCategory,children]=TABS.find(([name])=>name===category)||TABS[0];
 const child=children.find(([name])=>name===subcategory);
 const inner=child&&fortuneSub2(category,subcategory).find(([name])=>name===detail);
 const entries=allEntries().filter(e=>(category==="タロットカード"||!e.id.startsWith("tarot/"))&&inGroup(e,group)&&matchesCategory(e)&&(!child||child[1](e))&&(!inner||inner[1](e))&&
  themes.every(g=>e.en.includes(g)||e.sh.includes(g))&&
  (!attributes.length||attributes.some(a=>e.at.includes(a)))&&
  (!need||nyOf(e).includes(need)));
 if(!compact)return entries;
 const matches=[];
 for(const e of entries){
  const match=searchMatch(e,keyword,compact);
  if(match)matches.push({e,rank:match.rank});
 }
 return matches.sort((a,b)=>a.rank-b.rank).map(({e})=>e);
};
// 候補は名前・読み・別名だけを比較し、短い入力や複数の誤字は補正しない。
const oneSearchEdit=(a,b)=>{
 if(a===b||Math.abs(a.length-b.length)>1)return false;
 if(a.length>b.length)[a,b]=[b,a];
 let i=0;
 while(i<a.length&&a[i]===b[i])i++;
 if(a.length!==b.length)return a.slice(i)===b.slice(i+1);
 return a.slice(i+1)===b.slice(i+1)||
  (a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
};
const searchSuggestions=(query,entries)=>{
 const compact=compactSearch(query);
 const kana=/^[ぁ-ゖー]{5,}$/.test(compact);
 const latin=/^[\p{Script=Latin}\p{M}'’.-]+$/u.test(compact)?latinSearch(compact):"";
 if(!kana&&latin.length<6)return [];
 const matches=[];
 for(const e of entries){
  for(const field of searchNames(e)){
   const candidate=kana?field.key:field.latin||field.key;
   if(!(kana?/^[ぁ-ゖー]+$/:/^[a-z]+$/).test(candidate))continue;
   if(!oneSearchEdit(kana?compact:latin,candidate))continue;
   matches.push(e);
   break;
  }
  if(matches.length===3)break;
 }
 return matches;
};
const emptySearchMarkup=()=>{
 const hasQuery=!!q.trim(),filtered=grp!=="すべて"||tab!=="すべて"||gs.length||ga.length||gn;
 const canRelax=hasQuery&&filtered&&selected({group:"すべて",category:"すべて",subcategory:"",detail:"",themes:[],attributes:[],need:""}).length>0;
 const nearby=hasQuery&&!canRelax?searchSuggestions(q,selected({query:""})):[];
 const links=nearby.map(e=>`<li><a href="#${esc(e.id)}">${esc(e.name)}</a></li>`).join("");
 return `<div class="empty"><p>見つかりませんでした。</p>${links?`<p>もしかして</p><ul>${links}</ul>`:""}${canRelax?'<button type="button" class="empty-reset" data-empty-relax>絞り込みを外して検索</button>':""}${hasQuery||filtered?'<button type="button" class="empty-reset" data-empty-reset>条件をすべてクリア</button>':""}</div>`;
};
const selLabel=()=>[grp,tab,sub,sub2].filter(v=>v&&v!=="すべて").join("　›　")||"すべて";
const categoryMarks={
 "すべて":'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
 "神・仏":THEME_ICON["慈悲"],
 "神獣・神使":'<ellipse cx="9" cy="5" rx="1.7" ry="2.6"/><ellipse cx="15" cy="5" rx="1.7" ry="2.6"/><ellipse cx="4" cy="10" rx="1.7" ry="2.5"/><ellipse cx="20" cy="10" rx="1.7" ry="2.5"/><path d="M5 18c0-3 4-8 7-8s7 5 7 8c0 5-5 2-7 2s-7 3-7-2Z"/>',
 "霊":THEME_ICON["直感"],
 "宇宙":'<circle cx="12" cy="12" r="7.5"/><ellipse cx="12" cy="12" rx="11.5" ry="3.2" transform="rotate(-32 12 12)"/>',
 "自然":THEME_ICON["癒やし"],
 "神秘":THEME_ICON["智慧"],
 "異界":'<path d="M3 20h18M5 20c0-6 3-9 7-9s7 3 7 9M12 3v5M7.5 6l1.8 2.6M16.5 6l-1.8 2.6"/>',
 "概念":'<circle cx="8.5" cy="12" r="6.5"/><circle cx="15.5" cy="12" r="6.5"/>',
 "哲学":'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 "エネルギー":'<path d="M2 12h4l3-9 5 18 3-9h5"/>',
 "科学":'<path d="M8 3h8M10 3v7L4 20h16l-6-10V3M8 14h8"/>',
 "占い":THEME_ICON["希望"],
 "家系図":'<path d="M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4"/>'
};
const categoryMark=n=>`<svg class="category-mark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">${categoryMarks[n]||categoryMarks["すべて"]}</svg>`;
const categoryArt=n=>catArt(n);
const renderTabs=()=>{document.body&&document.body.dataset&&(document.body.dataset.cat=(tab!=="すべて"&&CAT[tab])||GCAT[grp]||"all");
 $("tabs").innerHTML=[["すべて",null,"全","#c9361b"],...GROUPS].map(([n,cats,ic,col])=>{const c=nyPool().filter(e=>inGroup(e,n)).length;return `<button role="tab" data-g="${n}" aria-selected="${!isKinshipRoute()&&n===grp}" style="--c:${col}">${categoryArt(n)}<span class="ln">${n}</span><span class="sn" aria-hidden="true">${n}</span><small>${c}</small></button>`}).join("")+(KINSHIP_ENABLED?`<button type="button" role="tab" data-kinship aria-selected="${isKinshipRoute()}" style="--c:#c5a675">${categoryMark("家系図")}<span class="ln">家系図</span><span class="sn" aria-hidden="true">家系図</span></button>`:"");
 // 大分類を選ぶまで下位の選択肢を出さない。
 const group=GROUPS.find(g=>g[0]===grp);
 const filters=$("subtabs");
 filters.hidden=!group;
 filters.replaceChildren();
 if(group){
  const row=(title,names,attr,value)=>{
   const line=document.createElement("div");
   line.setAttribute("role","group");
   line.setAttribute("aria-label",title);
   line.className=attr==="c"?"crow":"srow";
   line.innerHTML=`<span${attr==="c"?' class="category-type-label"':""}>${attr==="c"?"中分類":"小分類"}</span><div>`+names.map(name=>
    `<button type="button" data-${attr}="${esc(name)}" aria-pressed="${name===value}">${esc(name||"すべて")}</button>`
   ).join("")+"</div>";
   if(names.length>6){
    const options=line.lastElementChild;
    const items=[...options.children].slice(5).filter(b=>b.getAttribute("aria-pressed")!=="true");
    const more=document.createElement("button");
    more.type="button";
    more.className="more-types";
    more.setAttribute("aria-controls",options.id="types-"+attr);
    const expand=open=>{
     for(const b of items)b.hidden=!open;
     more.setAttribute("aria-expanded",String(open));
     more.textContent=open?"閉じる −":"もっと見る ＋"+items.length;
    };
    more.onclick=()=>expand(more.getAttribute("aria-expanded")!=="true");
    options.append(more);
    expand(false);
   }
   filters.append(line);
  };
  row(grp,group[1],"c",tab);
  const children=curTab()[2];
  if(tab!=="すべて"&&children.length)row(tab+"の分類",children.map(x=>x[0]),"s",sub);
 }
 renderSide();typeof paintTop==="function"&&paintTop();keepSel();};
/* PC：左サイドバーのカテゴリ（大分類 › 中分類 › 小分類 のツリー。▸で開閉、選択中の枝は自動で開く） */
const SIDE_SYM={"神・仏":"神","神獣・神使":"神獣・霊獣","霊":"妖怪","宇宙":"宇宙的存在","自然":"花","占い":"星座","エネルギー":"気・オーラ","神秘":"図形","異界":"天界・神域","科学":"元素"};
const sideOpen=new Set();let sideLast="";
const renderSide=()=>{const el=$("side");if(!el)return;const P=nyPool(),n=f=>P.filter(f).length;
 /* 選んだ分類が変わったときだけ、その枝を自動で開く（閉じた状態は再描画で戻さない） */
 const pk=grp+"|"+tab;if(pk!==sideLast){sideLast=pk;if(grp!=="すべて")sideOpen.add("g:"+grp);if(tab!=="すべて")sideOpen.add("c:"+tab)}
 const CHEV='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5"/></svg>';
 const tog=(key,label,has)=>has?`<button type="button" class="stg" data-tg="${esc(key)}" aria-expanded="${sideOpen.has(key)}" aria-label="${esc(label)}の内訳を開閉">${CHEV}</button>`:`<span class="stg-sp" aria-hidden="true"></span>`;
 const item=(attr,on,ic,col,label,c,cls)=>`<button type="button" class="${cls}" ${attr} aria-current="${on}" style="--c:${col}">${ic?`<i class="sym" data-m="${ic}" aria-hidden="true"></i>`:""}<span>${label}</span><small>${c}</small></button>`;
 el.innerHTML=`<p class="side-h">カテゴリ</p>`+`<div class="srw">${tog("","",false)}${item('data-sg="すべて"',grp==="すべて"&&tab==="すべて","すべて","#c9361b","すべて",P.length,"sg")}</div>`+GROUPS.map(([g,cats,ic,col])=>{const gk="g:"+g;
  return `<div class="sgp${sideOpen.has(gk)?" open":""}"><div class="srw">${tog(gk,g,true)}${item(`data-sg="${g}"`,grp===g&&tab==="すべて",SIDE_SYM[g]||cats[0]||"すべて",col,g,n(e=>inGroup(e,g)),"sg")}</div><div class="scs">${cats.map(c=>{const T=TABS.find(t=>t[0]===c);if(!T)return"";const ck="c:"+c,subs=T[2]||[];
   return `<div class="scp${sideOpen.has(ck)?" open":""}"><div class="srw">${tog(ck,c,subs.length>0)}${item(`data-sc="${c}"`,tab===c&&!sub,c,(TICON[c]||["","#c9a24a"])[1],c,n(e=>T[1](e)),"sc")}</div>${subs.length?`<div class="sss">${subs.map(([s,f])=>item(`data-sc="${c}" data-ss="${esc(s)}"`,tab===c&&sub===s,"","",s,n(e=>T[1](e)&&f(e)),"ss")).join("")}</div>`:""}</div>`}).join("")}</div></div>`}).join("")};
const keepSel=()=>{for(const r of document.querySelectorAll("#tabs,#nyrow .nyb")){const b=r.querySelector("[aria-selected=true],[aria-pressed=true]");if(b&&r.scrollWidth>r.clientWidth+2){const x=b.getBoundingClientRect(),y=r.getBoundingClientRect();r.scrollLeft+=x.left-y.left-(y.width-x.width)/2}}};
const VD_FAV_KEY="yaoyorozu-favorites-v1",VD_BOOKMARK='<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M5 2H19V25L12 19L5 25Z"/></svg>';
let vdFavorites=new Set(),vdFavMode=false,vdStorageOK=true;
try{const a=JSON.parse(localStorage.getItem(VD_FAV_KEY)||"[]");if(Array.isArray(a))vdFavorites=new Set(a.filter(x=>typeof x==="string"))}catch(_){vdStorageOK=false}
const vdFavButton=e=>`<button type="button" class="vd-bookmark vd-detail-fav" data-vd-fav="${esc(e.id)}" aria-pressed="${vdFavorites.has(e.id)}" aria-label="${vdFavorites.has(e.id)?"お気に入り解除":"お気に入り登録"}" title="${vdFavorites.has(e.id)?"お気に入り解除":"お気に入り登録"}">${VD_BOOKMARK}</button><span class="vd-storage" role="status" ${vdStorageOK?"hidden":""}>端末に保存できません</span>`;
/* スマートフォン版の画面下メニュー：いま見ている場所を示す */
const spNavSync=()=>{const n=$("spnav");if(!n)return;const fav=vdFavMode&&!location.hash.slice(1);document.body.classList.toggle("vd-fav",fav);
 n.querySelector("[data-spnav=zukan]").toggleAttribute("aria-current",!fav);if(!fav)n.querySelector("[data-spnav=zukan]").setAttribute("aria-current","page");
 n.querySelector("[data-spnav=fav]").setAttribute("aria-pressed",String(fav))};
const vdSyncFav=()=>{$("fav-open").setAttribute("aria-pressed",String(vdFavMode));spNavSync();document.querySelectorAll("[data-vd-fav]").forEach(b=>{const yes=vdFavorites.has(b.dataset.vdFav),label=yes?"お気に入り解除":"お気に入り登録";b.setAttribute("aria-pressed",String(yes));b.setAttribute("aria-label",label);b.title=label});document.querySelectorAll(".vd-storage").forEach(b=>b.hidden=vdStorageOK)};
const vdLeaveFav=()=>{vdFavMode=false;vdSyncFav()};
const vdScrollFav=()=>window.scrollTo(0,0);
const CARD_BATCH_SIZE=36;
let cardObserver=null;
const stopCardObserver=()=>{cardObserver?.disconnect();cardObserver=null};
let cardsShown=0; /* 表示済みの件数（一覧に戻ったときの位置の復元に使う） */
const renderCardBatches=(entries,min=0)=>{
 stopCardObserver();
 const cards=$("cards"),more=$("cards-more"),sp=isSP(),size=sp?60:CARD_BATCH_SIZE;
 cards.classList.toggle("rows",sp);
 let shown=0;
 const append=()=>{
  const next=entries.slice(shown,Math.max(shown+size,min));min=0;
  cards.insertAdjacentHTML("beforeend",next.map(e=>catalogCard(e)).join(""));
  shown+=next.length;cardsShown=shown;
  more.hidden=shown>=entries.length;
  if(more.hidden){
   if(document.activeElement===more)cards.lastElementChild?.focus({preventScroll:true});
   stopCardObserver();
  }
 };
 cards.innerHTML="";
 more.classList.remove("auto-load");
 more.onclick=append;
 append();
 if(!more.hidden&&typeof IntersectionObserver==="function"){
  const observer=new IntersectionObserver(([entry])=>{
   if(cardObserver!==observer||!entry.isIntersecting)return;
   observer.unobserve(more);
   append();
   if(!more.hidden)observer.observe(more);
  },{rootMargin:sp?"0px 0px 1200px":"0px 240px 480px"});
  cardObserver=observer;
  more.classList.add("auto-load");
  observer.observe(more);
 }
};
/* 詳細画面から一覧に戻ったとき、同じ条件なら表示件数とスクロール位置を戻す（router.js） */
let listPos=null,listMinNext=0;
const listSig=()=>JSON.stringify([grp,tab,sub,sub2,q,gs,ga,gn,vdFavMode]);
const list=()=>{const min=listMinNext;listMinNext=0;
 {const sq=$("spq");if(sq&&document.activeElement!==sq&&sq.value!==q)sq.value=q;const nq=$("nq");if(nq&&document.activeElement!==nq&&nq.value!==q)nq.value=q;const n=gs.length+ga.length+(gn?1:0);[$("spcond"),$("ncond")].forEach(sc=>{if(sc){sc.querySelector("small").textContent=n?String(n):"";sc.classList.toggle("on",!!n)}})}
 $("mood-story").innerHTML=moodStory();
 const r=vdFavMode?favoriteEntries():selected();
 listEntries=r;
 renderCollection();
 $("active").innerHTML=!vdFavMode&&(q.trim()||gs.length||ga.length||gn)?`<div class="actb">${gn?`<button data-rmn>${esc(gn)}<b>×</b></button>`:""}${q.trim()?`<button data-rm="q">「${esc(q.trim())}」<b>×</b></button>`:""}${ga.map(g=>`<button data-rma="${esc(g)}">属性：${esc(g)}<b>×</b></button>`).join("")}${gs.map(g=>`<button data-rm="${esc(g)}">${esc(g)}<b>×</b></button>`).join("")}<button class="actm" data-open-s>条件を変える</button></div>`:"";
 $("count").textContent=vdFavMode?`お気に入り（${r.length}）`:`${gn?gn+"／":""}${good?good+"／":""}${selLabel()}（${r.length}）`;
 document.querySelectorAll(".egrid button").forEach(x=>x.classList.toggle("on",x.dataset.eg===good));
 {const sh=$("show");if(typeof paintTop==="function"&&sh&&sh.dataset&&sh.dataset.g!==good){sh.dataset.g=good;paintTop()}}
 $("mzban").innerHTML=!vdFavMode&&SHOWMORE&&(tab==="すべて"||tab==="曼荼羅")&&!q.trim()?`<div class="mzban"><b>両界曼荼羅の地図</b><span>タップでほとけを探せる</span><div><a href="#kongokai">金剛界 →</a><a href="#taizokai">胎蔵界 →</a></div></div>`:"";
 const tarotVisible=!vdFavMode&&tab==="タロットカード";
 $("tarot-draw").hidden=!tarotVisible;
 if(tarotVisible&&!$("tarot-draw").innerHTML)$("tarot-draw").innerHTML=tarotDrawMarkup();
 const s2=!vdFavMode?fortuneSub2(tab,sub):[];
 $("tarot-list-filters").innerHTML=s2.length?`<div class="tarot-filters" role="group" aria-label="${esc(sub)}の内訳">${[["すべて",()=>true],...s2].map(([n,f])=>{const v=n==="すべて"?"":n;const c=nyPool().filter(e=>curTab()[1](e)&&curTab()[2].find(x=>x[0]===sub)[1](e)&&f(e)).length;return `<button type="button" data-sub2="${esc(v)}" aria-pressed="${v===sub2}">${n}<small>${c}</small></button>`}).join("")}</div>`:"";
 const ptab=!vdFavMode&&tab==="元素"&&r.length>0;$("cards").classList.toggle("ptab-on",ptab);
 if(ptab){stopCardObserver();$("cards").classList.remove("rows");$("cards-more").hidden=true;$("cards").innerHTML=periodicTable(new Set(r.filter(e=>e.fortune).map(e=>e.fortune.item.z)));fitPtab()}else renderCardBatches(r,min);
 if(!r.length&&!vdFavMode)$("cards").innerHTML=emptySearchMarkup();
 if(vdFavMode&&!r.length)$("cards").innerHTML='<p class="empty">お気に入りはまだありません。</p>';
 for(const b of $("goods").children)b.setAttribute("aria-pressed",b.dataset.g===good);
 {const ny=$("nyrow");if(ny){ny.hidden=false;
  for(const b of ny.querySelectorAll("button[data-ny]"))b.setAttribute("aria-pressed",b.dataset.ny===gn);keepSel()}}};
const heroBg=()=>{let st="";const R=(a,b)=>a+Math.random()*(b-a);for(let i=0;i<90;i++)st+=`<circle cx="${R(0,1200).toFixed(0)}" cy="${R(0,600).toFixed(0)}" r="${R(.6,2.2).toFixed(1)}" fill="#fff" opacity="${R(.35,1).toFixed(2)}"${i%6?"":` class="tw" style="animation-delay:${R(0,4).toFixed(1)}s"`}/>`;
 let rays="";for(let i=0;i<28;i++){const a=i*Math.PI*2/28,w=.05;rays+=`<path d="M0 0L${(Math.cos(a-w)*1400).toFixed(0)} ${(Math.sin(a-w)*1400).toFixed(0)}L${(Math.cos(a+w)*1400).toFixed(0)} ${(Math.sin(a+w)*1400).toFixed(0)}Z"/>`}
 const cl=(x,y,k,o)=>`<g opacity="${o}" transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="120" ry="34"/><ellipse cx="-60" cy="-18" rx="60" ry="34"/><ellipse cx="40" cy="-26" rx="70" ry="42"/><ellipse cx="100" cy="-6" rx="50" ry="26"/></g>`;
 return `<svg class="hbg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="hsun" cx="50%" cy="20%" r="75%"><stop offset="0" stop-color="#5a3e10"/><stop offset=".35" stop-color="#2a1c08"/><stop offset="1" stop-color="#0b0907"/></radialGradient><radialGradient id="hsg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d0" stop-opacity=".85"/><stop offset=".3" stop-color="#e8b850" stop-opacity=".45"/><stop offset="1" stop-color="#c99a30" stop-opacity="0"/></radialGradient><linearGradient id="hnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07061a"/><stop offset=".6" stop-color="#1a1236"/><stop offset="1" stop-color="#2e1a3e"/></linearGradient><radialGradient id="hmist" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9a6ad0" stop-opacity=".35"/><stop offset="1" stop-color="#9a6ad0" stop-opacity="0"/></radialGradient></defs>
 <g class="li"><rect width="1200" height="600" fill="url(#hsun)"/><g class="rays" transform="translate(600 110)" fill="#e8c060" opacity=".1">${rays}</g><circle cx="600" cy="110" r="190" fill="url(#hsg)"/><g fill="#c9a24a" opacity=".12">${cl(170,540,1.3,.9)}${cl(1030,560,1.5,.9)}${cl(620,610,1.8,.95)}${cl(380,470,.8,.6)}${cl(860,480,.9,.6)}</g></g>
 <g class="sh"><rect width="1200" height="600" fill="url(#hnight)"/>${st}<g transform="translate(1120 70)"><circle r="46" fill="#f6eecf"/><circle cx="20" cy="-10" r="43" fill="#0c0a20"/></g><ellipse cx="250" cy="560" rx="420" ry="120" fill="url(#hmist)"/><ellipse cx="950" cy="580" rx="460" ry="110" fill="url(#hmist)"/></g></svg>`};
const KINSHIP_ENABLED=false;
const KINSHIP_HASH="#kinship-chart";
const isKinshipRoute=()=>KINSHIP_ENABLED&&location.hash===KINSHIP_HASH;
const kinshipBirth={
 kagutsuchi:"伊邪那美命から",
 amaterasu:"伊邪那岐命の左目から",
 tsukuyomi:"伊邪那岐命の右目から",
 susanoo:"伊邪那岐命の鼻から"
};
const kinshipCard=(id,label="")=>{
 const entry=id?byId[id]:null;
 const portrait=entry&&(entry.real||(entry.img&&entry.img.replace(".webp","_l.webp")));
 const name=entry?entry.name.replace(/（.*$/,""):label;
 const birth=kinshipBirth[id];
 const contents=`<span class="kin-portrait" aria-hidden="true">${portrait?`<img src="${esc(U(portrait))}" alt="" loading="lazy" decoding="async">`:`<span class="kin-mark">${esc(entry?.ch||name[0])}</span>`}</span>
  <strong>${esc(name)}</strong>${birth?`<span class="kin-birth">${esc(birth)}</span>`:""}`;
 return entry?`<a class="kin-node" data-kind="${esc(kd(entry))}" href="#${esc(entry.id)}">${contents}</a>`:`<div class="kin-node" data-kind="神">${contents}</div>`;
};
const kinshipOrigins=[
 "amenominakanushi","takamimusubi","kamimusubi","umashiashikabi","amenotokotachi"
];
const kinshipGenerations=[
 [["kuninotokotachi"]],
 [[null,"豊雲野神"]],
 [[null,"宇比地邇神"],[null,"須比智邇神"]],
 [[null,"角杙神"],[null,"活杙神"]],
 [[null,"意富斗能地神"],[null,"大斗乃弁神"]],
 [[null,"淤母陀琉神"],[null,"阿夜訶志古泥神"]]
];
const kinshipDescendantRow=(classes,cards)=>`<div class="kin-descendant-row ${classes}">${cards.map(([id,label])=>`<div>${kinshipCard(id,label)}</div>`).join("")}</div>`;
const kinshipDescendants=()=>`
 <div class="kin-descent-stem kin-descent-first"></div>
 ${kinshipDescendantRow("kin-couple kin-couple-first",[["ninigi"],["konohana"]])}
 <div class="kin-descent-stem kin-descent-couple-first"></div>
 ${kinshipDescendantRow("kin-sibling-row kin-four-children kin-hoori-family",[["hoderi"],[null,"火須勢理命"],["hoori"],["toyotamahime"]])}
 <div class="kin-descent-stem kin-descent-hoori"></div>
 ${kinshipDescendantRow("kin-couple kin-couple-last",[["tamayori"],["ugaya"]])}
 <div class="kin-descent-stem kin-descent-couple-last"></div>
 ${kinshipDescendantRow("kin-sibling-row kin-four-children",[[null,"五瀬命"],[null,"稲氷命"],[null,"御毛沼命"],["jimmu"]])}`;
const kinshipMarkup=()=>`<section class="band kinship" aria-labelledby="kinship-heading"><div class="wrap">
 <h2 id="kinship-heading">家系図</h2>
 <div class="kin-zoom" role="group" aria-label="家系図の表示倍率">
  <button type="button" data-kin-zoom="-10" aria-label="縮小">−</button>
  <button type="button" data-kin-zoom="100" aria-label="表示倍率を100%に戻す"><output id="kin-zoom-level" aria-live="polite">100%</output></button>
  <button type="button" data-kin-zoom="10" aria-label="拡大">＋</button>
 </div>
 <div class="kin-viewport" id="kin-viewport" tabindex="0" role="region" aria-label="家系図。枠内をスクロールできます">
 <div class="kin-sheet" id="kin-sheet">
  <section class="kin-era"><h3>天地のはじまり · 別天神</h3>
  <ol class="kin-origins">${kinshipOrigins.map(id=>`<li>${kinshipCard(id)}</li>`).join("")}</ol></section>
  <section class="kin-era"><h3>神世七代</h3>
  <ol class="kin-generations">${kinshipGenerations.map((group,i)=>`<li><span>第${i+1}代</span><div>${group.map(([id,name])=>kinshipCard(id,name)).join("")}</div></li>`).join("")}</ol>
  <p>第7代</p>
  <div class="kin-family">
  <div class="kin-pair">
   <div>${kinshipCard("izanagi")}</div>
   <div>${kinshipCard("izanami")}</div>
  </div>
  <div class="kin-shared-child" aria-label="伊邪那岐命と伊邪那美命の子">
   <div>${kinshipCard("kagutsuchi")}</div>
  </div>
  <ul class="kin-children" aria-label="伊邪那岐命の禊で生まれた三貴子">
   <li>${kinshipCard("amaterasu")}
    <ul class="kin-line" aria-label="天照大御神の系譜">
     <li>${kinshipCard("oshihomimi")}</li>
    </ul>
   </li>
   <li>${kinshipCard("tsukuyomi")}</li>
   <li>${kinshipCard("susanoo")}</li>
  </ul>${kinshipDescendants()}</div></section>
  <p class="kin-source">國學院大學『古事記』解説 ／ <a href="https://kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/01-Studies-on-the-Kojiki-Chapter-1-Heaven-and-Earth-First-Become-Active.pdf">天地のはじまり</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/02-Studies-on-the-Kojiki-Chapter-2-The-Seven-Generations-of-the-Age-of-Deities.pdf">神世七代</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/shinmei/izanakinokami/">禊</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/shinmei/masakatsuakatsukachihayahiamenooshihomiminomikoto/">誓約・天孫降臨</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/about-kojiki/outline/">神武天皇まで</a></p>
 </div></div></div></section>`;
const bindKinshipZoom=()=>{
 const viewport=$("kin-viewport"),sheet=$("kin-sheet"),level=$("kin-zoom-level");
 const controls=viewport.previousElementSibling;
 let zoom=100;
 const setZoom=value=>{
  const next=Math.max(60,Math.min(160,value));
  const ratio=next/zoom;
  const left=(viewport.scrollLeft+viewport.clientWidth/2)*ratio-viewport.clientWidth/2;
  const top=(viewport.scrollTop+viewport.clientHeight/2)*ratio-viewport.clientHeight/2;
  zoom=next;
  sheet.style.zoom=zoom/100;
  level.value=zoom+"%";
  viewport.scrollLeft=left;viewport.scrollTop=top;
  controls.querySelector('[data-kin-zoom="-10"]').disabled=zoom===60;
  controls.querySelector('[data-kin-zoom="10"]').disabled=zoom===160;
 };
 controls.addEventListener("click",event=>{
  const button=event.target.closest("[data-kin-zoom]");
  if(!button)return;
  const step=Number(button.dataset.kinZoom);
  setZoom(step===100?100:zoom+step);
 });
};
/* Ko-fi の公式ウィジェット（Widget_2.js）。ページは書き換えて表示するので、公式の書き方（draw＝その場に書き出す）ではなく、読み込んだあとに getHTML() で返る HTML を枠に入れる。スクリプトは一度だけ、トップを開いたときに読み込む */
let kofiLoading=false;
const kofiDraw=()=>{const slot=$("kofi-slot");if(!slot||typeof kofiwidget2==="undefined")return;try{kofiwidget2.init("Donate","#000000","S0K72CLDUK");slot.innerHTML=kofiwidget2.getHTML()}catch(err){}};
const kofiMount=()=>{if(typeof kofiwidget2!=="undefined"){kofiDraw();return}
 if(kofiLoading)return;kofiLoading=true;const sc=document.createElement("script");sc.src="https://storage.ko-fi.com/cdn/widget/Widget_2.js";sc.async=true;sc.onload=kofiDraw;sc.onerror=()=>{kofiLoading=false};document.head.appendChild(sc)};
const top=(showKinship=false)=>{
 const d=new Date(),td=E[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%E.length];
 $("app").innerHTML=`<div class="morning">
<canvas id="mountains" aria-hidden="true"></canvas>
<div class="kofi-slot" id="kofi-slot"></div>
<p class="zukan-total" id="zukan-total" aria-label="登録数 ${E.length.toLocaleString()} 件"><span class="zt-label">登録数</span><b class="zt-num">${E.length.toLocaleString()}</b><span class="zt-unit">件</span></p>
<button type="button" id="mood-random" class="goen-btn"><span class="goen-glow" aria-hidden="true"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/></svg><span>今日のご縁</span></button>
<div class="morning-copy">
<small>YAOYOROZU　/　ENCYCLOPEDIA</small>
<h1>${SITE_NAME}</h1>
<p>For your wonder</p>
<form class="spsearch" id="spsearch" role="search" action="#"><div class="wrap"><label class="spq"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input id="spq" type="search" enterkeyhint="search" autocomplete="off" placeholder="名前・よみ・キーワード" aria-label="名前・よみ・キーワードで探す" value="${esc(q)}"></label><button type="submit" class="spgo" id="spgo">検索</button><button type="button" class="spcond" id="spcond" data-open-s aria-label="カテゴリ・属性・テーマで絞り込む"><span class="spc-sp">絞り込み</span><span class="spc-pc">詳細検索</span><small></small></button></div></form>
</div></div>
<div id="nyrow" aria-label="気持ちや願いから探す" role="group">${needPicker("top",gn)}<div id="mood-story" aria-live="polite"></div></div>
<section id="collection" hidden aria-label="お気に入り">
 <div class="art-heading"><h2>お気に入り</h2><button type="button" data-spnav="zukan">図鑑に戻る →</button></div>
 <div class="art-row"></div>
</section>
<div class="catalog-title" aria-hidden="true"></div>

<div class="tabbar"><div class="wrap"><div class="tabs" id="tabs" role="tablist" aria-label="種類"></div></div></div>
<div class="band listtop" style="padding-top:0" ${showKinship?"hidden":""}><div class="wrap fl lgrid">
<aside class="side" id="side" aria-label="カテゴリ"></aside><div class="lmain">
<div id="subtabs"></div>
<details class="gfilter" open hidden><summary>ご利益でしぼりこむ</summary><div class="chips" id="goods" style="margin-top:10px">${GOOD.map(g=>`<button data-g="${g}">${g}</button>`).join("")}</div></details>
<div id="mzban"></div><div id="active"></div><section id="tarot-draw" aria-labelledby="tarot-draw-heading" hidden></section><h2 id="count" style="margin-top:8px"></h2>
<div id="tarot-list-filters"></div>
<div class="cards" id="cards"></div>
<button type="button" id="cards-more" aria-controls="cards" hidden>さらに表示</button>
</div></div></div>${showKinship?kinshipMarkup():""}`;
 kofiMount();
 renderTabs();
 paintLandscape();
 $("side").addEventListener("click",e=>{let b=e.target.closest("button");if(!b)return;
  /* 選択中の分類をもう一度押したら、その枝を開閉する */
  let tg=b.dataset.tg!==undefined?b:null;
  if(!tg&&b.getAttribute("aria-current")==="true"&&b.dataset.ss===undefined)tg=b.parentNode.querySelector(".stg");
  if(tg){b=tg;const k=b.dataset.tg,o=!sideOpen.has(k);o?sideOpen.add(k):sideOpen.delete(k);const p=b.closest(".sgp,.scp");p&&p.classList.toggle("open",o);b.setAttribute("aria-expanded",o);return}
  vdLeaveFav();if(b.dataset.sc!==undefined){const on=b.getAttribute("aria-current")==="true";if(on){tab=b.dataset.ss?b.dataset.sc:"すべて";sub=""}else{tab=b.dataset.sc;grp=grpOf(tab);sub=b.dataset.ss||""}}else{const on=b.getAttribute("aria-current")==="true";grp=on?"すべて":b.dataset.sg;tab="すべて";sub=""}sub2="";save();if(showKinship){location.hash="";return}renderTabs();list();const c=$("count");c&&c.getBoundingClientRect().top<0&&c.scrollIntoView({block:"start"})});
 $("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(KINSHIP_ENABLED&&b.hasAttribute("data-kinship")){location.hash=KINSHIP_HASH;return}vdLeaveFav();grp=b.dataset.g===grp&&tab==="すべて"&&grp!=="すべて"?"すべて":b.dataset.g;tab="すべて";sub="";sub2="";save();if(showKinship){location.hash="";return}renderTabs();list()});
 {let t=0;const sq=$("spq");const run=()=>{clearTimeout(t);if(q===sq.value)return;vdLeaveFav();q=sq.value;list()};
  sq.addEventListener("input",()=>{clearTimeout(t);t=setTimeout(run,250)});
  $("spsearch").addEventListener("submit",ev=>{ev.preventDefault();
   if($("mountains")){
    vdLeaveFav();q=sq.value;grp="すべて";tab="すべて";sub="";sub2="";gn="";setA([]);setG([]);save();renderTabs();list();sq.blur();const c=$("count");c&&c.scrollIntoView({behavior:"smooth",block:"start"});return}
   run();sq.blur()})}
 $("subtabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.classList.contains("more-types"))return;vdLeaveFav();if(b.dataset.c!==undefined){tab=b.dataset.c!==tab?b.dataset.c:"すべて";sub=""}else sub=b.dataset.s&&b.dataset.s!==sub?b.dataset.s:"";sub2="";save();renderTabs();list();
  const attr=b.hasAttribute("data-c")?"data-c":"data-s";
  $("subtabs").querySelector("["+attr+"][aria-pressed=true]")?.focus({preventScroll:true});
 });
 $("tarot-draw").addEventListener("click",event=>{
  const reset=event.target.closest("[data-tarot-reset]");
  const slot=event.target.closest("[data-tarot-draw-slot]");
  if(!reset&&!slot)return;
  const index=reset?0:Number(slot.dataset.tarotDrawSlot);
  if(reset)tarotSpread.fill(null);else drawTarotSlot(index);
  $("tarot-draw").innerHTML=tarotDrawMarkup();
  $("tarot-draw").querySelector(reset?'[data-tarot-draw-slot="0"]':`[data-tarot-result-slot="${index}"]`)?.focus({preventScroll:true});
 });
 $("tarot-list-filters").addEventListener("click",event=>{
  const button=event.target.closest("[data-sub2]");
  if(!button)return;
  sub2=button.dataset.sub2;
  paintTop();list();
  $("tarot-list-filters").querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
 });
 $("mood-random").addEventListener("click",ev=>{const btn=ev.currentTarget;if(Date.now()-(+btn.dataset.busy||0)<2500)return;btn.dataset.busy=Date.now();btn.classList.remove("go");const ids=[...MSG_IDS].filter(id=>dataById.has(id));if(!ids.length)return;const id=ids[Math.floor(Math.random()*ids.length)];prefetchDetail(id);
  const go=()=>{vdLeaveFav();pendingChapter="心に寄せて";location.hash="#"+id};
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){go();return}
  /* 演出：ボタンから光が広がり、画面が淡く光ってから遷移する */
  btn.classList.add("go");const r=btn.getBoundingClientRect(),fx=document.createElement("div");fx.className="goen-flash";fx.style.setProperty("--x",(r.left+r.width/2)+"px");fx.style.setProperty("--y",(r.top+r.height/2)+"px");document.body.append(fx);
  setTimeout(()=>{go();setTimeout(()=>fx.remove(),700)},650)});
 $("nyrow").addEventListener("click",e=>{if(toggleNeed(e))return;const b=e.target.closest("button[data-ny]");if(!b)return;gn=gn===b.dataset.ny?"":b.dataset.ny;renderTabs();list();if(gn)($("mood-story").firstElementChild||$(vdFavMode?"collection":"count")).scrollIntoView({block:"center"})});
 $("cards").addEventListener("click",e=>{const relax=e.target.closest("[data-empty-relax]");if(!relax&&!e.target.closest("[data-empty-reset]"))return;if(!relax)q="";sub=sub2="";gn="";setG([]);setA([]);grp=tab="すべて";save();renderTabs();list()});
 $("goods").addEventListener("click",e=>{const b=e.target.closest("button");if(b){good=good===b.dataset.g?"":b.dataset.g;list()}});
 if(good)$("goods").parentElement.open=true;
 if(showKinship)bindKinshipZoom();else list();};

/* ---------- 図形のシンボル（一覧カード・詳細ページで漢字のかわりに描く） ----------
   座標は中心 (110,104)・半径およそ70 の枠に収める（一覧カードの印 viewBox="22 16 176 176" と同じ）。
   fill="currentColor" fill-opacity は面、それ以外は線（stroke は呼び出し側で currentColor）。 */
const symArt=(()=>{
 const C=[110,104],f=n=>+n.toFixed(1),P=(r,a)=>[f(C[0]+r*Math.cos(a*Math.PI/180)),f(C[1]+r*Math.sin(a*Math.PI/180))];
 const circ=(x,y,r,fl)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"${fl?` fill="currentColor" fill-opacity="${fl}"`:""}/>`;
 const poly=(pts,fl)=>`<path d="M${pts.map(p=>p.join(" ")).join("L")}Z"${fl?` fill="currentColor" fill-opacity="${fl}"`:""}/>`;
 const line=(a,b)=>`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
 const hex=(r,rot=-90,n=6)=>[...Array(n)].map((_,i)=>P(r,rot+i*360/n));
 /* 花・種：六角格子の円 */
 const lattice=(r,rings)=>{const out=[[0,0]];for(let k=1;k<=rings;k++)for(let s=0;s<6;s++)for(let j=0;j<k;j++){const a=(s*60-90)*Math.PI/180,b=((s+2)*60-90)*Math.PI/180;out.push([r*(k*Math.cos(a)+j*Math.cos(b)),r*(k*Math.sin(a)+j*Math.sin(b))])}return out};
 /* 生命の花：19の円と外周の円だけ（小さな一覧カードでも潰れないように） */
 const flower=()=>{const r=21;return `<g stroke-width="2.4">${lattice(r,2).map(([x,y])=>circ(C[0]+x,C[1]+y,r)).join("")}</g>`+circ(110,104,3*r)};
 const seed=()=>{const r=25;return circ(110,104,2*r,".1")+lattice(r,1).map(([x,y])=>circ(C[0]+x,C[1]+y,r)).join("")+circ(110,104,2*r)+circ(110,104,2*r+5)};
 const vesica=()=>{const r=42,d=21,h=Math.sqrt(r*r-d*d);return `<path d="M110 ${f(104-h)}A${r} ${r} 0 0 1 110 ${f(104+h)}A${r} ${r} 0 0 1 110 ${f(104-h)}Z" fill="currentColor" fill-opacity=".22"/>${circ(110-d,104,r)}${circ(110+d,104,r)}<path d="${line([110,f(104-h-10)],[110,f(104+h+10)])}${line([110-d-r,104],[110+d+r,104])}" stroke-width="1" opacity=".6"/>`};
 const metatron=()=>{const d=29,pts=[[110,104],...hex(d),...hex(2*d)];let l="";for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)l+=line(pts[i],pts[j]);return `<path d="${l}" stroke-width=".8" opacity=".75"/>${pts.map(([x,y])=>circ(x,y,12.5,".14")).join("")}`};
 /* 五つの正多面体（簡単な投影図） */
 const solid=(kind,cx,cy,s)=>{const Q=(r,a)=>[f(cx+r*s*Math.cos(a*Math.PI/180)),f(cy+r*s*Math.sin(a*Math.PI/180))],o=[cx,cy];let p="";
  if(kind==="tetra"){const v=[0,1,2].map(i=>Q(1,-90+i*120));p=poly(v,".12")+`<path d="${v.map(x=>line(o,x)).join("")}"/>`}
  if(kind==="cube"){const v=[0,1,2,3,4,5].map(i=>Q(1,-90+i*60));p=poly(v,".12")+`<path d="${line(o,v[0])}${line(o,v[2])}${line(o,v[4])}"/>`}
  if(kind==="octa"){const t=Q(1,-90),b=Q(1,90),l=Q(.85,180),r=Q(.85,0),fr=[f(cx-.25*s),f(cy+.22*s)],bk=[f(cx+.25*s),f(cy-.22*s)];p=poly([t,r,b,l],".12")+`<path d="${[l,fr,r].map((x,i,a)=>i?line(a[i-1],x):"").join("")}${line(t,fr)}${line(b,fr)}"/><path d="${line(l,bk)}${line(bk,r)}${line(t,bk)}${line(b,bk)}" stroke-dasharray="2 2" opacity=".6"/>`}
  if(kind==="icosa"){const h=[0,1,2,3,4,5].map(i=>Q(1,-90+i*60)),t=[0,1,2].map(i=>Q(.5,90+i*120));p=poly(h,".12")+poly(t)+`<path d="${t.map((x,i)=>[3,4,5].map(k=>line(x,h[(k+2*i)%6])).join("")).join("")}"/>`}
  if(kind==="dodeca"){const D=[...Array(10)].map((_,i)=>Q(1,-90+i*36)),Pn=[0,1,2,3,4].map(i=>Q(.52,90+i*72));p=poly(D,".12")+poly(Pn)+`<path d="${Pn.map((x,i)=>line(x,D[(2*i+5)%10])).join("")}"/>`}
  return p};
 const platonic=()=>["tetra","cube","octa","dodeca","icosa"].map((k,i)=>{const [x,y]=P(46,-90+i*72);return solid(k,x,y,19)}).join("")+circ(110,104,70)+circ(110,104,9,".2");
 /* 黄金比：フィボナッチの正方形と、らせん */
 const golden=()=>{const k=2.5,W=34*k,H=21*k,x0=110-W/2,y0=104-H/2;
  /* 長方形から正方形を左・上・右・下の順に切り取り、各正方形に四分円をつなげる */
  let x=x0,y=y0,w=W,h=H,sq="",arc=`M${f(x0)} ${f(y0+H)}`;
  for(let i=0;i<8;i++){const d=i%4,s=(d%2?w:h);let r;
   if(d===0){r=[x,y];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x+s)} ${f(y)}`;x+=s;w-=s}
   else if(d===1){r=[x,y];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x+s)} ${f(y+s)}`;y+=s;h-=s}
   else if(d===2){r=[x+w-s,y];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x+w-s)} ${f(y+s)}`;w-=s}
   else {r=[x,y+h-s];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x)} ${f(y+h-s)}`;h-=s}
   sq+=`<rect x="${f(r[0])}" y="${f(r[1])}" width="${f(s)}" height="${f(s)}"/>`}
  return `<rect x="${f(x0)}" y="${f(y0)}" width="${f(W)}" height="${f(H)}" fill="currentColor" fill-opacity=".1"/><g stroke-width=".8" opacity=".7">${sq}</g><path d="${arc}" stroke-width="2.4"/>`};
 const tree=()=>{const S=[[0,0],[1,1],[-1,1],[1,3],[-1,3],[0,4],[1,5],[-1,5],[0,6],[0,8]].map(([x,y])=>[f(110+x*31),f(104-68+y*17)]);
  const E=[[0,1],[0,2],[0,5],[1,2],[1,5],[1,3],[2,5],[2,4],[3,4],[3,5],[3,6],[4,5],[4,7],[5,6],[5,8],[5,7],[6,7],[6,8],[6,9],[7,8],[7,9],[8,9]];
  return `<path d="${E.map(([a,b])=>line(S[a],S[b])).join("")}" stroke-width="1.2"/>${S.map(([x,y])=>circ(x,y,9.5,".22")).join("")}`};
 const yantra=()=>{const T=(top,base,up)=>{const y1=104+top,y2=104+base,w=Math.abs(base-top)*.62;return up?poly([[110,f(y1)],[f(110+w),f(y2)],[f(110-w),f(y2)]]):poly([[110,f(y1)],[f(110+w),f(y2)],[f(110-w),f(y2)]])};
  const tri=[[-46,30,1],[-36,24,1],[-26,18,1],[-16,12,1],[44,-30,0],[36,-22,0],[28,-15,0],[18,-8,0],[10,-2,0]].map(([a,b,u])=>T(a,b,u)).join("");
  const pet=(n,r1,r2)=>[...Array(n)].map((_,i)=>{const a=i*360/n-90,da=180/n,p1=P(r1,a-da),p2=P(r1,a+da),tp=P(r2,a);return `M${p1[0]} ${p1[1]}Q${P(r2*.98,a-da*.6).join(" ")} ${tp[0]} ${tp[1]}Q${P(r2*.98,a+da*.6).join(" ")} ${p2[0]} ${p2[1]}`}).join("");
  const g=12,R=74,b=`M${110-R} ${104-R}H${110-g}V${104-R-6}H${110+g}V${104-R}H${110+R}V${104-g}H${110+R+6}V${104+g}H${110+R}V${104+R}H${110+g}V${104+R+6}H${110-g}V${104+R}H${110-R}V${104+g}H${110-R-6}V${104-g}H${110-R}Z`;
  return `<path d="${b}" stroke-width="1"/>${circ(110,104,67,".08")}<path d="${pet(16,58,67)}" stroke-width=".8"/>${circ(110,104,58)}<path d="${pet(8,47,58)}" stroke-width=".9"/>${circ(110,104,47)}<g stroke-width="1">${tri}</g>${circ(110,104,2.6,"1")}`};
 const pentagram=()=>{const v=[0,1,2,3,4].map(i=>P(62,-90+i*72));return circ(110,104,68)+`<path d="${[0,2,4,1,3].map((k,i)=>(i?"L":"M")+v[k].join(" ")).join("")}Z" fill="currentColor" fill-opacity=".14" stroke-width="2"/>`};
 const hexagram=()=>{const a=[0,1,2].map(i=>P(62,-90+i*120)),b=[0,1,2].map(i=>P(62,90+i*120));return circ(110,104,68)+poly(a,".12")+poly(b,".12")};
 const taiji=()=>{const r=60;const d=r/7,yb=104+r/2;return `<path fill-rule="evenodd" d="M110 ${104-r}A${r} ${r} 0 0 0 110 ${104+r}A${r/2} ${r/2} 0 0 0 110 104A${r/2} ${r/2} 0 0 1 110 ${104-r}ZM110 ${f(yb-d)}A${f(d)} ${f(d)} 0 1 0 110 ${f(yb+d)}A${f(d)} ${f(d)} 0 1 0 110 ${f(yb-d)}Z" fill="currentColor" fill-opacity=".85"/>${circ(110,104,r)}${circ(110,104-r/2,d,".85")}`};
 const manji=()=>{/* 卍（左まんじ）：上の腕は左、右の腕は上、下の腕は右、左の腕は下へ曲がる */const a=40,w=10;
  const arm=`M110 104V${104-a}H${110-a}`;const g=[0,90,180,270].map(r=>`<path d="${arm}" transform="rotate(${r} 110 104)"/>`).join("");
  return circ(110,104,70,".06")+`<g stroke-width="${w}" stroke-linecap="square" stroke-linejoin="miter" opacity=".9">${g}</g>`};
 const ouro=()=>{const r=50;let sc="";for(let i=0;i<26;i++){const a=-70+i*12.4;const p1=P(r-7,a),p2=P(r,a+5),p3=P(r+7,a);sc+=`M${p1.join(" ")}L${p2.join(" ")}L${p3.join(" ")}`}
  const hd=P(r,-90);return `<path d="M${P(r+9,-62).join(" ")}A${r+9} ${r+9} 0 1 1 ${P(r+9,-104).join(" ")}" stroke-width="1.4"/><path d="M${P(r-9,-62).join(" ")}A${r-9} ${r-9} 0 1 1 ${P(r-9,-104).join(" ")}" stroke-width="1.4"/><path d="${sc}" stroke-width=".8" opacity=".7"/><path d="M${hd[0]-30} ${hd[1]-6}Q${hd[0]-14} ${hd[1]-22} ${hd[0]+16} ${hd[1]-12}Q${hd[0]+30} ${hd[1]-6} ${hd[0]+26} ${hd[1]+2}L${hd[0]+8} ${hd[1]+1}L${hd[0]+24} ${hd[1]+10}Q${hd[0]+10} ${hd[1]+20} ${hd[0]-30} ${hd[1]+10}Z" fill="currentColor" fill-opacity=".3"/>${circ(hd[0]+6,hd[1]-8,2.4,"1")}`};
 const fruit=()=>{const d=29,pts=[[110,104],...hex(d),...hex(2*d)];return `<g stroke-width="2">${pts.map(([x,y])=>circ(x,y,d/2)).join("")}</g>`};
 const egg=()=>{const r=22,pts=[...hex(2*r),[110,f(104-9)],[110,f(104+9)]];return `<g stroke-width="2">${pts.map(([x,y])=>circ(x,y,r)).join("")}</g>`+circ(110,104,70)};
 const merkaba=()=>{const a=[0,1,2].map(i=>P(62,-90+i*120)),b=[0,1,2].map(i=>P(62,90+i*120)),v=[...a,...b];return circ(110,104,68)+poly(a,".12")+poly(b,".12")+`<path d="${v.map(x=>line([110,104],x)).join("")}" stroke-width="1" stroke-dasharray="2 2" opacity=".7"/>`+circ(110,104,3,"1")};
 const torus=()=>{const rx=70,ry=34;return `<ellipse cx="110" cy="104" rx="${rx}" ry="${ry}" fill="currentColor" fill-opacity=".08" stroke-width="2.2"/><ellipse cx="110" cy="104" rx="26" ry="10" stroke-width="2"/><path d="M110 ${104-ry}C140 ${104-ry} 164 ${104-12} 164 104C164 ${104+12} 140 ${104+ry} 110 ${104+ry}C80 ${104+ry} 56 ${104+12} 56 104C56 ${104-12} 80 ${104-ry} 110 ${104-ry}Z" stroke-width="1" opacity=".6"/><path d="M110 28V180" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>`};
 return {floweroflife:flower,seedoflife:seed,vesicapiscis:vesica,metatroncube:metatron,platonicsolids:platonic,goldenratio:golden,treeoflife:tree,sriyantra:yantra,pentagram,hexagram,taijitu:taiji,manji,ouroboros:ouro,fruitoflife:fruit,eggoflife:egg,merkaba,torus};
})();
/* 一覧カードの印として登録（如来のシンボルと同じ表示を使う） */
Object.entries(symArt).forEach(([id,fn])=>{if(!Object.hasOwn(sevenBuddhaSeals,id))sevenBuddhaSeals[id]={ink:"#e8d3a0",wash:"#6a548a66",art:fn(),sym:true}});
/* 一覧カード用シンボル：概念・哲学・エネルギーの存在ごとの線画（24×24・stroke）。
   entsym.js の ES_ICON に足して使う。ES_BY_ID は「存在のid → 絵柄」。ここにない存在は従来どおり名前・タグ・分類から選ぶ。 */
const ES_CHAKRA=(n,r0,r1,inner,extra="")=>{
 const w=Math.min(2.2,Math.PI*(r0+1)/n*.62),m=(r0+r1)/2;
 const pet=`M12 ${12-r0}Q${+(12-w*1.7).toFixed(2)} ${12-m} 12 ${12-r1}Q${+(12+w*1.7).toFixed(2)} ${12-m} 12 ${12-r0}Z`;
 let g="";for(let i=0;i<n;i++)g+=`<path d="${pet}" transform="rotate(${+(i*360/n+(n===2?90:0)).toFixed(2)} 12 12)"/>`;
 return `<g stroke-width="1.2">${g}</g><circle cx="12" cy="12" r="${r0-.8}"/>${inner}${extra}`};
const ES_IDEA_ICON={
 /* 概念：感情 */
 tear:'<path d="M12 2.5C9.5 6.5 7.5 9 7.5 12a4.5 4.5 0 0 0 9 0C16.5 9 14.5 6.5 12 2.5Z"/><path d="M9.8 12.6a2.2 2.2 0 0 0 1.6 2"/><path d="M5 19.5c2-1 4-1 5 0s3 1 4 0 3-1 5 0" stroke-width="1.3"/>',
 anger:'<path d="M4 4c4 0 6.5 2.5 6.5 6.5M20 4c-4 0-6.5 2.5-6.5 6.5M4 20c4 0 6.5-2.5 6.5-6.5M20 20c-4 0-6.5-2.5-6.5-6.5" stroke-width="2"/>',
 solitude:'<circle cx="12" cy="9.5" r="2.4"/><path d="M8 19c0-3.5 1.6-5.5 4-5.5s4 2 4 5.5Z"/><circle cx="12" cy="12" r="10.2" stroke-dasharray=".5 3" stroke-width="1.8"/>',
 unease:'<circle cx="10.8" cy="12" r="7"/><circle cx="13.4" cy="12" r="7" stroke-dasharray="2 2.2"/><path d="M12 8.3v4.4M12 15.6h.01" stroke-width="2"/>',
 joy:'<circle cx="12" cy="13" r="7.5"/><path d="M9 11h.01M15 11h.01" stroke-width="2.4"/><path d="M8.5 14.5c1 2.2 5.5 2.2 7 0"/><path d="M4 4.5l1 2M20 4.5l-1 2M12 1.5v2.5" stroke-width="1.5"/>',
 hope:'<path d="M3 19h18M6.5 19a5.5 5.5 0 0 1 11 0"/><path d="M12 5v3M4.8 8.8l1.8 1.8M19.2 8.8l-1.8 1.8M2.5 14h2.5M19 14h2.5"/><path d="M8 22h8" stroke-width="1.2"/>',
 jealousy:'<path d="M2.5 15.5S6 10.500 12 10.500s9.500 5 9.500 5-3.500 5-9.500 5-9.500-5-9.500-5Z"/><circle cx="16.500" cy="15.500" r="2.400" fill="currentColor"/><path d="M4.500 4.500l10 3" stroke-width="2"/>',
 /* 概念：時間・運命 */
 hourglass:'<path d="M6 3h12M6 21h12M7.5 3c0 5.5 4.5 6 4.5 9s-4.5 3.5-4.5 9M16.5 3c0 5.5-4.5 6-4.5 9s4.5 3.5 4.5 9"/><path d="M10 19h4l-2-2.5Z" fill="currentColor"/>',
 past:'<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3 3.5v4.5h4.5"/><path d="M12 7.5v5l3.2 2"/>',
 future:'<path d="M5 21 10 11M19 21l-5-10M12 21v-1.5M12 17.5V15M12 13v-1"/><path d="m12 2 1.4 3 3.1.4-2.3 2.1.6 3.1L12 9l-2.8 1.6.6-3.1L7.5 5.4l3.1-.4Z"/>',
 eternity:'<path d="M12 12c-2-3.3-4-4.5-6.2-4.5a4.5 4.5 0 0 0 0 9c2.2 0 4.2-1.2 6.2-4.5s4-4.5 6.2-4.5a4.5 4.5 0 0 1 0 9c-2.2 0-4.2-1.2-6.2-4.5Z"/>',
 rebirth:'<path d="M20 12a8 8 0 0 1-13.7 5.6M4 12a8 8 0 0 1 13.7-5.6"/><path d="M18 2.5v4.5h-4.5M6 21.5V17h4.5"/><path d="M12 15v-3.5M12 11.5c-2.2 0-3.2-1-3.2-3 2.2 0 3.200 1 3.2 3Zm0 0c2.2 0 3.200-1 3.200-3-2.2 0-3.200 1-3.200 3Z"/>',
 dice:'<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/>',
 death:'<path d="M8.5 21h7V12h-7Z"/><path d="M12 12V9.5"/><path d="M12 8c-1.8-1.5 1.8-2.4 0-4s1.8-2 0-3" stroke-width="1.3"/><path d="M6 21h12"/>',
 sprout:'<path d="M12 21v-9"/><path d="M12 13C7.5 13 5.5 10 5.5 6.5 10 6.500 12 9 12 13Zm0 3c3.500 0 6.500-2 6.500-6.500C14.500 9.500 12 12 12 16Z"/><path d="M7.500 21h9"/>',
 egg:'<path d="M12 2.500c-4 0-6.500 5.500-6.500 10a6.500 6.500 0 0 0 13 0c0-4.500-2.500-10-6.500-10Z"/><path d="m5.800 13.500 2.700-2.200 2.300 2.200 2.300-2.200 2.700 2.200 1.400-1.200"/>',
 cane:'<path d="M9.500 21V9.500a4 4 0 1 1 8 0v.8"/><path d="M5 21h9M16 15.500c2 0 3.500 1.200 3.500 3.200-2 0-3.500-1.200-3.500-3.200Z"/>',
 braid:'<path d="M7 2.500c0 6 10 6.500 10 12.500 0 3-2 4.500-4 6.500"/><path d="M17 2.500c0 6-10 6.500-10 12.500 0 3 2 4.500 4 6.500"/>',
 chaos:'<path d="M3.500 14c1-7 5-9.500 7-5.500s-4.500 6.500-2.500 8.500 8-2 9.500-8.500-5-3.500-3 1.500 4 4 6 6"/><circle cx="19" cy="5" r=".9" fill="currentColor"/><circle cx="5" cy="19" r=".9" fill="currentColor"/>',
 /* 概念：心・意識 */
 intuition:'<path d="M2.500 15S6 10 12 10s9.500 5 9.500 5-3.500 5-9.500 5-9.500-5-9.500-5Z"/><circle cx="12" cy="15" r="2.500"/><path d="M12 2v4M6 4l1.800 3M18 4l-1.800 3"/>',
 soul:'<path d="M12 2.500c3.500 3 5.500 6.500 5.500 10a5.500 5.500 0 0 1-11 0c0-3.500 2-7 5.500-10Z"/><path d="M9.800 12.500h.01M14.200 12.500h.01" stroke-width="2.300"/><path d="M10.500 16c.9.7 2.100.7 3 0"/><path d="M6.500 17c-2 1-3 2.500-3 4.500" stroke-width="1.300"/>',
 fade:'<path d="M12 4a8 8 0 0 0 0 16"/><path d="M12 4v16" stroke-dasharray="1 2.500"/><circle cx="14.500" cy="6.500" r=".9" fill="currentColor"/><circle cx="17" cy="10" r=".8" fill="currentColor"/><circle cx="16" cy="14.500" r=".7" fill="currentColor"/><circle cx="19" cy="17" r=".6" fill="currentColor"/><circle cx="19.500" cy="7" r=".6" fill="currentColor"/>',
 mind:'<path d="M8 21v-3.500C5.500 16 4.500 13.500 5 10.500a7 7 0 0 1 14 1c0 2-1.500 3-2 4.500V21Z"/><circle cx="12" cy="11" r="2.200"/><path d="M12 6.500v1M16 9l-.8.6M8 9l.8.6M16.600 13l-.9-.3M7.400 13l.9-.3" stroke-width="1.300"/>',
 dream:'<path d="M14.500 3a8.500 8.500 0 1 0 6.500 13 7 7 0 0 1-6.500-13Z"/><path d="M18 3.500v4M16 5.500h4"/><circle cx="21" cy="11" r=".8" fill="currentColor"/>',
 memory:'<path d="m12 3-9 4.800 9 4.800 9-4.800Z"/><path d="m3 12 9 4.800 9-4.800M3 16.200 12 21l9-4.800"/>',
 iceberg:'<path d="M9 10 12 3.500l3 6.500"/><path d="M2 10h20" stroke-dasharray="2.500 2"/><path d="M6.500 10h11l-1.500 8.500-4 2.500-5-2.800Z" fill="currentColor" fill-opacity=".18"/>',
 /* 概念：人生・価値 */
 truth:'<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/><circle cx="12" cy="12" r="1.800"/>',
 order:'<path d="M4 4h16v16H4zM4 9.300h16M4 14.700h16M9.300 4v16M14.700 4v16"/>',
 harmony:'<circle cx="12" cy="12" r="9"/><path d="M12 3a4.500 4.500 0 0 1 0 9 4.500 4.500 0 0 0 0 9"/><circle cx="12" cy="7.500" r="1" fill="currentColor"/><circle cx="12" cy="16.500" r="1"/>',
 growth:'<path d="M3 21h4.500v-4.500H12V12h4.500V7.500H21"/><path d="M14 3h7v7"/><path d="M15.500 8.500 21 3"/>',
 rainbow:'<path d="M2.500 19a9.500 9.500 0 0 1 19 0M6 19a6 6 0 0 1 12 0M9.500 19a2.500 2.500 0 0 1 5 0"/><path d="M3 5l1 2M20.500 5l-1 2M12 3v2.500" stroke-width="1.500"/>',
 duty:'<path d="M12 3 4.500 6v6c0 4.500 3 7.500 7.500 9 4.500-1.500 7.500-4.500 7.500-9V6Z"/><path d="m8.500 12 2.500 2.500L16 9.500"/>',
 feather:'<path d="M20.500 3.500C10 3 5.500 9 5.500 16.500L3 21"/><path d="M20.500 3.500c0 7-4.500 12-12 12.500"/><path d="M9 12.500h6M11.500 9.500h5"/>',
 effort:'<path d="M2 21 9.500 8l4 6.500 2.500-3.500 6 10Z"/><path d="M9.500 8V2.500l5 1.700-5 1.800"/>',
 /* 概念：哲学（観念） */
 shadow:'<circle cx="9" cy="6.500" r="2.800"/><path d="M3.500 19c0-4.500 2.500-7 5.500-7s5.500 2.500 5.500 7Z"/><path d="M15 8.500a2.800 2.800 0 0 1 4 2.500 2.800 2.800 0 0 1-1.800 2.500c2.500.8 3.800 3 3.800 5.500h-4" fill="currentColor" fill-opacity=".35"/>',
 persona:'<path d="M4.500 5.500c4.500-2 10.500-2 15 0v6c0 5-3.200 8.500-7.500 8.500s-7.500-3.500-7.500-8.500Z"/><path d="M7.800 10.500q1.500-1 3 0M13.200 10.500q1.500-1 3 0"/><path d="M8.500 14.500c1 2.500 6 2.500 7 0"/>',
 wheel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.500"/><path d="M12 3v6.500M12 14.500V21M4.200 7.500l5.600 3.200M14.200 13.300l5.600 3.200M4.200 16.500l5.600-3.200M14.200 10.700l5.600-3.200"/>',
 idea:'<path d="M12 2.500 17.500 8 12 13.500 6.500 8Z"/><path d="M12 5.500v5M9.500 8h5" stroke-width="1"/><path d="M3.500 19c1.500-1.500 3-1.500 4.500 0s3 1.500 4 0 3-1.500 4.500 0 3 1.500 4 0" stroke-dasharray="2 1.600" stroke-width="1.300"/>',
 dao:'<path d="M6.500 21C12 18.500 4.500 15 9.500 11.500s.5-5 3.500-9"/><path d="M17.500 21c-5-2 2-5.500-2.500-9s0-5.500-1.500-9.500" stroke-dasharray="1.500 2"/>',
 logos:'<path d="M3.500 4.500h17v11.500H11l-4.500 4v-4h-3Z"/><path d="M7.500 8.500h9M7.500 12h5.500"/>',
 sync:'<circle cx="5.500" cy="16" r="2.800"/><circle cx="18.500" cy="16" r="2.800"/><path d="M5.500 13.200C5.500 4 18.500 4 18.500 13.200" stroke-dasharray="1.500 2.200"/><path d="m12 3.500.8 1.700 1.800.3-1.300 1.200.3 1.800L12 7.600l-1.600.9.300-1.800-1.300-1.200 1.800-.3Z" fill="currentColor"/>',
 recur:'<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20.500 3v4.500H16"/><path d="M9.500 8.500h5M9.500 15.500h5M9.500 8.500l5 7M14.500 8.500l-5 7"/>',
 ensou:'<path d="M12.500 3.200A9 9 0 1 0 20.800 9.500" stroke-width="2.200"/><path d="M20.800 9.500c.3-1.200.1-2.800-.8-4" stroke-width="1" opacity=".6"/>',
 net:'<circle cx="12" cy="4.500" r="2"/><circle cx="4.500" cy="18" r="2"/><circle cx="19.500" cy="18" r="2"/><circle cx="12" cy="13" r="1.600" fill="currentColor"/><path d="m11 6.300-5.500 9.900M13 6.300l5.500 9.900M6.500 18h11M12 6.500v5M10.600 14.200l-4.200 2.600M13.400 14.200l4.200 2.600"/>',
 /* 哲学者 */
 leap:'<path d="M2 21v-6h6M22 21v-6h-6"/><path d="M6.500 12.500C8 3.500 16 3.500 17.500 12.500" stroke-dasharray="1.500 2.200"/><circle cx="12" cy="6.200" r="1.500" fill="currentColor"/><path d="m16 11.500 1.500 1.500 1.600-1.800"/>',
 nondual:'<circle cx="12" cy="12" r="9"/><path d="M5 12c2-2.500 3-2.500 5 0s3 2.500 5 0 2.500-2.500 4 0"/><circle cx="12" cy="7" r="1.200" fill="currentColor"/>',
 bamboo:'<path d="M12 2v20M9.500 8h5M9.500 15h5"/><path d="M12 6c3 0 5-1.500 7-4-.5 3-3 5-7 5ZM12 13c-3 0-5-1.500-7-4 .5 3 3 5 7 5Z"/>',
 stars_heart:'<path d="m7 2.500.9 1.900 2.100.3-1.500 1.500.4 2.100L7 7.300 5.100 8.300l.4-2.100L4 4.700l2.100-.3Z"/><circle cx="16" cy="4" r=".9" fill="currentColor"/><circle cx="19.500" cy="8" r=".9" fill="currentColor"/><circle cx="13.500" cy="8.500" r=".8" fill="currentColor"/><path d="M12 21c-5-3.500-7-6-6-8.500s4-2.500 6 .5c2-3 5-3 6-.5s-1 5-6 8.500Z"/>',
 lightning_peak:'<path d="M2 21 8 10l4 5 3-4.500 7 10.500Z"/><path d="m15 2-3.500 5h3.500L12 12" />',
 rosecross:'<path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="4.200" fill="currentColor" fill-opacity=".15"/><circle cx="12" cy="12" r="1.500"/><circle cx="12" cy="12" r="7.500" stroke-dasharray="1 2.600" stroke-width="1.200"/>',
 scroll_quill:'<path d="M6 3h11a2 2 0 0 1 2 2v13a3 3 0 0 1-3 3H8a3 3 0 0 0 3-3v-1H5V5a2 2 0 0 1 1-2Z"/><path d="M9 8h7M9 11.500h7"/>',
 emanation:'<circle cx="12" cy="4.500" r="2.200"/><path d="M12 8v3M8.500 7.500 5 11.500M15.500 7.500l3.500 4"/><path d="M3.500 14.500c5 2.500 12 2.500 17 0M6 19c4 2 8 2 12 0"/>',
 clearing:'<path d="M5 21v-5M3 16l2-6 2 6ZM3.500 12l1.500-5 1.500 5"/><path d="M19 21v-5M17 16l2-6 2 6ZM17.500 12 19 7l1.500 5"/><circle cx="12" cy="9.500" r="3.500"/><path d="M12 15v6M10 21h4M12 3v1" stroke-width="1.200"/>',
 caduceus:'<path d="M12 3v18"/><path d="M12 6c-3.500-.5-6-2-8-3 1 3 4 5 8 5 4 0 7-2 8-5-2 1-4.500 2.500-8 3Z" stroke-width="1.200"/><path d="M12 9c-4 2-4 4 0 6s4 4 0 6M12 9c4 2 4 4 0 6s-4 4 0 6" stroke-width="1.300"/><circle cx="12" cy="2.800" r="1" fill="currentColor"/>',
 jungmandala:'<circle cx="12" cy="12" r="9.500"/><rect x="6.500" y="6.500" width="11" height="11" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="3"/><path d="M12 2.500v4M12 17.500v4M2.500 12h4M17.500 12h4" stroke-width="1.200"/>',
 grapes:'<path d="M12 3.500c.5-1 2-1.500 3.500-1M12 3.500v3.500M14 4c1.500 0 3 .8 3.500 2.200-1.600.4-3-.2-3.500-2.200Z"/><circle cx="8.500" cy="9.500" r="2.300"/><circle cx="12.800" cy="9.500" r="2.300"/><circle cx="16.200" cy="11.300" r="1.800" opacity="0"/><circle cx="10.500" cy="13.800" r="2.300"/><circle cx="14.800" cy="13.800" r="2.300"/><circle cx="12.600" cy="18" r="2.300"/>',
 lens:'<path d="M12 3.500c-5 4-5 13 0 17 5-4 5-13 0-17Z"/><path d="M2 8.500h5.200M2 12h4.500M2 15.500h5.200M16.800 12H22M17.500 9l4 3-4 3" stroke-width="1.300"/>',
 syllogism:'<path d="M12 4 4 19h16Z"/><circle cx="12" cy="4" r="2" fill="currentColor"/><circle cx="4" cy="19" r="2" fill="currentColor"/><circle cx="20" cy="19" r="2" fill="currentColor"/>',
 laurel:'<path d="M12 21C5 19.500 3 13 5 5.500M12 21c7-1.500 9-8 7-15.500"/><path d="M5.500 8.500 3 7.500M5 12.500l-2.500-.5M6.500 16.500l-2-1M18.500 8.500l2.500-1M19 12.500l2.500-.5M17.500 16.500l2-1" stroke-width="1.300"/><path d="M12 13v3M10.500 14.500h3" stroke-width="1.300"/>',
 integral:'<path d="M15.500 3.500c-3-1-4 .8-4 3.500v10c0 2.700-1 4.500-4 3.500"/><circle cx="17.500" cy="3.500" r=".8" fill="currentColor"/><circle cx="6.500" cy="20.500" r=".8" fill="currentColor"/>',
 question:'<path d="M4 4.500h16v12H11.500L7 21v-4.500H4Z"/><path d="M9.800 9.500a2.300 2.300 0 1 1 3.300 2c-.8.500-1.100 1-1.100 1.800M12 15.200h.01" stroke-width="1.700"/>',
 door:'<path d="M5.500 21V3.500h8.500V21M3 21h18"/><path d="m14 5.500 5 1.600v12.400l-5 1.500"/><circle cx="11.500" cy="12.500" r=".9" fill="currentColor"/>',
 butterfly:'<path d="M12 7.500v11"/><path d="M12 12C8.500 4 3 5 4 10.500c.5 3 4 3.500 8 1.500Zm0 0c3.500-8 9-7 8-1.500-.5 3-4 3.500-8 1.500Z"/><path d="M12 13.500c-3.500 0-5 2.500-4.500 5 1.500 1 4 0 4.500-5Zm0 0c3.500 0 5 2.500 4.500 5-1.500 1-4 0-4.500-5Z"/><path d="M10.500 6 9 3.500M13.500 6 15 3.500"/>',
 basho:'<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="6" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="2.300"/>',
 pythagoras:'<path d="M9 9v7h7Z"/><path d="M2 9h7v7H2ZM9 16h7v7H9Z"/><path d="m9 9 7 7 7-7-7-7Z"/>',
 vital:'<path d="M5.500 21c3-3.500-3-6.500 0-10.500s-3-6.500 0-8.500M12 21c3-3.500-3-6.500 0-10.500s-3-6.500 0-8.500M18.500 21c3-3.500-3-6.500 0-10.500s-3-6.500 0-8.500" stroke-width="1.500"/>',
 dish:'<path d="M4 12h16l-2.500 7.500h-11Z"/><path d="M12 2.500V7M5.500 4.500l2.200 3M18.500 4.500l-2.200 3M3 8.500l3 1.500M21 8.500 18 10"/>',
 dialectic:'<path d="M4.500 21 10.500 10.500M19.500 21 13.500 10.500"/><path d="M12 9.500V3M8.500 6.500 12 3l3.500 3.500"/><circle cx="12" cy="13.500" r="1.400" fill="currentColor"/>',
 well:'<ellipse cx="12" cy="14" rx="7" ry="3"/><path d="M5 14v5c0 2.200 14 2.200 14 0v-5M8 14V5h8v9M12 5v4.500M10 3.500h4"/>',
 flask:'<path d="M9.500 3h5M10.500 3v6.500L4.500 19a2 2 0 0 0 1.700 3h11.600a2 2 0 0 0 1.700-3l-6-9.500V3"/><path d="M7.500 15h9"/><circle cx="11" cy="18.500" r=".9" fill="currentColor"/><circle cx="14.500" cy="17" r=".7" fill="currentColor"/>',
 portal:'<path d="M4.500 21V11a7.500 7.500 0 0 1 15 0v10M2.500 21h19"/><path d="m12 7.500.9 2 2.200.3-1.600 1.500.4 2.200-1.900-1.100-1.900 1.100.4-2.200L8.900 9.800l2.200-.3Z"/>',
 stoa:'<path d="M12 2.500 3.500 7.500h17Z"/><path d="M5 7.500h14M7 10.500v8M12 10.500v8M17 10.500v8M4.500 21h15M5.500 18.500h13"/>',
 cartesian:'<path d="M3.500 3.500v17h17"/><path d="M3.500 9.500H14M14 9.500v11" stroke-dasharray="1.500 2"/><circle cx="14" cy="9.500" r="2" fill="currentColor"/>',
 solids:'<path d="m12 2.500 8.500 4.800v9.400L12 21.500l-8.500-4.800V7.300Z"/><path d="m12 12 8.500-4.700M12 12 3.500 7.300M12 12v9.500"/>',
 sphere:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 spearshield:'<path d="M12 6 5.500 8.500v4.500c0 3.700 2.600 6 6.500 7.500 3.900-1.500 6.500-3.800 6.500-7.500V8.500Z"/><path d="M3.500 21 19.500 5M16 3.500h4.500V8"/>',
 elements:'<path d="M7 2.500l3.500 6h-7Z"/><path d="M13.500 2.500h7l-3.500 6Z"/><path d="M7 14.500l3.500 6h-7ZM4.700 18h4.600"/><path d="M13.500 14.500h7L17 20.500ZM15.200 17.500h3.600"/>',
 porcupine:'<path d="M3.500 18c0-6 3.500-9.500 9-9.500 4.500 0 7.500 3.500 8 9.500Z"/><path d="M6.500 10 5 6M9.500 8.200 9 4M13 8l1-4M16.500 9.500 18.500 6.500M19.500 12.500l2.500-2"/><circle cx="18.800" cy="15" r=".8" fill="currentColor"/><path d="M3 21h18" stroke-width="1.200"/>',
 fan:'<path d="m12 21-9-12.500c5-5.500 13-5.500 18 0Z"/><path d="m12 21-4.500-14M12 21l4.500-14M12 21 5.500 10M12 21l7-11"/>',
 wall:'<path d="M3 21V9.500h3.500V6h3v3.500h5V6h3v3.500H21V21Z"/><path d="M9.800 21v-5.500a2.200 2.200 0 0 1 4.400 0V21"/>',
 /* エネルギー：音・周波数 */
 fork:'<path d="M8.500 2.500v8a3.500 3.500 0 0 0 7 0v-8M12 14v7.500"/><path d="M4.500 5.500c-1 1.500-1 3.500 0 5M19.500 5.500c1 1.500 1 3.500 0 5" stroke-width="1.200"/>',
 schumann:'<circle cx="12" cy="12" r="5"/><path d="M7 12h10M12 7c-2 2.500-2 7.500 0 10M12 7c2 2.500 2 7.500 0 10" stroke-width="1.200"/><circle cx="12" cy="12" r="8" stroke-dasharray="2 2.500" stroke-width="1.200"/><circle cx="12" cy="12" r="10.500" stroke-dasharray="1 3" stroke-width="1.200"/>',
 overtone:'<path d="M2 6.500c1.500-3.500 3-3.500 4.500 0s3 3.500 4.500 0 3-3.500 4.500 0 3 3.500 4.500 0" stroke-width="1.200" opacity=".6"/><path d="M2 12c.75-3 1.500-3 2.250 0s1.500 3 2.250 0 1.500-3 2.250 0 1.500 3 2.250 0 1.500-3 2.250 0 1.500 3 2.250 0 1.500-3 2.250 0 1.500 3 2.250 0"/><path d="M2 18c.4-2.500.8-2.500 1.200 0s.8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0 .8 2.500 1.200 0 .8-2.500 1.200 0" stroke-width="1.200" opacity=".6"/>',
 bell:null,
 bowl:'<path d="M3 11h18c0 5-3.500 8.500-9 8.500S3 16 3 11Z"/><path d="M8 21.500h8"/><path d="M16.500 3.500 20.500 7" stroke-width="2"/><path d="M9 7c1-1 2-1 3 0M12 5c1-1.500 2.500-1.500 3.500 0" stroke-width="1.200"/>',
 solfeggio:'<path d="M3.500 15v3M7 12v9M10.500 7v14M14 10v8M17.500 13v5M21 14.500v1.500" stroke-width="2"/>',
 /* エネルギー：気・オーラ */
 mana:'<path d="M12 2.500c.8 5 2.500 7 8 8.500-5.500 1.500-7.200 3.500-8 9-.8-5.500-2.500-7.500-8-9 5.500-1.500 7.200-3.500 8-8.500Z"/><circle cx="12" cy="11" r="2" fill="currentColor"/><path d="M19.500 3.500v3M18 5h3M4.500 18v3M3 19.500h3" stroke-width="1.200"/>',
 aura:'<circle cx="12" cy="9.500" r="2.800"/><path d="M7 20c0-4 2-6.500 5-6.500s5 2.500 5 6.500Z"/><path d="M4 21c-1-6 .5-15 8-15.500M20 21c1-6-.5-15-8-15.500" stroke-dasharray="1.500 2.500" stroke-width="1.300"/>',
 qi:'<path d="M12 12a1 1 0 1 1 1.500.9 2.600 2.600 0 1 1-3.800-2.800 4.600 4.600 0 1 1 6.200 6.500A6.800 6.800 0 0 1 5.500 12"/><path d="M5.500 12c0-5 4-8.500 9-8.500" stroke-width="1.300" opacity=".7"/>',
 prana:'<path d="M12 3v9"/><path d="M12 12c-2.500 1-3.500 3-3.500 6 0 2-3.500 2-4.500-.5-.5-4.500 1.500-9.500 5-12M12 12c2.500 1 3.500 3 3.500 6 0 2 3.500 2 4.500-.5.500-4.500-1.500-9.500-5-12"/><path d="M12 3c-.5-1 1.500-1.500 1.500 0" stroke-width="1.200"/>'
};
delete ES_IDEA_ICON.bell;
/* 七つのチャクラ：花びらの数が違う（4・6・10・12・16・2・千）。中の図形も伝統の形に近づけた */
Object.assign(ES_IDEA_ICON,{
 ch1:ES_CHAKRA(4,5.6,10.8,'<path d="M10 10h4v4h-4Z"/>'),
 ch2:ES_CHAKRA(6,5.6,10.8,'<path d="M13.300 9.300a3 3 0 1 0 0 5.400 2.300 2.300 0 0 1 0-5.400Z"/>'),
 ch3:ES_CHAKRA(10,6,10.8,'<path d="M9.500 10.200h5L12 14.300Z"/>'),
 ch4:ES_CHAKRA(12,6,10.8,'<path d="M12 9.500l2.200 3.800H9.800ZM12 14.500l-2.200-3.800h4.400Z" stroke-width="1"/>'),
 ch5:ES_CHAKRA(16,6.2,10.8,'<circle cx="12" cy="12" r="1.800"/>'),
 ch6:ES_CHAKRA(2,5.2,10.8,'<circle cx="12" cy="12" r="1.600" fill="currentColor"/>','<path d="M2 12h3M19 12h3" stroke-width="1.200"/>'),
 ch7:ES_CHAKRA(24,6.800,10.900,'<circle cx="12" cy="12" r="1.500" fill="currentColor"/>','<circle cx="12" cy="12" r="4" stroke-dasharray="1 1.800" stroke-width="1.200"/>')
});
const ES_BY_ID={
 notionsadness:"tear",notionanger:"anger",notionsolitude:"solitude",notionanxiety:"unease",notionjoy:"joy",notionhope:"hope",notionjealousy:"jealousy",
 notiontime:"hourglass",notionpast:"past",notionfuture:"future",notioneternity:"eternity",notionrebirth:"rebirth",notionchance:"dice",notiondeath:"death",notionlife:"sprout",notionbirth:"egg",notionaging:"cane",notionfate:"braid",notionchaos:"chaos",
 notionintuition:"intuition",notionsoul:"soul",notionforgetting:"fade",notionconsciousness:"mind",notiondreaming:"dream",notionmemory:"memory",notionunconscious:"iceberg",
 notiontruth:"truth",notionorder:"order",notionharmony:"harmony",notiongrowth:"growth",notionhappiness:"rainbow",notionresponsibility:"duty",notionfreedom:"feather",notioneffort:"effort",
 notionpersona:"persona",notionshadow:"shadow",notionsamsara:"wheel",notionidea:"idea",notiondao:"dao",notionlogos:"logos",notionsynchronicity:"sync",notioneternalreturn:"recur",notionemptiness:"ensou",notiondependentorigination:"net",
 thinkerkierkegaard:"leap",thinkershankara:"nondual",thinkerwangyangming:"bamboo",thinkerkant:"stars_heart",thinkernietzsche:"lightning_peak",thinkerrudolfsteiner:"rosecross",thinkerseneca:"scroll_quill",thinkerplotinus:"emanation",thinkerheidegger:"clearing",
 thinkerheraclitus:"fire",thinkergiordanobruno:"galaxy",thinkerhermestrismegistus:"caduceus",thinkerjung:"jungmandala",thinkerepicurus:"grapes",thinkerspinoza:"lens",thinkerparmenides:"sphere",thinkerhanfeizi:"spearshield",thinkerxunzi:"square",thinkeraristotle:"syllogism",
 thinkermarcusaurelius:"laurel",thinkerempedocles:"elements",thinkerleibniz:"integral",thinkersocrates:"question",thinkerschopenhauer:"porcupine",thinkersartre:"door",thinkerzhuxi:"book",thinkerzhuangzi:"butterfly",thinkernishidakitaro:"basho",thinkerpythagoras:"pythagoras",
 thinkerbergson:"vital",thinkerjakobboehme:"dish",thinkerhegel:"dialectic",thinkermencius:"well",thinkerparacelsus:"flask",thinkerkukishuzo:"fan",thinkerswedenborg:"portal",thinkerzenocitium:"stoa",thinkerdescartes:"cartesian",thinkerplato:"solids",thinkermozi:"wall",
 tuningfork:"fork",schumann:"schumann",overtone:"overtone",kane:"bell",singingbowl:"bowl",solfeggio:"solfeggio",
 mana:"mana",aura:"aura",ki:"qi",prana:"prana",
 muladhara:"ch1",svadhisthana:"ch2",manipura:"ch3",anahata:"ch4",vishuddha:"ch5",ajna:"ch6",sahasrara:"ch7"
};
ES_IDEA_ICON.square='<path d="M4 3.500v17h17"/><path d="M4 8h3M4 12.500h4.500M4 17h3M8.500 20.500V17.500M13 20.500v-3M17.500 20.500V17.500" stroke-width="1.300"/><path d="M4 3.500h5M21 20.500V15" opacity=".5"/>';
/* 種子（梵字）：PCの一覧カードの左上に小さく表示。字形は Noto Sans Siddham（SIL OFL 1.1）から書き出し */
const BONJI_G={"kiriku":["2 -855 1065 1065","M666 -86Q625 -111 593 -132Q561 -152 544 -176Q526 -200 526 -233Q526 -259 538 -275Q549 -291 549 -307Q549 -327 532 -341Q514 -355 482 -355Q427 -355 398 -309Q370 -263 370 -178V-129Q370 -116 360 -116Q349 -116 330 -124Q310 -132 295 -143Q280 -154 280 -163V-241Q214 -285 143 -322Q72 -359 20 -377V-403Q82 -428 138 -455Q193 -482 246 -514Q192 -550 164 -573Q137 -596 127 -611Q117 -626 117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q527 -590 482 -555Q437 -520 384 -485Q331 -450 276 -418Q220 -387 168 -363Q199 -345 228 -326Q258 -306 283 -287Q292 -349 328 -386Q365 -422 422 -422Q457 -422 494 -408Q531 -395 563 -372Q595 -348 615 -318Q635 -288 635 -256Q635 -231 625 -215Q615 -199 615 -180Q615 -163 630 -148Q645 -134 682 -112ZM370 -129V80L346 91L2 -74L18 -106L280 19V-163Q280 -176 290 -176Q302 -176 321 -168Q340 -160 355 -149Q370 -138 370 -129ZM800 142Q765 110 742 82Q718 54 704 22Q690 -10 684 -53Q678 -96 678 -158V-551Q678 -601 660 -636Q643 -671 616 -690Q590 -709 561 -709Q536 -709 522 -696Q508 -684 508 -665Q508 -638 532 -620L449 -647Q434 -661 428 -674Q422 -687 422 -703Q422 -738 446 -762Q469 -787 520 -787Q555 -787 590 -768Q625 -748 669 -704Q713 -661 736 -623Q760 -585 769 -545Q778 -505 778 -455V-120Q778 -39 782 6Q787 52 797 76Q807 101 823 119ZM974 -403 883 -465 977 -539 1067 -476ZM974 -83 883 -145 977 -219 1067 -156Z"],"taraku":["0 -846 973 973","M368 -256Q368 -243 358 -243Q347 -243 328 -251Q308 -259 293 -270Q278 -281 278 -290V-395Q235 -367 192 -344Q149 -321 110 -305L20 -368Q86 -400 145 -434Q204 -467 261 -507Q203 -546 173 -570Q143 -595 132 -610Q122 -626 122 -638Q122 -652 134 -659Q155 -646 179 -637Q197 -666 232 -666Q262 -666 288 -656Q314 -645 350 -645Q383 -645 416 -654Q448 -664 473 -683L563 -620Q529 -583 478 -540Q427 -496 368 -455ZM368 -256V-47L344 -36L0 -201L16 -233L278 -108V-290Q278 -303 288 -303Q300 -303 319 -295Q338 -287 353 -276Q368 -265 368 -256ZM716 -299Q649 -347 604 -388Q559 -428 536 -467Q513 -506 513 -551Q513 -592 533 -622Q553 -651 595 -680L686 -616Q647 -591 626 -564Q604 -536 604 -500Q604 -461 634 -422Q664 -382 739 -325ZM880 -403 789 -465 883 -539 973 -476ZM880 -83 789 -145 883 -219 973 -156Z"],"man":["-148 -895 960 960","M608 65Q559 31 530 0Q502 -30 490 -64Q479 -99 479 -145V-171Q432 -203 379 -227Q326 -251 273 -263Q249 -247 220 -238Q191 -228 160 -228Q131 -228 102 -246Q72 -263 52 -286Q33 -310 33 -329Q33 -346 53 -354Q73 -361 117 -361Q160 -361 206 -351Q236 -368 252 -390Q267 -412 267 -434Q267 -456 250 -474Q234 -492 210 -508Q186 -525 162 -542Q137 -558 120 -578Q104 -597 104 -621Q104 -643 118 -657Q132 -671 156 -671Q181 -671 202 -663Q224 -655 254 -655Q301 -655 337 -683L427 -620Q418 -605 398 -590Q379 -574 358 -558Q337 -542 322 -526Q307 -511 307 -496Q307 -481 320 -464Q332 -446 344 -426Q357 -406 357 -382Q357 -348 327 -310Q368 -292 406 -268Q445 -244 479 -217V-586Q479 -622 486 -642Q494 -663 510 -680L600 -617Q582 -597 576 -578Q569 -558 569 -526V-137Q569 -85 575 -53Q581 -21 594 0Q608 20 631 39ZM317 -759 226 -821 320 -895 410 -832Z"],"an":["-134 -895 1009 1009","M111 -638Q111 -652 123 -659Q144 -646 168 -637Q186 -666 221 -666Q245 -666 266 -656Q287 -645 315 -645Q361 -645 394 -683L484 -619L304 -411Q369 -404 435 -368Q501 -331 558 -274V-586Q558 -622 566 -642Q573 -663 589 -680L679 -616Q661 -596 654 -576Q648 -557 648 -525V-62Q648 -8 622 9L710 88L687 114L580 18Q559 16 540 6Q521 -4 496 -27Q474 -47 465 -62Q456 -78 456 -88Q456 -107 475 -107Q483 -107 492 -104Q501 -100 511 -91L541 -64Q550 -68 554 -78Q558 -87 558 -107V-232Q522 -265 476 -286Q431 -307 383 -313Q410 -288 424 -258Q439 -227 439 -189Q439 -138 415 -95Q391 -52 348 -26Q306 0 249 0Q214 0 181 -12Q148 -25 111 -54Q67 -89 48 -126Q30 -164 30 -197Q30 -251 75 -290L165 -226Q142 -202 132 -180Q123 -159 123 -137Q123 -76 189 -76Q237 -76 273 -102Q309 -129 329 -169Q349 -209 349 -248Q349 -289 331 -310Q313 -331 286 -331Q249 -331 216 -299L126 -363L251 -507Q192 -546 162 -570Q132 -595 122 -610Q111 -626 111 -638ZM352 -759 261 -821 355 -895 445 -832Z"],"saku":["10 -752 928 928","M373 -20Q319 -57 280 -88Q241 -119 220 -156Q200 -192 200 -245Q200 -268 207 -289Q203 -289 199 -289Q148 -289 104 -315Q59 -341 10 -392L36 -415Q71 -382 94 -368Q118 -355 144 -355Q187 -355 220 -393Q254 -431 285 -495Q214 -540 178 -568Q143 -596 130 -613Q118 -630 118 -643Q118 -657 130 -664Q151 -651 175 -642Q193 -671 228 -671Q249 -671 268 -663Q286 -655 311 -655Q349 -655 379 -683L469 -620Q426 -538 393 -480Q360 -423 333 -385Q343 -386 354 -386Q400 -386 447 -366Q494 -347 532 -313V-586Q532 -622 540 -642Q547 -663 563 -680L653 -617Q635 -597 628 -578Q622 -558 622 -526V-122Q622 -56 628 -18Q634 19 648 41Q661 63 684 81L661 107Q612 73 584 43Q555 13 544 -27Q532 -67 532 -130V-257Q501 -283 471 -297Q441 -311 408 -311Q355 -311 324 -280Q294 -249 294 -197Q294 -157 315 -124Q336 -91 396 -46ZM845 -403 754 -465 848 -539 938 -476ZM845 -83 754 -145 848 -219 938 -156Z"],"ban":["-192 -895 1005 1005","M424 110Q350 59 322 20Q295 -20 295 -58Q230 -92 172 -131Q113 -170 76 -216Q40 -262 40 -318Q40 -356 74 -387Q107 -418 160 -448Q214 -478 274 -514Q220 -550 192 -573Q165 -596 155 -611Q145 -626 145 -638Q145 -652 157 -659Q178 -646 202 -637Q220 -666 255 -666Q284 -666 308 -656Q333 -645 367 -645Q400 -645 432 -654Q465 -664 490 -683L580 -620Q539 -573 488 -536Q437 -498 385 -465V-50Q385 -3 399 26Q413 56 447 84ZM130 -257Q130 -219 168 -185Q207 -151 295 -100V-412Q249 -385 212 -360Q174 -335 152 -310Q130 -284 130 -257ZM333 -759 242 -821 336 -895 426 -832Z"],"kan":["-156 -895 998 998","M117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q526 -584 480 -542Q434 -501 380 -459Q325 -417 268 -380Q211 -342 158 -313Q191 -284 224 -252Q256 -221 282 -192Q292 -278 334 -328Q377 -379 444 -379Q479 -379 516 -364Q552 -350 584 -325Q616 -300 636 -268Q655 -236 655 -202Q655 -175 646 -152Q637 -130 625 -110Q613 -89 604 -66Q595 -44 595 -17Q595 6 611 26Q627 45 665 77L642 103Q623 87 602 70Q580 52 565 39Q533 10 519 -16Q505 -41 505 -70Q505 -100 514 -124Q524 -147 537 -168Q550 -188 560 -208Q569 -229 569 -253Q569 -278 552 -295Q535 -312 504 -312Q438 -312 404 -250Q370 -188 370 -75V-31L356 -25L280 -79V-138Q236 -179 189 -216Q142 -254 98 -284Q55 -314 20 -331V-357Q84 -391 142 -428Q199 -464 255 -508Q197 -546 168 -570Q138 -595 128 -610Q117 -626 117 -638ZM323 -759 232 -821 326 -895 416 -832ZM638 -299Q571 -347 526 -388Q481 -428 458 -467Q435 -506 435 -551Q435 -592 455 -622Q475 -651 517 -680L608 -616Q569 -591 548 -564Q526 -536 526 -500Q526 -461 556 -422Q586 -382 661 -325Z"],"bai":["-140 -864 963 963","M108 -737Q154 -737 186 -712Q217 -688 256 -644Q262 -638 262 -633Q262 -617 247 -617Q244 -617 239 -620Q214 -646 194 -658Q175 -669 157 -669Q136 -669 126 -656Q115 -643 115 -621Q115 -602 125 -583Q135 -564 154 -550L141 -529Q83 -549 52 -580Q20 -611 20 -655Q20 -693 42 -715Q65 -737 108 -737ZM461 -113Q461 -155 472 -196Q484 -236 496 -274Q507 -311 507 -342Q507 -365 494 -378Q481 -391 458 -391Q424 -391 396 -334Q369 -278 347 -159L257 -222Q265 -268 274 -304Q284 -340 295 -366Q249 -372 207 -399Q165 -426 120 -475L146 -498Q181 -465 204 -452Q228 -438 254 -438Q324 -438 390 -494Q323 -538 289 -565Q255 -592 243 -608Q231 -625 231 -638Q231 -652 243 -659Q264 -646 288 -637Q306 -666 341 -666Q371 -666 397 -656Q423 -645 459 -645Q489 -645 519 -654Q549 -664 572 -683L662 -620Q618 -559 575 -512Q532 -464 488 -431Q533 -405 565 -364Q597 -324 597 -285Q597 -248 586 -210Q574 -172 562 -135Q551 -98 551 -62Q551 -43 558 -26Q566 -10 588 12Q611 35 655 73L632 99Q555 41 508 -8Q461 -58 461 -113ZM347 -626Q289 -685 269 -722Q249 -759 249 -789Q249 -826 270 -845Q290 -864 324 -864Q362 -864 389 -838Q416 -813 439 -766L419 -748Q390 -783 354 -783Q311 -783 311 -742Q311 -720 325 -696Q339 -672 364 -643Q369 -638 369 -633Q369 -621 356 -621Q352 -621 347 -626Z"],"bei":["-142 -864 974 974","M108 -737Q154 -737 186 -712Q217 -688 256 -644Q262 -638 262 -633Q262 -617 247 -617Q244 -617 239 -620Q214 -646 194 -658Q175 -669 157 -669Q136 -669 126 -656Q115 -643 115 -621Q115 -602 125 -583Q135 -564 154 -550L141 -529Q83 -549 52 -580Q20 -611 20 -655Q20 -693 42 -715Q65 -737 108 -737ZM514 110Q440 59 412 20Q385 -20 385 -58Q320 -92 262 -131Q203 -170 166 -216Q130 -262 130 -318Q130 -356 164 -387Q197 -418 250 -448Q304 -478 364 -514Q310 -550 282 -573Q255 -596 245 -611Q235 -626 235 -638Q235 -652 247 -659Q268 -646 292 -637Q310 -666 345 -666Q374 -666 398 -656Q423 -645 457 -645Q490 -645 522 -654Q555 -664 580 -683L670 -620Q629 -573 578 -536Q527 -498 475 -465V-50Q475 -3 489 26Q503 56 537 84ZM220 -257Q220 -219 258 -185Q297 -151 385 -100V-412Q339 -385 302 -360Q264 -335 242 -310Q220 -284 220 -257ZM345 -626Q287 -685 267 -722Q247 -759 247 -789Q247 -826 268 -845Q288 -864 322 -864Q360 -864 387 -838Q414 -813 437 -766L417 -748Q388 -783 352 -783Q309 -783 309 -742Q309 -720 323 -696Q337 -672 362 -643Q367 -638 367 -633Q367 -621 354 -621Q350 -621 345 -626Z"],"baku":["-18 -683 782 782","M351 -113Q351 -155 362 -196Q374 -236 386 -274Q397 -311 397 -342Q397 -365 384 -378Q371 -391 348 -391Q314 -391 286 -334Q259 -278 237 -159L147 -222Q155 -268 164 -304Q174 -340 185 -366Q139 -372 97 -399Q55 -426 10 -475L36 -498Q71 -465 94 -452Q118 -438 144 -438Q214 -438 280 -494Q213 -538 179 -565Q145 -592 133 -608Q121 -625 121 -638Q121 -652 133 -659Q154 -646 178 -637Q196 -666 231 -666Q261 -666 287 -656Q313 -645 349 -645Q379 -645 409 -654Q439 -664 462 -683L552 -620Q508 -559 465 -512Q422 -464 378 -431Q423 -405 455 -364Q487 -324 487 -285Q487 -248 476 -210Q464 -172 452 -135Q441 -98 441 -62Q441 -43 448 -26Q456 -10 478 12Q501 35 545 73L522 99Q445 41 398 -8Q351 -58 351 -113ZM643 -403 552 -465 646 -539 736 -476ZM643 -83 552 -145 646 -219 736 -156Z"],"ka":["-50 -683 786 786","M117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q526 -584 480 -542Q434 -501 380 -459Q325 -417 268 -380Q211 -342 158 -313Q191 -284 224 -252Q256 -221 282 -192Q292 -278 334 -328Q377 -379 444 -379Q479 -379 516 -364Q552 -350 584 -325Q616 -300 636 -268Q655 -236 655 -202Q655 -175 646 -152Q637 -130 625 -110Q613 -89 604 -66Q595 -44 595 -17Q595 6 611 26Q627 45 665 77L642 103Q623 87 602 70Q580 52 565 39Q533 10 519 -16Q505 -41 505 -70Q505 -100 514 -124Q524 -147 537 -168Q550 -188 560 -208Q569 -229 569 -253Q569 -278 552 -295Q535 -312 504 -312Q438 -312 404 -250Q370 -188 370 -75V-31L356 -25L280 -79V-138Q236 -179 189 -216Q142 -254 98 -284Q55 -314 20 -331V-357Q84 -391 142 -428Q199 -464 255 -508Q197 -546 168 -570Q138 -595 128 -610Q117 -626 117 -638Z"],"yu":["-33 -683 806 806","M317 -209Q261 -209 211 -224Q161 -240 122 -266Q84 -292 62 -324Q40 -357 40 -390Q40 -425 70 -442Q99 -458 152 -458Q172 -458 190 -456V-521Q133 -556 104 -578Q74 -601 64 -616Q53 -631 53 -643Q53 -657 65 -664Q86 -651 110 -642Q128 -671 163 -671Q184 -671 202 -663Q221 -655 246 -655Q284 -655 314 -683L404 -620Q389 -596 368 -579Q347 -562 327 -547Q307 -532 294 -516Q280 -501 280 -481V-381Q269 -383 256 -384Q243 -385 229 -385Q131 -385 131 -337Q131 -312 158 -297Q186 -282 251 -282Q304 -282 359 -296Q414 -309 466 -338V-586Q466 -622 474 -642Q481 -663 497 -680L587 -617Q569 -597 562 -578Q556 -558 556 -526V-172Q556 -159 546 -159Q535 -159 516 -167Q496 -175 481 -186Q466 -197 466 -206V-231Q388 -209 317 -209ZM556 -172V-158Q590 -143 624 -118Q657 -93 678 -61Q700 -29 700 7Q700 55 660 89Q620 123 544 123Q473 123 406 91Q338 59 267 -2Q196 -62 114 -147L136 -170Q222 -95 286 -50Q350 -4 402 16Q453 37 501 37Q555 37 582 16Q608 -6 608 -41Q608 -73 590 -89Q572 -105 548 -105Q524 -105 508 -90Q493 -75 493 -55Q493 -44 499 -33L486 -17Q446 -33 424 -54Q403 -75 403 -105Q403 -131 420 -150Q436 -170 466 -175V-206Q466 -219 476 -219Q488 -219 507 -211Q526 -203 541 -192Q556 -181 556 -172Z"],"un":["-241 -895 1092 1092","M666 -86Q625 -111 593 -132Q561 -152 544 -176Q526 -200 526 -233Q526 -259 538 -275Q549 -291 549 -307Q549 -327 532 -341Q514 -355 482 -355Q427 -355 398 -309Q370 -263 370 -178V-129Q370 -116 360 -116Q349 -116 330 -124Q310 -132 295 -143Q280 -154 280 -163V-241Q214 -285 143 -322Q72 -359 20 -377V-403Q82 -428 138 -455Q193 -482 246 -514Q192 -550 164 -573Q137 -596 127 -611Q117 -626 117 -638Q117 -652 129 -659Q150 -646 174 -637Q192 -666 227 -666Q257 -666 283 -656Q309 -645 345 -645Q378 -645 410 -654Q443 -664 468 -683L558 -620Q527 -590 482 -555Q437 -520 384 -485Q331 -450 276 -418Q220 -387 168 -363Q199 -345 228 -326Q258 -306 283 -287Q292 -349 328 -386Q365 -422 422 -422Q457 -422 494 -408Q531 -395 563 -372Q595 -348 615 -318Q635 -288 635 -256Q635 -231 625 -215Q615 -199 615 -180Q615 -163 630 -148Q645 -134 682 -112ZM370 -129V-115Q408 -98 444 -70Q481 -41 499 -5Q554 -1 594 26Q635 52 658 96Q681 141 681 197L572 155Q572 109 556 80Q540 50 514 40Q514 45 514 50Q514 98 474 132Q434 166 358 166Q287 166 220 134Q152 102 81 42Q10 -19 -72 -104L-50 -127Q36 -52 100 -6Q164 39 216 60Q267 80 315 80Q369 80 396 58Q422 37 422 2Q422 -30 404 -46Q386 -62 362 -62Q338 -62 322 -47Q307 -32 307 -12Q307 -1 313 10L300 26Q260 10 238 -11Q217 -32 217 -62Q217 -88 234 -108Q250 -127 280 -132V-163Q280 -176 290 -176Q302 -176 321 -168Q340 -160 355 -149Q370 -138 370 -129ZM344 -759 253 -821 347 -895 437 -832Z"]};
const BONJI={"senju":["kiriku","キリーク"],"amida":["kiriku","キリーク"],"kokuzo":["taraku","タラーク"],"monju":["man","マン"],"fugen":["an","アン"],"seishi":["saku","サク"],"dainichi":["ban","バン"],"fudo":["kan","カーン"],"yakushi":["bai","バイ"],"bishamon":["bei","ベイ"],"shaka":["baku","バク"],"jizo":["ka","カ"],"miroku":["yu","ユ"],"aizen":["un","ウン"],"gozanze":["un","ウン"]};
const bonji=e=>{const b=BONJI[e.id];if(!b)return"";const [vb,d]=BONJI_G[b[0]];return `<span class="bonji" title="種子：${b[1]}" aria-label="種子 ${b[1]}"><svg viewBox="${vb}" aria-hidden="true"><path d="${d}"/></svg></span>`};
/* 一覧カード用：存在ごとの線画シンボル（24×24・stroke）。名前・タグ・説明の言葉から絵柄を選び、なければ分類の絵柄 */
const ES_ICON={
 fox:'<path d="M5 4l3 6M19 4l-3 6"/><path d="M5 4c-1 5 0 9 3 12l4 4 4-4c3-3 4-7 3-12l-5 5h-4Z"/><path d="M9.5 13h.01M14.5 13h.01" stroke-width="2.4"/>',
 dragon:'<path d="M3.5 19c1.5 1.5 4 1.5 5.5 0s1-4-1.5-4.5S4 12 6 10s5-1 6 1 4 2 5.5 0 .5-4.5-2-4.5"/><path d="M15.5 6.5 14 3.5M17.5 7l2-3M18.5 9.5c1.5.5 2.5 0 3-1"/><circle cx="16.3" cy="8.3" r=".7" fill="currentColor"/>',
 snake:'<path d="M16 5c2 0 3 1 3 2.5S17.5 10 15 10H9c-2.5 0-4 1.5-4 3.5S6.5 17 9 17h6c2 0 3 1 3 2"/><path d="M16 5h-2"/><circle cx="17" cy="6.5" r=".5" fill="currentColor"/>',
 cat:'<path d="M6 20V9L5 4l4 3h6l4-3-1 5v11"/><path d="M9.5 12.5h.01M14.5 12.5h.01" stroke-width="2.4"/><path d="M11 15.5l1 1 1-1M3 14h4M3 17h4M17 14h4M17 17h4"/>',
 bird:'<path d="M3 11c4-1 7 0 9 3 2-5 5-8 9-8-1 4-3 7-6 9-2 1.5-5 2-8 1"/><path d="M7 16l-3 4M10 17l-1 4"/>',
 fish:'<path d="M3 12c3-5 10-6 15 0-5 6-12 5-15 0Z"/><path d="M18 12l3-3v6Z"/><circle cx="7.5" cy="11" r=".6" fill="currentColor"/>',
 dog:'<path d="M6 8l-2-4 5 2h6l5-2-2 4v6c0 4-3 7-6 7s-6-3-6-7Z"/><path d="M9.5 12h.01M14.5 12h.01" stroke-width="2.4"/><path d="M11 16h2l-1 1.5Z"/>',
 horse:'<path d="M8 21v-6l-3-2 2-6 5-3 4 2 3 5-3 2-2-2v10"/><path d="M12 4l-1-2"/>',
 ox:'<path d="M4 5c0 3 2 5 4 5M20 5c0 3-2 5-4 5"/><path d="M8 9h8l1 6c0 3-2 5-5 5s-5-2-5-5Z"/><path d="M10 17h4"/>',
 deer:'<path d="M9 9L6 3M6 6H4M9 6l2-3M15 9l3-6M18 6h2M15 6l-2-3"/><path d="M8 10h8l-1 5-3 5-3-5Z"/>',
 rabbit:'<path d="M9 10C7 6 7 3 9 3s2 4 1 7M15 10c2-4 2-7 0-7s-2 4-1 7"/><ellipse cx="12" cy="15" rx="5.5" ry="5"/><path d="M10 14h.01M14 14h.01" stroke-width="2.4"/>',
 turtle:'<ellipse cx="12" cy="13" rx="7" ry="5"/><path d="M12 8v10M5.5 13h13M19 12l3-1M7 17l-2 2M17 17l2 2M7 9.5 5 7M17 9.5 19 7"/>',
 spider:'<circle cx="12" cy="13" r="3.5"/><circle cx="12" cy="8" r="2"/><path d="M9 11 4 7M9 13H3M9 15l-5 4M15 11l5-4M15 13h6M15 15l5 4"/>',
 tiger:'<circle cx="12" cy="13" r="7"/><path d="M6 8 5 4l4 2M18 8l1-4-4 2M12 6v3M9 7l1 2M15 7l-1 2M9.5 13h.01M14.5 13h.01" stroke-width="1.6"/><path d="M11 16h2"/>',
 monkey:'<circle cx="12" cy="12" r="6"/><circle cx="5" cy="11" r="2"/><circle cx="19" cy="11" r="2"/><path d="M9 15c2 2 4 2 6 0M10 11h.01M14 11h.01" stroke-width="1.8"/>',
 fire:'<path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-11 3 2 5 5 5 8 1-1 1.5-2 1.5-3 1.5 1.5 1.5 3.5 1.5 6 0 3-2 6-6 6Z"/><path d="M12 21c-1.5 0-2.5-1-2.5-2.5S12 15 12 15s2.5 2 2.5 3.5S13.5 21 12 21Z"/>',
 thunder:'<path d="M13 2 5 13h6l-2 9 9-12h-6l2-8Z"/>',
 water:'<path d="M12 3C9 8 6 11 6 14.5a6 6 0 0 0 12 0C18 11 15 8 12 3Z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
 wave:'<path d="M2 15c3 0 3-3 6-3s3 3 6 3 3-3 6-3M2 19c3 0 3-3 6-3s3 3 6 3 3-3 6-3"/><path d="M4 10c2-4 7-6 10-3-3 0-4 2-3 4"/>',
 wind:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>',
 snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"/><path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5"/>',
 mountain:'<path d="M2 20 9 7l4 6 2-3 7 10Z"/><path d="M7.5 10l1.5 2 1.5-2"/>',
 tree:'<path d="M12 21v-6"/><path d="M12 3 6 11h3l-4 5h14l-4-5h3Z"/>',
 moon:'<path d="M15 3.5a8.5 8.5 0 1 0 5.5 14A7 7 0 0 1 15 3.5Z"/>',
 sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
 star:'<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z"/>',
 constellation:'<circle cx="5" cy="17" r="1.2" fill="currentColor"/><circle cx="10" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="13" r="1.2" fill="currentColor"/><circle cx="19" cy="5" r="1.2" fill="currentColor"/><path d="M5 17l5-8 5 4 4-8" stroke-width="1"/>',
 planet:'<circle cx="12" cy="12" r="5.5"/><path d="M3 15c-2 3 4 3 10 0s10-7 8-9c-1-1-3-.5-5 .5"/>',
 galaxy:'<path d="M12 12c0-2 2-3 3.5-2S17 14 13 15s-7-2-6-6 6-5 9-4M12 12c0 2-2 3-3.5 2"/><path d="M16 5c4 2 5 8 1 12M8 19c-4-2-5-8-1-12"/>',
 cloud:'<path d="M7 18a4 4 0 1 1 .8-7.9A5.5 5.5 0 0 1 18.5 11 3.5 3.5 0 0 1 18 18Z"/>',
 sword:'<path d="M12 2.5 14 5v11h-4V5Z"/><path d="M7 16h10M12 16v5M10.5 21h3"/>',
 bow:'<path d="M6 3c8 3 8 15 0 18"/><path d="M6 3v18M4 12h16M17 9l3 3-3 3"/>',
 mirror:'<circle cx="12" cy="10" r="7"/><circle cx="12" cy="10" r="4.5"/><path d="M12 17v4M9 21h6"/>',
 magatama:'<path d="M14 4a6 6 0 0 1 2 11.6c-2 .8-3.5 2.4-4 4.4-3-1-5-4-5-7.5A8.5 8.5 0 0 1 14 4Z"/><circle cx="14" cy="9.5" r="1.6"/>',
 bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4Z"/><path d="M10 21h4M12 3V2"/>',
 lantern:'<path d="M12 2v2M9 4h6M9 20h6M12 20v2"/><path d="M9 4c-3 2-3 14 0 16h6c3-2 3-14 0-16Z"/><path d="M7 9h10M7 15h10"/>',
 umbrella:'<path d="M3 12a9 9 0 0 1 18 0Z"/><path d="M12 12v7a2 2 0 0 1-4 0M12 3V2"/>',
 book:'<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1Z"/><path d="M12 6v14"/>',
 scales:'<path d="M12 3v18M7 21h10M5 6h14"/><path d="M5 6 2.5 12h5Zm14 0-2.5 6h5Z"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><rect x="9.5" y="9.5" width="5" height="5"/>',
 rice:'<path d="M12 21V8"/><path d="M12 8c-2-1-3-3-2-5 2 1 3 3 2 5Zm0 0c2-1 3-3 2-5-2 1-3 3-2 5Z"/><path d="M12 13c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Zm0 4c-3 0-4.5-2-4.5-4 2.5 0 4 1.5 4.5 4Zm0 0c3 0 4.5-2 4.5-4-2.5 0-4 1.5-4.5 4Z"/>',
 boat:'<path d="M3 15h18l-3 5H6Z"/><path d="M12 3v12M12 4l6 9h-6"/>',
 crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5Z"/><path d="M5 19h14"/>',
 staff:'<path d="M12 9v13"/><circle cx="12" cy="6" r="3.5"/><path d="M8.5 6h-2M15.5 6h2M9 9.5 8 11M15 9.5l1 1.5"/>',
 vajra:'<path d="M12 9.5v5"/><circle cx="12" cy="12" r="1.6"/><path d="M12 9.5c-3-1-4-4-2-7 1 2 2 3 2 3s1-1 2-3c2 3 1 6-2 7ZM12 14.5c-3 1-4 4-2 7 1-2 2-3 2-3s1 1 2 3c2-3 1-6-2-7Z"/>',
 lotus:'<path d="M12 19C8 16 7 12 12 5c5 7 4 11 0 14Z"/><path d="M12 19C6 19 3 15 3 11c4 0 7 3 9 8Zm0 0c6 0 9-4 9-8-4 0-7 3-9 8Z"/>',
 wing:'<path d="M20 4C12 4 5 9 4 19c3-1 5-3 6-5 1 1 3 1 4 0-1-1-1-2 0-3 2 0 4-1 5-3-1 0-2 0-3-1 2-1 3-2 4-3Z"/>',
 halo:'<ellipse cx="12" cy="5" rx="6" ry="2"/><path d="M12 9c-3 0-5 2-5 5v7h10v-7c0-3-2-5-5-5Z"/>',
 horns:'<path d="M5 3c0 4 2 6 4 7M19 3c0 4-2 6-4 7"/><path d="M7 10h10v4c0 4-2 7-5 7s-5-3-5-7Z"/><path d="M9.5 14l2 1M14.5 14l-2 1M10 18h4"/>',
 trident:'<path d="M12 6v16M6 3v4c0 3 3 5 6 5s6-2 6-5V3M12 2v4"/><path d="M5 5l1-2 1 2M17 5l1-2 1 2M11 4l1-2 1 2"/>',
 skull:'<path d="M5 11a7 7 0 0 1 14 0c0 3-1 4-2 5v3H7v-3c-1-1-2-2-2-5Z"/><circle cx="9" cy="11.5" r="1.6"/><circle cx="15" cy="11.5" r="1.6"/><path d="M10 19v-2M14 19v-2M12 14l-1 1.5h2Z"/>',
 ghost:'<path d="M6 21V10a6 6 0 0 1 12 0v11l-2-2-2 2-2-2-2 2-2-2Z"/><path d="M9.5 11h.01M14.5 11h.01" stroke-width="2.4"/>',
 wisp:'<path d="M12 21c-3 0-5-2-5-5 0-4 5-6 5-10 3 3 5 6 5 10 0 3-2 5-5 5Z"/><path d="M5 5c1 1 1 2 0 3M19 4c-1 1-1 2 0 3"/>',
 mask:'<path d="M5 6c3-2 11-2 14 0v6c0 5-3 9-7 9s-7-4-7-9Z"/><path d="M12 11c0 3 1 6 4 8" stroke-width="2"/><path d="M8 10l2 1M16 10l-2 1"/>',
 eye:'<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="3"/>',
 heart:'<path d="M12 20C5 15 3 11.5 4.5 8.5 6 5.5 10 5.5 12 9c2-3.5 6-3.5 7.5-.5C21 11.5 19 15 12 20Z"/>',
 flower:'<circle cx="12" cy="12" r="2"/><path d="M12 10c-2-3-1-6 0-7 1 1 2 4 0 7ZM14 11.4c3-1.6 5.8-.6 6.4.7-1.2.9-4.4 1-6.4-.7ZM13.2 13.8c1.4 3.2.4 5.8-.8 6.4-.8-1.3-.9-4.4.8-6.4ZM10.8 13.8c-1.7 2-1.6 5.2-.8 6.4-1.2-.6-2.2-3.2-.8-6.4ZM10 11.4c-2 1.7-5.2 1.6-6.4.7.6-1.3 3.4-2.3 6.4-.7Z"/>',
 gem:'<path d="M6 4h12l3 5-9 12L3 9Z"/><path d="M3 9h18M9 4l3 5 3-5M12 9v12"/>',
 note:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
 chakra:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5v5M12 15.5v5M3.5 12h5M15.5 12h5M6 6l3.9 3.9M14.1 14.1 18 18M6 18l3.9-3.9M14.1 9.9 18 6"/>',
 aura:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6" stroke-dasharray="2 2.5"/><circle cx="12" cy="12" r="9.2" stroke-dasharray="1.5 3"/>',
 torii:'<path d="M3 5c6 1 12 1 18 0M4 9h16M7 5v16M17 5v16M12 6v3"/>',
 pagoda:'<path d="M12 2v3M7 8l5-3 5 3M5 13l7-3 7 3M7 13v3h10v-3M4 20l8-4 8 4M8 20v1h8v-1"/>',
 number:'<path d="M9 4 7 20M17 4l-2 16M4 9h17M3 15h17"/>',
 shape:'<path d="M12 3 21 18H3Z"/><circle cx="12" cy="13" r="3.6"/>',
 tool:'<path d="M12 3v18M8 6h8M6 3h12"/><circle cx="12" cy="11" r="2.5"/>',
 lucky:'<path d="M12 12C9 12 6 10 7 7s5-2 5 5Zm0 0c0-3 2-6 5-5s2 5-5 5Zm0 0c3 0 6 2 5 5s-5 2-5-5Zm0 0c0 3-2 6-5 5s-2-5 5-5Z"/><path d="M12 12c1 3 2 6 5 9"/>'
};
/* 先に書いたものほど優先。名前に含まれる語を最優先し、次にタグ・説明 */
const ES_RULES=[
 ["fox",/狐|稲荷|きつね/],["dragon",/龍|竜|ドラゴン|ナーガ|ワイバーン|ヨルムンガンド/],["snake",/蛇|大蛇|おろち|ミズチ|サーペント/],["cat",/猫|ねこ|バステト/],
 ["tiger",/虎|白虎|寅/],["monkey",/猿|申|ハヌマーン|孫悟空/],["turtle",/亀|玄武|かめ/],["spider",/蜘蛛|アラクネ/],["rabbit",/兎|うさぎ|卯/],["deer",/鹿/],
 ["horse",/馬|ペガサス|スレイプニル|午/],["ox",/牛|丑|ミノタウロス/],["dog",/狼|犬|狛|戌|ケルベロス|フェンリル|アヌビス|ジャッカル/],
 ["bird",/鳥|鳳凰|朱雀|烏|鴉|雀|鷲|鷹|ガルーダ|フェニックス|酉|鶴|梟|ハルピュイア|迦楼羅|天狗/],["fish",/魚|人魚|鯉|鯨|海坊主/],["wave",/クラーケン|蛸|タコ|烏賊|イカ/],
 ["mask",/面|仮面/],["horns",/鬼|オニ|夜叉|羅刹/],["skull",/骸骨|髑髏|死神|冥界|冥府|黄泉|死者|閻魔|十王|がしゃどくろ/],["wisp",/怪火|狐火|鬼火|人魂|火の玉/],
 ["umbrella",/傘/],["lantern",/提灯|灯籠|行灯|灯明|燈/],["mirror",/鏡/],["magatama",/勾玉/],["bell",/鈴|鐘/],["sword",/剣|刀|戦|軍神|武神|兵/],["bow",/弓|矢|狩/],
 ["boat",/船|舟/],["scales",/裁き|審判|正義|天秤/],["book",/経典|書物|学問|知恵の|文殊|弁才|詩|文字/],["rice",/稲|穀物|豊穣|五穀|農耕|田の/],["coin",/財|金運|商売|富|宝/],
 ["thunder",/雷|稲妻|トール|ゼウス|インドラ/],["fire",/火|炎|焔|カグツチ|アグニ/],["snow",/雪|氷|霜|冬/],["wind",/風|嵐/],["wave",/海|波|潮|わたつみ|ポセイドン/],["water",/水|川|河|泉|雨|湖|滝|井戸/],
 ["mountain",/山|岳|峰/],["tree",/木|森|樹|林|ドリアード/],["moon",/月|ルナ|セレネ|嫦娥/],["sun",/太陽|日神|天照|ラー|アポロン|ヘリオス|スーリヤ|日輪/],
 ["galaxy",/銀河|宇宙|星雲/],["planet",/惑星|衛星|天体/],["constellation",/星座/],["star",/星|北斗|妙見|すばる|シリウス/],["cloud",/雲|天空|空の/],
 ["heart",/愛|恋|縁結び|ご縁|アフロディーテ|ヴィーナス|エロス/],["eye",/目|眼|千里/],["ghost",/幽霊|怨霊|亡霊|悪霊|死霊|怨|お化け|化け/],["wing",/天使|翼|羽/],["trident",/悪魔|魔王|ソロモン|ゴエティア|地獄|堕天/]
];
const ES_KIND={"仏":"lotus","神":"torii","世界の神話":"crown","妖怪":"ghost","悪魔":"trident","花":"flower","神獣・霊獣":"dragon","星座":"constellation","惑星":"planet","パワーストーン":"gem","天使":"halo","神使":"dog","数字":"number","宇宙的存在":"galaxy","図形":"shape","神具・法具":"tool","縁起物":"lucky","チャクラ":"chakra","音・周波数":"note","気・オーラ":"aura","天界・神域":"cloud","浄土・仏国土":"lotus","冥界・死後世界":"skull","地獄・刑罰世界":"fire","理想郷・楽園":"flower","魔境・精霊界":"mountain","狭間・境界領域":"torii","宇宙・世界構造":"galaxy"};
const ES_BUDDHA=[["vajra",/明王|金剛|密教|不動|愛染/],["staff",/地蔵|錫杖/],["pagoda",/塔|舎利/]];
Object.assign(ES_ICON,ES_IDEA_ICON);
const esCache=new Map();
const entSymKey=e=>{if(esCache.has(e.id))return esCache.get(e.id);const k=e.kind;let v=e.id==="dainichi"?"sun":null;
 if(Object.hasOwn(ES_BY_ID,e.id)){esCache.set(e.id,ES_BY_ID[e.id]);return ES_BY_ID[e.id]}
 const own=ES_KIND[k];
 if(k==="花"||k==="パワーストーン"||k==="星座"||k==="惑星"||k==="数字"||k==="図形"||k==="チャクラ"||k==="音・周波数"||k==="気・オーラ"||IKAI.includes(k))v=own;
 if(!v){for(const[i,re]of ES_RULES)if(re.test(e.name)){v=i;break}}
 if(!v&&k==="仏"){for(const[i,re]of ES_BUDDHA)if(re.test(e.name+e.tags.join(" "))){v=i;break}}
 if(!v){const t=[...e.tags,e.short||""].join(" ");for(const[i,re]of ES_RULES)if(re.test(t)){v=i;break}}
 v=v||own||"star";esCache.set(e.id,v);return v};
/* 概念：ライト背景で薄く見えないよう、種類ごとの色を濃く鮮やかにしたもの（ダークは従来どおり） */
const ES_IDEA_INK={"感情":"#c8405e","心・意識":"#7a56c8","時間・運命":"#b06d0c","人生・価値":"#b06d0c"};
/* 概念：存在ごとの色（ライト背景で見分けやすい中濃度。意味に近い色相：怒り=赤、悲しみ=青、嫉妬=緑 など） */
const ES_IDEA_ID={notionlove:"#d63a5c",notionjealousy:"#2f9468",notionanxiety:"#5b6fc0",notionanger:"#d9341c",
notionsadness:"#2b72b8",notionjoy:"#ee6a24",notionsolitude:"#4a58a6",notionhope:"#d99700",
notiontime:"#9a6a18",notionfate:"#b8318c",notiondeath:"#5d6872",notionlife:"#6fa31f",
notionbirth:"#e8604c",notionrebirth:"#1f9e8a",notionaging:"#85705a",notionfuture:"#1c8fd0",
notionpast:"#a65f2b",notioneternity:"#5a4bc6",notionchance:"#b8860b",notionchaos:"#8e44ad",
notionmemory:"#3f6fd1",notionforgetting:"#7b84ab",notiondreaming:"#7b4fd6",notionconsciousness:"#0d8fa6",
notionunconscious:"#4b3f9e",notionintuition:"#c42d9c",notionsoul:"#3b82c4",notionfreedom:"#00a37a",
notionhappiness:"#e6508a",notionjustice:"#2a5db0",notioneffort:"#c8512a",notiongrowth:"#3f9f35",
notiontruth:"#1f4fa0",notionresponsibility:"#6a4c93",notionorder:"#3d6b8e",notionharmony:"#2fa39a"};
const entSym=e=>{const seal=e.id!=="dainichi"&&Object.hasOwn(sevenBuddhaSeals,e.id)?sevenBuddhaSeals[e.id]:null;
 if(seal)return `<span class="esym seal" aria-hidden="true" style="--ec:${seal.ink}"><svg viewBox="22 16 176 176" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="5">${seal.art}</g></svg></span>`;
 const ink=ES_IDEA_ID[e.id]||ES_IDEA_INK[e.kind];
 return `<span class="esym${ink?" idea":""}" aria-hidden="true" style="--ec:${e.col||"#c9a24a"}${ink?`;--ei:${ink}`:""}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ES_ICON[entSymKey(e)]}</svg></span>`};
/* ---------- 詳細ページ上部の絵（専用の絵がない項目） ----------
   scenes.js の kz() から呼ぶ。カテゴリごとの背景（atmo）と、中央の紋章（漢字、図形はシンボル）を描く。
   座標は 1200×560、紋章の中心は (820,270)。乱数は id から作るので、同じ項目はいつも同じ絵になる。 */
const heroArt=(id,a,b,g,ch)=>{
 const e=byId[id]||{id,ch,kind:""},k=kd(e),th=cardDesign.theme(k),motif=th[2];
 let s=cardHash(id)%2147483646+1;const R=()=>(s=s*16807%2147483647)/2147483647,f=n=>+n.toFixed(1);
 const X=820,Y=270,u="ha"+id.replace(/[^\w]/g,""),sym=Object.hasOwn(symArt,id)?symArt[id]():null;
 const P=(r,deg)=>[f(X+r*Math.cos(deg*Math.PI/180)),f(Y+r*Math.sin(deg*Math.PI/180))];
 const ring=(n,fn,a0=0)=>[...Array(n)].map((_,i)=>fn(a0+i*360/n,i)).join("");
 const stars=(n,y1=0,y2=560,op=.7)=>[...Array(n)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(y1+R()*(y2-y1))}" r="${f(R()*1.4+.3)}" fill="#fff" opacity="${f(R()*op+.1)}"/>`).join("");
 const L=`stroke="${g}" fill="none"`;
 const A={
  /* 神：日の光、すやり霞 */
  sun:()=>{const n=36+(cardHash(id)%3)*6;return `<g opacity=".5">${ring(n,(d,i)=>{const [x1,y1]=P(240,d),[x2,y2]=P(i%2?560:760,d);return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${g}" stroke-width="${i%2?.6:1.2}" opacity="${i%2?.35:.6}"/>`},R()*10)}</g>
   <g fill="${g}" opacity=".07">${[[40,110,460,28],[120,150,300,18],[640,488,600,30],[860,452,360,20],[-40,420,380,26]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}"/>`).join("")}</g>`},
  /* 仏：光背と蓮の花びら */
  lotus:()=>{const pt=(n,r1,r2,w)=>ring(n,d=>{const da=w/2,p1=P(r1,d-da),p2=P(r1,d+da),t=P(r2,d),c1=P(r2*.96,d-da*.7),c2=P(r2*.96,d+da*.7);return `M${p1}Q${c1} ${t}Q${c2} ${p2}`});
   return `<path d="M${X-250} 560C${X-300} ${Y-60} ${X-150} ${Y-250} ${X} ${Y-300}C${X+150} ${Y-250} ${X+300} ${Y-60} ${X+250} 560" ${L} stroke-width="1.6" opacity=".45"/>
   <path d="M${X-215} 560C${X-260} ${Y-40} ${X-130} ${Y-215} ${X} ${Y-258}C${X+130} ${Y-215} ${X+260} ${Y-40} ${X+215} 560" ${L} stroke-width=".8" stroke-dasharray="3 7" opacity=".4"/>
   <path d="${pt(24,214,258,15)}" ${L} stroke-width="1" opacity=".42"/><path d="${pt(12,232,300,30)}" ${L} stroke-width=".8" opacity=".25"/>
   <g ${L} opacity=".3">${[0,1,2].map(i=>`<path d="M${X-300+i*40} ${540-i*14}Q${X} ${470-i*26} ${X+300-i*40} ${540-i*14}"/>`).join("")}</g>`},
  /* 天使：天からの光と翼の羽 */
  wing:()=>`<g fill="#fff" opacity=".045">${[-260,-120,40,190].map((x,i)=>`<path d="M${X+x} 0L${X+x+60+i*8} 0L${X+x*1.8+140} 560L${X+x*1.8-20} 560Z"/>`).join("")}</g>
   <g ${L} stroke-width="1" opacity=".38">${[1,-1].map(sd=>ring(11,(d,i)=>{const ang=(sd>0?-40:220)+i*(sd>0?7.5:-7.5),Ln=330-Math.abs(i-4)*16,[x1,y1]=[X+sd*150,Y+10],x2=x1+Ln*Math.cos(ang*Math.PI/180),y2=y1+Ln*Math.sin(ang*Math.PI/180),mx=(x1+x2)/2+sd*14,my=(y1+y2)/2-26;return `<path d="M${x1} ${y1}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}"/>`})).join("")}</g>`,
  /* 悪魔：ばら窓と、とげの輪 */
  gothic:()=>`<g ${L} opacity=".34"><circle cx="${X}" cy="${Y}" r="262" stroke-width="1.4"/><circle cx="${X}" cy="${Y}" r="240"/>
   ${ring(12,d=>{const [x1,y1]=P(162,d),[x2,y2]=P(240,d);return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke-width=".8"/>`})}
   ${ring(12,d=>{const l=P(168,d-12),r=P(168,d+12),t=P(232,d),c1=P(214,d-13),c2=P(214,d+13);return `<path d="M${l}Q${c1} ${t}Q${c2} ${r}" stroke-width="1"/>`},15)}
   ${ring(12,d=>{const [x,y]=P(251,d);return `<circle cx="${x}" cy="${y}" r="7"/>`},15)}
   <path d="${ring(48,(d,i)=>{const p=P(i%2?208:222,d);return (i?"L":"M")+p})}Z" stroke-width=".8"/></g>
   <g fill="${g}" opacity=".06">${[0,1,2,3].map(i=>`<path d="M${60+i*90} 560V${300-i*24}Q${60+i*90+30} ${240-i*24} ${60+i*90+60} ${300-i*24}V560Z"/>`).join("")}</g>`,
  /* 妖怪：月、たなびく雲、鬼火 */
  moon:()=>`<defs><mask id="${u}m"><rect width="1200" height="560" fill="#fff"/><circle cx="1056" cy="124" r="52" fill="#000"/></mask><radialGradient id="${u}w"><stop offset="0" stop-color="${g}" stop-opacity=".9"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient></defs>
   <circle cx="1030" cy="140" r="56" fill="#f2efe2" opacity=".85" mask="url(#${u}m)"/><circle cx="1030" cy="140" r="110" fill="#f2efe2" opacity=".05"/>
   <g ${L} stroke-width="1.4" opacity=".25">${[0,1,2,3,4].map(i=>{const y=150+i*88+R()*20,x=R()*400-200;return `<path d="M${f(x)} ${f(y)}q60 -22 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0"/>`}).join("")}</g>
   ${[...Array(6)].map(()=>{const x=f(R()*1100+50),y=f(R()*380+60),r=f(R()*14+8);return `<g transform="translate(${x} ${y})"><circle r="${r*2.6}" fill="url(#${u}w)" opacity=".35"/><path d="M0 ${-r*1.6}Q${r} 0 0 ${r*.7}Q${-r} 0 0 ${-r*1.6}Z" fill="${g}" opacity=".5"/></g>`}).join("")}`,
  /* 神獣：瑞雲 */
  cloud:()=>{const cl=(x,y,sc,fl)=>`<g transform="translate(${x} ${y}) scale(${fl?-sc:sc} ${sc})"><path d="M-90 20Q-96 -10 -66 -16Q-62 -48 -26 -44Q-10 -70 22 -54Q52 -64 60 -32Q92 -30 90 0Q90 20 66 20Z"/><path d="M-60 -2a14 14 0 1 1 20 -10M-10 -28a16 16 0 1 1 24 -6M32 -14a12 12 0 1 1 18 -6"/><path d="M66 20Q120 22 150 4"/></g>`;
   return `<g ${L} stroke-width="1.6" opacity=".38">${[[110,140,1.1,0],[470,470,.9,1],[1080,450,1.2,1],[1110,120,.8,0],[300,330,.7,0]].map(([x,y,sc,fl])=>cl(x,y,sc,fl)).join("")}</g>${stars(30,0,300,.4)}`},
  /* 神使・神具：鳥居としめ縄 */
  gate:()=>`<g ${L} opacity=".34" stroke-width="1.6"><path d="M${X-300} ${Y-196}Q${X} ${Y-226} ${X+300} ${Y-196}L${X+290} ${Y-176}Q${X} ${Y-202} ${X-290} ${Y-176}Z" fill="${g}" fill-opacity=".1"/>
   <path d="M${X-260} ${Y-150}H${X+260}M${X-250} ${Y-138}H${X+250}"/><path d="M${X-206} ${Y-176}L${X-222} 560M${X-182} ${Y-176}L${X-196} 560M${X+206} ${Y-176}L${X+222} 560M${X+182} ${Y-176}L${X+196} 560"/>
   <path d="M${X-182} ${Y-110}Q${X} ${Y-60} ${X+182} ${Y-110}" stroke-width="5" stroke-dasharray="10 4"/>
   ${[-110,-36,36,110].map(x=>`<path d="M${X+x} ${Y-90+Math.abs(x)*-.12}l8 14l-12 0l10 16l-12 0l10 18" stroke-width="1.2"/>`).join("")}</g>`,
  /* 宇宙・惑星：軌道 */
  orbit:()=>`${stars(140)}<g ${L} opacity=".32">${[[300,96,-14],[420,140,-14],[540,190,-14]].map(([rx,ry,r],i)=>`<ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${X} ${Y})" stroke-width="${i===1?1.2:.8}"${i===2?' stroke-dasharray="3 8"':""}/>`).join("")}</g>
   ${[[300,96,200],[420,140,330],[540,190,40]].map(([rx,ry,t])=>{const x=X+rx*Math.cos(t*Math.PI/180),y=Y+ry*Math.sin(t*Math.PI/180),c=Math.cos(-14*Math.PI/180),sn=Math.sin(-14*Math.PI/180),px=X+(x-X)*c-(y-Y)*sn,py=Y+(x-X)*sn+(y-Y)*c;return `<circle cx="${f(px)}" cy="${f(py)}" r="6" fill="${g}" opacity=".7"/>`}).join("")}`,
  galaxy:()=>A.orbit(),
  /* 花・縁起物：舞う花びら */
  flower:()=>{const pet=(x,y,r,rot,op)=>`<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}">${ring(5,d=>`<path d="M0 0Q${f(-r*.5)} ${f(-r*.7)} 0 ${-r}Q${f(r*.5)} ${f(-r*.7)} 0 0Z" transform="rotate(${d})"/>`)}</g>`;
   return `<g fill="${g}">${[...Array(22)].map(()=>pet(f(R()*1200),f(R()*560),f(R()*14+8),f(R()*72),f(R()*.18+.06))).join("")}</g>
   <g ${L} opacity=".35" stroke-width="1">${ring(16,d=>{const p1=P(206,d-8),p2=P(206,d+8),t=P(250,d),c1=P(246,d-10),c2=P(246,d+10);return `<path d="M${p1}Q${c1} ${t}Q${c2} ${p2}"/>`})}</g>`},
  /* パワーストーン：結晶の面 */
  gem:()=>`${stars(40,0,560,.5)}<g ${L} opacity=".3" stroke-width="1">${ring(8,d=>{const a1=P(200,d-22.5),t=P(330,d),a2=P(200,d+22.5);return `<path d="M${a1}L${t}L${a2}M${X} ${Y}L${t}"/>`},R()*45)}<path d="M${ring(8,(d,i)=>(i?"L":"")+P(200,d-22.5)).slice(0)}Z"/></g>
   ${[...Array(7)].map(()=>{const x=f(R()*1100+50),y=f(R()*500+30),r=f(R()*8+5);return `<path d="M${x} ${y-r}L${x+r*.2} ${y}L${x} ${y+r}L${x-r*.2} ${y}ZM${x-r} ${y}L${x} ${y-r*.2}L${x+r} ${y}L${x} ${y+r*.2}Z" fill="#fff" opacity=".55"/>`}).join("")}`,
  /* 図形・数字：神聖幾何学の格子 */
  geometry:()=>{const r=64,pts=[];for(let j=-1;j<11;j++)for(let i=-1;i<22;i++){const x=i*r+(j%2?r/2:0),y=j*r*.866;pts.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${r}"/>`)}
   return `<defs><radialGradient id="${u}f" cx="${X}" cy="${Y}" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="${u}g"><rect width="1200" height="560" fill="url(#${u}f)"/></mask></defs>
   <g ${L} stroke-width=".7" opacity=".2" mask="url(#${u}g)">${pts.join("")}</g>
   <g ${L} opacity=".35"><circle cx="${X}" cy="${Y}" r="250" stroke-dasharray="1 6"/><path d="M${X-330} ${Y}H${X+330}M${X} ${Y-300}V${Y+300}" stroke-width=".6"/>${ring(6,d=>{const p=P(250,d-90);return `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${g}"/>`})}</g>`},
  star:()=>stars(200),
  diamond:()=>A.sun()
 };
 const atmo=(A[motif]||A.diamond)();
 const gl=cardDesign.glyph(k);
 const glyphRing=ring(16,d=>`<g transform="translate(${P(174,d)}) rotate(${d+90-135}) scale(.62) translate(-12 -12)"><path d="${gl}"/></g>`);
 const center=e.img?"":sym?`<g transform="translate(${X} ${Y}) scale(1.72) translate(-110 -104)" fill="none" stroke="url(#${u}t)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" filter="url(#${u}b)">${sym.replace(/fill="currentColor"/g,`fill="${g}"`)}</g>`
  :"";
 return `<g class="ha" data-motif="${motif}"><defs>
  <radialGradient id="${u}bg" cx="${X}" cy="${Y}" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${b}"/><stop offset=".45" stop-color="${a}"/><stop offset="1" stop-color="#040303"/></radialGradient>
  <radialGradient id="${u}h" cx="${X}" cy="${Y}" r="250" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${g}" stop-opacity=".28"/><stop offset=".6" stop-color="${g}" stop-opacity=".08"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${u}t" x1="0" y1="${Y-90}" x2="0" y2="${Y+90}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffaf0"/><stop offset=".45" stop-color="${g}"/><stop offset="1" stop-color="color-mix(in srgb,${g} 55%,#5a3a10)"/></linearGradient>
  <filter id="${u}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="bl"/><feColorMatrix in="bl" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .55 0" result="gl"/><feMerge><feMergeNode in="gl"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs><rect width="1200" height="560" fill="url(#${u}bg)"/>${atmo}
 <circle cx="${X}" cy="${Y}" r="250" fill="url(#${u}h)"/>
 <g class="ha-ring" ${L}><circle cx="${X}" cy="${Y}" r="198" stroke-width="1.2" opacity=".6"/><circle cx="${X}" cy="${Y}" r="190" stroke-width=".6" stroke-dasharray="2 6" opacity=".5"/><g stroke-width="1.3" opacity=".55">${glyphRing}</g></g>
 <circle cx="${X}" cy="${Y}" r="156" fill="${e.img?"none":a}" fill-opacity=".72" stroke="url(#${u}t)" stroke-width="2.2"/><circle cx="${X}" cy="${Y}" r="148" ${L} stroke-width=".8" opacity=".55"/>
 ${center}</g>`};

/* ---------- 詳細ページ上部の仮イラスト（専用の絵がない項目） ----------
   手描き風の仮イラスト（scenes.js の既存の絵）と同じ描き方で、カテゴリ・地域ごとの風景に
   その項目の漢字（印）を組み合わせる。図形だけは heroArt（シンボルの紋章）を使う。 */
const illus=(id,a,b,g,ch)=>{
 const e=byId[id]||{id,ch,kind:"",tags:[],facts:[],col:g},k=kd(e),T=e.tags||[],has2=t=>T.some(x=>x.includes(t)),f1=(e.facts&&e.facts[0]&&e.facts[0][1])||"";
 let s=cardHash(id)%2147483646+1;const R=()=>(s=s*16807%2147483647)/2147483647,f=n=>+n.toFixed(1);
 const col=e.col||g,mx=(c,t)=>hexMix(col,c,t),u="il"+id.replace(/[^\w]/g,"");
 const keepCh=["文字","ルーン文字","数字"].includes(e.kind),gly=cardDesign.glyph(k);
 const txt=(x,y,size,fill,op=1)=>keepCh?`<text x="${x}" y="${f(y+size*.36)}" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="${size}" fill="${fill}" opacity="${op}">${ch}</text>`:"";
 const halo=(c,o=.3)=>`<g transform="translate(820 250)"><g class="rays">${rays(32,150,560,14,c,o)}</g>${keepCh?`<circle r="205" fill="${c}" opacity=".12"/><circle r="168" fill="none" stroke="${c}" stroke-width="4" opacity=".7"/>`:""}</g>`;
 const medal=(x,y,r,bg,ink,ring)=>keepCh?`<g><circle cx="${x}" cy="${y}" r="${r+18}" fill="${ring}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${bg}" stroke="${ring}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r-12}" fill="none" stroke="${ring}" stroke-width="2" stroke-dasharray="4 7" opacity=".8"/>${txt(x,y,r*1.15,ink)}</g>`:"";
 const mount=(c,y=430,o=1)=>`<path d="M0 560L0 ${y}L${f(120+R()*60)} ${y-70}L${f(260+R()*60)} ${y-20}L${f(400+R()*60)} ${y-110}L${f(560+R()*40)} ${y-30}L${f(700+R()*60)} ${y-90}L${f(880+R()*60)} ${y-10}L${f(1020+R()*60)} ${y-120}L1200 ${y-40}L1200 560Z" fill="${c}" opacity="${o}"/>`;
 const petals=(n,c)=>[...Array(n)].map(()=>{const x=f(R()*1200),y=f(R()*520),r=f(R()*10+8),rt=f(R()*360);return `<g transform="translate(${x} ${y}) rotate(${rt})"><path d="M0 0Q${-r*.6} ${-r*.8} 0 ${-r*1.6}Q${r*.6} ${-r*.8} 0 0Z" fill="${c}" opacity=".8"/></g>`}).join("");
 const flower5=(x,y,r,c1,c2)=>`<g transform="translate(${x} ${y})">${[0,1,2,3,4].map(i=>`<path d="M0 0Q${-r*.75} ${-r*.55} ${-r*.3} ${-r*1.1}Q0 ${-r*.9} 0 ${-r*.98}Q0 ${-r*.9} ${r*.3} ${-r*1.1}Q${r*.75} ${-r*.55} 0 0Z" transform="rotate(${i*72})" fill="${c1}" stroke="#fff" stroke-width="3"/>`).join("")}<circle r="${r*.38}" fill="${c2}"/></g>`;
 const X=820;
 /* 図形 */
 if(e.kind==="図形")return heroArt(id,a,b,g,ch);
 /* 仏 */
 if(k==="仏"){const c=mx("#ffd36b",.55);
  if(f1.includes("明王"))return myo("#1a0606","#2a0a0a",txt(0,0,150,"#ffd36b"));
  if(f1.includes("天部"))return tenno(mx("#1a1030",.7),mx("#6a4a8a",.5),c,`<circle r="96" fill="#2a1a10" stroke="${c}" stroke-width="5"/>${txt(0,0,110,c)}`);
  return `${sky(u,mx("#2a1030",.75),mx("#c89a5a",.5))}${halo(c,.28)}${seat(mx("#d06a8a",.45),mx("#f7c6d8",.4))}<g transform="translate(0 -10)">${medal(X,250,105,mx("#3a2010",.75),c,c)}</g>`}
 /* 天使 */
 if(k==="天使")return keepCh?angel(u,mx("#4a6a9a",.6),mx("#e8f0ff",.55),mx("#ffffff",.75),mx("#8aa0c8",.4),`<circle r="92" fill="#fffaf0" stroke="#e8c878" stroke-width="6"/><ellipse cy="-128" rx="70" ry="14" fill="none" stroke="#ffd36b" stroke-width="8"/>${txt(0,0,104,mx("#5a6a9a",.3))}`):`${sky(u,mx("#4a6a9a",.6),mx("#e8f0ff",.55))}${wings(mx("#ffffff",.75),mx("#8aa0c8",.4))}${clouds(.85)}`;
 /* 悪魔 */
 if(k==="悪魔"&&!keepCh){let st="";for(let i=0;i<50;i++)st+=`<circle cx="${f(R()*1200)}" cy="${f(R()*400)}" r="${f(R()*1.3+.4)}" fill="#fff" opacity="${f(R()*.5+.2)}"/>`;return `${sky(u,mx("#0a0208",.75),mx("#4a0a1a",.5))}${st}<circle cx="1040" cy="130" r="58" fill="${mx("#ff6a5a",.5)}" opacity=".75"/><circle cx="1040" cy="130" r="104" fill="${mx("#ff3a4a",.4)}" opacity=".12"/><g transform="translate(820 260)">${bwing(mx("#3a0a1a",.6))}</g><path d="M0 560 L0 490 Q200 450 420 490 Q640 520 860 480 Q1040 450 1200 490 L1200 560Z" fill="#0a0810"/>`}
 if(k==="悪魔")return dark(u,mx("#0a0208",.75),mx("#4a0a1a",.5),mx("#ff3a4a",.4),`${bwing(mx("#3a0a1a",.6))}${keepCh?`<circle r="96" fill="#1a0608" stroke="${mx("#c0304a",.4)}" stroke-width="6"/>${txt(0,0,110,mx("#ff8a8a",.4))}`:""}`);
 /* 妖怪：月夜の提灯 */
 if(k==="妖怪"){const paper=mx("#f6e2b4",.8),ink=mx("#3a0a06",.6),glow=mx("#ffb04a",.6);
  const ribs=[...Array(9)].map((_,i)=>{const y=-130+i*32.5,w=Math.sqrt(Math.max(0,1-Math.pow((y)/150,2)))*112;return `<path d="M${f(-w)} ${f(y)}Q0 ${f(y+8)} ${f(w)} ${f(y)}" stroke="${mx("#a06a30",.5)}" stroke-width="2.5" fill="none" opacity=".7"/>`}).join("");
  return `${sky(u,mx("#05060e",.8),mx("#2a3a5a",.6))}${[...Array(50)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(R()*320)}" r="${f(R()*1.4+.4)}" fill="#fff" opacity="${f(R()*.6+.2)}"/>`).join("")}
  <circle cx="1040" cy="110" r="58" fill="#f6f1d8"/><circle cx="1040" cy="110" r="100" fill="#f6f1d8" opacity=".12"/>
  <g fill="#fff" opacity=".1"><ellipse cx="300" cy="150" rx="240" ry="26"/><ellipse cx="900" cy="200" rx="200" ry="20"/></g>
  ${mount(mx("#141c24",.75),470)}${ygr(mx("#0e1418",.8))}
  ${[...Array(5)].map(()=>{const x=f(R()*1000+100),y=f(R()*300+80),r=f(R()*10+10);return `<g transform="translate(${x} ${y})"><circle r="${r*2.4}" fill="#8ad0ff" opacity=".14"/><path d="M0 ${-r*1.8}Q${r} 0 0 ${r*.7}Q${-r} 0 0 ${-r*1.8}Z" fill="#a8e0ff" opacity=".7"/></g>`}).join("")}
  <g transform="translate(${X} 270)"><path d="M0 -250V-180" stroke="#2a1a10" stroke-width="5"/><circle r="230" fill="${glow}" opacity=".16"/><rect x="-56" y="-190" width="112" height="28" rx="6" fill="#2a1a10"/><rect x="-56" y="160" width="112" height="28" rx="6" fill="#2a1a10"/>
  <ellipse rx="120" ry="160" fill="${paper}" stroke="#8a4a20" stroke-width="4"/>${ribs}${txt(0,0,140,ink)}</g>`}
 /* 神獣：瑞雲と宝珠 */
 if(k==="神獣・霊獣"){const c=mx("#ffd36b",.5);
  return `${bsky(u,mx("#0a2a2a",.7),mx("#7ac0b0",.55))}${mount(mx("#2a4a4a",.7),470,.8)}
  <g transform="translate(${X} 270)">${[...Array(12)].map((_,i)=>`<path d="M0 -112Q${-26} -150 0 -186Q${26} -150 0 -112Z" transform="rotate(${i*30})" fill="${mx("#ff9a3a",.45)}" opacity=".85"/>`).join("")}
  <path d="M0 -150Q70 -90 96 -10Q110 90 0 108Q-110 90 -96 -10Q-70 -90 0 -150Z" fill="${mx("#e8f6f0",.7)}" stroke="${c}" stroke-width="6"/>${txt(0,10,112,mx("#1a4a3a",.5))}</g>${clouds(.75)}`}
 /* 神使：鳥居と絵馬 */
 if(k==="神使"){const wood=mx("#e8c48a",.8);
  return `${sky(u,mx("#2a3a5a",.65),mx("#f0c8a0",.55))}${mount(mx("#3a4a3a",.7),440,.8)}${ground(mx("#3a2a1a",.7))}${torii(560,300,1.1)}${torii(1080,320,.9)}
  <g transform="translate(${X} 280)"><path d="M-70 -200Q0 -240 70 -200" stroke="#c8402a" stroke-width="5" fill="none"/><path d="M-150 -90L0 -190L150 -90V140H-150Z" fill="${wood}" stroke="#7a4a20" stroke-width="7"/><path d="M-150 -90H150" stroke="#7a4a20" stroke-width="4"/>${txt(0,30,150,mx("#3a1a0a",.6))}</g>`}
 /* 花 */
 if(k==="花"){const c1=mx("#ffd0e0",.55),c2=mx("#ffd36b",.5);
  return `${sky(u,mx("#3a2a4a",.6),mx("#f8e0e8",.55))}${mount(mx("#5a7a5a",.6),470,.7)}${ground(mx("#3a5a3a",.65))}${petals(26,c1)}
  ${flower5(X,270,170,c1,c2)}<g>${txt(X,270,96,mx("#5a1a2a",.5))}</g>`}
 /* 神具・法具：三方にのせて */
 if(k==="神具・法具"){const wood=mx("#e8d0a0",.8),c=mx("#ffd36b",.5);
  return `${washi(u,mx("#1a1a2a",.7),mx("#8a7a6a",.55))}<rect y="400" width="1200" height="160" fill="${mx("#5a3a20",.7)}"/><path d="M0 400H1200" stroke="#2a1a0a" stroke-width="6"/>${torii(X,190,1.9,"#c8402a")}
  <g transform="translate(${X} 300)"><path d="M-150 60H150L130 90H-130Z" fill="${wood}" stroke="#7a5a30" stroke-width="5"/><rect x="-100" y="90" width="200" height="110" fill="${wood}" stroke="#7a5a30" stroke-width="5"/><circle cy="150" r="26" fill="#7a5a30" opacity=".6"/>${medal(0,-40,96,"#2a1a10",c,c)}</g>`}
 /* 宇宙的存在・音・チャクラ・気・オーラ */
 if(k==="宇宙的存在")return `${cosmos(u,mx("#02030c",.8),mx("#2a2a6a",.6),180)}${star(1040,120,5,"#cfe0ff")}${star(560,90,3,"#ffe0c0")}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#a0b0ff",.5)}" opacity=".6"><ellipse rx="300" ry="80" transform="rotate(-14)" stroke-width="3"/><ellipse rx="380" ry="110" transform="rotate(-14)" stroke-width="1.5" stroke-dasharray="6 10"/></g>${medal(X,270,104,mx("#0a0a2a",.7),mx("#e0e8ff",.5),mx("#a0b0ff",.5))}`;
 if(k==="音・周波数")return `${sky(u,mx("#021a1e",.75),mx("#2a7a8a",.55))}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#a0f0f0",.5)}">${[...Array(8)].map((_,i)=>`<circle r="${140+i*48}" stroke-width="${4-i*.4}" opacity="${(.7-i*.08).toFixed(2)}"/>`).join("")}</g><path d="M0 470${[...Array(24)].map((_,i)=>`Q${i*50+25} ${i%2?430:510} ${i*50+50} 470`).join("")}" stroke="${mx("#a0f0f0",.5)}" stroke-width="4" fill="none" opacity=".6"/>${medal(X,270,104,mx("#02282e",.7),mx("#e0ffff",.5),mx("#80e0e0",.4))}`;
 if(k==="チャクラ"){const c=mx("#ffffff",.3);return `${sky(u,mx("#0a0414",.8),mx("#5a2a6a",.5))}${halo(c,.24)}${lot(X,330,2.6,mx("#ffffff",.2),mx("#ffffff",.5))}${medal(X,250,96,mx("#140818",.6),c,c)}`}
 if(k==="気・オーラ"){const c=mx("#c0ffe0",.5);return `${sky(u,mx("#021410",.8),mx("#2a6a5a",.55))}${[5,4,3,2,1].map(i=>`<ellipse cx="${X}" cy="280" rx="${100+i*55}" ry="${130+i*60}" fill="${c}" opacity="${(.05+i*.0).toFixed(2)}"/>`).join("")}<path d="M${X-260} 560Q${X-200} 280 ${X} 60Q${X+200} 280 ${X+260} 560" fill="none" stroke="${c}" stroke-width="3" opacity=".5"/>${medal(X,270,100,mx("#042a20",.7),c,c)}`}
 if(k==="数字")return numS(u,mx("#1a1408",.7),mx("#8a6a3a",.5),ch,mx("#ffe0a0",.5));
 if(k==="惑星")return planetS(u,`${pball(170,mx("#1a1a3a",.5),mx("#e0e8ff",.5),u)}${txt(0,0,130,"#ffffff",.85)}`);
 if(k==="パワーストーン")return gm(u,mx("#1a1a2a",.4),mx("#ffffff",.5));
 /* 神（日本）・世界の神話：地域ごとの風景 */
 const sun=(y=210,r=100)=>medal(X,y,r,mx("#3a2010",.7),mx("#ffe0a0",.6),mx("#ffd36b",.55));
 /* 異界・思想・感情などのカテゴリ：日本の神の鳥居にならないよう、世界観ごとに描き分ける */
 const KS={
  "天界・神域":()=>`${sky(u,mx("#1a1840",.65),mx("#f6dca0",.5))}${halo(mx("#ffd36b",.55),.22)}${[[200,360,.7],[520,430,.5],[1080,380,.8]].map(([x,y,o])=>`<path d="M${x-130} ${y}L${x-90} ${y-50}L${x-40} ${y-20}L${x} ${y-80}L${x+50} ${y-30}L${x+100} ${y}Q${x} ${y+40} ${x-130} ${y}Z" fill="${mx("#e8d8b0",.4)}" opacity="${o*.6}"/>`).join("")}${clouds(.6)}${sun(250,100)}`,
  "浄土・仏国土":()=>`${sky(u,mx("#2a1030",.65),mx("#f8d0b0",.5))}${halo(mx("#ffd8a0",.55),.26)}${petals(16,mx("#ffd0e0",.5))}${lot(X,490,2.6)}${lot(X-330,520,1.3,mx("#f7b6cf",.4),mx("#fdd7e6",.4))}${lot(X+330,520,1.3,mx("#f7b6cf",.4),mx("#fdd7e6",.4))}${clouds(.4)}${sun(240,100)}`,
  "冥界・死後世界":()=>`${cosmos(u,mx("#06060e",.8),mx("#262650",.6),70)}<circle cx="1040" cy="120" r="54" fill="#d8dcf0" opacity=".8"/><circle cx="1040" cy="120" r="100" fill="#8a90d0" opacity=".12"/><g fill="#8a90d0" opacity=".12"><ellipse cx="400" cy="420" rx="300" ry="30"/><ellipse cx="900" cy="470" rx="320" ry="34"/></g><path d="M0 500Q300 470 600 500T1200 500V560H0Z" fill="${mx("#10102a",.7)}"/><g stroke="#aab0f0" stroke-width="2" fill="none" opacity=".35">${[0,1,2,3].map(i=>`<path d="M${i*60} ${510+i*10}q${60} -14 ${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0"/>`).join("")}</g>${[...Array(5)].map((_,i)=>`<g transform="translate(${f(200+R()*900)} ${f(120+R()*280)})"><circle r="26" fill="#8ad0ff" opacity=".13"/><path d="M0 -20Q9 0 0 9Q-9 0 0 -20Z" fill="#a8e0ff" opacity=".6"/></g>`).join("")}${medal(X,250,96,mx("#10102a",.7),mx("#c8ccf8",.5),mx("#8a90d0",.5))}`,
  "地獄・刑罰世界":()=>`${sky(u,mx("#120303",.85),mx("#8a2208",.55))}<circle cx="1040" cy="120" r="56" fill="${mx("#ff6a4a",.5)}" opacity=".75"/><circle cx="1040" cy="120" r="102" fill="#ff3a1a" opacity=".12"/>${flm(820,590,110,["#7a0a06","#c8300e","#ff7a18","#ffc04a"])}${mount(mx("#0a0202",.9),500,1)}${[...Array(26)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(R()*480)}" r="${f(R()*2+.8)}" fill="#ffb04a" opacity="${f(R()*.6+.2)}"/>`).join("")}`,
  "理想郷・楽園":()=>`${sky(u,mx("#1a3a4a",.55),mx("#f8e8b8",.5))}${halo(mx("#fff0b0",.5),.16)}${mount(mx("#4a7a5a",.6),460,.8)}${ground(mx("#2a5a3a",.65))}${petals(30,mx("#ffd0e0",.5))}${clouds(.4)}${sun(230,100)}`,
  "魔境・精霊界":()=>`${sky(u,mx("#04201c",.7),mx("#3a8a78",.6))}${mount(mx("#0e2a26",.8),440,.9)}${[...Array(26)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(R()*540)}" r="${f(R()*2+.8)}" fill="#c8ffb0" opacity="${f(R()*.6+.2)}"/>`).join("")}<g fill="#fff" opacity=".1"><ellipse cx="300" cy="420" rx="320" ry="36"/><ellipse cx="900" cy="380" rx="300" ry="30"/></g>${ygr(mx("#06161a",.85))}${medal(X,250,96,mx("#082220",.65),mx("#b0ffe0",.45),mx("#7ad8c0",.5))}`,
  "狭間・境界領域":()=>`${sky(u,mx("#241848",.6),mx("#f0a878",.5))}<circle cx="${X}" cy="330" r="130" fill="#ffd8a0" opacity=".55"/>${sea(mx("#3a2a58",.6),mx("#1a1430",.7),400)}${torii(X-4,200,2.3,mx("#c8402a",.7))}<g fill="#fff" opacity=".12"><ellipse cx="300" cy="380" rx="300" ry="20"/></g>`,
  "宇宙・世界構造":()=>`${cosmos(u,mx("#02030c",.8),mx("#26286a",.6),190)}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#a0b0ff",.5)}" opacity=".6"><ellipse rx="300" ry="80" transform="rotate(-14)" stroke-width="3"/><ellipse rx="380" ry="110" transform="rotate(-14)" stroke-width="1.5" stroke-dasharray="6 10"/></g>${star(1040,120,5,"#cfe0ff")}${star(560,90,3,"#ffe0c0")}${medal(X,270,100,mx("#0a0a2a",.6),mx("#dfe8ff",.5),mx("#8aa0ff",.5))}`,
  "感情":()=>`${sky(u,mx("#2a0a18",.7),mx("#e8a0a8",.5))}${[5,4,3,2,1].map(i=>`<ellipse cx="${X}" cy="270" rx="${90+i*58}" ry="${110+i*52}" fill="${mx("#ffb0c0",.5)}" opacity="${(.06+(5-i)*.012).toFixed(3)}"/>`).join("")}${petals(14,mx("#ffd0dc",.5))}${medal(X,270,100,mx("#3a1020",.6),mx("#ffd8e0",.5),mx("#e8a0b0",.5))}`,
  "心・意識":()=>`${sky(u,mx("#0e0a24",.75),mx("#6a4a9a",.5))}${[0,1,2,3,4,5].map(i=>`<circle cx="${X}" cy="270" r="${130+i*46}" fill="none" stroke="${mx("#d8c8ff",.5)}" stroke-width="${(2.4-i*.3).toFixed(1)}" opacity="${(.55-i*.08).toFixed(2)}"/>`).join("")}${medal(X,270,100,mx("#180e30",.6),mx("#e8dcff",.5),mx("#b8a0e8",.5))}`,
  "時間・運命":()=>`${sky(u,mx("#1a1208",.7),mx("#a87a3a",.5))}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#ffe0a0",.5)}"><circle r="230" stroke-width="3" opacity=".5"/><circle r="214" stroke-width="1" stroke-dasharray="3 7" opacity=".5"/>${[...Array(12)].map((_,i)=>`<path d="M0 -230V-204" stroke-width="${i%3?2:5}" transform="rotate(${i*30})" opacity=".6"/>`).join("")}<path d="M0 0L0 -170M0 0L110 40" stroke-width="3" opacity=".4"/></g>${medal(X,270,96,mx("#2a1c0a",.6),mx("#ffe8b0",.5),mx("#e0b860",.5))}`,
  "人生・運命":()=>KS["時間・運命"](),
  "人生・価値":()=>`${washi(u,mx("#241a08",.7),mx("#c0a060",.5))}${halo(mx("#ffe0a0",.5),.18)}${medal(X,270,100,mx("#2a1c0a",.6),mx("#ffe8b0",.5),mx("#e0b860",.5))}`,
  "哲学者":()=>`${temple(u,mx("#10201e",.7),mx("#8ab0a8",.5))}${clouds(.3)}${medal(X,290,96,mx("#10201e",.65),mx("#d8f0e8",.5),mx("#93b8ad",.5))}`,
  "哲学":()=>KS["哲学者"](),
  "思想・智慧":()=>KS["哲学者"](),
  "文字":()=>`${washi(u,mx("#1a1208",.7),mx("#9a7a4a",.5))}<g fill="none" stroke="${mx("#ffe0a0",.5)}" opacity=".3"><circle cx="${X}" cy="270" r="214" stroke-width="2"/><circle cx="${X}" cy="270" r="232" stroke-width="1" stroke-dasharray="3 8"/></g>${medal(X,270,100,mx("#241808",.65),mx("#ffe8b8",.5),mx("#d4b070",.5))}`,
  "ルーン文字":()=>`${nord(u,mx("#06101a",.75),mx("#2a4a5a",.6))}<g fill="#fff" opacity=".1"><path d="M560 560L640 300L720 560ZM900 560L980 330L1060 560Z"/></g>${medal(X,260,100,mx("#0e1e2a",.65),mx("#d8f0ff",.5),mx("#91b7c5",.5))}`
 };
 if(KS[e.kind])return KS[e.kind]();
 if(e.kind==="世界の神話"){
  if(has2("ギリシャ")||has2("ローマ"))return `${temple(u,mx("#1a1a3a",.6),mx("#8a9ac8",.5))}${clouds(.5)}${sun(300,96)}`;
  if(has2("北欧")||has2("フィンランド")||has2("バルト")||has2("スラヴ"))return `${nord(u,mx("#05081a",.7),mx("#2a3a5a",.6))}${sun(230,100)}`;
  if(has2("ケルト"))return `${celt(u,mx("#1a3a3a",.6),mx("#8ab0a0",.5))}${sun(220,96)}`;
  if(has2("エジプト"))return `${sky(u,mx("#2a1a4a",.6),mx("#f0b070",.5))}<path d="M440 470L600 250L760 470ZM700 470L900 190L1100 470Z" fill="${mx("#c8964a",.7)}"/><path d="M600 250L640 470H760ZM900 190L960 470H1100Z" fill="#000" opacity=".18"/><rect y="460" width="1200" height="100" fill="${mx("#d8a860",.7)}"/>${[1,-1].map(sd=>`<path d="M${X+sd*110} 150Q${X+sd*240} 110 ${X+sd*330} 140Q${X+sd*230} 170 ${X+sd*110} 190Z" fill="${mx("#ffd36b",.6)}" opacity=".85"/>`).join("")}${sun(160,88)}`;
  if(["ハワイ","ポリネシア","マオリ","アボリジニ","オセアニア"].some(has2))return `${sky(u,mx("#0a2a4a",.6),mx("#f0c090",.5))}${sea(mx("#1a4a6a",.6),mx("#0a2a4a",.6),420)}<path d="M180 430Q260 360 360 430Z" fill="${mx("#2a4a2a",.6)}"/>${sun(220,100)}`;
  if(["メソポタミア","カナン","ヒッタイト","フェニキア","ペルシャ","アルメニア","アステカ","マヤ","インカ","中南米"].some(has2))return `${meso(u,mx("#2a1a3a",.6),mx("#f0c080",.5))}${sun(200,90)}`;
  if(has2("インド")||has2("東南アジア")||has2("ヒンドゥー"))return `${sky(u,mx("#2a0a2a",.6),mx("#f0a060",.5))}${halo(mx("#ffd36b",.5),.25)}${lot(X,470,2.2)}${sun(250,100)}`;
  if(has2("中国")||has2("朝鮮")||has2("チベット"))return `${bsky(u,mx("#1a2a2a",.6),mx("#c0d8c8",.5))}<g fill="${mx("#2a3a3a",.6)}">${[[560,470,140,300],[700,470,110,360],[1000,470,150,330],[1120,470,90,260]].map(([x,y,w,h])=>`<path d="M${x-w} ${y}Q${x-w*.4} ${y-h*.6} ${x} ${y-h}Q${x+w*.4} ${y-h*.6} ${x+w} ${y}Z"/>`).join("")}</g><rect y="460" width="1200" height="100" fill="${mx("#1a2a2a",.65)}"/>${sun(220,100)}`;
  if(has2("アフリカ"))return `${sky(u,mx("#3a1a0a",.6),mx("#f0a040",.5))}<rect y="440" width="1200" height="120" fill="${mx("#6a4a1a",.65)}"/>${[[300,440,1],[1080,450,.8]].map(([x,y,sc])=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0 0V-120" stroke="#2a1a0a" stroke-width="10"/><ellipse cy="-130" rx="110" ry="26" fill="#2a1a0a"/></g>`).join("")}${sun(230,110)}`;
  if(has2("北米")||has2("イヌイット"))return `${nord(u,mx("#05101a",.7),mx("#2a4a5a",.6))}${sun(230,100)}`;
  return `${sky(u,mx("#1a1430",.62),mx("#e0b890",.5))}${halo(mx("#ffd36b",.5),.2)}${clouds(.3)}${mount(mx("#2a2a3a",.6),460,.85)}${sun(250,104)}`;
 }
 /* 日本の神：朝日と鳥居 */
 return `${sky(u,mx("#1a2a4a",.62),mx("#f0c8a0",.5))}${clouds(.35)}${mount(mx("#2a3a4a",.6),450,.85)}${ygr(mx("#1a2a1a",.7))}${medal(X,190,104,mx("#c8402a",.45),"#fff6e0",mx("#ffd36b",.5))}${torii(X,300,1.9)}`;
};
/* ---------- mandala maps ---------- */
const MZ={
taizokai:[{t:"胎蔵曼荼羅の地図",d:"上が東。地名のように、ほとけたちの住む場所（院）が広がっています。ほとけの印をタップするとそのページへ、院の名前をタップすると説明が出ます。",vb:[900,1000],cmp:["東","南","西","北"],
 r:[["gai","外金剛部院",0,0,900,1000,"#c9b48a"],["monjuin","文殊院",70,70,760,90,"#e3c9a0"],["shakain","釈迦院",150,160,600,90,"#e8d4a8"],["henchi","遍知院",290,250,320,90,"#f0dcae"],
  ["jizoin","地蔵院",70,160,80,680,"#d8c7a0",1],["jogaiin","除蓋障院",750,160,80,680,"#d8c7a0",1],["kannonin","観音院",150,250,140,500,"#e9cdb4",1],["kongoshu","金剛手院",610,250,140,500,"#cfd2dc",1],
  ["chudai","中台八葉院",290,340,320,320,"#f3d9b0"],["jimyo","持明院",290,660,320,90,"#e2c6b8"],["kokuzoin","虚空蔵院",150,750,600,90,"#e8d4a8"],["soshitsuji","蘇悉地院",70,840,760,90,"#e3c9a0"]],
 p:[["monju",450,120,"文殊"],["shaka",450,210,"釈迦"],["issaichiin",370,300,"智印"],["butsugen",450,300,"仏眼"],["juntei",530,300,"准胝"],
  ["dainichi",450,500,"大日",34],["hodo",450,410,"宝幢"],["kaifuke",540,500,"開敷華王"],["amida",450,590,"無量寿"],["tenkurai",360,500,"天鼓雷音"],["fugen",518,432,"普賢"],["monju",518,568,"文殊"],["shokannon",382,568,"観音"],["miroku",382,432,"弥勒"],
  ["hannya",450,705,"般若",22],["fudo",375,705,"不動",22],["gozanze",525,705,"降三世",22],["daiitoku",580,705,"大威徳",18],
  ["kokuzo",400,795,"虚空蔵"],["senju",500,795,"千手"],["juichimen",450,885,"十一面"],["jizo",110,500,"地蔵"],["jogaisho",790,500,"除蓋障"],["kongosatta",680,500,"金剛薩埵"],
  ["shokannon",190,300,"聖観音",18],["fukukenjaku",255,300,"不空羂索",18],["byakue",190,395,"白衣",18],["tara",255,395,"多羅",18],["bikuchi",190,490,"毘倶胝",18],["hae",255,490,"葉衣",18],["daizuiku",190,585,"大随求",18],["batou",255,585,"馬頭",18],["nyoirin",190,680,"如意輪",18],["seishi",255,680,"勢至",18],
  ["taishaku",450,26,"帝釈天",18],["nitten",330,26,"日天",18],["bonten",570,26,"梵天",18],["ishanaten",35,30,"伊舎那天",18],["katen",865,30,"火天",18],["enmaten",865,500,"焔摩天",18],["kangiten",865,330,"歓喜天",18],["kishimojin",865,680,"鬼子母神",18],
  ["rasetsuten",865,970,"羅刹天",18],["suiten",450,970,"水天",18],["gatten",330,970,"月天",18],["chiten",570,970,"地天",18],["futen",35,970,"風天",18],["bishamon",35,500,"毘沙門天",18],["kuyo",35,330,"九曜",18],["nijuhasshuku",35,680,"二十八宿",18],
  ["daikoku",700,970,"大黒天",18],["benzaiten",200,970,"弁財天",18],["dakiniten",700,26,"荼枳尼天",18]],
 m:{gai:"いちばん外側。インドの神々や星の神が、仏教の守り神としてぐるりと囲みます。十二天は方角どおりにならびます。",monjuin:"文殊菩薩を中心とした、智慧の院です。",shakain:"お釈迦さまを中心とした院です。",henchi:"すべての仏の智慧を表す院。中心は炎の三角形です。",
  jizoin:"地蔵菩薩を中心とした院です。",jogaiin:"心のふたを取り除く、除蓋障菩薩の院です。",kannonin:"蓮華部院ともいい、観音のなかまが集まる院です。",kongoshu:"金剛部院ともいい、金剛薩埵を中心とした、力強い智慧の院です。",
  chudai:"八枚の蓮の花びらの中心に大日如来。東西南北に四仏、その間に四菩薩が座ります。",jimyo:"般若菩薩を中心に、明王たちがならぶ院です。",kokuzoin:"虚空蔵菩薩を中心とした院。千手観音もここにいます。",soshitsuji:"願いの成就を表す院です。"},
 deco:()=>{let o="";for(let i=0;i<8;i++){const a=i*45-90,r=a*Math.PI/180,x=450+92*Math.cos(r),y=500+92*Math.sin(r);o+=`<ellipse cx="${x}" cy="${y}" rx="44" ry="58" transform="rotate(${a+90} ${x} ${y})" fill="#f7b8a0" stroke="#b8503a" stroke-width="1.5" opacity=".75"/>`}
  return `<circle cx="450" cy="500" r="150" fill="none" stroke="#b8503a" stroke-width="2" stroke-dasharray="6 5"/>${o}<circle cx="450" cy="500" r="48" fill="#ffe3a8" stroke="#b8503a" stroke-width="2"/>`}}],
kongokai:[{t:"金剛界曼荼羅の地図",d:"九つの区画（九会）が、中央の成身会から①〜⑨の順にうずを巻くようにならびます。上が西。区画の名前をタップすると説明が出ます。",vb:[900,900],cmp:["西","北","東","南"],
 r:[["shiin","⑤四印会",0,0,300,300,"#d6dcea"],["ichiin","⑥一印会",300,0,300,300,"#e6e0c8"],["rishu","⑦理趣会",600,0,300,300,"#e6d6e6"],
  ["kuyoe","④供養会",0,300,300,300,"#d6e6e0"],["jojin","①成身会",300,300,300,300,"#f0dcae"],["gozanzee","⑧降三世会",600,300,300,300,"#ecd0cc"],
  ["misai","③微細会",0,600,300,300,"#d4dce6"],["sanmaya","②三昧耶会",300,600,300,300,"#dcd8ea"],["gozansan","⑨降三世三昧耶会",600,600,300,300,"#e6d4d0"]],
 p:[["dainichi",450,450,"大日",30],["amida",450,370,"無量寿",22],["ashuku",450,530,"阿閦",22],["hosho",370,450,"宝生",22],["fukujoju",530,450,"不空成就",22],
  ["dainichi",150,140,"大日",24],["dainichi",450,150,"大日",40],["kongosatta",750,150,"金剛薩埵",34],["gozanze",750,450,"降三世",34],["ishanaten",820,520,"大自在天",16],
  ["hachikuyo",150,450,"八供養",28],["dainichi",450,750,"大日（持ち物）",24],["dainichi",150,750,"大日",24],["gozanze",750,750,"降三世（持ち物）",24]],
 m:{jojin:"中心の会。大日如来を四仏が囲み、さらに多くの菩薩と、外側に二十天がならびます。下の拡大図でくわしく見られます。",sanmaya:"成身会のほとけたちを、人の姿ではなく持ち物（三昧耶形）で表した会です。",
  misai:"ほとけたちの智慧の細やかなはたらきを表す会。金剛杵の中にほとけが描かれます。",kuyoe:"菩薩たちが仏をもてなし、供養しあう様子を表した会です。",shiin:"大日如来と四人の菩薩だけに、ぐっと簡単にまとめた会です。",
  ichiin:"大日如来ただ一尊だけが描かれた会。すべてが大日如来に集まることを表します。",rishu:"『理趣経』の世界を表す会。中心は金剛薩埵です。",
  gozanzee:"金剛薩埵が降三世明王の姿になって、なかなか従わない神（大自在天）をしずめる会です。",gozansan:"降三世会のほとけたちを、持ち物で表した会です。"},
 deco:()=>{const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff8e0" stroke="#a08040" stroke-width="2"/>`;let o=ring(450,450,128);
  for(const [x,y] of [[150,140],[150,750],[450,750]])o+=ring(x,y,70)+[[-48,0],[48,0],[0,-48],[0,48]].map(([dx,dy])=>`<circle cx="${x+dx}" cy="${y+dy+(y===140?10:0)}" r="10" fill="#d8c090"/>`).join("");
  o+=ring(150,450,90)+ring(450,150,90)+ring(750,150,90)+ring(750,450,90)+ring(750,750,70);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;o+=`<path d="M${150+48*Math.cos(a)} ${750+48*Math.sin(a)} l6 -6 l6 6 l-6 6z" fill="#a08040"/>`}
  return o}},
 {t:"成身会の拡大図",d:"九会のまん中・成身会の中をのぞいた図です。下が東。グループの名前もタップできます。",vb:[900,900],cmp:["西","北","東","南"],
 r:[["outer","金剛界二十天",0,0,900,900,"#c9b48a"],["kengo","賢劫十六尊",70,70,760,760,"#e3cfa4"],["inner","成身会の内側",150,150,600,600,"#f3e2b8"]],
 p:[["dainichi",450,450,"大日如来",36],["shiharamitsu",450,385,"四波羅蜜",16],
  ["amida",450,270,"無量寿（阿弥陀）",30],["ashuku",450,630,"阿閦",30],["hosho",270,450,"宝生",30],["fukujoju",630,450,"不空成就",30],["kongosatta",372,742,"金剛薩埵",18],["juroku",528,742,"十六大菩薩",16],
  ["hachikuyo",200,200,"八供養",18],["hachikuyo",700,700,"八供養",18],["shisho",450,170,"四摂（鎖）",16],["shisho",450,800,"四摂（鉤）",16],
  ["kengo16",110,450,"賢劫十六尊",18],["kengo16",790,450,"賢劫十六尊",18],["nijutten",450,32,"二十天",18],["bonten",150,32,"梵天",16],["taishaku",750,32,"帝釈天",16],["nitten",150,868,"日天",16],["gatten",750,868,"月天",16],["suiten",35,250,"水天",16],["katen",865,250,"火天",16],["enmaten",35,650,"焔摩天",16],["bishamon",865,650,"毘沙門天",16],["kangiten",450,868,"毘那夜迦（歓喜天）",16]],
 m:{outer:"いちばん外側を守る二十の天部の神々。多くはもとインドの神々です。",kengo:"今の時代（賢劫）に現れる千の仏を代表する十六人の菩薩が、四辺に四人ずつならびます。",inner:"大日如来を中心に、四波羅蜜・四仏・十六大菩薩・八供養・四摂の菩薩たちが集まる、成身会の中心部です。"},
 deco:()=>{const ring=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||"#fff8e0"}" stroke="#a08040" stroke-width="2"/>`;let o=ring(450,450,270,"#fbefd0")+ring(450,450,80);
  for(const [x,y] of [[450,270],[450,630],[270,450],[630,450]]){o+=ring(x,y,78);for(const [dx,dy] of [[-48,0],[48,0],[0,-48],[0,48]])o+=`<circle cx="${x+dx}" cy="${y+dy}" r="11" fill="#e0c890" stroke="#a08040"/>`}
  for(const [dx,dy] of [[0,-56],[56,0],[0,56],[-56,0]])o+=`<circle cx="${450+dx}" cy="${450+dy}" r="9" fill="#e8b0c8" stroke="#a06080"/>`;
  for(const [x,y] of [[260,260],[640,260],[260,640],[640,640],[310,310],[590,310],[310,590],[590,590]])o+=`<circle cx="${x}" cy="${y}" r="10" fill="#f0b0b0" stroke="#a05050"/>`;
  for(const [x,y] of [[450,165],[735,450],[450,735],[165,450]])o+=`<rect x="${x-14}" y="${y-14}" width="28" height="28" fill="#c8d8f0" stroke="#5070a0" transform="rotate(45 ${x} ${y})"/>`;
  return o}}]};
const mzPin=([id,x,y,lb,r=26])=>{const e=byId[id];if(!e)return"";const fs=Math.max(13,Math.min(17,r*.62));
 const face=e.img?`<clipPath id="cp${id}${x}${y}"><circle cx="${x}" cy="${y}" r="${r-3}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#fff8ea" stroke="${e.col}" stroke-width="3"/><image href="${U(e.img.replace(".webp","_l.webp"))}" x="${x-r*1.25}" y="${y-r*.95}" width="${r*2.5}" height="${r*2.5}" clip-path="url(#cp${id}${x}${y})" preserveAspectRatio="xMidYMin slice"/>`
  :`<circle cx="${x}" cy="${y}" r="${r}" fill="${e.col}" stroke="#fff8ea" stroke-width="2.5"/><text x="${x}" y="${y}" font-size="${r*1.05}" text-anchor="middle" dominant-baseline="central" fill="#fff" font-family="serif" font-weight="700">${e.ch}</text>`;
 return `<a href="#${id}" class="pin" aria-label="${esc(e.name)}">${face}<text x="${x}" y="${y+r+fs*.95}" font-size="${fs}" text-anchor="middle" class="plab">${lb}</text></a>`};
const mzOne=(z,ix)=>{const [W,H]=z.vb;
 const reg=z.r.map(([k,n,x,y,w,h,c,v])=>`<g class="ar" data-k="${k}" data-i="${ix}" role="button" tabindex="0" aria-label="${n}"><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="8" fill="${c}" stroke="#7a5a30" stroke-width="2" stroke-dasharray="${k==="gai"||k==="outer"?"0":"8 5"}"/></g>`).join("");
 const lab=z.r.map(([k,n,x,y,w,h,c,v])=>{const big=k==="gai"||k==="outer"||k==="kengo"||k==="inner";if(z.r.length===3&&k==="inner")return"";
  const [lx,ly]=k==="gai"?[250,62]:k==="outer"?[300,62]:big?[x+w-14,y+(k==="kengo"?34:56)]:v?[x+w/2,y+h-60]:[x+w-12,y+22];
  return `<text class="rlab" data-k="${k}" data-i="${ix}" x="${lx}" y="${ly}" font-size="${v?17:17}" text-anchor="${v?"middle":"end"}" ${v?'style="writing-mode:vertical-rl"':""}>${n}</text>`}).join("");
 const [tN,tE,tS,tW]=z.cmp;const cmp=`<g transform="translate(${W/2} ${H+66})" pointer-events="none" opacity=".9"><circle r="34" fill="#fff8e6" stroke="#7a5a30" stroke-width="2"/><path d="M0 -34 L7 0 L0 34 L-7 0Z" fill="#b8503a"/><path d="M-34 0 L0 7 L34 0 L0 -7Z" fill="#7a5a30"/><text y="-44" font-size="15" text-anchor="middle" class="cmp">${tN}</text><text x="50" y="5" font-size="15" text-anchor="middle" class="cmp">${tE}</text><text y="56" font-size="15" text-anchor="middle" class="cmp">${tS}</text><text x="-50" y="5" font-size="15" text-anchor="middle" class="cmp">${tW}</text></g>`;
 return `<h2>${z.t}</h2><p>${z.d}<span class="mzh">（地図は左右にスクロールできます）</span></p><div class="mzw"><svg viewBox="0 0 ${W} ${H+132}" role="img" aria-label="${z.t}"><defs><pattern id="paper${ix}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#efe2c2"/><path d="M0 20h40M20 0v40" stroke="#d8c8a0" stroke-width=".6"/></pattern></defs><rect width="${W}" height="${H+132}" fill="url(#paper${ix})"/>${reg}<g pointer-events="none">${z.deco()}</g>${lab}${z.p.map(mzPin).join("")}${cmp}</svg></div><div class="mzp" id="mzp${ix}"><p>院の名前や区画をタップしてね。印をタップするとそのほとけのページへ。</p></div>`};
const mzHTML=e=>{try{const L=MZ[e.id];return L?`<section class="mz">${L.map(mzOne).join("")}</section>`:""}catch(_){return""}};
const mzBind=e=>{const L=MZ[e.id];if(!L)return;
 document.querySelectorAll(".mz svg").forEach(sv=>{const go=t=>{const g=t.closest("[data-k]");if(!g)return;const i=+g.dataset.i,k=g.dataset.k,z=L[i],a=z.r.find(r=>r[0]===k);
   const ids=[...new Set(z.p.filter(([id,x,y])=>x>a[2]&&x<a[2]+a[4]&&y>a[3]&&y<a[3]+a[5]&&!z.r.some(r=>r!==a&&r[4]*r[5]<a[4]*a[5]&&x>r[2]&&x<r[2]+r[4]&&y>r[3]&&y<r[3]+r[5])).map(p=>p[0]))].filter(i=>byId[i]);
   sv.querySelectorAll(".ar").forEach(x=>x.classList.toggle("on",x.dataset.k===k));
   $("mzp"+i).innerHTML=`<h3>${a[1].replace(/^[①-⑨]/,"")}</h3><p>${z.m[k]||""}</p>${ids.length?`<div class="rel">${ids.map(i=>`<a href="#${i}">${esc(byId[i].name)} →</a>`).join("")}</div>`:""}`};
  sv.addEventListener("click",ev=>{if(!ev.target.closest("a"))go(ev.target)});
  sv.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&!ev.target.closest("a"))go(ev.target)})});
 document.querySelectorAll(".mzw").forEach(w=>{w.scrollLeft=(w.scrollWidth-w.clientWidth)/2})};

/* ---------- 詳細情報（アコーディオン）の項目定義 ----------
 既存データ（lead・facts・secs・rel・src・shingon・kyo）を項目へ振り分けるための辞書。
 新しい情報は生成しない。データのない項目は表示しない。
 DETAIL_SETS : 大分類ごとの項目 [表示名, 区分タグ, 取り込むバケット...]
 DETAIL_FACT : facts のキー → バケット（上から順に最初に一致したもの）
 DETAIL_FACT_CAT : 大分類ごとに優先する facts キー → バケット
 DETAIL_SEC  : secs の見出し → バケット（一致しなければ trivia）
 DETAILS     : 個別項目への追記用 {id:{バケット:[[見出し,本文HTML],...]}}（現在は空） */
const DETAIL_SETS={
 "神":[["解説","","lead"],["起源・由来","神話・伝承","origin"],["神話・伝承","神話・伝承","myth"],["役割・神格","宗教・神話","role"],["能力・ご利益","信仰","power"],["姿・持物・象徴","伝承","look"],["信仰・祭祀","宗教","worship"],["神社・ゆかりの地","信仰","place"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "仏":[["解説","","lead"],["起源・由来","仏教","origin"],["尊格・役割","仏教","role"],["功徳","仏教","power"],["姿・持物・印相","仏教","look"],["真言・お経","仏教","mantra"],["信仰・寺院","仏教","worship","place"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","伝承","myth","trivia"],["出典","","source"]],
 "天使":[["解説","","lead"],["起源・由来","宗教","origin"],["伝承","宗教・伝承","myth"],["役割","宗教","role","power"],["姿・特徴","伝承","look"],["信仰・ゆかりの地","宗教","worship","place"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "悪魔":[["解説","","lead"],["起源・由来","宗教・伝承","origin"],["伝承","伝承","myth"],["位階・伝承上の能力","伝承","role","power"],["姿・特徴","伝承","look"],["信仰・ゆかりの地","伝承","worship","place"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "妖怪":[["解説","","lead"],["起源・由来","伝承","origin"],["伝承","伝承","myth"],["役割・ふるまい","伝承","role","power"],["姿・特徴","伝承","look"],["出現地域・ゆかりの地","伝承","place","worship"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "神獣・霊獣":[["解説","","lead"],["起源・由来","神話・伝承","origin"],["神話・伝承","神話・伝承","myth"],["役割・伝承上の能力","伝承","role","power"],["姿・特徴","伝承","look"],["信仰・ゆかりの地","信仰","worship","place"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "神使":[["解説","","lead"],["起源・由来","信仰","origin"],["伝承","伝承","myth"],["役割","信仰","role","power"],["姿・特徴","伝承","look"],["神社・ゆかりの地","信仰","place","worship"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "惑星":[["解説","","lead"],["天体としての特徴","科学","science"],["名前の由来・神話","神話","origin","myth"],["占星術での象徴","占い","astro"],["信仰・文化","宗教・文化","worship","culture","place"],["関連する存在","","related"],["逸話・豆知識","","look","role","power","trivia"],["出典","","source"]],
 "星座":[["解説","","lead"],["星空の星座","科学","science"],["神話・由来","神話","origin","myth"],["占星術での星座","占い","astro"],["関連する存在","","related"],["文化的な影響","文化","culture","worship","place"],["逸話・豆知識","","look","role","power","trivia"],["出典","","source"]],
 "数字":[["解説","","lead"],["数学的な性質","科学","science"],["宗教・神話での数","宗教・神話","origin","myth","worship","role"],["数秘術・占い","占い","astro"],["関連する存在","","related"],["文化的な影響","文化","culture","place"],["逸話・豆知識","","look","power","trivia"],["出典","","source"]],
 "花":[["解説","","lead"],["植物としての特徴","科学","science"],["神話・歴史","神話・伝承","origin","myth"],["花言葉・象徴","諸説あり","astro","look","power","role"],["信仰・文化","宗教・文化","worship","culture","place"],["関連する存在","","related"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "パワーストーン":[["解説","","lead"],["鉱物としての特徴","科学","science"],["神話・歴史","神話・伝承","origin","myth"],["言い伝え・スピリチュアル","スピリチュアル","astro","power","role","look"],["信仰・文化","宗教・文化","worship","culture","place"],["関連する存在","","related"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "宇宙的存在":[["解説","","lead"],["実際の天体","科学","science"],["語られている説","スピリチュアル","astro","power","role","look","myth","origin"],["関連する存在","","related"],["文化的な影響","文化","culture","worship","place"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "音・周波数":[["解説","","lead"],["科学的な事実","科学","science"],["歴史・由来","歴史","origin","myth"],["宗教・文化での使われ方","宗教・文化","worship","culture","place"],["スピリチュアルでの説","スピリチュアル","astro","power","role","look"],["関連する存在","","related"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "気・オーラ":[["解説","","lead"],["起源・由来","思想・宗教","origin","myth"],["考え方","思想・宗教","role","power","look"],["スピリチュアルでの説","スピリチュアル","astro"],["科学との関係","科学","science"],["文化・使われ方","文化","worship","culture","place"],["関連する存在","","related"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "図形":[["解説","","lead"],["形のしくみ","数学","science"],["起源・由来","歴史","origin","myth"],["宗教・神秘思想での意味","宗教・神秘思想","worship","role","power"],["スピリチュアルでの説","スピリチュアル","astro"],["関連する存在","","related"],["文化的な影響","文化","culture","place","look"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "神具・法具":[["解説","","lead"],["起源・由来","神話・宗教","origin","myth"],["使われ方・まつられる場所","宗教","worship","role","power","place"],["形・素材","伝承","look"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "縁起物":[["解説","","lead"],["起源・由来","伝承","origin","myth"],["ご利益（言い伝え）","言い伝え","power","role"],["形・色の意味","言い伝え","look"],["行事・ゆかりの地","民間信仰","worship","place"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "異界":[["解説","","lead"],["起源・由来","神話・宗教","origin","myth"],["世界のかたち","伝承","look"],["治める者・住む者","伝承","role"],["場所・ゆかりの地","伝承","place","worship"],["教え・行き方","宗教・伝承","power"],["関連する存在","","related"],["文化的な影響","文化","culture"],["逸話・豆知識","","trivia"],["出典","","source"]],
 "チャクラ":[["解説","","lead"],["ヨーガ・タントラの伝統","宗教","origin","role","look","myth","worship"],["近代スピリチュアルでの対応","スピリチュアル","astro","power"],["関連する存在","","related"],["逸話・豆知識","","culture","trivia"],["出典","","source"]]
};
const DETAIL_FACT=[
 ["source",/^(出典|文献|聖書|経典|初出)$/],
 ["mantra",/^(真言|お経|もとになるお経|字数|読まれる宗派)$/],
 ["origin",/^(名前の意味|名前の由来|名前|由来|起源|生まれ|生まれ方|誕生|成り立ち|もとの神|もとの姿|もとの菩薩|もとは|もとの名|もとになったもの|伝来|日本へ|広まった時期|広まり|出身|時代|生没年|没年|いわれ|本名|諡号|神号|神としての名)$/],
 ["myth",/^(神話|伝承|伝説|言い伝え|有名な話|昔話|物語|話|関連する話|活躍|登場|記録|有名な場面|最期|最後|その後|戦い|退治した英雄|天孫降臨|日本書紀|『日本書紀』では|日本書紀の話|日本書紀での表記|古事記での名|しわざ|怪異|予言|変身|業績|功績|降りた場所|降りた乗り物|悟りの場所|感得|開眼|発願|別の説)$/],
 ["role",/^(司るもの|つかさどるもの|役割|役目|担当|はたらき|地位|階級|位置づけ|表すもの|守るもの|守る神々|正体|受け持つ世界|治める場所|治める世界|住む世界|守護|職|経典での位置づけ|真言宗での位置|伝承上の位置づけ|神話での役割|所属|本体)$/],
 ["power",/^(力|能力|角の力|ご利益|得意|得意なこと|表す徳|誓い|智慧|教え|罰|もたらすもの|教えたとされるもの)$/],
 ["look",/^(姿|姿（ゴエティア）|持ち物|持物|持ち物（暗八仙）|剣と経典|シンボル|象徴|しるし|乗りもの|乗り物|お供|使い|聖獣|色|象徴の色|印|武器|形|大きさ|顔の種類|手の意味|座り方|長寿の姿|特徴|ふるまい|性格|性別|好物|弱点|イメージ|模様|香り|種族|胎内)$/],
 ["worship",/^(信仰|宗教|仏教|仏教では|イスラム教|日本での信仰|のちの信仰|結びつく信仰|明治以降|行事|祭り|お祭り|縁日|祝日|まつられる場面|風習|習わし|お守り|縁起物|信仰した人|信仰した人々|信仰する人|重んじる宗派|宗派|修法|本尊となる修法|守り本尊|干支|十二支|曜日|方角|方位|方角・季節|五行|習合|指定|対処法|注意|避けられる例)$/],
 ["place",/^(主な神社|主な寺|主な寺社|有名な寺|主なお寺|お寺|有名な神社|まつる場所|まつる神社|まつられる場所|信仰の中心|ゆかりの地|ゆかり|地域|伝わる地域|場所|すみか|すまい|住まい|いる場所|出る場所|すむ場所|出没|現れる日|現れる時|あらわれる時|聖地|主な聖地|神殿|主な神殿|総本宮|総本社|創建|都|本尊の寺|日本の主な廟|有名な場所|地形|守る地域|神社の数|沖ノ島)$/],
 ["related",/^(父|母|父母|両親|親|夫|妻|子|息子|娘|子孫|祖先|祖母|兄|姉|妹|兄弟|姉妹|きょうだい|一族|家族|恋人|友|相棒|仲間|なかま|主人|主|敵|宿敵|対の神|対の女神|ペア|双子|メンバー|メンバーの例|おもなメンバー|グループ|同一視|同一視される神|関係|関連|関係が考えられるもの|仕える神|そばに仕える仏|脇侍|化身|系譜|中心の仏|中心|三柱|十大弟子|六観音|七福（天海）|一代目|二代目|三代目|四代目)$/],
 ["culture",/^(有名な像|絵|描いた人|有名な作品|有名な絵|有名な遺物|文学|歌|ことわざ|ことば|有名な言葉|有名|表現|使われ方|流行|著作|作ったもの|見どころ)$/]
];
const DETAIL_FACT_CAT={
 "惑星":[["science",/^(特徴|大きさ|地球からの距離|距離|1年（公転）|衛星|主な衛星|となりの星|明るさ|発見|天体|位置|しくみ|元素)$/],["origin",/^(ローマ神話|ギリシャ神話)$/],["astro",/^(守護星（占星術）|エレメント|星座|曜日|色|数秘術|数秘術での意味)$/]],
 "星座":[["science",/^(位置|明るさ|見どころ|天体|距離|季節|発見)$/],["myth",/^(ギリシャ神話|ローマ神話)$/],["astro",/^(誕生日のめやす|エレメント|守護星（占星術）|色|曜日|数秘術)$/]],
 "数字":[["science",/^(しくみ|性質|形|計算|意味)$/],["astro",/^(数秘術|数秘術での意味|スピリチュアルでの色)$/]],
 "花":[["science",/^(原産|季節|季節・色|種類|香り|色|大きさ|形|特徴|和名|日本名|産地|主な産地)$/],["astro",/^(主な花言葉（諸説あり）|花言葉|ことば|象徴)$/],["myth",/^(ゆかりの神話・伝承)$/]],
 "パワーストーン":[["science",/^(鉱物|鉱物名|鉱物・成り立ち|主な鉱物|硬さ|硬度|主な産地|産地|色|模様|形|しくみ|元素|和名|日本名|性質)$/],["astro",/^(誕生石|星座|スピリチュアル|スピリチュアルでの色|意味|お守り|力|守護星（占星術）)$/]],
 "音・周波数":[["science",/^(科学的な事実|しくみ|周波数|発見|単位|音の高さ|波の種類)$/],["astro",/^(スピリチュアルでの説|スピリチュアル)$/],["worship",/^(使われる場面|宗教での使われ方)$/]],
 "異界":[["origin",/^(名前の意味|名前の由来|読み方|別名|語源|意味)$/],["look",/^(かたち|構造|広さ|大きさ|川|樹|橋|入口|入口の守り|橋の番人)$/],["role",/^(治める者|主|住む者|番人|渡し守|裁判官|案内役|門の番|守る者|守り|脇侍|最上位|最下層)$/],["place",/^(場所|所在|聖地とする宗教|場所の例|時代)$/],["power",/^(教え|行き方|渡る者|行く者|行き先|期間|性質|八つ|三つ|四つの大陸|六つ|十|九つ|三つの渡り|いつ渡るか)$/],["myth",/^(神話|物語|話|あらすじ|言い伝え)$/],["worship",/^(信仰|日本での広まり|日本での姿|日本|日本の風習|ことば)$/],["source",/^出典の種類$/],["related",/^(つながる世界|ゆかりの存在)$/]],
 "気・オーラ":[["origin",/^(伝わる文化|名前の意味|広まり)$/],["role",/^考え方$/],["worship",/^使われる場面$/],["astro",/^スピリチュアルでの説$/],["science",/^科学的な事実$/],["culture",/^のちの影響$/]],
 "図形":[["science",/^(形|数学的な性質|自然の中の例)$/],["worship",/^(ゆかりの思想|仏教では|ユダヤ教では|西洋魔術では|日本では|西洋では|インドでは)$/],["origin",/^(名前の意味|名前の由来|古い例)$/],["astro",/^スピリチュアルでの説$/],["culture",/^(のちの影響|注意)$/],["related",/^ゆかりの神仏$/]],
 "神具・法具":[["related",/^ゆかりの神仏$/],["worship",/^(使われる場面|まつられる場所|チベットでは|世界では)$/],["look",/^(形|素材)$/],["myth",/^神話$/],["origin",/^(名前の意味|名前の由来|もとの意味|もとの姿|別名)$/]],
 "縁起物":[["power",/^ご利益（言い伝え）$/],["worship",/^(ゆかりの行事・場所|習わし|目入れ|呼び名)$/],["look",/^(形|色の意味|葉の意味|見つかる確率)$/],["origin",/^(起源|古い例|名前の意味|伝説)$/],["related",/^ゆかりの神仏$/],["myth",/^昔話$/],["culture",/^有名なことば$/]],
 "チャクラ":[["origin",/^(サンスクリット名|名前の意味)$/],["look",/^(位置（伝統）|元素（伝統）|蓮の花びらの数|種字（ビージャ）|象徴の図形|乗り物の動物)$/],["astro",/^(色（近代の対応）|近代のテーマ|スピリチュアルでの説)$/]],
 "宇宙的存在":[["science",/^(本物の天体|実際の金星|天体|距離|地球からの距離|明るさ|発見|位置)$/],["astro",/^(説の内容|スピリチュアル|考え方|流行|広まった時期)$/]]
};
for(const k of IKAI){DETAIL_SETS[k]=DETAIL_SETS["異界"];DETAIL_FACT_CAT[k]=DETAIL_FACT_CAT["異界"]}
const DETAIL_SEC=[
 ["origin",/(由来|起源|誕生|名前の意味|生まれ|成り立ち|正体|はじまり|始まり)/],
 ["mantra",/(真言|お経|経典)/],
 ["myth",/(神話|伝承|伝説|物語|昔話|活躍|その後)/],
 ["look",/(姿|特徴|見分け|持ち物|持物)/],
 ["power",/(ご利益|功徳|力$|能力)/],
 ["worship",/(信仰|祭り|まつり|魔除け|お守り|行事)/]
];
const DETAILS={};
/* 広告枠（Adsterra）。枠のキーを入れた枠だけ表示する。ポップアンダー・ソーシャルバーは使わない。
   key は Adsterra 管理画面の各枠の広告コード（atOptions の 'key'）。空のままなら何も表示しない。
   src は Adsterra の広告コードの <script src="…"> のURL（KEY の部分を差し替える）。 */
const ADS={
 src:k=>`https://bauval.org/22/${k}`,
 bandPc:{key:"c85fdde20bee4491938328c3f411cb0c",w:728,h:90},  /* 横の帯 パソコン 728x90 */
 native:{key:"574275b7e0fa0c3930ac191926819df9",src:k=>`https://bauval.org/21/${k}`}, /* ネイティブバナー（本文の途中。高さは広告に合わせる） */
 bandSp:{key:"4f16fc3e280cb496bec2e4b80ba665c5",w:320,h:50}   /* 横の帯 スマホ 320x50 */
};
const adSlot=kind=>{
 const c=kind==="native"?ADS.native:(matchMedia("(min-width:760px)").matches?ADS.bandPc:ADS.bandSp);
 return /^[0-9a-f]{32}$/.test(c.key)?c:null};
const adMarkup=kind=>{
 const c=adSlot(kind);if(!c)return"";
 return `<aside class="ad ad--${kind}" aria-label="広告" data-ad="${kind}"><small class="ad-label">広告</small><div class="ad-box" style="${c.w?`width:${c.w}px;height:${c.h}px;`:"width:100%;max-width:720px;min-height:120px;"}max-width:100%"></div></aside>`};
/* 広告の script は document.write を使うため、枠ごとに iframe の中で読み込む（画面内に入ってから） */
const adBind=()=>{
 const els=document.querySelectorAll(".ad[data-ad]");if(!els.length)return;
 const load=el=>{
  const c=adSlot(el.dataset.ad);if(!c||el.dataset.done)return;el.dataset.done="1";
  const f=document.createElement("iframe");
  if(c.w){f.width=c.w;f.height=c.h}else{f.style.width="100%";f.style.height="120px"}f.title="広告";f.loading="lazy";f.scrolling="no";f.setAttribute("frameborder","0");
  f.setAttribute("sandbox","allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox");
  f.setAttribute("referrerpolicy","no-referrer-when-downgrade");
  f.srcdoc=c.w?`<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}</style><script>atOptions={'key':'${c.key}','format':'iframe','height':${c.h},'width':${c.w},'params':{}};<\/script><script data-cfasync="false" src="${ADS.src(c.key)}"><\/script>`
   :`<!doctype html><meta charset="utf-8"><style>html,body{margin:0;background:transparent}</style><div id="container-${c.key}"></div><script async data-cfasync="false" src="${c.src(c.key)}"><\/script>`;
  if(!c.w){const fit=()=>{try{const d=f.contentDocument;f.style.height=Math.max(60,d.documentElement.scrollHeight)+"px"}catch(_){}};f.addEventListener("load",()=>{fit();setInterval(fit,1500)})}
  el.querySelector(".ad-box").appendChild(f)};
 if(!("IntersectionObserver" in window)){els.forEach(load);return}
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);load(x.target)}}),{rootMargin:"200px"});
 els.forEach(el=>io.observe(el))};
/* ---------- entry page ---------- */
const SHOWMORE=false; /* 説明文・豆知識・つながり・出典・真言・お経・曼荼羅を表示する場合は true */
const ASTRO={"sun":"自己表現・生命力・意志","moon":"感情・心の安らぎ・母性","mercury":"知性・コミュニケーション・学び","venus":"愛・美・調和","mars":"行動力・情熱・闘争心","jupiter":"発展・幸運・寛容","saturn":"試練・責任・忍耐","uranus":"変革・独創性・自由","neptune":"夢・直感・霊性","pluto":"死と再生・根本的な変容"};
const MATH={"n1":"自然数のはじまり。どんな数にかけても値を変えない","n2":"最小の素数で、ただ一つの偶数の素数","n3":"素数。多角形をつくる最小の辺の数","n4":"2の2乗（平方数）で、最小の合成数","n5":"素数。正五角形の対角線と辺の比は黄金比","n6":"最小の完全数（1＋2＋3＝6）","n7":"素数","n8":"2の3乗（立方数）。フィボナッチ数の一つ","n9":"3の2乗（平方数）。各位の数の和で9の倍数か判定できる","n13":"素数。フィボナッチ数の一つ","n108":"2²×3³。正五角形の一つの内角は108°","n666":"1から36までの和（三角数）"};
const NUMER={"n1":"始まり・自立・リーダーシップ","n2":"協調・パートナーシップ・感受性","n3":"創造・表現・喜び","n4":"安定・努力・土台","n5":"自由・変化・冒険","n6":"愛・責任・調和","n7":"探求・内省・精神性","n8":"豊かさ・力・達成","n9":"完成・博愛・手放し"};
const culture=e=>{const k=kd(e),c=(e.facts[0]&&e.facts[0][1])||"",t=e.tags,T=TABS.find(x=>x[0]===k),S=T&&T[2].find(x=>x[1](e)),sn=S?S[0]:"";
 if(k==="神"){if(e.tags.includes("人神"))return /中国/.test(c)||e.tags.includes("中国神話")?"中国（人神信仰・民間信仰）":"日本（人神信仰）";if(/神仏習合/.test(c))return "日本（神仏習合）";if(/民間信仰/.test(c))return "日本（民間信仰）";if(sn==="日本神話")return "日本（神道・日本神話）";if(sn==="インド神話")return "インド（ヒンドゥー教）";if(sn==="中国神話")return "中国（道教・民間信仰）";if(t.includes("スラヴ神話"))return "スラヴ神話";if(t.includes("アイヌ神話"))return "アイヌの信仰・伝承";if(t.includes("フィンランド神話"))return "フィンランド神話";if(t.includes("アルメニア神話"))return "古代アルメニア";if(t.includes("ヒッタイト神話"))return "古代アナトリア（ヒッタイト・フルリ）";if(t.includes("フェニキア神話"))return "古代フェニキア";if(t.includes("朝鮮神話"))return "朝鮮の神話・民間信仰";if(t.includes("アボリジニ神話"))return "オーストラリア先住民の伝承";if(t.includes("イヌイット神話"))return "イヌイットの伝承";if(t.includes("東南アジア神話"))return "東南アジアの神話・伝承";if(t.includes("バルト神話"))return "バルト神話";if(t.includes("カナン神話"))return "古代カナン（ウガリット）";if(t.includes("北米先住民"))return "北米先住民の伝承";if(t.includes("ペルシャ神話"))return "古代ペルシャ（ゾロアスター教）";if(t.includes("アフリカ神話"))return "アフリカの神話・伝承";if(t.includes("ポリネシア"))return "ポリネシアの神話";if(t.includes("中南米・太平洋"))return c.replace(/の神.*$/,"")||"中南米・太平洋";return sn&&sn!=="その他"?sn:(t.find(x=>/神話/.test(x))||"")}
 if(k==="仏")return /祖師/.test(c)?"仏教（祖師・高僧への信仰）":/お経/.test(c)?"仏教（経典）":/密教|曼荼羅|明王/.test(c+t.join(""))?"仏教（密教）":"仏教";
 if(k==="天使")return t.some(x=>/イスラム/.test(x))?"ユダヤ教・キリスト教・イスラム教":"ユダヤ教・キリスト教";
 if(k==="悪魔")return {"ソロモン72柱":"西洋魔術（ゴエティア）","キリスト教悪魔":"キリスト教","グリモワール系":"西洋魔術（魔導書）","堕天使":"ユダヤ教・キリスト教","世界の悪魔":"世界の伝承"}[sn]||"";
 if(k==="妖怪")return {"日本妖怪":"日本の民間伝承","中国妖怪":"中国の伝承","欧州妖精":"ヨーロッパの民間伝承","都市伝説":"現代の都市伝説","精霊":"西洋の伝承・錬金術"}[sn]||"";
 if(k==="神獣・霊獣")return sn==="西洋"?"西洋の神話・伝承":"東アジアの神話・伝承";
 if(k==="神使")return "日本の神社信仰";if(k==="花")return t.includes("仏教の花")?"仏教":t.includes("日本の花")?"日本の文化・信仰":"世界の神話・伝承";if(k==="惑星")return "天文学（太陽系）";if(k==="星座")return "西洋占星術";if(k==="パワーストーン")return "鉱物・石の文化";if(k==="宇宙的存在")return "天文学／スピリチュアル思想";if(k==="音・周波数")return t.includes("スピリチュアル")?"スピリチュアル思想（科学的な裏付けなし）":t.includes("宗教")?"物理学（音響）／宗教・文化":"物理学";if(k==="チャクラ")return "インドのヨーガ・タントラ／近代スピリチュアル思想";if(k==="気・オーラ"||k==="図形"){const v=(e.facts.find(f=>/^(伝わる文化|ゆかりの思想)$/.test(f[0]))||[])[1];return v||""}if(IKAI.includes(k))return t.find(x=>["日本・アイヌ","仏教・インド","北欧","ギリシャ・ローマ","中国","ケルト","一神教","エジプト・メソポタミア","中南米"].includes(x))||"";if(k==="神具・法具")return t.includes("法具")?"仏教（密教など）":"日本（神道）";if(k==="縁起物")return t.includes("日本の縁起物")?"日本の民間信仰":"世界の民間信仰";
 return ""};
const REL_LIMIT=6;
const relList=e=>{const g=e.rel||[];const use=g.length>1&&Array.isArray(g[0][1])&&g[0][1].length>8&&g[0][2]!=="all"?g.slice(1):g;const o=[],seen=new Set([e.id]);
 for(const [,a] of use)for(const it of a||[]){const id=it[2];if(id&&byId[id]&&!seen.has(id)){seen.add(id);o.push(it)}}
 const chip=([n,,id])=>`<a class="rl" href="#${id}">${esc(n)}</a>`;
 if(o.length<=REL_LIMIT+1)return o.map(chip).join("");
 return o.slice(0,REL_LIMIT).map(chip).join("")+`<span class="rl-more" hidden>${o.slice(REL_LIMIT).map(chip).join("")}</span><button type="button" class="rl-toggle" data-rl-more aria-expanded="false">ほか${o.length-REL_LIMIT}件を表示</button>`};
const ALIAS_LABEL_RE=/^(別名|呼び名|別の書き方|ローマでの名|アッカド語名|シュメール名|漢訳名|梵名|正式名|中国語|英語名|略称|和名)$/;
let PSHOWN=new Set(); /* 基本情報に表示した facts の値（詳細情報での重複表示を避ける） */
const profile=e=>{const src=PROF[e.id]||e.facts;const k=kd(e);PSHOWN=new Set();const pick=(re,n=2)=>{const o=[];for(const [a,v] of src)if(re.test(a)&&v&&v!=="@keys"&&!o.includes(v))o.push(v);const r=o.slice(0,n);r.forEach(v=>PSHOWN.add(v));return r.join("／")};
 const T=TABS.find(t=>t[0]!=="すべて"&&t[1](e)),S=T&&T[2].find(x=>x[1](e));const cl=T?(T[0]+(S?"／"+S[0]:"")):e.kind;
 const al=[];for(const [a,v] of src)if(ALIAS_LABEL_RE.test(a)&&v&&!al.includes(v)){al.push(v);PSHOWN.add(v)}const m=e.name.match(/（(.+?)）/);if(m&&!e.scriptType&&!["正義（概念）","ゼノン（ストア派）","空（くう）"].includes(e.name)&&!al.some(a=>a.includes(m[1])))al.unshift(m[1]);
 const symRe=k==="仏"?/^(シンボル|姿|姿・持ち物|武器|印)$/:/^(シンボル|姿|姿・持ち物|持ち物|武器|印)$/;let sym=pick(symRe);if(!sym&&SYM[e.id])sym=SYM[e.id];const ride=pick(/(乗りもの|乗り物|使い|神使|聖獣|お供)/);if(ride)sym=(sym?sym+"／":"")+"使い・乗り物："+ride;
 const chip=(a,cls)=>a.map(x=>`<a class="pk th${cls}" href="#" data-go="${esc(x)}" style="--tc:${THEME_COL[x]||"#c99a00"}">${THEME_ICON[x]?themeSvg(x,"thi"):""}<span>${esc(x)}</span></a>`).join("");
 const X=[];const add=(l,v)=>{if(v)X.push([l,esc(v)])};
 if(k==="神"){add("神格",pick(/^(神格|司るもの|役割|表すもの|守るもの|正体)$/));if(e.kind==="神"){add("御神徳",e.keys.join("、"));add("主な神社",pick(/^(主な神社|信仰の中心|主な寺社)$/,1))}else add("信仰の中心",pick(/^(信仰の中心)$/,1))}
 else if(k==="仏"){add("尊格",(c=>{const m=c.match(/仏（(.+?)）/);return m?m[1]:""})((e.facts[0]&&e.facts[0][1])||""));add("功徳",e.keys.join("、"));if(e.shingon&&e.shingon[0])add("真言",e.shingon[0][1]);add("持物",pick(/^(持ち物|持物)$/,1))}
 else if(k==="天使"){add("階級",pick(/^(階級|位置づけ)$/,1));add("役割",pick(/^役割$/,1))}
 else if(k==="悪魔"){add("位階",pick(/^(地位|位階|ソロモン72柱)$/,1));add("伝承上の能力",pick(/^(力|能力|教えたとされるもの|もたらすもの|役割)$/))}
 else if(k==="妖怪"){add("出現地域",pick(/^(伝わる地域|すみか|出没|ゆかりの地|すむ場所|出る場所|現れる日|あらわれる時)$/));add("特徴",pick(/^(特徴|ふるまい|好物・弱点|弱点)$/));add("伝承",pick(/^(有名な話|伝承|伝説|言い伝え|昔話)$/,1))}
 else if(k==="神獣・霊獣"){add("特徴",pick(/^(特徴|性格|大きさ)$/));add("伝承上の能力",pick(/^(力|角の力|役割)$/));add("伝わる地域",pick(/^伝わる地域$/,1));add("方角",pick(/^方角$/,1))}
 else if(k==="惑星"){add("天体の特徴",(()=>{const o=[];for(const [l,v] of src)if(/^(特徴|大きさ|地球からの距離|1年（公転）|主な衛星|衛星)$/.test(l)&&o.length<2){o.push(l==="特徴"?v:l+"："+v);PSHOWN.add(v)}return o.join("／")})());add("占星術上の象徴",ASTRO[e.id])}
 else if(k==="星座"){add("期間のめやす",pick(/^誕生日のめやす$/,1));add("エレメント",pick(/^エレメント$/,1));add("守護星（占星術）",pick(/^守護星（占星術）$/,1));add("学名",pick(/^学名$/,1));add("見ごろ",pick(/^見ごろ$/,1));add("主な星",pick(/^主な星$/,1))}
 else if(k==="数字"){add("数学的性質",MATH[e.id]);add("数秘術上の象徴",NUMER[e.id])}
 else if(k==="神使"){add("仕える神",pick(/^仕える神$/,1));add("主な神社",pick(/^主な神社$/,1))}
 else if(k==="花"){add("季節",pick(/^季節$/,1));add("主な花言葉（諸説あり）",pick(/^主な花言葉（諸説あり）$/,1));add("ゆかりの神話・伝承",pick(/^ゆかりの神話・伝承$/,1))}
 else if(k==="パワーストーン"){add("鉱物",pick(/^(鉱物|鉱物名|鉱物・成り立ち|主な鉱物)$/,1));add("硬度",pick(/^(硬さ|硬度)$/,1));add("誕生石",pick(/^誕生石$/,1))}
 else if(k==="音・周波数"){add("科学的な事実",pick(/^科学的な事実$/,1));add("スピリチュアルでの説",pick(/^スピリチュアルでの説$/,1))}
 else if(k==="チャクラ"){add("位置（伝統）",pick(/^位置（伝統）$/,1));add("元素（伝統）",pick(/^元素（伝統）$/,1));add("色（近代の対応）",pick(/^色（近代の対応）$/,1))}
 else if(k==="気・オーラ"){add("考え方",pick(/^考え方$/,1));add("スピリチュアルでの説",pick(/^スピリチュアルでの説$/,1))}
 else if(k==="図形"){add("形",pick(/^形$/,1));add("スピリチュアルでの説",pick(/^スピリチュアルでの説$/,1))}
 else if(k==="神具・法具"){add("ゆかりの神仏",pick(/^ゆかりの神仏$/,1));add("使われる場面",pick(/^使われる場面$/,1))}
 else if(IKAI.includes(k)){add("場所",pick(/^場所$/,1));add("治める者",pick(/^(治める者|主)$/,1))}
 else if(k==="縁起物"){add("ご利益（言い伝え）",pick(/^ご利益（言い伝え）$/,1));add("ゆかりの行事・場所",pick(/^ゆかりの行事・場所$/,1))}
 else if(k==="宇宙的存在"){add("実際の天体",pick(/^(本物の天体|実際の金星)$/,1));add("語られている説",pick(/^(説の内容|スピリチュアル)$/,1))}
 if(!X.length&&k==="悪魔")for(const label of ["名前の意味","由来","役割","特徴","登場","伝承"])add(label,pick(new RegExp("^"+label+"$"),1));
 if(e.scriptType&&e.scriptType!=="kana")add("文字名・転写",pick(/^文字名・転写$/,1));
 if(e.scriptType==="kana")add("カードの表記","読みの仮名");
 const region=entryRegion(e);
 const rows=[["名称",`<span class="nmw">${fitName(e.name,13)}</span>`],["読み方",esc(e.yomi)],["別名・異称",esc(al.join("、"))],["分類",esc(cl)],["系統・文化圏",esc(culture(e))],["国・地域",esc(region)],["属性",e.at.map(a=>`<a class="pk at" href="#" data-goa="${esc(a)}">${esc(a)}</a>`).join("")],["象徴",esc(e.shocho||"")],["概要",esc(e.short)],["シンボル・持ち物",esc(sym)],...X,
  ["テーマ",chip(e.en,"")+chip(e.sh," shd")],["関連項目",relList(e)]];
 return rows.filter(r=>r[1])};

const profileMarkup=e=>{
 const common=["分類","国・地域","系統・文化圏","別名・異称","属性","象徴","概要","シンボル・持ち物"];
 const other=["テーマ","関連項目"];
 const rows=profile(e);
 const commonRows=common.map(label=>rows.find(([key])=>key===label)).filter(Boolean);
 const otherRows=rows.filter(([key])=>other.includes(key));
 const specificRows=rows.filter(([key])=>!common.includes(key)&&!other.includes(key)&&key!=="名称"&&key!=="読み方");
 const group=(title,items,extraClass="")=>`<section class="prof-group${extraClass}"><h3>${esc(title)}</h3>${items.length?`<dl>${items.map(([key,value])=>`<dt>${esc(key)}</dt><dd>${value}</dd>`).join("")}</dl>`:"<p>表示できる固有情報はありません。</p>"}</section>`;
 return `<section class="facts prof"><h2 class="ptitle">基本情報</h2><div class="prof-groups">${group("共通プロフィール",commonRows)}${specificRows.length?group(kd(e)+"の固有プロフィール",specificRows):""}${otherRows.length?group("その他の情報",otherRows," prof-group--other"):""}</div><p class="pnote">※属性・象徴・テーマは、伝承や象徴をもとにした図鑑独自の解釈です。</p></section>`;
};

/* 詳細情報：既存データを DETAIL_SETS の項目へ振り分けて、開いた状態で表示（データのない項目は出さない） */
const detailsMarkup=e=>{const k=kd(e);const set=DETAIL_SETS[k]||DETAIL_SETS["神"];if(k==="タロットカード")return "";
 const used=new Set(set.flatMap(x=>x.slice(2)));const B={};const to=b=>used.has(b)?b:"trivia";
 const put=(b,x)=>{(B[to(b)]=B[to(b)]||[]).push(x)};
 if(e.lead)put("lead",["p",e.lead]);
 const fm=[...(DETAIL_FACT_CAT[k]||[]),...DETAIL_FACT];
 for(const [a,v] of e.facts||[]){if(a==="分類"||!v||v==="@keys"||PSHOWN.has(v))continue;const m=fm.find(([,re])=>re.test(a));put(m?m[0]:"trivia",["f",a,v])}
 for(const [h,b] of e.secs||[]){const m=DETAIL_SEC.find(([,re])=>re.test(h));put(m?m[0]:"trivia",["s",h,b])}
 if(k==="仏"&&e.shingon&&e.shingon.length)put("mantra",["h",`${e.shtitle?`<h4>${e.shtitle}</h4>`:""}<div class="mantras">${e.shingon.map(([l,t,m])=>`<div class="mantra" style="--c:${e.col}"><small>${l}</small><p class="mt">${t}</p><p class="mm">${m}</p></div>`).join("")}</div>${e.shnote?`<p class="note">${e.shnote}</p>`:""}`]);
 if(e.kyo&&e.kyo.length)put("mantra",["h",`<h4>${e.ktitle||"お経"}</h4><div class="kyo">${e.kyo.map(([a,b])=>`<div class="ky"><p class="ka">${a}</p><p class="kb">${b}</p></div>`).join("")}</div>`]);
 for(const [h,a] of e.rel||[])if(a&&a.length)put("related",["h",`<h4>${h}</h4><div class="rel">${a.map(relItem).join("")}</div>`]);
 if(e.src)put("source",["p",e.src]);
 const ex=DETAILS[e.id]||{};for(const b in ex)for(const [h,body] of ex[b])put(b,["s",h,body]);
 const body=xs=>{let o="",dl=[];const flush=()=>{if(dl.length)o+=`<dl>${dl.join("")}</dl>`;dl=[]};
  for(const x of xs){if(x[0]==="f"){dl.push(`<dt>${esc(x[1])}</dt><dd>${esc(x[2])}</dd>`);continue}flush();
   o+=x[0]==="p"?`<p>${x[1]}</p>`:x[0]==="s"?`<h4>${x[1]}</h4><div>${x[2]}</div>`:x[1]}
  flush();return o};
 /* 文字だけの短い項目（facts の行と出典）は1つの枠にまとめ、文章や関連リンクのある項目だけ個別の枠で出す */
 const box=(label,tag,inner,i)=>{const hd=`<span class="dtl-l">${esc(label)}</span>${tag?`<span class="dtl-tag">${esc(tag)}</span>`:""}`;
  /* スマートフォン版は長い項目を折りたたむ（最初の項目だけ開いておく） */
  return isSP()?`<details class="dtl-item dtl-fold"${i?"":" open"}><summary class="dtl-head">${hd}</summary><div class="dtl-body">${inner}</div></details>`:`<div class="dtl-item"><h3 class="dtl-head">${hd}</h3><div class="dtl-body">${inner}</div></div>`};
 const big=[],small=[];
 for(const [label,tag,...bs] of set){const xs=bs.flatMap(b=>B[b]||[]);if(!xs.length)continue;
  const short=bs.includes("source")||xs.every(x=>x[0]==="f");(short?small:big).push([label,tag,xs])}
 const items=big.map(([label,tag,xs],i)=>box(label,tag,body(xs),i)).join("")+(small.length?`<div class="dtl-item dtl-sum">${small.map(([label,tag,xs])=>`<div class="dtl-sub"><h4 class="dtl-subh"><span>${esc(label)}</span>${tag?`<span class="dtl-tag">${esc(tag)}</span>`:""}</h4>${body(xs)}</div>`).join("")}</div>`:"");
 return items?`<section class="dtl"><h2 class="ptitle">詳細情報</h2><div class="dtl-list">${items}</div><p class="pnote">※区分のタグは、宗教・神話・伝承・科学・占い・スピリチュアルなど情報の性質を示します。</p></section>`:""};

const realPrompt=e=>{const strip=x=>String(x).replace(/<[^>]+>/g,"");
 const subj=String(e.prompt||"").replace(/--ar\s*\S+/g,"").replace(/original design not based on[^.]*?game/gi,"").split("\n").filter(l=>!/^\s*(background|deep|palette|style|composition)/i.test(l)).join(", ").split(/[,.]\s*/).map(x=>x.trim()).filter(x=>x&&!/painting|style|illustration|engraving|carving|photograph|woodblock|gold leaf|pigment|sacred and dignified|solemn|respectful|reverent|rich colors|eerie|gory|luminous|no text|no seals|chiaroscuro|nihonga|ukiyo|gongbi|ink wash|ink and|relief|tomb|knotwork|storybook|atlas|velvet|studio light|aged washi|^text$|^sacred and serene$|no modern elements/i.test(x)).join(", ");
 const k=e.kind,buddha=k==="仏",scary=k==="悪魔"||k==="妖怪";
 return ["添付画像と同じ画風で描いてください。",`【描くもの】${e.name}　読み：${e.yomi}`,`【説明】${strip(e.short)}`,subj?`【特徴の参考】${subj}`:"",subj?"・【特徴の参考】の背景・乗りもの・まわりの物は描かず、この存在だけを描く":"",
 "・写実的で繊細なイラスト調、金箔のような光、やわらかな水彩の質感",
 "・ポーズは【特徴の参考】どおり（座った姿・立ち姿などはそのまま）、キャラクター1体のみ",
 "・構図は頭から足あたりまで",
 buddha?"・仏さまらしく半眼（目を半分閉じた）おだやかな表情、伝統的な仏像の装い・持ち物":"・その存在に合った年齢・性別・装いの見た目、落ち着いた表情",
 scary?"・神秘的で迫力はあるが、こわすぎない（血やグロテスクな表現なし）":"",
 "・背景なし（透過PNG）、縦長3:4、文字なし",
 "・特定の作品やキャラクターに似せない、実在の人物に似せない"].filter(Boolean).join("\n")};

const relItem=([n,s,id])=>id&&byId[id]?`<a href="#${id}">${esc(n)} →<small>${esc(s)}</small></a>`:`<span>${esc(n)}<small>${esc(s)}</small></span>`;
/* 詳細ページ上部のタイトル：カテゴリ名の行、印（図形はシンボル）。図鑑番号は表示しない */
const heroKicker=e=>`<p class="kicker"><span class="ks">${esc(isMandala(e)?"曼荼羅":e.kind)}</span></p>`;
const heroStamp=e=>letterArt(e)|| (Object.hasOwn(symArt,e.id)?`<svg viewBox="30 24 160 160" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symArt[e.id]()}</svg>`:esc(e.ch));
const motifMask=k=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 28 28" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${cardDesign.glyph(k)}"/></svg>`)}")`;
const hexMix=(c1,c2,t)=>{const h=c=>{c=String(c||"#c9a24a").replace("#","");if(c.length===3)c=[...c].map(x=>x+x).join("");return [0,2,4].map(i=>parseInt(c.slice(i,i+2),16)||0)};const A=h(c1),B=h(c2);return "#"+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,"0")).join("")};
const heroScene=e=>kd(e)==="縁起物"?"":letterGlyph(e)?letterScene(e):typeof SC[e.id]==="function"?SC[e.id]():kz(e.id,"#100e12","#302533","#e7cb91",esc(e.ch||e.name[0]));
/* 詳細ページでは登録画像（ちび・リアル）を表示せず、仮イラストを出す（大日如来は専用の絵のまま） */
/* 参考画像（API で見つけた写真・美術品。手作りの画像ではないので、出典とライセンスを必ず添える） */
const refImgMarkup=e=>{const r=e.refimg;if(!r||!r.file)return"";const src=(typeof IMGS!=="undefined"&&IMGS[r.file])||r.file;const lic=r.license_url?`<a href="${esc(r.license_url)}" target="_blank" rel="noopener">${esc(r.license)}</a>`:esc(r.license||"");
 return`<section class="refimg"><h2>参考画像</h2><figure><img src="${src}" alt="${esc(e.name)}の参考画像" loading="lazy" decoding="async"><figcaption>${r.author?`${esc(r.author)} / `:""}${lic} / <a href="${esc(r.page_url)}" target="_blank" rel="noopener">${esc(r.source||"出典")}</a>${/BY/.test(r.license||"")?"（縮小して掲載）":""}</figcaption></figure></section>`};
const HERO_IMAGE_IDS=new Set(["dainichi"]);
/* 存在からのメッセージ（エネルギーの上）。データの msg（段落の配列）がある項目だけ表示。msgnote は元にした伝承（「元にした伝承：…」の形で書く） */
const msgMarkup=e=>Array.isArray(e.msg)&&e.msg.length?`<section class="emsg"><blockquote>${e.msg.map((t,i)=>`<p${i>1?' class="more"':""}>${esc(t)}</p>`).join("")}</blockquote>${e.msg.length>2?`<button type="button" class="emsg-more" aria-expanded="false">続きを読む</button>`:""}${e.msgnote?`<details class="emsg-src"><summary>${esc((e.msgnote.match(/^元にした(伝承|教え)/)||["元にした伝承"])[0])}</summary><p class="note">${esc(e.msgnote.replace(/^元にした(伝承|教え)：/,""))}</p></details>`:""}</section>`:"";
const page=e=>{if(!HERO_IMAGE_IDS.has(e.id)&&(e.img||e.real||e.realbg))e={...e,img:null,real:null,realbg:null};
 const hk=kd(e), hth=cardDesign.theme(hk);
 document.body.dataset.cat=CAT[hk]||"all";
 document.body.dataset.motif=hth[2];
 document.body.style.setProperty("--motif",motifMask(hk));
 seed=11;
 const art=cardArt(e);
 const scene=heroScene(e);
 const customScene=!!scene;
 const sceneCanvas=customScene ? (scene.match(/<rect\b[^>]*>/g)||[]).find(rect=>
  /\bwidth="1200"/.test(rect)&&/\bheight="560"/.test(rect)&&!/\bopacity=/.test(rect)) : undefined;
 let sceneFill=sceneCanvas?.match(/\bfill="([^"]+)"/)?.[1]||"#181510";
 let sceneDefs="";
 if(/^url\(/.test(sceneFill)){const gid=sceneFill.match(/#([^)"']+)/)?.[1],gm=gid&&scene.match(new RegExp(`<(linear|radial)Gradient[^>]*id="${gid}"[^>]*>([\\s\\S]*?)</\\1Gradient>`)),st=gm?[...gm[2].matchAll(/stop-color="([^"]+)"/g)].map(m=>m[1]):[];
  if(gm&&gm[1]==="linear"&&st.length>1){sceneDefs=`<defs><linearGradient id="esg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${st[0]}"/><stop offset="1" stop-color="${st[st.length-1]}"/></linearGradient></defs>`;sceneFill="url(#esg)"}
  else sceneFill=st.length?st[st.length-1]:"#181510"}
 $("app").innerHTML=`<header class="entry-heading${customScene?" has-scene":""}${NAME_AFF_BY_ID[e.id]?" has-aff":""}${art?" has-art":""}" data-entry="${esc(e.id)}" style="--tone:${categoryColor(e)}">
 ${customScene?`<svg class="entry-scene" aria-hidden="true">${sceneDefs}<rect width="100%" height="100%" fill="${esc(sceneFill)}"/><svg class="entry-scene-art" x="${art?"14%":"30%"}" width="${art?"62%":"70%"}" height="100%" overflow="visible" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet"><defs><radialGradient id="entrySceneFadeG" cx="50%" cy="50%" r="50%"><stop offset="0.62" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="entrySceneFade" maskUnits="userSpaceOnUse" x="-60" y="-40" width="1320" height="640"><rect x="-60" y="-40" width="1320" height="640" fill="url(#entrySceneFadeG)"/></mask></defs><g mask="url(#entrySceneFade)">${scene}</g></svg></svg>`:""}
 ${catalogSymbol(e)}
 <div class="entry-heading-copy">${heroKicker(e)}<h1>${esc(e.name)}</h1><p>${esc(e.yomi)}</p>
 <div class="tags">${e.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div></div>
 ${art?`<div class="name-aff art"><img src="${art.l}" alt="${esc(e.name)}の絵" width="720" height="960" decoding="async" fetchpriority="high"><i></i></div>`:nameAffMarkup(e)}${vdFavButton(e)}</header>
<main class="band"><div class="wrap">
<div>
${refImgMarkup(e)}
${SHOWMORE?mzHTML(e):""}
${msgMarkup(e)}
<section><h2>エネルギー</h2><p class="hook">${e.hook}</p>
<div class="gcards">${e.cards.map(([i,t,s,c])=>`<div style="--c:${c}"><i>${i}</i><b>${t}</b><span>${s}</span></div>`).join("")}</div>
<p class="note">${e.gnote}</p></section>
${adMarkup("band")}
${profileMarkup(e)}
${detailsMarkup(e)}
${adMarkup("native")}
${SHOWMORE&&e.shingon?`<section><h2>${e.shtitle||"真言"}</h2><p class="hook">${e.shhook||"真言は「仏さまの真実の言葉」。<strong>「オン」</strong>で呼びかけ、<strong>「ソワカ」</strong>（成就しますように）で結ぶものが多いので、覚えやすいですよ。"}</p><div class="mantras">${e.shingon.map(([l,t,m])=>`<div class="mantra" style="--c:${e.col}"><small>${l}</small><p class="mt">${t}</p><p class="mm">${m}</p></div>`).join("")}</div>${e.shnote?`<p class="note">${e.shnote}</p>`:""}</section>`:""}
${SHOWMORE?`<p class="lead">${e.lead}</p>`:""}
${SHOWMORE&&e.kyo?`<section class="kyo"><h2>${e.ktitle}</h2>${e.kyo.map(([a,b])=>`<div class="ky"><p class="ka">${a}</p><p class="kb">${b}</p></div>`).join("")}</section>`:""}
${SHOWMORE?e.secs.map(([h,b])=>`<section><h2>${h}</h2><div>${b}</div></section>`).join(""):""}
${SHOWMORE?`<section><h2>つながり</h2>${e.rel.map(([h,a])=>`<h3 class="sub2">${h}</h3><div class="rel">${a.map(relItem).join("")}</div>`).join("")}</section>
<section><h2>出典</h2><p style="font-size:15px">${e.src}</p></section>`:""}
</div></div></main>
${amzMarkup(e)}
<section class="dev band" style="margin:0"><div class="wrap"><div class="box"><h3><span>画像生成プロンプト</span><button id="copy">コピー</button></h3><pre id="prompt"></pre></div></div></section>`;
 document.querySelector(".facts.prof").addEventListener("click",ev=>{const mb=ev.target.closest("[data-rl-more]");if(mb){const m=mb.previousElementSibling;m.hidden=!m.hidden;mb.setAttribute("aria-expanded",String(!m.hidden));mb.textContent=m.hidden?`ほか${m.children.length}件を表示`:"閉じる";return}const aa=ev.target.closest("a[data-goa]");if(aa){ev.preventDefault();setA([aa.dataset.goa]);setG([]);grp="すべて";tab="すべて";sub="";q="";save();location.hash="";setTimeout(()=>{const t=document.querySelector(".tabbar");t&&t.scrollIntoView()},60);return}
 const a=ev.target.closest("a[data-go]");if(!a)return;ev.preventDefault();setA([]);setG([a.dataset.go]);grp="すべて";tab="すべて";sub="";q="";save();location.hash="";setTimeout(()=>{const t=document.querySelector(".tabbar");t&&t.scrollIntoView()},60)});
 {const mb=document.querySelector(".emsg-more");mb&&mb.addEventListener("click",()=>{const o=mb.closest(".emsg").classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"閉じる":"続きを読む"})}
 try{adBind()}catch(_){}
 $("prompt").textContent=e.prompt;
 if(SHOWMORE)try{mzBind(e)}catch(_){}
 $("copy").addEventListener("click",()=>{const b=$("copy");navigator.clipboard.writeText(e.prompt).then(()=>{b.textContent="コピーしました";setTimeout(()=>b.textContent="コピー",1500)}).catch(()=>{b.textContent="コピーできません"})});};

const placeTitle=()=>{
 const title=document.querySelector(".entry-heading h1");
 if(!title)return;
 title.style.fontSize="";
 title.style.whiteSpace="nowrap";
 const width=title.scrollWidth;
 if(width>title.clientWidth){
  const size=Math.floor(parseFloat(getComputedStyle(title).fontSize)*title.clientWidth/width);
  title.style.fontSize=`${Math.max(size,16)}px`;
 }
 title.style.whiteSpace="";
};
window.addEventListener("resize",placeTitle);
window.addEventListener("resize",()=>{clearTimeout(window._rz);window._rz=setTimeout(()=>{if(!location.hash.slice(1)&&tab==="すべて")paintTop()},200)});
const TH={"すべて":["#f0b43c",""],
"神":["#f0b43c","日本神話から、ギリシャ・北欧・エジプト・ケルト・<br>インド・メソポタミアまで。世界の神々。"],
"仏":["#e8a84a","如来・菩薩・明王・天部の仏さまたち。<br>七福神の仏さまもここにいます。"],
"天使":["#cfe0ff","大天使から天使の九階級まで。<br>光の翼をもつ神の使いたち。"],
"悪魔":["#c0304a","七つの大罪、ソロモン72柱、堕天使。<br>悪魔が象徴するものを知る図鑑です。"],
"宇宙的存在":["#8a7aff","シリウス、プレアデス、オリオン…。<br>星から来たと語られる存在たち。"],
"妖怪":["#e07a3a","河童、天狗、九尾の狐から一反木綿まで。<br>日本各地に伝わる妖怪たち。"],
"神獣・霊獣":["#3fbe8a","龍、鳳凰、四神、ユニコーン。<br>東西の聖なる獣たち。"],
"パワーストーン":["#c88aff","水晶、アメジスト、ヒスイ…。<br>石に込められてきた意味を知る。"],
"惑星":["#5a8aff","太陽から冥王星まで。<br>星の科学と、神話の名前の由来。"],
"星座":["#8a9aff","十二星座と、そのほかの88星座。<br>星座の神話と、占星術での意味。"],
"数字":["#ff8a3a","1から9、13、108、666。<br>数字にまつわる縁起と意味。"],
"音・周波数":["#5ac8cc","音叉、倍音、鐘、シューマン共振。<br>音と周波数の科学と、語られている説。"],
"元素":["#7ab0f0","水素からオガネソンまで118の元素。<br>名前の由来と、神話・錬金術とのつながり。"],
"気・オーラ":["#5ac8a0","気、プラーナ、マナ、オーラ。<br>世界の文化で語られてきた、見えない力。"],
"曼荼羅":["#d8b070","両界曼荼羅、別尊曼荼羅、浄土曼荼羅。<br>仏の世界を図にあらわした、祈りの絵。"],
"図形":["#b090f0","フラワーオブライフ、五芒星、生命の樹。<br>形にこめられてきた意味と、形のしくみ。"],
"神具・法具":["#e0b860","八咫鏡、勾玉、金剛杵、錫杖。<br>神と仏の祭りに使われてきた道具。"],
"天界・神域":["#e8d28a","高天原、アースガルズ、オリュンポス。<br>神々や超越者が治め、住む聖域。"],"浄土・仏国土":["#f0b8d0","極楽浄土、東方浄瑠璃世界、兜率天。<br>仏や菩薩が教え導く、清らかな世界。"],"冥界・死後世界":["#9a9ad0","黄泉の国、ハデスの冥界、ドゥアト。<br>死者の魂が赴く、世界の裏側。"],"地獄・刑罰世界":["#e07a68","八大地獄、ナラカ、ゲヘナ。<br>罪が裁かれ、罰を受けるとされる場。"],"理想郷・楽園":["#98d8a8","常世の国、ティル・ナ・ノーグ、蓬莱。<br>苦しみも老いもない、あこがれの国。"],"魔境・精霊界":["#88c0b8","根の国、ヨトゥンヘイム、隠れ里。<br>精霊・巨人・妖怪など、人ならぬ者の世界。"],"狭間・境界領域":["#c0b0e0","三途の川、黄泉比良坂、煉獄。<br>この世とあの世の境目。"],"宇宙・世界構造":["#90b0f0","須弥山世界、九つの世界、六道。<br>いくつもの世界を含む、世界のしくみ。"],"縁起物":["#f08a6a","招き猫、だるま、熊手、四つ葉のクローバー。<br>福を招くと言い伝えられてきたもの。"],
"チャクラ":["#e07ab8","ムーラダーラからサハスラーラまで。<br>ヨーガの伝統と、近代に加わった考え。"]};
const paintTop=()=>{if($("mountains"))return;const sh=$("show");const T=TABS.find(t=>t[0]===tab)||TABS[0],S=T[2].find(x=>x[0]===sub);
 const list=E.filter(e=>T[1](e)&&(!S||S[1](e))&&gmatch(e));const th=TH[tab]||TH["すべて"];
 const hero=document.querySelector(".thero");hero.hidden=!(grp==="すべて"&&tab==="すべて");hero.style.setProperty("--tc",th[0]);const tb=document.querySelector(".tabbar");tb&&tb.style.setProperty("--tc",th[0]);
 $("kick").innerHTML=tab==="すべて"?"":`<span style="--c:${th[0]}">${esc(tab)}${S?" ／ "+esc(sub):""}${S&&sub2?" ／ "+esc(sub2):""}</span><b>${selected().length}</b> 項目`;
 $("tsub").innerHTML=th[1];
 document.querySelectorAll(".tchips button").forEach(b=>b.classList.toggle("on",b.dataset.jt===tab));
 if(!sh)return;
 /* スマートフォン版はTOPの大きな絵を出さないので、絵も読み込まない */
 if(isSP()){clearInterval(window._rot);window._il=[];sh.innerHTML="";return}
 let il=list.filter(e=>e.img);if(tab==="すべて"&&!good&&byId.amaterasu&&byId.amaterasu.img)il=[byId.amaterasu,...il.filter(e=>e.id!=="amaterasu")];
 const n=new Date().getDate(),pick=a=>a.map((e,i)=>[e,(i*7+n)%97]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
 const others=pick(list.filter(e=>!e.img));
 const rays=`<svg class="rays" viewBox="-100 -100 200 200" aria-hidden="true">${Array.from({length:24},(_,i)=>`<path d="M0 0 L${(Math.cos(i*Math.PI/12-.06)*140).toFixed(1)} ${(Math.sin(i*Math.PI/12-.06)*140).toFixed(1)} L${(Math.cos(i*Math.PI/12+.06)*140).toFixed(1)} ${(Math.sin(i*Math.PI/12+.06)*140).toFixed(1)}Z" fill="currentColor" opacity=".35"/>`).join("")}</svg>`;
 if((tab==="すべて"||good)&&il.length>3){const W=sh.clientWidth||560,H=sh.clientHeight||400,N=il.length;let best=null;
  for(let R=1;R<=4;R++){const per=Math.ceil(N/R);let hp=Math.min(H/(1+(R-1)*.6),(W/per)*1.55/.75);if(hp>H*1.0)hp=H;const sc=hp*(per>1?1:1);if(!best||sc>best.hp)best={R,per,hp}}
  const {R,per,hp}=best;let h=rays,k=0;const rows=[];for(let r=0;r<R;r++)rows.push(il.slice(r*per,(r+1)*per));
  rows.reverse().forEach((row,ri)=>{const back=R-1-ri;row.forEach((e,i)=>{const n=row.length,x=back%2?(i+1)/(n+1)*100:(i+.5)/n*100,b=back*hp*.6;
   h+=`<a class="ch grp" href="#${e.id}" style="--x:${x.toFixed(2)}%;--b:${b.toFixed(0)}px;--h:${hp.toFixed(0)}px;--z:${10-back}" aria-label="${esc(e.name)}" title="${esc(e.name)}"><img src="${U(e.img.replace(".webp","_l.webp"))}" alt="${esc(e.name)}のイラスト" loading="lazy" decoding="async" fetchpriority="low"></a>`})});
  sh.classList.add("swap");setTimeout(()=>{sh.innerHTML=h;sh.classList.remove("swap")},sh.innerHTML?180:0);window._il=[];rot();return}
 const P=[[50,0,92,5],[20,6,70,4],[80,6,70,4]];const ch=il.slice(0,3);let h=rays;
 if(ch.length===1)P[0]=[50,0,92,5];
 const ord=ch.length===2?[[34,2,86,5],[70,4,80,4]]:P;
 h+=ch.map((e,i)=>`<a class="ch" href="#${e.id}" style="--x:${ord[i][0]}%;--b:${ord[i][1]}%;--h:${ord[i][2]}%;--z:${ord[i][3]}" aria-label="${esc(e.name)}"><img src="${U(e.img.replace(".webp","_l.webp"))}" alt="${esc(e.name)}のイラスト" loading="lazy" decoding="async" fetchpriority="low"></a>`).join("");
 if(ch.length<3){const B=ch.length===0?[[50,46,150,-4],[22,26,104,-8],[78,24,110,6],[26,72,92,5],[74,74,96,-6]]:ch.length===1?[[14,30,96,-8],[86,30,100,6]]:[[88,22,90,6]];
  h+=others.slice(0,B.length).map((e,i)=>`<a class="stamp big" href="#${e.id}" style="--c:${e.col};--x:${B[i][0]}%;--y:${B[i][1]}%;--s:${B[i][2]}px;--r:${B[i][3]}deg" aria-label="${esc(e.name)}"><span>${e.ch}</span><small>${esc(e.name.replace(/（.*/,""))}</small></a>`).join("")}
 else{const st=others.slice(0,2),SP=[[2,2,-8],[90,0,6]];h+=st.map((e,i)=>`<a class="stamp" href="#${e.id}" style="--c:${e.col};--x:${SP[i][0]}%;--y:${SP[i][1]}%;--r:${SP[i][2]}deg" aria-label="${esc(e.name)}">${e.ch}</a>`).join("")}
 sh.classList.add("swap");setTimeout(()=>{sh.innerHTML=h;sh.classList.remove("swap")},sh.innerHTML?180:0);
 window._il=il;rot()};
const rot=()=>{clearInterval(window._rot);const L=window._il||[];if(L.length<=3)return;let i=0;
 window._rot=setInterval(()=>{const a=[...document.querySelectorAll(".show a.ch")];if(!a.length){clearInterval(window._rot);return}i=(i+1)%L.length;
  a.forEach(x=>x.classList.add("fade"));setTimeout(()=>{a.forEach((x,j)=>{const e=L[(i+j)%L.length];x.href="#"+e.id;x.setAttribute("aria-label",e.name);const im=x.querySelector("img");im.src=U(e.img.replace(".webp","_l.webp"));im.alt=e.name+"のイラスト"});requestAnimationFrame(()=>a.forEach(x=>x.classList.remove("fade")))},650)},5000)};
/* ---------- router ---------- */
/* ---------- データベース（#data）：全登録データの一覧・検索・絞り込み・並べ替え・CSV出力 ----------
 一覧の項目は起動時のデータ（E・占い専用データ）から作り、出典と登録日は data/db.json を開いたときに読む。
 No. は一覧の既定の並び（トップの「すべて」と同じ順）で振る1からの連番。id・図鑑番号は表示しない。
 分からない項目は「未確認」と表示する（推測で埋めない）。 */
const DB_NA="未確認";
const DB_COLS=[["no","No."],["name","名前"],["alias","別名"],["grp","カテゴリ"],["kind","中分類"],["sub","小分類"],["region","国・地域"],["src","出典・根拠"],["sho","象徴"],["sym","シンボル"],["date","登録日"]];
/* 象徴は shocho、シンボルは詳細ページの「シンボル・持ち物」と同じ選び方（基本情報のシンボル・姿・持ち物など → sym、使い・乗り物を添える）。
 タロットは絵柄（motif）をシンボル、大アルカナのテーマ（theme）を象徴とする */
const dbSym=(e,s)=>{const re=kd(e)==="仏"?/^(シンボル|姿|姿・持ち物|武器|印)$/:/^(シンボル|姿|姿・持ち物|持ち物|武器|印)$/;
 const pick=r=>{const o=[];for(const [a,v] of e.facts||[])if(r.test(a)&&v&&v!=="@keys"&&!o.includes(v))o.push(v);return o.slice(0,2).join("／")};
 let y=pick(re)||s;const ride=pick(/(乗りもの|乗り物|使い|神使|聖獣|お供)/);if(ride)y=(y?y+"／":"")+"使い・乗り物："+ride;return y};
/* 国・地域：基本情報の「地域」「伝わる地域」「原産」「主な産地」→ 地域名そのものの小分類（日本神話・中国妖怪など）の順に使う */
const formatRegion=value=>{
 const v=String(value||"").trim().replace(/^日本[／/]\s*/,"日本/");
 if(/^日本\//.test(v))return v;
 const local=v.replace(/^日本[・、：: ]*/,"");
 return /^(北海道|東京都|大阪府|京都府|[一-龥々ヶ]{2,3}県)/.test(local)?"日本/"+local:v;
};
const DB_REGION_FACTS=["所在地","出現地域","地域","伝わる地域","原産","主な産地","ゆかりの地"];
const entryRegion=e=>{
 const F=new Map(e.facts||[]);
 const values=DB_REGION_FACTS.map(k=>F.get(k)).filter(Boolean).map(formatRegion);
 return values.find(v=>v.startsWith("日本/"))||values[0]||"";
};
const DB_REGION_SUB={"神":{"日本神話":"日本","ギリシャ神話":"ギリシャ","北欧神話":"北欧","エジプト神話":"エジプト","ケルト神話":"ケルト","インド神話":"インド","メソポタミア神話":"メソポタミア","中国神話":"中国","朝鮮・チベット":"朝鮮・チベット","アイヌ":"日本（アイヌ）","東南アジア":"東南アジア","オセアニア":"オセアニア","南北アメリカ":"南北アメリカ","アフリカ":"アフリカ","中東・西アジア":"中東・西アジア","ヨーロッパ各地":"ヨーロッパ"},
 "妖怪":{"日本妖怪":"日本","中国妖怪":"中国","欧州妖精":"ヨーロッパ"},"神獣・霊獣":{"東洋":"東洋","西洋":"西洋"},"花":{"日本の花":"日本"},"神具・法具":{"神道の神具":"日本"},"縁起物":{"日本の縁起物":"日本"}};
let DB_META=null,DB_ROWS=null;
const dbState={q:"",grp:"",kind:"",sub:"",region:"",date:"",k:"no",dir:1,y:0};
const dbLoad=()=>DB_META?Promise.resolve(DB_META):dataFetch("data/db.json").then(d=>DB_META=d);
/* 別名：詳細ページの「別名・異称」と同じ項目（facts の別名・呼び名・英語名など）と、名前の（　）内の別名を「、」でつなぐ。ないものは空欄（「未確認」ではない） */
const dbAlias=e=>{const al=[];for(const [a,v] of e.facts||[])if(ALIAS_LABEL_RE.test(a)&&v&&typeof v==="string"&&!al.includes(v))al.push(v);
 const m=e.name.match(/（(.+?)）/);if(m&&!e.scriptType&&!["正義（概念）","ゼノン（ストア派）","空（くう）"].includes(e.name)&&!al.some(a=>a.includes(m[1])))al.unshift(m[1]);return al.join("、")};
const dbRowsBuild=()=>{const M=DB_META||{s:{},r:{},f:{}};
 return allEntries().map((e,i)=>{let grp,kind,sub,region="",src="",date="",sho="",sym="";
  if(e.fortune){grp=e.fortune.src.group;kind=e.fortune.src.cat;sub=e.fsub||"";date=(M.f||{})[e.fsub]||"";sho=e.fortune.item.theme||"";sym=e.fortune.item.motif||""}
  else{kind=isMandala(e)?"曼荼羅":kd(e);grp=grpOf(kind);const T=TABS.find(t=>t[0]===kind),S=T&&T[2].find(x=>x[1](e));sub=S?S[0]:"";
   region=entryRegion(e)||((DB_REGION_SUB[kind]||{})[sub])||"";
   src=M.s[e.id]||"";date=M.r[e.id]||"";sho=(M.y||{})[e.id]||"";sym=dbSym(e,(M.m||{})[e.id]||"")}
  const alias=e.fortune?"":dbAlias(e);
  const r={e,no:i+1,name:e.name,alias,yomi:e.yomi||"",grp:grp||DB_NA,kind:kind||DB_NA,sub:sub||DB_NA,region:region||DB_NA,src:src.replace(/<[^>]*>/g,"").trim()||DB_NA,sho:sho||DB_NA,sym:sym||DB_NA,date:date||DB_NA};
  r.text=[r.name,r.yomi,r.alias,r.grp,r.kind,r.sub,r.region,r.src,r.sho,r.sym,r.date].join(" ").toLowerCase();return r})};
/* 並べ替え：「未確認」は昇順・降順とも末尾。同じ値どうしは No. 順 */
const dbCmp=(k,a,b,d)=>{if(k==="no")return (a.no-b.no)*d;const x=a[k],y=b[k];if(x===y)return a.no-b.no;if(x===DB_NA||x==="")return 1;if(y===DB_NA||y==="")return -1;
 const c=k==="name"?(a.yomi||a.name).localeCompare(b.yomi||b.name,"ja"):k==="date"?(x<y?-1:1):x.localeCompare(y,"ja");return (c||a.no-b.no)*d};
const dbView=()=>{const S=dbState,W=S.q.trim().toLowerCase().split(/[\s　]+/).filter(Boolean);
 return DB_ROWS.filter(r=>(!S.grp||r.grp===S.grp)&&(!S.kind||r.kind===S.kind)&&(!S.sub||r.sub===S.sub)&&(!S.region||r.region===S.region)&&(!S.date||r.date===S.date)&&W.every(w=>r.text.includes(w)))
  .sort((a,b)=>dbCmp(S.k,a,b,S.dir))};
const dbOpts=(vals,cur,all)=>`<option value="">${all}</option>`+vals.map(v=>`<option value="${esc(v)}"${v===cur?" selected":""}>${esc(v)}</option>`).join("");
const dbUniq=(L,k)=>[...new Set(L.map(r=>r[k]))];
const naLast=f=>(a,b)=>(a===DB_NA)-(b===DB_NA)||f(a,b);
const dbFilters=()=>{const S=dbState,R=DB_ROWS,inG=R.filter(r=>!S.grp||r.grp===S.grp),inK=inG.filter(r=>!S.kind||r.kind===S.kind);
 $("dbg").innerHTML=dbOpts(dbUniq(R,"grp"),S.grp,"カテゴリ：すべて");
 $("dbk").innerHTML=dbOpts(dbUniq(inG,"kind"),S.kind,"中分類：すべて");
 $("dbs").innerHTML=dbOpts(dbUniq(inK,"sub").sort(naLast(()=>0)),S.sub,"小分類：すべて");
 const cnt=new Map();for(const r of inK)cnt.set(r.region,(cnt.get(r.region)||0)+1);
 $("dbr").innerHTML=dbOpts([...cnt.keys()].sort(naLast((a,b)=>cnt.get(b)-cnt.get(a)||a.localeCompare(b,"ja"))),S.region,"国・地域：すべて");
 $("dbd").innerHTML=dbOpts(dbUniq(R,"date").sort(naLast((a,b)=>a<b?1:-1)),S.date,"登録日：すべて");
 $("dbo").value=S.k+":"+S.dir};
const dbRender=()=>{const L=dbView(),S=dbState,na=v=>v===DB_NA?" na":"";window._dbList=L;
 $("dbcount").textContent=`${L.length.toLocaleString()}件${L.length<DB_ROWS.length?`（全${DB_ROWS.length.toLocaleString()}件中）`:""}`;
 document.querySelectorAll(".db-table th").forEach(th=>th.setAttribute("aria-sort",th.dataset.k===S.k?(S.dir>0?"ascending":"descending"):"none"));
 $("dbbody").innerHTML=L.length?L.map(r=>`<tr><td class="db-no">${r.no}</td><td class="db-name"><a href="#${esc(r.e.id)}">${esc(r.name)}</a></td><td class="db-alias">${esc(r.alias)}</td><td class="db-c db-grp">${esc(r.grp)}</td><td class="db-c db-kind">${esc(r.kind)}</td><td class="db-c db-sub${na(r.sub)}">${esc(r.sub)}</td><td class="db-region${na(r.region)}">${esc(r.region)}</td><td class="db-src${na(r.src)}">${esc(r.src)}</td><td class="db-sho${na(r.sho)}">${esc(r.sho)}</td><td class="db-sym${na(r.sym)}">${esc(r.sym)}</td><td class="db-date${na(r.date)}">${esc(r.date)}</td></tr>`).join(""):`<tr class="db-empty"><td colspan="${DB_COLS.length}">条件に合うデータがありません。</td></tr>`};
const dbTable=sep=>{const q=v=>sep===","?`"${String(v).replace(/"/g,'""')}"`:String(v).replace(/[\t\r\n]+/g," ");
 return [DB_COLS.map(c=>q(c[1])),...(window._dbList||[]).map(r=>DB_COLS.map(c=>q(r[c[0]])))].map(l=>l.join(sep)).join("\r\n")};
const dataPage=()=>{const S=dbState;
 $("app").innerHTML=`<main class="wrap dpage db"><h1>データベース</h1><p class="db-lead" id="dblead">読み込み中…</p>
 <div class="db-tools"><input id="dbq" type="search" placeholder="名前・読み・別名・分類・地域・出典・象徴・シンボルで検索" aria-label="データベースを検索" value="${esc(S.q)}" autocomplete="off">
 <div class="db-sel"><select id="dbg" aria-label="カテゴリ"></select><select id="dbk" aria-label="中分類"></select><select id="dbs" aria-label="小分類"></select><select id="dbr" aria-label="国・地域"></select><select id="dbd" aria-label="登録日"></select>
 <select id="dbo" aria-label="並べ替え">${DB_COLS.map(([k,n])=>`<option value="${k}:1">並べ替え：${n}${k==="no"?"順":k==="date"?"（古い順）":"（昇順）"}</option><option value="${k}:-1">並べ替え：${n}${k==="no"?"（逆順）":k==="date"?"（新しい順）":"（降順）"}</option>`).join("")}</select></div>
 <div class="db-act"><span id="dbcount" aria-live="polite"></span><button type="button" id="dbclear">条件をクリア</button><button type="button" id="dbcopy">コピー</button><button type="button" id="dbcsv">CSV出力</button><span id="dmsg" aria-live="polite"></span></div></div>
 <table class="db-table"><thead><tr>${DB_COLS.map(([k,n])=>`<th data-k="${k}" class="db-h-${k}" scope="col"><button type="button">${n}</button></th>`).join("")}</tr></thead><tbody id="dbbody"></tbody></table></main>`;
 {const nv=document.querySelector("nav");nv&&document.querySelector(".db").style.setProperty("--db-top",(getComputedStyle(nv).position==="sticky"?nv.offsetHeight:0)+"px")}
 const fe=fortuneEntries(),fb=FORTUNE_SOURCES.map(src=>`${src.cat}${fe.filter(e=>e.fortune.src===src).length}件`).join("・");
 const start=failed=>{if(!$("dbbody"))return;DB_ROWS=DB_ROWS||dbRowsBuild();
  $("dblead").textContent=`登録データ全${DB_ROWS.length.toLocaleString()}件（図鑑${E.length.toLocaleString()}件${fb?"＋"+fb:""}）の一覧です。名前を押すと詳細プロフィールを開きます。`+(failed?"出典・登録日を読み込めなかったため「未確認」と表示しています。":"");
  dbFilters();dbRender()};
 let tm=0;
 $("dbq").addEventListener("input",ev=>{S.q=ev.target.value;clearTimeout(tm);tm=setTimeout(dbRender,150)});
 const sel={dbg:"grp",dbk:"kind",dbs:"sub",dbr:"region",dbd:"date"};
 document.querySelector(".db-sel").addEventListener("change",ev=>{const id=ev.target.id;
  if(id==="dbo"){const [k,d]=ev.target.value.split(":");S.k=k;S.dir=+d}
  else if(sel[id]){S[sel[id]]=ev.target.value;if(id==="dbg"){S.kind="";S.sub="";S.region=""}if(id==="dbk"){S.sub="";S.region=""}if(id==="dbs")S.region=""}
  dbFilters();dbRender()});
 document.querySelector(".db-table thead").addEventListener("click",ev=>{const th=ev.target.closest("th");if(!th)return;const k=th.dataset.k;
  if(S.k===k)S.dir=-S.dir;else{S.k=k;S.dir=k==="date"?-1:1}$("dbo").value=S.k+":"+S.dir;dbRender()});
 $("dbbody").addEventListener("click",ev=>{if(ev.target.closest("a"))S.y=window.scrollY});
 $("dbclear").addEventListener("click",()=>{Object.assign(S,{q:"",grp:"",kind:"",sub:"",region:"",date:"",k:"no",dir:1});$("dbq").value="";dbFilters();dbRender()});
 const msg=t=>{$("dmsg").textContent=t;clearTimeout(window._dbm);window._dbm=setTimeout(()=>{const m=$("dmsg");m&&(m.textContent="")},5000)};
 $("dbcsv").addEventListener("click",()=>{const n=(window._dbList||[]).length,d=new Date(),p=x=>String(x).padStart(2,"0");
  const url=URL.createObjectURL(new Blob(["﻿"+dbTable(",")+"\r\n"],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download=`八百万大百科_データベース_${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}.csv`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
  msg(`表示中の${n.toLocaleString()}件をCSVに書き出しました（保存されない場合は「コピー」で表計算ソフトに貼り付けられます）`)});
 $("dbcopy").addEventListener("click",async()=>{const t=dbTable("\t"),n=(window._dbList||[]).length;
  try{await navigator.clipboard.writeText(t);msg(`表示中の${n.toLocaleString()}件をコピーしました（表計算ソフトに貼り付けられます）`)}
  catch(_){const ta=document.createElement("textarea");ta.value=t;ta.setAttribute("readonly","");ta.style.cssText="position:fixed;left:-9999px;top:0";document.body.append(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(_){}ta.remove();msg(ok?`表示中の${n.toLocaleString()}件をコピーしました`:"コピーできませんでした。CSV出力をお使いください")}});
 if(DB_META){start();return S.y}
 dbLoad().then(()=>{DB_ROWS=null;start();if(S.y)window.scrollTo(0,S.y)},err=>{console.warn("data/db.json",err);start(true)});
 return 0};
const tarotArcana=[
 ["愚者","崖際の旅人と白い犬","自由・出発","未知へ踏み出す","準備不足や無鉄砲さ","何を小さく試せる？"],
 ["魔術師","卓上の四つの道具","意志・創造","手持ちの力を活かす","器用さを持て余す","すでに持っている道具は？"],
 ["女教皇","二本の柱と巻物","直感・内省","静かに観察する","本音を見失う","静かになると何が聞こえる？"],
 ["女帝","麦畑と豊かな自然","育む・豊かさ","世話をして育てる","世話を焼きすぎる","今、何を育てたい？"],
 ["皇帝","雄羊の飾りの玉座","秩序・責任","土台を整える","支配やこだわりが強まる","どんな境界があると安心？"],
 ["教皇","二人の前に座る聖職者","伝統・学び","教えや知恵を受け取る","慣習に縛られる","誰から何を学びたい？"],
 ["恋人","二人を見守る天使","結びつき・選択","価値観に沿って選ぶ","関係や気持ちがかみ合わない","何を大切にして選ぶ？"],
 ["戦車","戦車の前の二体のスフィンクス","前進・意志","方向を決めて進む","焦りで足並みが乱れる","まずどちらへ進む？"],
 ["力","獅子と向き合う女性","忍耐・勇気","穏やかに力を使う","自信が揺らぐ","強く出ずにできることは？"],
 ["隠者","山上の老人と灯火","探求・内省","一人で考えを深める","孤立や考えすぎ","一人の時間を何に使う？"],
 ["運命の輪","空に浮かぶ車輪","転機・循環","流れの変化を受け止める","変化に振り回される","変化の中で選べることは？"],
 ["正義","剣と天秤","公平・判断","事実を見て判断する","偏りや責任回避","判断に足りない情報は？"],
 ["吊るされた男","片足で逆さに吊られた人物","保留・視点の転換","立ち止まって見直す","停滞を長引かせる","視点を変えると何が見える？"],
 ["死神","白馬に乗る骸骨","終わり・移行","区切りを受け入れる","手放しにくさ","何に区切りをつけたい？"],
 ["節制","二つの杯を持つ天使","調和・調整","違うものを無理なく合わせる","配分やペースが崩れる","何を少し減らし、何を増やす？"],
 ["悪魔","鎖でつながれた二人","執着・依存","自分を縛る習慣に気づく","縛りから離れ始める","いつも繰り返す習慣は？"],
 ["塔","雷が落ちる塔","崩壊・気づき","前提が崩れ、見直しが始まる","変化を先送りする","崩れても残る土台は？"],
 ["星","星空の下で水を注ぐ人物","希望・回復","先への希望を取り戻す","見通しが曇る","いま頼れる小さな希望は？"],
 ["月","月明かりの道と二つの塔","不確かさ・想像","不安や曖昧さを見つめる","霧が晴れ始める","事実と想像を分けると？"],
 ["太陽","白馬に乗る子どもとひまわり","喜び・明るさ","素直に喜びを味わう","楽しさが薄れ、期待が先走る","今日は何を喜べる？"],
 ["審判","ラッパを吹く天使","目覚め・再出発","過去を見直して応える","自分への評価が厳しくなる","もう一度取り組みたいことは？"],
 ["世界","花輪の中で踊る人物","完成・統合","一区切りを迎える","仕上げが残っている","何ができたら一区切り？"]
];
const tarotMajorDesign=[
 ["旅","#d8acd9","sarutahiko","旅路の道しるべ"],
 ["杖","#d4b687","monju","知恵を活かす"],
 ["書","#a3b7eb","kokuzo","知恵と内省"],
 ["穂","#a8c88e","ukanomitama","実りと育み"],
 ["冠","#d4b687","bishamon","守りと責任"],
 ["鍵","#d8acd9","shaka","教えを学ぶ"],
 ["結","#e0a0b1","okuninushi","縁を結ぶ"],
 ["車","#e0a185","fudo","揺るぎない意志"],
 ["獅","#d4b687","monju","獅子と知恵"],
 ["灯","#a3b7eb","jizo","道を照らす"],
 ["輪","#d8acd9","miroku","未来へのまなざし"],
 ["衡","#b8cbf0","michael","天秤の象徴"],
 ["逆","#a3b7eb","suigetsu","静かに見つめる"],
 ["骸","#c1a7ca","izanami","死と境界"],
 ["杯","#89c5ac","seoritsu","流れを整える"],
 ["鎖","#bd667a","mara","執着と誘惑"],
 ["雷","#e0a185","raijin","雷の象徴"],
 ["星","#b1a0e7","pleiades","星の輝き"],
 ["月","#a3b7eb","tsukuyomi","月の象徴"],
 ["日","#e6ca8b","amaterasu","太陽の象徴"],
 ["響","#b8cbf0","gabriel","知らせを伝える"],
 ["環","#89c5ac","dainichi","宇宙の象徴"]
];
const tarotMinorReadings={
 wands:[
  ["芽吹く杖","着想を行動に移す","熱意はあるが着手が遅れる"],
  ["地球儀を持つ人物","選択肢を比較し計画する","失敗を恐れ身近な選択に留まる"],
  ["船を見送る人物","試みの先を見渡し展開を待つ","計画の遅れを受けて範囲を見直す"],
  ["花綱のかかった四本の杖","節目を仲間と祝い、足場を固める","祝いが内輪に留まる、居場所が落ち着かない"],
  ["杖を交わす五人","意見の違いを練習や競争に活かす","対立を避けて本音を抱え込む"],
  ["月桂冠をつけた騎手","努力が認められ支持を得る","評価を追うあまり自分の基準を見失う"],
  ["高所から杖を構える人物","大切な立場を守り抜く","守るべき範囲を広げすぎて疲れる"],
  ["空を横切る八本の杖","物事が一気に進み連絡が届く","急ぎすぎや連絡の行き違いで足が止まる"],
  ["頭に包帯を巻いた見張り","経験を活かして最後まで持ちこたえる","警戒を解けず消耗する"],
  ["十本の杖を運ぶ人物","責任を背負い仕事を完遂する","負担を手放すか、一人で抱えて限界に近づく"],
  ["杖を見上げる若者","好奇心のまま新しい経験を試す","興味が散り何から始めるか迷う"],
  ["馬上で杖を掲げる騎士","勢いをつけて挑戦する","衝動が先に立ち途中で方向を変える"],
  ["ひまわりと黒猫のいる玉座","自信と親しみやすさで周囲を励ます","無理に明るく振る舞い自信が揺らぐ"],
  ["杖を持つ王とサラマンダー","構想を掲げ人を動かす","急な要求で周囲のペースを見失う"]
 ],
 cups:[
  ["水があふれる杯","感情や親しみが自然に湧く","感情を抑え込み受け取りにくくなる"],
  ["杯を交わす二人","互いの気持ちを確かめ協力する","関係の釣り合いや期待を見直す"],
  ["杯を掲げる三人","喜びや成果を仲間と分かち合う","付き合いに疲れて自分の時間を求める"],
  ["木の下で杯を見つめる人物","休んで気持ちを確かめる","閉じこもりから抜け、新しい誘いに目を向ける"],
  ["倒れた杯と背後の二つの杯","喪失を悼み、残ったものに気づく","悔いから離れ残った支えを受け入れる"],
  ["花の入った杯を渡す子ども","思い出や素朴な優しさを取り戻す","昔の理想にとらわれ現在を見落とす"],
  ["雲に浮かぶ七つの杯","選択肢や願いを想像する","空想から離れ選択肢を絞る"],
  ["杯を置いて去る旅人","満たされない状況を離れ意味を探す","離れるか留まるか決めかねる"],
  ["九つの杯を背に座る人物","手に入れたものを味わう","満足を外からの評価や物に求めすぎる"],
  ["虹に並ぶ十の杯","続いていく安心や喜びを分かち合う","理想の家族像や関係像を押しつけてしまう"],
  ["杯から顔を出す魚","思いがけない感情や着想を受け取る","繊細さゆえに想像の中へ引きこもる"],
  ["杯を持ち静かに進む騎士","気持ちを言葉や申し出にする","理想化して現実の相手を見失う"],
  ["装飾のある杯を見つめる女王","共感しながら気持ちを受け止める","他人の気持ちを抱え込みすぎる"],
  ["波の上の玉座","揺れる状況で感情を穏やかに扱う","冷静さを装い気持ちを抑え込む"]
 ],
 swords:[
  ["冠を貫く剣","事実を見抜き明確に言葉にする","情報が曖昧で判断や伝達がぶれる"],
  ["目隠しと交差する剣","結論を保留し両方の立場を見渡す","判断材料が多すぎて決められなくなる"],
  ["三本の剣が刺さる心臓","痛みや失望を認める","傷が癒え始める、または痛みが残る"],
  ["横たわる騎士の像","休息を取り考えを整える","十分に休めず再始動を急ぐ"],
  ["剣を拾う人物と去る二人","勝ち負けの代償を確かめる","争いを終わらせる糸口を探す"],
  ["剣を積んだ舟","距離を取り落ち着ける場所へ移る","過去の問題を持ち越し移行が滞る"],
  ["剣を抱えて立ち去る人物","正面突破を避け計画的に動く","隠していたことに向き合う"],
  ["剣に囲まれ目隠しされた人物","思い込みで選択肢が見えにくい","制約を見直し動ける範囲を見つける"],
  ["寝台で顔を覆う人物","心配や後悔が頭から離れない","不安を口に出し支えを求める"],
  ["十本の剣と遠くの夜明け","つらい局面が終わりに達する","終わりを受け入れ回復を始める"],
  ["風の中で剣を構える若者","疑問を持ち情報を確かめる","確かめずに言葉が先走る"],
  ["剣を掲げて疾走する騎士","決断を行動に移し突破する","急ぎすぎて相手や条件を見落とす"],
  ["剣を掲げ片手を差し伸べる女王","境界を示し率直に伝える","率直さがきつい言い方に変わる"],
  ["剣を正面に構える王","原則に沿って公平に判断する","理屈を押し通し事情を聞き落とす"]
 ],
 pentacles:[
  ["庭の上に差し出された金貨","仕事や暮らしに具体的な機会を得る","条件を確かめず機会を逃す、または投資を急ぐ"],
  ["二枚の金貨をつなぐ輪","複数の用事や支出をやりくりする","手を広げすぎ優先順位が崩れる"],
  ["建物を手がける職人たち","技術を持ち寄り協力して仕上げる","役割や品質の認識がそろわない"],
  ["金貨を抱え込む人物","貯めたものを守り安定を図る","守りに固執する、または緩めて循環させる"],
  ["雪の中を歩く二人","不足や孤立を認め使える支援を探す","助けを受け取り状況が回復し始める"],
  ["天秤を持ち金貨を配る人物","資源や助けを適切に分かち合う","与える側と受け取る側の力が偏る"],
  ["金貨が実る茂みを眺める人物","成果を点検し育つ時間を待つ","かけた時間と見返りが釣り合うか問い直す"],
  ["金貨を彫る職人","反復練習で技術を積み上げる","作業をこなすだけになり目的を見失う"],
  ["庭園と手袋にとまる鳥","自分で築いた暮らしの余裕を味わう","余裕に見えても費用や負担が大きい"],
  ["門の下の家族と犬","暮らしの基盤や蓄えを次へつなぐ","所有や家族の期待でもめる"],
  ["金貨を見つめる若者","学びや仕事の計画を具体化する","計画を立てても練習や実行が続かない"],
  ["金貨を持ち馬を止めた騎士","地道な習慣で約束を果たす","手順にこだわり停滞する"],
  ["自然の中で金貨を抱く女王","実際の世話で人や暮らしを支える","人を気遣いすぎ自分の生活が後回しになる"],
  ["葡萄に囲まれた王","得た資源を安定して運用する","利益や所有にこだわり柔軟さを失う"]
 ]
};
const tarotRanks=["エース","2","3","4","5","6","7","8","9","10","ペイジ","ナイト","クイーン","キング"];
const tarotSuits=[
 ["wands","ワンド","杖","行動と創造","#e0a185","神"],
 ["cups","カップ","杯","感情と関係","#91b7e8","惑星"],
 ["swords","ソード","剣","思考と判断","#c4d9ef","天使"],
 ["pentacles","ペンタクル","銭","暮らしと資源","#a8c88e","花"]
];
const tarotDeckGroups=[
 {id:"major",label:"大アルカナ",cards:tarotArcana.map(([name,motif,theme,upright,reversed,prompt],number)=>{
  const [symbol,color,relatedId,relatedTheme]=tarotMajorDesign[number];
  return {id:`major-${number}`,name,number,symbol,color,frame:"占い",motif,theme,upright,reversed,prompt,relatedId,relatedTheme};
 })},
 ...tarotSuits.map(([id,label,symbol,theme,color,frame])=>({
  id,label,cards:tarotMinorReadings[id].map(([motif,upright,reversed],index)=>({
   id:`${id}-${index+1}`,name:`${label}の${tarotRanks[index]}`,rank:tarotRanks[index],symbol,color,frame,motif,theme,upright,reversed
  }))
 }))
];
const tarotCatalog=tarotDeckGroups.flatMap(({id,label,cards})=>cards.map(item=>({...item,arcana:id==="major"?label:`小アルカナ ${label}`})));
const tarotById=new Map(tarotCatalog.map(item=>[item.id,item]));
const tarotReadingDetails=({upright,reversed,prompt,relatedId,relatedTheme})=>{
 const related=byId[relatedId];
 return `<dl><dt>正位置</dt><dd>${upright}</dd><dt>逆位置</dt><dd>${reversed}</dd>${prompt?`<dt>自分への問い</dt><dd>${prompt}</dd>`:""}</dl>
  ${related?`<p class="tarot-related"><a href="#${esc(related.id)}">${esc(related.name.replace(/（.*$/,""))}</a><small>${relatedTheme}</small></p>`:""}`;
};
const tarotArtPaths={
 "major-0":"img/tarot-fool_l.webp",
 "major-2":"img/tarot-high-priestess_l.webp",
 "major-3":"img/tarot-empress_l.webp"
};
// ビルド済みの絵がある札だけを登録し、未収録の札は文字で表示する。
for (const [number,slug] of [[1,"magician"],[4,"emperor"],[5,"hierophant"],[6,"lovers"]]) {
 const path=`img/tarot-${slug}_l.webp`;
 if (typeof IMGS!=="undefined" && IMGS[path]) tarotArtPaths[`major-${number}`]=path;
}
// Older branch previews embed only the images from the local checkout.
const tarotArtFallback={"img/tarot-fool_l.webp":"img/ui/tarot-fool.webp?v=e3b68a5709","img/tarot-high-priestess_l.webp":"img/ui/tarot-high-priestess.webp?v=a828494e07","img/tarot-empress_l.webp":"img/ui/tarot-empress.webp?v=8fe353bc4f"};
const tarotArtSource=path=>{
 const source=U(path);
 return source===path?tarotArtFallback[path]:source;
};
const tarotArtwork=(item,reversed=false)=>`<img class="tarot-art${reversed?" is-reversed":""}" src="${esc(tarotArtSource(tarotArtPaths[item.id]))}" alt="${esc(item.name)}" width="480" height="720" loading="lazy" decoding="async">`;
const tarotFace=(item,reversed=false)=>{
 if(tarotArtPaths[item.id]){
  return `<div class="tarot-face tarot-face-art">${tarotArtwork(item,reversed)}</div>`;
 }
 return `<div class="tarot-face tarot-face-placeholder${reversed?" is-reversed":""}" style="--tarot-accent:${item.color}">
  <span class="tarot-face-number" aria-hidden="true">${esc(item.rank ?? item.number)}</span>
  <span class="tarot-face-symbol" aria-hidden="true">${esc(item.symbol)}</span>
  <strong class="tarot-face-name">${esc(item.name)}</strong>
 </div>`;
};
const tarotListCard=item=>`<details class="tarot-inline">
 <summary aria-label="${esc(item.name)}">${tarotFace(item)}</summary>
 <div class="tarot-card" style="--tarot-accent:${item.color}">${tarotReadingDetails(item)}</div>
 </details>`;
const tarotCardMarkup=item=>`<details class="tarot-card" data-tarot-card="${item.id}" style="--tarot-accent:${item.color}">
 <summary aria-label="${esc(item.name)}">${tarotFace(item)}</summary>
 ${tarotReadingDetails(item)}
 </details>`;
const tarotPositions=["過去","現在","未来"];
const tarotSpread=Array(3).fill(null);
const drawTarotSlot=index=>{
 if(tarotSpread[index])return;
 const dealt=new Set(tarotSpread.filter(Boolean).map(({card})=>card.id));
 const available=tarotCatalog.filter(card=>!dealt.has(card.id));
 tarotSpread[index]={card:available[Math.floor(Math.random()*available.length)],reversed:Math.random()<.5};
};
const tarotOrientation=draw=>draw.reversed?"逆位置":"正位置";
const tarotMeaning=draw=>draw.reversed?draw.card.reversed:draw.card.upright;
const tarotQuestions=[
 "最初の一歩に何を用意する？","二つの選択肢を何で比べる？","誰と何を分かち合いたい？","今の自分が落ち着ける場所は？",
 "困ったときに頼れる人は？","受け取ったものをどう返したい？","今、力を注ぐものを一つ選ぶなら？","何を続け、何を手放す？",
 "ここまでの自分をどう労いたい？","どこまでできたら一区切り？","初めてのつもりで何を学びたい？","動く前に何を確かめる？",
 "自分をいたわる時間をどう作る？","引き受ける責任の範囲は？"
];
const tarotQuestion=card=>card.prompt||tarotQuestions[Number(card.id.split("-")[1])-1];
function tarotPreview(card){
 const art=tarotArtPaths[card.id]?tarotArtwork(card):`<span class="deck-mark">${esc(card.symbol)}</span>`;
 return `<article class="leaf-card deck-preview" tabindex="0" style="--tone:${card.color}">
  <div class="deck-front">${art}<b>${card.name}</b><small>${card.arcana}</small></div>
  <dl><dt>正位置</dt><dd>${card.upright}</dd><dt>逆位置</dt><dd>${card.reversed}</dd><dt>自分への問い</dt><dd>${tarotQuestion(card)}</dd></dl>
 </article>`;
}
// 各札を正位置・逆位置の順に、行動・内省・関係・基盤・転換の視点に割り当てる。
// 逆位置で解放や回復を表す札もあるため、向きだけで吉凶を判定しない。
const tarotLenses={
 major:"行基 行省 省省 縁縁 基基 基転 縁縁 行基 縁省 省縁 転基 省省 省行 転省 基基 省転 転基 行省 省転 縁省 転縁 基行",
 wands:"行省 省行 行基 縁縁 行縁 縁省 基基 行縁 基省 基転 行省 行基 縁省 行縁",
 cups:"縁省 縁基 縁省 省行 転縁 縁省 省行 転省 省縁 縁縁 省省 縁省 縁基 省縁",
 swords:"省省 省基 省転 省基 省縁 転省 行省 省行 省縁 転転 省省 行基 縁縁 基縁",
 pentacles:"行基 基基 縁縁 基転 縁転 縁基 省省 行省 基基 基縁 行基 基転 縁基 基省"
};
function tarotLens({card,reversed}){
 const [suit,num]=card.id.split("-");
 return tarotLenses[suit].split(" ")[Number(num)-(suit==="major"?0:1)][Number(reversed)];
}
// 今の札と3枚目の札から、読みをつなぐ提案と問いを同じ組で選ぶ。
const tarotReflection={
 行:{
  行:["動きの中で一つだけ条件を変え、何が違うか確かめてみましょう。","次に試すとき、何を一つ変えてみたいですか？"],
  省:["動いたあとに何を感じ、何が起きたのかを振り返ってみましょう。","実際に動いたからこそ分かったことは何ですか？"],
  縁:["自分から動く前に、その一歩を相手がどう受け取りそうか聞いてみましょう。","次の一歩を考えるとき、誰の意見を聞いてみたいですか？"],
  基:["やる気のある日だけでなく、忙しい日にも続けられる形を考えてみましょう。","始めたいことのために、いつなら無理なく時間を取れますか？"],
  転:["動いて得た経験から、次にも持っていくものを選んでみましょう。","やり方を変えるとしても、続けて活かしたい経験は何ですか？"]
 },
 省:{
  行:["考えてきたことを、やり直しのきく小さな試みに移してみましょう。","まだ答えが出ていないことのうち、今日試せることは何ですか？"],
  省:["考えが巡るときは、起きたことと、自分がそこから想像したことを書き分けてみましょう。","気になっていることのうち、すでに確かめた事実は何ですか？"],
  縁:["一人で考えたことを言葉にして、別の視点を取り入れてみましょう。","信頼できる人に、結論を出す前に何を聞いてみたいですか？"],
  基:["考えを具体化する前に、今使える時間や力を見積もってみましょう。","今週の予定の中で、このことに無理なく使える時間はどれくらいですか？"],
  転:["考え直すうちに見えてきた、今の自分には合わない前提を一つ挙げてみましょう。","当たり前だと思ってきたことで、今なら見直せそうなものは何ですか？"]
 },
 縁:{
  行:["やり取りの中で気づいた望みを、自分でも始められる一歩にしてみましょう。","相手と話したことの中で、今日、自分から始められることは何ですか？"],
  省:["相手の言葉を振り返りながら、自分が何を望んでいたのかも考えてみましょう。","相手に返事をする前に、自分のどんな気持ちを確かめたいですか？"],
  縁:["話すときは自分の意図と、相手がどう受け取ったかの両方を確かめてみましょう。","一緒に進めていることについて、相手とまず何を確かめたいですか？"],
  基:["関係を支えるために、それぞれが無理なく引き受けられる範囲を話し合ってみましょう。","今の役割分担で、誰かと相談し直したいことは何ですか？"],
  転:["大切にしたい関係では、連絡の仕方や距離を調整する余地を探してみましょう。","関係を大切にしながら、どんな関わり方なら今の自分に合いそうですか？"]
 },
 基:{
  行:["ここまで整えてきた環境や手持ちの道具を、小さな試みに使ってみましょう。","すでにある時間や道具だけで、何を始められますか？"],
  省:["いつもの手順を一つ選び、それが今も役に立っているか振り返ってみましょう。","続けていることのうち、始めたときの目的を確かめ直したいものは何ですか？"],
  縁:["一人で支えてきたことの中から、誰かと分け合える部分を探してみましょう。","いつも自分で担っていることで、誰に何を相談できそうですか？"],
  基:["時間や手間のかかり方を見て、日々の負担を少し軽くできる箇所を探してみましょう。","今週の暮らしに余白を作るために、どの作業を一つ減らせますか？"],
  転:["変えたいところと、変化の中でも支えになる日課を考えてみましょう。","やり方を変える間も、どんな習慣を一つ続けたいですか？"]
 },
 転:{
  行:["変化で生まれた余白に、以前から気になっていたことを小さく試す時間を取ってみましょう。","区切りがついたことで、何を試せるようになりましたか？"],
  省:["変わってほっとしたことと、まだ気がかりなことに、それぞれ言葉を与えてみましょう。","今回の変化について、安心したこととまだ気になることは何ですか？"],
  縁:["状況が動くと、周りに求める支えも変わります。今の自分に必要なことを一つ伝えてみましょう。","今の変化を受け止めるために、誰にどんな支えを頼めそうですか？"],
  基:["状況が揺れる間も、自分が安心して戻れる時間や場所を整えてみましょう。","変化が続く日でも無理なく守れる日課は何ですか？"],
  転:["変化が重なるときは、今日決めることと、材料がそろうまで待てることを考えてみましょう。","今決める必要があることを一つに絞るなら、何ですか？"]
 }
};
const tarotBackground={
 行:meaning=>`これまでの行動を振り返ると、「${meaning}」という読みが浮かびます。`,
 省:meaning=>`これまで何を考えてきたかに目を向けると、「${meaning}」が手がかりになります。`,
 縁:meaning=>`これまでの関わりを振り返る手がかりは、「${meaning}」です。`,
 基:meaning=>`これまで積み重ねてきたことを見直すと、「${meaning}」という読みが浮かびます。`,
 転:meaning=>`これまでに起きた変化を振り返ると、「${meaning}」が手がかりになります。`
};
function spreadReading(draws){
 const [past,now,future]=draws;
 const [advice,question]=tarotReflection[tarotLens(now)][tarotLens(future)];
 const background=tarotBackground[tarotLens(past)](tarotMeaning(past));
 const reading=`${background}今の「${tarotMeaning(now)}」をふまえ、この先の「${tarotMeaning(future)}」を考えるために、${advice}`;
 return `<div class="tarot-spread-reading" role="status"><h3>3枚から読む流れ</h3><p>${esc(reading)}</p>
 <h4>今日の問い</h4><p>${esc(question)}</p></div>`;
}
const tarotDrawMarkup=()=>{
 const ready=tarotSpread.every(Boolean);
 return `<h2 id="tarot-draw-heading">3枚引き</h2>
 <div class="cards tarot-spread">${tarotPositions.map((label,index)=>{
  const draw=tarotSpread[index];
  if(!draw)return `<div class="tarot-drawn"><button type="button" class="tarot-draw-back" data-tarot-draw-slot="${index}" aria-label="${label}のカードを引く"><span aria-hidden="true">✧</span>引く</button><small>${label}</small></div>`;
  const {card,reversed}=draw,related=byId[card.relatedId];
  return `<article class="tarot-drawn" tabindex="-1" aria-label="${label}、${card.name}、${tarotOrientation(draw)}" data-tarot-result-slot="${index}" style="--tarot-accent:${card.color}">
   ${tarotFace(card,reversed)}${tarotArtPaths[card.id]?`<b class="${reversed?"is-reversed":""}">${card.name}</b>`:""}
   <strong>${label}</strong>
   <p>${tarotMeaning(draw)}</p>
   ${related?`<a href="#${esc(related.id)}">${esc(related.name.replace(/（.*$/,""))}</a>`:""}
  </article>`;
 }).join("")}</div>
 ${ready?spreadReading(tarotSpread):""}
 ${tarotSpread.some(Boolean)?'<button type="button" data-tarot-reset>引き直す</button>':""}`;
};
const tarotMarkup=()=>`<section class="band tarot-page"><div class="wrap">
 <a href="#uranai">← 占い</a>
 <h1>タロットカード</h1>
 <p>ウェイト＝スミス版を基にした78枚。正位置は絵柄が上下そのまま、逆位置は上下が逆の向きです。ここでは向きごとの読み方の例を紹介します。</p>
 <div class="tarot-filters" role="group" aria-label="カードの分類">
  ${tarotDeckGroups.map(({id,label},index)=>`<button type="button" data-tarot-group="${id}" aria-controls="tarot-${id}" aria-pressed="${index===0}">${label}</button>`).join("")}
 </div>
 ${tarotDeckGroups.map(({id,label,cards},index)=>`<section id="tarot-${id}" aria-labelledby="tarot-heading-${id}" ${index?"hidden":""}>
  <h2 id="tarot-heading-${id}">${index?"小アルカナ · ":""}${label}（${cards.length}枚）</h2>
  <div class="tarot-grid">${cards.map(tarotPreview).join("")}</div>
 </section>`).join("")}
 <p>図鑑へのリンクは、八百万大百科が絵柄やテーマから選んだ関連項目です。</p>
 <p>絵柄とカード構成の参考文献 <a href="https://www.willemwitteveen.com/wp-content/uploads/2018/12/The-Pictorial-Key-to-the-Tarot.pdf">A. E. ウェイト『タロット図解』</a></p>
 </div></section>`;
const bindTarotGroups=()=>{
 const filters=document.querySelector(".tarot-filters");
 filters.addEventListener("click",event=>{
  const selected=event.target.closest("[data-tarot-group]");
  if(!selected)return;
  for(const button of filters.querySelectorAll("[data-tarot-group]")){
   const active=button===selected;
   button.setAttribute("aria-pressed",String(active));
   $(button.getAttribute("aria-controls")).hidden=!active;
  }
 });
};
const tarotDetailMarkup=item=>`<section class="band tarot-page"><div class="wrap">
 <a href="#uranai-tarot">← タロットカード一覧</a>
 <h1>${item.name}</h1>
 <p>${item.arcana}</p>
 <div class="tarot-grid">${tarotCardMarkup(item).replace("<details ","<details open ")}</div>
 <p>関連する図鑑項目は、絵柄やテーマに沿って選んでいます。</p>
 </div></section>`;
function paintLandscape() {
  const scene = $("mountains");
  if (!scene) return;
  const dark = document.documentElement.dataset.theme !== "light";
  let w = (scene.width = scene.clientWidth * 2),
    h = (scene.height = scene.clientHeight * 2),
    c = scene.getContext("2d"),
    mobile = w < 1362,
    seed = 711,
    r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let col = (day, night) => (dark ? night : day),
    sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, col("#faf8f1", "#101c2b"));
  sky.addColorStop(0.8, col("#f4e6ce", "#294357"));
  sky.addColorStop(1, col("#dedccc", "#142838"));
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  let sx = w * 0.5,
    sy = h * (mobile ? 0.72 : 0.766),
    radius = h * 0.06;
  c.fillStyle = col("#cf8456", "#f9e5b8");
  c.beginPath();
  c.arc(sx, sy, radius, 0, 7);
  c.fill();
  for (let f of [1.12, 1.2, 1.78, 2.55, 3.39]) {
    c.strokeStyle = col("#ae763c55", "#f8e3a636");
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(sx, sy, radius * f, 0, 7);
    c.stroke();
  }
  const water = h * 0.84;
  for (let j = 0; j < 7; j++) {
    let base = water + j * h * 0.026,
      amp = h * 0.44 * (1 - j * 0.081),
      phase = r() * 8,
      yvals = [];
    let tint = col(
      ["#e2cfae", "#d6c6a7", "#bbba9e", "#9ea994", "#788f82", "#496961", "#284944"][j],
      ["#405970", "#344c61", "#294359", "#20384d", "#142f44", "#0d2234", "#081825"][j],
    );
    let grad = c.createLinearGradient(0, base - amp * 0.51, 0, base);
    grad.addColorStop(0, tint);
    grad.addColorStop(1, j < 5 ? col("#efe9d9", "#416071") : tint);
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w; x++) {
      let u = x / w,
        edge = Math.abs(u - 0.5) * 2;
      let a =
        0.78 +
        0.14 * Math.sin(u * 19 + phase) +
        0.065 * Math.sin(u * 53 + j) +
        0.032 * Math.sin(u * 101 + phase) +
        0.02 * Math.sin(x * 0.13) +
        0.009 * Math.sin(x * 0.45);
      let y = base - amp * (0.09 + edge ** 1.22 * a) - r() * 3;
      yvals.push(y);
      c.lineTo(x, y);
    }
    c.lineTo(w, h);
    c.fill();
    if (j >= 3) {
      c.fillStyle = tint;
      for (let x = 0; x < w; x += 2 + Math.floor(r() * 6)) {
        let y = yvals[x],
          height = (0.26 + r() ** 2) * h * 0.008 * (j - 1);
        if (y > h || r() < 0.21) continue;
        c.beginPath();
        c.moveTo(x, y - height);
        for (let side of [1, -1]) {
          for (let i = 0; i < 7; i++) {
            let k = side === 1 ? i : 6 - i;
            c.lineTo(x + side * (k + 1) * height * 0.031, y - height + (k * height) / 6);
            c.lineTo(x + side * k * height * 0.019, y - height + ((k + 0.2) * height) / 6);
          }
        }
        c.fill();
      }
    }
    if (j === 2) {
      c.fillStyle = col("#f5ebd7", "#304d60");
      c.fillRect(0, water, w, h - water);
      for (let i = 0; i < 580; i++) {
        c.fillStyle = r() > 0.5 ? col("#97895e35", "#f2d8ae38") : col("#fff9edaa", "#0b263947");
        c.fillRect(sx + (r() - 0.5) * w * 0.68, water + r() * h * 0.16, r() * w * 0.049, 1 + r() * 2);
      }
    }
  }
  {
    let g = c.createLinearGradient(0, h * 0.24, 0, h * 0.78);
    g.addColorStop(0, col("#faf8f1", "#101c2b"));
    g.addColorStop(1, col("#faf8f100", "#101c2b00"));
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }
  for (let i = 0; i < (w * h) / 29; i++) {
    c.fillStyle = r() > 0.5 ? "#fff9de1c" : "#251c120b";
    c.fillRect(r() * w, r() * h, 1.7, 1.7);
  }
}
let landscapeFrame;
function refreshLandscape() {
  cancelAnimationFrame(landscapeFrame);
  landscapeFrame = requestAnimationFrame(paintLandscape);
}
window.addEventListener("resize", refreshLandscape);
new MutationObserver(refreshLandscape).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-theme"],
});

// 検索には従来の辞書名を使い、入口だけを短くする。
const moodLabels = [
  "心を落ち着けたい",
  "流れを変えたい",
  "一歩踏み出したい",
  "疲れを癒やしたい",
  "良縁を願いたい",
  "ひらめきがほしい",
  "実りを願いたい",
  "安心したい",
  "思いを手放したい",
  "決断したい",
  "自分らしくいたい",
  "新しい始まり",
  "不安を感じる",
  "イライラする",
  "後悔している",
  "少し疲れた",
  "決められない",
  "人と比べてしまう",
  "手放せない",
  "自信が持てない",
  "ひとりで寂しい",
  "人付き合いに疲れた",
  "ついていない",
  "気力が湧かない",
];

// 気持ちごとの読み物。辞書による全件検索とは別に、入口を一つ提案する。
const moodStories = {
  不安を感じる: ["shokannon", "人々の声に耳を傾ける観音菩薩。心配ごとを誰かに聞いてほしいときに。"],
  少し疲れた: ["tsukuyomi", "静かな夜を託された月読命。忙しい一日の終わりに、月の物語を。"],
  ひとりで寂しい: ["jizo", "道端で人々を見守るお地蔵さま。身近にある祈りのかたちをたどります。"],
  決められない: ["athena", "知恵を司るアテナ。いったん立ち止まり、選ぶための視点を変えたいときに。"],
  自信が持てない: ["amaterasu", "岩戸にこもった天照大御神が、周りの神々の助けで再び光を届ける物語です。"],
  手放せない: ["sakura", "満開のあと、風に花びらを預ける桜。移り変わりを見つめたいときに。"],
  心がざわつく: ["hasu", "泥に根を張り、水面に静かに咲く蓮。仏教で大切にされてきた清らかさの象徴です。"],
  先が見えない: [
    "amaterasu",
    "世界が闇に包まれたとき、神々は何をしたのでしょう。天岩戸の神話をひらいてみませんか。",
  ],
  心を落ち着けたい: ["shokannon", "人々の声に静かに耳を傾ける観音菩薩。慈悲の物語に触れてみませんか。"],
  一歩踏み出したい: ["amaterasu", "岩戸の外から聞こえた笑い声が、天照大御神の最初の一歩を誘いました。"],
  流れを変えたい: ["ganesha", "新しいことを始めるときに祈りを捧げる習慣がある、ガネーシャの物語です。"],
  疲れを癒やしたい: ["tsukuyomi", "夜の国を託された月読命。休む時間を大切にしたいときに。"],
  良縁を願いたい: ["okuninushi", "出雲大社に祀られる大国主命は、縁結びの神として親しまれています。"],
  ひらめきがほしい: ["benzaiten", "音楽や芸能の神として親しまれる弁財天。創作のきっかけを探しているときに。"],
  実りを願いたい: ["amaterasu", "伊勢神宮では、その年に収穫した新穀を天照大御神に捧げる神嘗祭が行われます。"],
  安心したい: ["jizo", "道のほとりや村の境に祀られる地蔵菩薩。暮らしのすぐそばにある信仰です。"],
  思いを手放したい: ["sakura", "散りゆく桜に、季節の移ろいを重ねてきた日本の文化をたどります。"],
  決断したい: ["athena", "知恵を司るアテナ。迷いの中で、考える時間を持ちたいときに。"],
  自分らしくいたい: ["hasu", "泥の中から清らかな花を咲かせる蓮。周りに流されずにいたいときに。"],
  新しい始まり: ["ganesha", "物事の始まりに祈りを捧げる、象の頭をもつ神ガネーシャを紹介します。"],
  イライラする: ["hasu", "水面に咲く蓮は、仏教で清らかさの象徴とされています。少し立ち止まりたいときに。"],
  後悔している: ["amaterasu", "岩戸に隠れたあと、再び外へ踏み出す天照大御神の物語です。"],
  人と比べてしまう: ["hasu", "泥の中から花を咲かせる蓮。自分のペースを大切にしたいときに。"],
  人付き合いに疲れた: ["tsukuyomi", "ひとりで静かに過ごしたいときに、夜を託された月読命の物語を。"],
  ついていない: ["ganesha", "障害を取り除くと伝えられるガネーシャ。気持ちを切り替えたいときに。"],
  気力が湧かない: ["jizo", "身近な道ばたで人々を見守るお地蔵さま。少し休みたいときに。"],
};
function currentStory() {
  const label = moodLabels[NAYAMI.findIndex((t) => t.name === gn)];
  return moodStories[label] || [];
}
function moodStory() {
  const [id, why] = currentStory();
  if (!id || !byId[id]) return "";
  if (vdFavMode) {
    if (!vdFavorites.has(id)) return "";
  }
  if (!vdFavMode && (q.trim() || grp !== "すべて" || tab !== "すべて" || gs.length || ga.length)) return "";
  return `<a class="mood-story" href="#${id}"><b>${esc(byId[id].name)}　→</b><span>${esc(why)}</span></a>`;
}

function moodPicker(selected) {
  const options = NAYAMI.map((t, i) => ({ ...t, label: moodLabels[i] || t.name }));
  const groups = [
    ["今の気持ち", options.slice(12)],
    ["叶えたい願い", options.slice(0, 12)],
  ];
  return (
    '<div class="need-picker"><div class="need-switch">' +
    groups
      .map(
        ([name], i) =>
          `<button type="button" aria-expanded="false" aria-controls="top-needs-${i}" data-need="${i}">${name}</button>`,
      )
      .join("") +
    "</div>" +
    groups
      .map(
        ([name, a], i) =>
          `<div class="nyb" role="group" aria-label="${name}" id="top-needs-${i}" hidden>${a
            .map(
              (t) =>
                `<button type="button" title="${esc(t.name)}" data-ny="${esc(t.name)}" aria-pressed="${t.name === selected}" style="--nc:${esc(t.col)}">${esc(t.label)}</button>`,
            )
            .join("")}</div>`,
      )
      .join("") +
    "</div>"
  );
}

function categoryColor(e) {
  if (/^#[0-9a-f]{6}$/i.test(e.col)) return e.col;
  return GROUPS.find(([, kinds]) => kinds.includes(kd(e)))?.[3] || "#a37636";
}
function catalogSymbol(e) {
  const glyph = e.fortune ? esc(e.fortune.item.symbol || "札") : letterArt(e);
  return glyph ? `<span aria-hidden="true">${glyph}</span>` : entSym(e);
}
const catalogIntroductions = {
  amaterasu: "天の岩戸から、世界に光を取り戻した太陽の神",
  dainichi: "宇宙そのものを表す、密教の中心仏",
  taho: "宝塔から、法華経の教えを証明した仏",
  tsukuyomi: "夜の国を託された、月の神"
};
function catalogIntroduction(e) {
  const intro = catalogIntroductions[e.id] || e.short || e.fortune?.item.theme || e.fsub;
  return (intro || "").trim().split(/[。\n]/, 1)[0];
}
function catalogCard(e, {favorites=false}={}) {
  if (e.id.startsWith("tarot/")) return tarotPreview(e.fortune.item);
  const subtitle = favorites
    ? `<small>${esc(e.yomi || e.fsub || "")}</small>`
    : `<small class="card-intro"><span>${esc(catalogIntroduction(e))}</span></small>`;
  return `<a class="leaf-card" style="--tone:${categoryColor(e)};--name-length:${Math.max(1,[...e.name].length)}" href="#${esc(e.id)}">${catalogSymbol(e)}<b>${esc(e.name)}</b>${subtitle}</a>`;
}

// 詳細ページを開くとき最初に表示するタブ名（空なら先頭のタブ）。一度使ったら空に戻す。
let pendingChapter = "";
// 既存の詳細情報をそのまま移動し、リンク・イベント・出典を保持する。
// 前へ・次へで移ったとき、開いていた見出し（ご利益など）を引き継ぐ。
let chapterShown = "", chapterCarry = "";
document.addEventListener("click", ev => {
  if (ev.target.closest?.(".entry-steps a[rel]")) chapterCarry = chapterShown;
});
function arrangeEntry(e) {
  const app = $("app");
  const profile = app.querySelector(".facts.prof"),
    book = profile.parentElement;
  book.classList.add("reading-room");
  const menu = document.createElement("div");
  menu.className = "chapter-menu";
  const panels = [];
  const add = (title, node) => {
    if (!node) return;
    const button = document.createElement("button");
    button.textContent = title;
    button.onclick = () => {
      chapterShown = title;
      for (const [key, panel] of panels) {
        panel.hidden = key !== button;
        key.setAttribute("aria-pressed", String(key === button));
      }
    };
    panels.push([button, node]);
    menu.append(button);
  };
  const info = book.querySelector(".dtl");
  add("基本情報", profile);
  add("詳細・出典", info);
  add(
    e.kind === "神" || e.kind === "仏" ? "ご利益" : "エネルギー",
    book.querySelector(".gcards")?.parentElement,
  );
  const msg = book.querySelector(".emsg");
  if (msg) {
    msg.classList.add("open");
    msg.querySelector(".emsg-more")?.remove();
    const note = document.createElement("p");
    note.className = "creation-note";
    note.textContent =
      e.id === "amaterasu" ? "神話に着想を得た創作の言葉です。" : "このメッセージは創作です。";
    msg.append(note);
    add("心に寄せて", msg);
  }
  book.prepend(menu);
  // 「今日のご縁」からの遷移は pendingChapter を優先し、それ以外は前後の移動で引き継いだ見出し（chapterCarry）を使う。
  const carry = pendingChapter || chapterCarry;
  pendingChapter = "";
  chapterCarry = "";
  const buttons = [...menu.children];
  const wanted = carry && buttons.find(b => b.textContent === carry);
  (wanted || (carry && buttons.find(b => b.textContent === "基本情報")) || menu.firstElementChild).click();
}

// お気に入りの画廊。図鑑本体のカードと詳細画の指定には影響させない。
function favoriteEntries() {
  const [storyId] = currentStory();
  return E.filter(e => vdFavorites.has(e.id) && (!gn || e.id === storyId || nyOf(e).includes(gn)));
}
function renderCollection() {
  const area = $("collection");
  const entries = favoriteEntries();
  area.hidden = !vdFavMode || isKinshipRoute();
  if (area.hidden) return;
  const row = area.querySelector(".art-row");
  if (!entries.length) {
    row.innerHTML = vdFavorites.size ? '<p>この条件に合うお気に入りはありません。</p>' : '<p>お気に入りはまだありません。</p>';
    return;
  }
  if (row.dataset.need === gn && row.querySelector("a")) return;
  row.dataset.need = gn;
  row.innerHTML = entries.map(e => catalogCard(e, {favorites:true})).join("");
  row.onclick = ev => {
    const link = ev.target.closest("a");
    if (link && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) galleryTarget = link.hash;
  };
}


// 実際にはみ出す距離に合わせて、紹介文を一定の速さで流す。
function measureCardIntro(event) {
  const card = event.target.closest(".leaf-card");
  const intro = card?.querySelector(".card-intro");
  if (!intro || (event.type === "pointerover" && card.contains(event.relatedTarget))) return;
  const distance = intro.firstElementChild.getBoundingClientRect().width - intro.clientWidth;
  intro.classList.toggle("is-overflowing", distance > 1);
  intro.style.setProperty("--intro-travel", `${-distance}px`);
  intro.style.setProperty("--intro-duration", `${Math.max(.4, distance / 40)}s`);
}
document.addEventListener("pointerover", measureCardIntro);
document.addEventListener("focusin", measureCardIntro);
const siteNavigation = document.querySelector("body > nav");
if (siteNavigation && typeof ResizeObserver !== "undefined") {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--entry-sticky-top", `${siteNavigation.offsetHeight}px`);
  }).observe(siteNavigation);
}
// 一覧を離れるときに、未描画分も含めてその時点の表示順を固定する。
let listEntries = [], galleryTarget = "", readingOrder = [], readingFavorites = false;
function startReading() {
  const gallery = galleryTarget === location.hash;
  galleryTarget = "";
  readingFavorites = gallery || vdFavMode;
  readingOrder = gallery ? favoriteEntries() : listEntries.filter(e => !e.fortune);
}
function entrySteps(id) {
  const results = readingOrder.length ? readingOrder : selected();
  const i = results.findIndex(e => e.id === id);
  if (i < 0) return;
  const step = (direction, label, item) => {
    const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
    return item ? `<a rel="${direction}" href="#${esc(item.id)}">${arrow}<span>${label}<strong>${esc(item.name)}</strong></span></a>`
                : `<span class="edge" aria-disabled="true">${label}</span>`;
  };
  const bar = document.createElement("div");
  bar.className = "entry-steps";
  bar.setAttribute("role","navigation");
  bar.setAttribute("aria-label","一覧の順に移動");
  bar.innerHTML = `${step("prev","前へ",results[i-1])}
    <a class="step-count" href="#">${readingFavorites ? "お気に入り" : "一覧へ"}<small>${i+1} / ${results.length}</small></a>
    ${step("next","次へ",results[i+1])}`;
  const hero = $("app").querySelector(".entry-heading");
  if (hero) hero.after(bar);
  else $("app").prepend(bar);
}
// 検索エンジン・共有向けの <head>（description・canonical・OGP）を表示中の画面に合わせる。
// 個別の存在の正規URLは、ビルドが作る静的ページ e/<id>.html。
const seoRoot = document.querySelector('link[rel="canonical"]')?.href || "";
function seoSync() {
  if (!seoRoot) return;
  const e = byId[location.hash.slice(1)];
  const canon = e ? new URL(`e/${encodeURIComponent(e.id)}.html`, seoRoot).href : seoRoot;
  const desc = e ? [e.short, e.lead].filter(Boolean).join(" ").replace(/<[^>]+>/g, "").slice(0, 120) : "";
  const set = (sel, attr, val) => { const n = document.querySelector(sel); if (n && val) n.setAttribute(attr, val); };
  set('link[rel="canonical"]', "href", canon);
  set('meta[property="og:url"]', "content", canon);
  if (desc) {
    set('meta[name="description"]', "content", desc);
    set('meta[property="og:description"]', "content", desc);
    set('meta[name="twitter:description"]', "content", desc);
  }
}
const route=()=>{seoSync();{const m=$("smodal");if(m&&m.parentNode!==document.body){m.hidden=true;m.classList.remove("show","inline");document.body.append(m)}}if($("cards")&&location.hash.slice(1)&&!isKinshipRoute()&&!listPos){startReading();listPos={y:window.scrollY,n:cardsShown,sig:listSig()}}stopCardObserver();spNavSync();if(isKinshipRoute()){top(true);document.title="家系図｜"+SITE_NAME;window.scrollTo(0,0);return}const id=location.hash.slice(1),e=byId[id];
 if(e&&!detailReady(e)){loadDetail(e).then(()=>{if(location.hash.slice(1)===id)route()},()=>dataError(route));return}
 const tarotItem=id.startsWith("tarot/")?tarotById.get(id.slice(6)):null;
 if(tarotItem){$("app").innerHTML=tarotDetailMarkup(tarotItem);entrySteps(id);document.title=tarotItem.name+"｜"+SITE_NAME;window.scrollTo(0,0);return}
 if(id==="tarot"){$("app").innerHTML=tarotMarkup();bindTarotGroups();document.title="タロットカード｜"+SITE_NAME;window.scrollTo(0,0);return}
 if(id==="uranai"||id==="uranai-tarot"){vdLeaveFav();grp="占い";tab=id==="uranai-tarot"?"タロットカード":"すべて";sub="";sub2="";save()}

 let lp=null;
 if(e){page(e);arrangeEntry(e);entrySteps(id);placeTitle();document.fonts&&document.fonts.ready.then(placeTitle);document.title=SITE_NAME+" "+e.name}else{lp=listPos&&listPos.sig===listSig()?listPos:null;listPos=null;listMinNext=lp?lp.n:0;top();paintTop();document.title="八百万大百科"}
 syncHeaderSearch();
 if(!id&&vdFavMode&&!lp)requestAnimationFrame(vdScrollFav);else window.scrollTo(0,lp?lp.y:0);};

/* ---------- search modal ---------- */
if(document.addEventListener&&$("smodal")&&$("smodal").addEventListener){let tq="",tt="すべて",tg=[],tat=[],tn="";
 const atile=([g,c,col])=>`<button class="st sa${tat.includes(g)?" on":""}" data-a="${g}" style="--ec:${col}" aria-pressed="${tat.includes(g)}"><i>${c}</i><span>${g}</span></button>`;
 const tile=([g,c,col])=>`<button class="st${tg.includes(g)?" on":""}" data-g="${g}" style="--ec:${col}" aria-pressed="${tg.includes(g)}"><i${THEME_ICON[g]?' class="tsv"':""}>${THEME_ICON[g]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${THEME_ICON[g]}</svg>`:c}</i><span>${g}</span></button>`;
 const SIC={cat:'<path d="M6 9h28M9 13h22M12 13v22M28 13v22M10 22h20"/><path d="M4 7q16-4 32 0"/>',attr:'<circle cx="20" cy="20" r="15"/><path d="M20 7l11.3 19.5H8.7zM20 33L8.7 13.5h22.6z"/><circle cx="20" cy="20" r="4"/>',ny:'<circle cx="20" cy="20" r="14"/><path d="M10 21c3.3-4 6.7-4 10 0s6.7 4 10 0"/><path d="M14 14.5c2-2.2 4-2.2 6 0s4 2.2 6 0" opacity=".6"/>',theme:'<path d="M20 34C8 25 4 18 7 12c3-5 10-5 13 1 3-6 10-6 13-1 3 6-1 13-13 22z"/><path d="M20 13l3 8-3 6-3-6z"/>'};
 const shd=(k,t,s)=>`<div class="shd"><svg viewBox="0 0 40 40" aria-hidden="true">${SIC[k]}</svg><h3><span class="dia"></span>${t}</h3><p>${s}</p></div>`;
 const ssel=()=>{
  const keepSubdivision=tt===tab&&tt!=="すべて";
  const matches=selected({
   query:tq,group:keepSubdivision?grp:grpOf(tt),category:tt,
   subcategory:keepSubdivision?sub:"",detail:keepSubdivision?sub2:"",
   themes:tg,attributes:tat,need:tn
  });
  $("search-hit-count").textContent=`該当 ${matches.length.toLocaleString("ja-JP")} 件`;
const o=[...(tn?[tn]:[]),...(tt!=="すべて"?[tt]:[]),...tat,...tg];const el=$("ssel");if(el)el.textContent="選択中："+(o.length?o.join("・"):"なし")};
 const draw=()=>{$("sbody").innerHTML=`<h3 class="sqh"><span class="dia"></span>フリーワード</h3><input id="sq" type="search" placeholder="名前やキーワードでさがす" value="${esc(tq)}">
<section class="sny">${needPicker("modal",tn)}</section>
<div class="scols"><section class="scol">${shd("cat","カテゴリ","どの世界から探すか")}<div class="scat">${TABS.map(([n])=>`<button data-c="${n}" aria-pressed="${n===tt}">${n}</button>`).join("")}</div></section>
<section class="scol">${shd("attr","属性","惹かれるエネルギー")}<div class="sgrid attr">${ATTR.map(atile).join("")}</div></section>
<section class="scol">${shd("theme","テーマ","今の自分と向き合う")}<div class="sgrid">${[...NE,...NT].map(tile).join("")}</div></section></div><p class="shint">属性・テーマは複数えらべます。属性はどれかに当てはまるもの、テーマはえらんだものすべてに当てはまるものを表示します。今の状態・お悩みは1つえらべます。${esc(DATA_SHARED.NAYAMI_NOTE||"")}</p>`;
  ssel();
  $("sq").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing)$("sgo").click()});
  $("sq").addEventListener("input",e=>{tq=e.target.value;ssel()})};
 const setExp=v=>["spcond","ncond"].forEach(i=>{const b=$(i);b&&b.setAttribute("aria-expanded",String(v))});
 const modal=$("smodal");
 let previousOverflow="";
 const open=()=>{
  if(modal.open)return;
  tat=[...ga];tq=q;tt=tab;tg=[...gs];tn=gn;
  draw();previousOverflow=document.documentElement.style.overflow;
  modal.showModal();modal.classList.add("show");setExp(true);
  document.documentElement.style.overflow="hidden";
  $("sbody").scrollTop=0;
 };
 const close=()=>{
  if(!modal.open)return;
  modal.classList.remove("show");modal.close();setExp(false);
  document.documentElement.style.overflow=previousOverflow;
 };
 modal.addEventListener("cancel",ev=>{ev.preventDefault();close()});
 window.addEventListener("hashchange",close);
 document.addEventListener("click",e=>{if(e.target.closest("[data-open-s]")){e.preventDefault();open();return}
  const rma=e.target.closest("[data-rma]");if(rma){setA(ga.filter(x=>x!==rma.dataset.rma));list();return}
  if(e.target.closest("[data-rmn]")){gn="";renderTabs();list();return}
  const rm=e.target.closest("[data-rm]");if(rm){const v=rm.dataset.rm;if(v==="q")q="";else setG(gs.filter(x=>x!==v));list();return}});
 $("smodal").addEventListener("click",e=>{if(e.target===e.currentTarget||e.target.closest("[data-close-s]")){close();return}
  if(toggleNeed(e))return;
  const bn=e.target.closest(".snyg button[data-ny]");if(bn){tn=tn===bn.dataset.ny?"":bn.dataset.ny;$("sbody").querySelectorAll(".snyg button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.ny===tn));ssel();return}
  const ba=e.target.closest(".st.sa");if(ba){const g=ba.dataset.a;tat=tat.includes(g)?tat.filter(x=>x!==g):[...tat,g];ba.classList.toggle("on");ba.setAttribute("aria-pressed",tat.includes(g));ssel();return}
  const b=e.target.closest(".st");if(b){const g=b.dataset.g;tg=tg.includes(g)?tg.filter(x=>x!==g):[...tg,g];b.classList.toggle("on");b.setAttribute("aria-pressed",tg.includes(g));ssel();return}
  const c=e.target.closest(".scat button");if(c){tt=c.dataset.c;$("sbody").querySelectorAll(".scat button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.c===tt));ssel()}});
 $("sreset").addEventListener("click",()=>{tat=[];tq="";tt="すべて";tg=[];tn="";draw()});
 $("sgo").addEventListener("click",()=>{vdLeaveFav();setA(tat);q=tq;setG(tg);gn=tn;if(tab!==tt||tt==="すべて"){tab=tt;sub="";sub2="";grp=tt==="すべて"?"すべて":grpOf(tt)}save();close();
  const go=()=>{renderTabs();list();const t=window.matchMedia&&matchMedia("(min-width:768px)").matches?$("count"):document.querySelector(".tabbar");t&&t.scrollIntoView({behavior:"smooth",block:"start"})};
  if(location.hash.slice(1)){location.hash="";setTimeout(go,60)}else go()});

 /* ヘッダーの検索窓（PC）：トップの検索と同じ動きにする。ほかのページではトップに戻ってから探す */
 const nf=$("nsearch"),nq=$("nq");
 if(nf&&nq){const toTop=f=>{if($("spsearch")&&!location.hash.slice(1))f();else{location.hash="";setTimeout(()=>$("spsearch")&&f(),60)}};
  nq.addEventListener("input",()=>{const sq=$("spq");if(sq&&!location.hash.slice(1)){sq.value=nq.value;sq.dispatchEvent(new Event("input"))}});
  nf.addEventListener("submit",ev=>{ev.preventDefault();const v=nq.value;nq.blur();toTop(()=>{const sq=$("spq");sq.value=v;$("spsearch").requestSubmit()})})}}
document.addEventListener("click",ev=>{
 const button=ev.target.closest("[data-vd-fav]");
 if(button){
  const id=button.dataset.vdFav;
  if(!byId[id])return;
  if(vdFavorites.has(id))vdFavorites.delete(id);else vdFavorites.add(id);
  try{localStorage.setItem(VD_FAV_KEY,JSON.stringify([...vdFavorites]));vdStorageOK=true}catch(_){vdStorageOK=false}
  vdSyncFav();
  return;
 }
 const spn=ev.target.closest("[data-spnav=zukan]");
 if(spn){
  const wasFav=vdFavMode;vdLeaveFav();
  if(location.hash.slice(1))location.hash="";
  else{if(wasFav)list();window.scrollTo(0,0)}
  return;
 }
 if(ev.target.closest("#fav-open,[data-fav-open]")){
  vdFavMode=!vdFavMode;
  vdSyncFav();
  if(location.hash.slice(1))location.hash="";
  else{list();vdScrollFav()}
  return;
 }
 if(ev.target.closest("nav .logo")&&vdFavMode){
  vdLeaveFav();
  if(!location.hash.slice(1)){list();window.scrollTo(0,0)}
 }
});
window.addEventListener("hashchange",route);
const colorThemeToggle=$("color-theme-toggle");
// ライト配色の再検討が済んだら、切り替えボタンを公開する。
if(colorThemeToggle&&!colorThemeToggle.hidden){
 const themeRoot=document.documentElement;
 try{
  if((localStorage.getItem("yaoyorozu-color-theme") || (matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"))==="light")themeRoot.dataset.theme="light";
 }catch(_){}
 const updateThemeButton=()=>{
  const isLight=themeRoot.dataset.theme==="light";
  colorThemeToggle.innerHTML=isLight?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z"/><path d="M16.5 3.5l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5z"/></svg>';
  colorThemeToggle.setAttribute("aria-label",isLight?"ライトモード（ダークに切り替え）":"ダークモード（ライトに切り替え）");colorThemeToggle.title=isLight?"ライトモード":"ダークモード";
  colorThemeToggle.setAttribute("aria-pressed",String(isLight));
 };
 colorThemeToggle.addEventListener("click",()=>{
  if(themeRoot.dataset.theme==="light")delete themeRoot.dataset.theme;
  else themeRoot.dataset.theme="light";
  try{localStorage.setItem("yaoyorozu-color-theme",themeRoot.dataset.theme||"dark")}catch(_){}
  updateThemeButton();
 });
 updateThemeButton();
}
const backToTop=$("back-to-top");
if(backToTop){
 const updateBackToTop=()=>{backToTop.hidden=window.scrollY<480};
 window.addEventListener("scroll",updateBackToTop,{passive:true});
 window.addEventListener("pageshow",updateBackToTop);
 backToTop.addEventListener("click",()=>{
  document.querySelector("nav .logo").focus({preventScroll:true});
  const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"});
 });
 updateBackToTop();
}
/* 画面幅がスマートフォン版とPC版の境目をまたいだら、一覧・詳細を描き直す */
if(SP_MQ&&SP_MQ.addEventListener)SP_MQ.addEventListener("change",()=>{if($("cards")){renderTabs();list();paintTop()}else if(location.hash.slice(1))route()});

// ページ上の検索窓がナビの下から外れたとき、ヘッダーから検索できるようにする。
function syncHeaderSearch() {
 const primarySearch=$("spsearch");
 const logo=document.querySelector("body > nav .logo");
 const headerSearch=$("nsearch");
 if(!logo||!headerSearch)return;
 const primaryVisible=primarySearch?.getClientRects().length &&
  primarySearch.getBoundingClientRect().bottom > logo.getBoundingClientRect().bottom &&
  primarySearch.getBoundingClientRect().top < window.innerHeight;
 document.body.classList.toggle("header-search-visible",!primaryVisible||headerSearch.matches(":focus-within"));
}
window.addEventListener("scroll",syncHeaderSearch,{passive:true});
window.addEventListener("resize",syncHeaderSearch);
window.addEventListener("hashchange",()=>requestAnimationFrame(syncHeaderSearch));
$("fav-open")?.addEventListener("click",()=>requestAnimationFrame(syncHeaderSearch));
$("spnav")?.addEventListener("click",()=>requestAnimationFrame(syncHeaderSearch));
$("nsearch")?.addEventListener("focusout",()=>requestAnimationFrame(syncHeaderSearch));
const previewQuery=$("spq"), previewSearch=$("spsearch");
const restoreSearchFocus=document.activeElement===previewQuery;
const previewGroup=$("catalog-preview-groups")?.querySelector('[aria-pressed="true"]')?.textContent;
const submitPreviewSearch=!location.hash.slice(1)&&previewSearch?.dataset.submitted==="true";
if(!location.hash.slice(1)){
 q=previewQuery?.value||$("nq")?.value||"";
 if(previewGroup&&(previewGroup==="すべて"||GROUPS.some(group=>group[0]===previewGroup))){
  grp=previewGroup;tab="すべて";sub="";save();
 }
}
route();
if(submitPreviewSearch)$("spsearch")?.requestSubmit();
else if(restoreSearchFocus){
 const activeQuery=$("spq");
 activeQuery?.focus({preventScroll:true});
 activeQuery?.setSelectionRange(previewQuery.selectionStart,previewQuery.selectionEnd);
}
}
},err=>{console.error(err);const a=document.getElementById("app");if(a)a.innerHTML='<main class="wrap"><p>データを読み込めませんでした。ページを再読み込みしてください。</p></main>'});
})();
