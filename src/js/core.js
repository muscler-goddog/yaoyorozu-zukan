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

/* ---------- data ---------- */
/* 共有の一覧・注記（RJP・MNOTE など）は src/data/shared.json に移した（js/data.js が読み込む） */
const U=p=>{const k=String(p).split("?")[0];return (typeof IMGS!=="undefined"&&IMGS[k])||p};
/* カード絵：img/<id>_card_l.webp を置くと、一覧カード（_s）と詳細ページ上部（_l）に出る。なければ null */
const cardArt=e=>{const s=e&&typeof IMGS!=="undefined"&&IMGS[`img/${e.id}_card_s.webp`];return s?{s,l:IMGS[`img/${e.id}_card_l.webp`]}:null};
/* スマートフォン版（画面幅767px以下）。CSS の @media(max-width:767px) と同じ境目 */
const SP_MQ=window.matchMedia?matchMedia("(max-width:767px)"):null;
const isSP=()=>!!(SP_MQ&&SP_MQ.matches);
