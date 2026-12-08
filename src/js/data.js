/* ---------- 図鑑データ（data/index.json・data/shared.json・data/d/*.json を読み込んだもの） ----------
 起動時は一覧・検索・占いに使う項目だけ（index.json）を読み、詳細ページを開くときに
 その項目を含む詳細ファイル（data/d/*.json）を読み込んで E の項目に足す（loadDetail）。
 データの正本は src/data/entries/<id>.json と src/data/shared.json（scripts/build.py が公開用に分割する）。 */
const DATA_SHARED={};
const dataRef=v=>Array.isArray(v)?v.map(dataRef):v&&typeof v==="object"?("$ref" in v?DATA_SHARED[v.$ref]:"$myth" in v?myth(v.$myth):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,dataRef(x)]))):v;
for(const k in DATA_SHARED_RAW)DATA_SHARED[k]=dataRef(DATA_SHARED_RAW[k]);
const {LIGHT,SHADOW,KM}=DATA_SHARED;
const E=DATA_INDEX.e.map(dataRef);
const SYM={},PROF={};
/* 光・影のエネルギー（キーワードと個別指定 energy から） */
{const X=DATA_INDEX.x;for(const e of E){const x=X[e.id]||[[],[]];const l=[...new Set([...e.keys.map(k=>KM[k]).filter(Boolean),...x[0]])];e.en=LIGHT.map(a=>a[0]).filter(n=>l.includes(n));e.sh=SHADOW.map(a=>a[0]).filter(n=>x[1].includes(n))}}
/* 図鑑番号順（若い番号ほど格が高い） */
const NOPFX="GBADYMKFUPCSNVWQZHE";
for(const e of E)e.no=e.no||"";
E.sort((a,b)=>{const pa=a.no?NOPFX.indexOf(a.no[0]):99,pb=b.no?NOPFX.indexOf(b.no[0]):99;return pa-pb||(a.no<b.no?-1:a.no>b.no?1:0)});
/* 詳細の読み込み */
const dataById=new Map(E.map(e=>[e.id,e])),dataFull=new Set(),dataShards={};
const detailReady=e=>!e||dataFull.has(e.id);
const loadDetail=e=>{if(detailReady(e))return Promise.resolve(e);const k=DATA_INDEX.d[e.id];
 const p=dataShards[k]||(dataShards[k]=dataFetch("data/d/"+k+".json").catch(err=>{delete dataShards[k];throw err}));
 return p.then(L=>{for(const id in L){const t=dataById.get(id);if(!t||dataFull.has(id))continue;const {sym,prof,...rest}=L[id];Object.assign(t,dataRef(rest));if(sym!==undefined)SYM[id]=sym;if(prof)PROF[id]=prof;dataFull.add(id)}return e})};
const dataError=retry=>{$("app").innerHTML=`<main class="wrap"><p>データを読み込めませんでした。通信状況を確かめて、<a href="#" id="data-retry">もう一度読み込む</a>か、ページを再読み込みしてください。</p></main>`;const a=$("data-retry");a&&a.addEventListener("click",ev=>{ev.preventDefault();retry()})};
