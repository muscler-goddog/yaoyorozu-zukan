/* ---------- search modal ---------- */
if(document.addEventListener&&$("smodal")&&$("smodal").addEventListener){let tq="",tt="すべて",tg=[],tat=[];
 const atile=([g,c,col])=>`<button class="st sa${tat.includes(g)?" on":""}" data-a="${g}" style="--ec:${col}" aria-pressed="${tat.includes(g)}"><i>${c}</i><span>${g}</span></button>`;
 const tile=([g,c,col])=>`<button class="st${tg.includes(g)?" on":""}" data-g="${g}" style="--ec:${col}" aria-pressed="${tg.includes(g)}"><i>${c}</i><span>${g}</span></button>`;
 const draw=()=>{$("sbody").innerHTML=`<h3><span class="dia"></span>フリーワード</h3><input id="sq" type="search" placeholder="名前やキーワードでさがす" value="${esc(tq)}">
<h3><span class="dia"></span>カテゴリ</h3><div class="scat">${TABS.map(([n])=>`<button data-c="${n}" aria-pressed="${n===tt}">${n}</button>`).join("")}</div>
<h3><span class="dia"></span>属性</h3><div class="sgrid attr">${ATTR.map(atile).join("")}</div>
<h3><span class="dia"></span>テーマ</h3><div class="sgrid">${[...NE,...NT].map(tile).join("")}</div><p class="shint">属性・テーマは複数えらべます。同じ項目の中ではどれかに当てはまるもの、カテゴリ・属性・テーマはすべてに当てはまるものを表示します。</p>`;
  $("sq").addEventListener("input",e=>{tq=e.target.value})};
 const open=()=>{tat=[...ga];tq=q;tt=tab;tg=[...gs];draw();$("smodal").hidden=false;document.documentElement.style.overflow="hidden";setTimeout(()=>$("smodal").classList.add("show"),10)};
 const close=()=>{$("smodal").classList.remove("show");document.documentElement.style.overflow="";setTimeout(()=>$("smodal").hidden=true,220)};
 document.addEventListener("click",e=>{if(e.target.closest("[data-open-s]")){e.preventDefault();open();return}
  const rma=e.target.closest("[data-rma]");if(rma){setA(ga.filter(x=>x!==rma.dataset.rma));list();return}
  const rm=e.target.closest("[data-rm]");if(rm){const v=rm.dataset.rm;if(v==="q")q="";else setG(gs.filter(x=>x!==v));list();return}});
 $("smodal").addEventListener("click",e=>{if(e.target===e.currentTarget||e.target.closest("[data-close-s]")){close();return}
  const ba=e.target.closest(".st.sa");if(ba){const g=ba.dataset.a;tat=tat.includes(g)?tat.filter(x=>x!==g):[...tat,g];ba.classList.toggle("on");ba.setAttribute("aria-pressed",tat.includes(g));return}
  const b=e.target.closest(".st");if(b){const g=b.dataset.g;tg=tg.includes(g)?tg.filter(x=>x!==g):[...tg,g];b.classList.toggle("on");b.setAttribute("aria-pressed",tg.includes(g));return}
  const c=e.target.closest(".scat button");if(c){tt=c.dataset.c;$("sbody").querySelectorAll(".scat button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.c===tt))}});
 $("sreset").addEventListener("click",()=>{tat=[];tq="";tt="すべて";tg=[];draw()});
 $("sgo").addEventListener("click",()=>{vdLeaveFav();setA(tat);q=tq;setG(tg);if(tab!==tt){tab=tt;sub="";sub2="";grp=tt==="すべて"?"すべて":grpOf(tt)}save();close();
  const go=()=>{renderTabs();list();const t=document.querySelector(".tabbar");t&&t.scrollIntoView({behavior:"smooth"})};
  if(location.hash.slice(1)){location.hash="";setTimeout(go,60)}else go()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("smodal").hidden)close()});}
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
 if(ev.target.closest("#fav-open")){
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
  if(localStorage.getItem("yaoyorozu-color-theme")==="light")themeRoot.dataset.theme="light";
 }catch(_){}
 const updateThemeButton=()=>{
  const isLight=themeRoot.dataset.theme==="light";
  colorThemeToggle.textContent=isLight?"ライト":"ダーク";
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
