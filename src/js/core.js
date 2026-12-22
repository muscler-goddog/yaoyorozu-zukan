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
