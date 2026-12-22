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
 if(id==="data"){const y=dataPage();document.title="データベース｜"+SITE_NAME;window.scrollTo(0,y||0);return}

 let lp=null;
 if(e){page(e);arrangeEntry(e);entrySteps(id);placeTitle();document.fonts&&document.fonts.ready.then(placeTitle);document.title=SITE_NAME+" "+e.name}else{lp=listPos&&listPos.sig===listSig()?listPos:null;listPos=null;listMinNext=lp?lp.n:0;top();paintTop();document.title="八百万大百科"}
 syncHeaderSearch();
 if(!id&&vdFavMode&&!lp)requestAnimationFrame(vdScrollFav);else window.scrollTo(0,lp?lp.y:0);};

