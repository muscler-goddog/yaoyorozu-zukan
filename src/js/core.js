const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const myth=a=>`<div class="myth">${a.map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;

/* ---------- data ---------- */
/* 共有の一覧・注記（RJP・MNOTE など）は src/data/shared.json に移した（js/data.js が読み込む） */
const U=p=>{const k=String(p).split("?")[0];return (typeof IMGS!=="undefined"&&IMGS[k])||p};
/* カード絵：img/<id>_card_l.webp を置くと、一覧カード（_s）と詳細ページ上部（_l）に出る。なければ null */
const cardArt=e=>{const s=e&&typeof IMGS!=="undefined"&&IMGS[`img/${e.id}_card_s.webp`];return s?{s,l:IMGS[`img/${e.id}_card_l.webp`]}:null};
/* スマートフォン版（画面幅767px以下）。CSS の @media(max-width:767px) と同じ境目 */
const SP_MQ=window.matchMedia?matchMedia("(max-width:767px)"):null;
const isSP=()=>!!(SP_MQ&&SP_MQ.matches);
