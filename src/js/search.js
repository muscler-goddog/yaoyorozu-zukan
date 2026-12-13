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
