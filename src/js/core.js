const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const myth=a=>`<div class="myth">${a.map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>`;

/* ---------- data ---------- */
/* 共有の一覧・注記（RJP・MNOTE など）は src/data/shared.json に移した（js/data.js が読み込む） */
const U=p=>{const k=String(p).split("?")[0];return (typeof IMGS!=="undefined"&&IMGS[k])||p};
