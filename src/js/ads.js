/* 広告枠（Adsterra）。枠のキーを入れた枠だけ表示する。ポップアンダー・ソーシャルバーは使わない。
   key は Adsterra 管理画面の各枠の広告コード（atOptions の 'key'）。空のままなら何も表示しない。
   src は Adsterra の広告コードの <script src="…"> のURL（KEY の部分を差し替える）。 */
const ADS={
 src:k=>`https://bauval.org/22/${k}`,
 rect:{key:"b15744b87020d3bc7c8911f3dbb01665",w:300,h:250},   /* プロフィール詳細の下 300x250 */
 bandPc:{key:"c85fdde20bee4491938328c3f411cb0c",w:728,h:90},  /* 横の帯 パソコン 728x90 */
 native:{key:"574275b7e0fa0c3930ac191926819df9",src:k=>`https://bauval.org/21/${k}`}, /* ネイティブバナー（本文の途中。高さは広告に合わせる） */
 bandSp:{key:"4f16fc3e280cb496bec2e4b80ba665c5",w:320,h:50}   /* 横の帯 スマホ 320x50 */
};
const adSlot=kind=>{
 const c=kind==="native"?ADS.native:kind==="rect"?ADS.rect:(matchMedia("(min-width:760px)").matches?ADS.bandPc:ADS.bandSp);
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
