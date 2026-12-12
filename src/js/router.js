const route=()=>{{const m=$("smodal");if(m&&m.parentNode!==document.body){m.hidden=true;m.classList.remove("show","inline");document.body.append(m)}}if($("cards")&&location.hash.slice(1)&&!isKinshipRoute())listPos={y:window.scrollY,n:cardsShown,sig:listSig()};stopCardObserver();spNavSync();if(isKinshipRoute()){$("back").hidden=true;top(true);document.title="家系図｜八百万図鑑";window.scrollTo(0,0);return}const id=location.hash.slice(1),e=byId[id];
 if(e&&!detailReady(e)){loadDetail(e).then(()=>{if(location.hash.slice(1)===id)route()},()=>dataError(route));return}
 const tarotItem=id.startsWith("tarot/")?tarotById.get(id.slice(6)):null;
 if(tarotItem){$("back").hidden=true;$("app").innerHTML=tarotDetailMarkup(tarotItem);document.title=tarotItem.name+"｜八百万図鑑";window.scrollTo(0,0);return}
 if(id==="tarot"){$("back").hidden=true;$("app").innerHTML=tarotMarkup();bindTarotGroups();document.title="タロットカード｜八百万図鑑";window.scrollTo(0,0);return}
 if(id==="uranai"||id==="uranai-tarot"){vdLeaveFav();grp="占い";tab=id==="uranai-tarot"?"タロットカード":"すべて";sub="";sub2="";save()}
 if(id==="data"){$("back").hidden=false;const y=dataPage();document.title="データベース｜八百万図鑑";window.scrollTo(0,y||0);return}
 $("back").hidden=!e;
 let lp=null;
 if(e){page(e);arrangeEntry(e);placeTitle();document.fonts&&document.fonts.ready.then(placeTitle);document.title="八百万図鑑 "+e.name}else{lp=listPos&&listPos.sig===listSig()?listPos:null;listPos=null;listMinNext=lp?lp.n:0;top();paintTop();document.title="八百万図鑑"}
 if(!id&&vdFavMode&&!lp)requestAnimationFrame(vdScrollFav);else window.scrollTo(0,lp?lp.y:0);};

