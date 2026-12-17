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
