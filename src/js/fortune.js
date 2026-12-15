/* ---------- 占い専用データ ----------
 図鑑データ（E・図鑑番号・id）とは別に管理し、件数は登録データから自動集計する。
 占いコンテンツを追加するときは FORTUNE_SOURCES に1件足す（cat＝中分類名、group＝大分類、subs＝下位分類、sub2＝下位分類の内訳）。 */
const FORTUNE_SOURCES=[
 {cat:"タロットカード",group:"占い",items:()=>tarotCatalog,key:x=>"tarot/"+x.id,
  sub:x=>x.id.startsWith("major-")?"大アルカナ":"小アルカナ",subs:["大アルカナ","小アルカナ"],
  sub2:{"小アルカナ":()=>tarotDeckGroups.filter(g=>g.id!=="major").map(g=>[g.label,x=>x.id.startsWith(g.id+"-")])},
  text:x=>["タロットカード",x.name,x.motif,x.theme,x.upright,x.reversed,x.arcana],
  card:x=>tarotListCard(x)},
 {cat:"元素",group:"科学",hidden:true,/* 一時的に非表示（データは elements.js に残す。表示するときは hidden を消す） */items:()=>elementCatalog,key:x=>"element/"+x.s,
  sub:x=>x.cls,subs:["アルカリ金属","アルカリ土類金属","遷移金属","典型金属","半金属","非金属","ハロゲン","貴ガス","ランタノイド","アクチノイド"],
  text:x=>["元素",x.name,x.s,x.en,x.cls,x.origin,x.note],
  card:x=>elementCard(x)}
].filter(src=>!src.hidden);
let FE_CACHE=null,ALL_CACHE=null;
/* 占いデータを一覧用の項目に変換。key（tarot/…）で重複を除き、図鑑の id とも重ならないことを確かめる */
const fortuneEntries=()=>FE_CACHE||(FE_CACHE=(()=>{const seen=new Set(E.map(e=>e.id)),out=[];
 for(const src of FORTUNE_SOURCES)for(const x of src.items()){const id=src.key(x);if(seen.has(id)){console.warn("重複のため除外:",id);continue}seen.add(id);
  out.push({id,kind:src.cat,name:x.name,yomi:"",short:"",tags:[],keys:[],en:[],sh:[],at:[],cards:[],fsub:src.sub(x),fortune:{src,item:x},text:src.text(x).filter(Boolean).join(" ")})}
 out.forEach(applyTopics);return out})());
const allEntries=()=>ALL_CACHE||(ALL_CACHE=[...E,...fortuneEntries()]);
const fortuneSub2=(cat,s)=>{const src=FORTUNE_SOURCES.find(x=>x.cat===cat),f=src&&src.sub2&&src.sub2[s];return f?f().map(([n,p])=>[n,e=>!!e.fortune&&p(e.fortune.item)]):[]};
const IKAI=["天界・神域", "浄土・仏国土", "冥界・死後世界", "地獄・刑罰世界", "理想郷・楽園", "魔境・精霊界", "狭間・境界領域", "宇宙・世界構造"];
const GROUPS=[["神・仏",["神","仏"],"神","#c98a1a"],["神獣・神使",["神獣・霊獣","神使"],"獣","#2f9a6a"],["霊",["天使","悪魔","妖怪"],"霊","#8a5ab0"],["宇宙",["宇宙的存在","惑星"],"宙","#3a6ad8"],["自然",["花","パワーストーン"],"然","#3f9b3a"],["神秘",["図形","神具・法具","縁起物","文字","曼荼羅"],"秘","#9a6ad0"],["異界",IKAI,"界","#9a8ad8"],["概念",["感情","時間・運命","心・意識","人生・価値","人生・運命"],"概","#ae8957"],["哲学",["思想・智慧","哲学者"],"哲","#558da3"],["エネルギー",["音・周波数","チャクラ","気・オーラ"],"気","#2a9aa0"],["科学",[],"科","#4a8ad8"],["占い",["星座","数字","ルーン文字"],"占","#d07a1a"]].map(([n,cats,ic,col])=>[n,[...cats,...FORTUNE_SOURCES.filter(x=>x.group===n).map(x=>x.cat)],ic,col]).filter(g=>g[1].length);
const isMandala=e=>e.kind==="仏"&&!!e.facts[0]&&e.facts[0][1].startsWith("仏（曼荼羅");
const kindOf=e=>e.kind==="世界の神話"?"神":isMandala(e)?"曼荼羅":e.kind;
const grpOf=c=>(GROUPS.find(g=>g[1].includes(c))||["すべて"])[0];
/* 神・仏は強い順に混ぜる（番号は変えない）：日本の神と仏（如来・菩薩・明王・天部）を、グループのまとまりを保ったまま交互に */
;(()=>{const isJ=e=>e.no&&e.no[0]==="G"&&e.no<"G05000",isB=e=>e.no&&e.no[0]==="B"&&e.no<"B20000"&&!isMandala(e);
 const clus=L=>{const bn=x=>x.name.replace(/（.+?）/g,"");const C=[],home=new Map();
  for(const e of L){const g=(e.facts.find(f=>f[0]==="グループ")||[])[1];let par=null;if(g){for(const p of L){if(p!==e&&home.has(p)&&g.startsWith(bn(p))&&(!par||bn(p).length>bn(par).length))par=p}}
   if(par){const c=home.get(par);c.push(e);home.set(e,c)}else{const c=[e];C.push(c);home.set(e,c)}}return C};
 const LJ=E.filter(isJ),LB=E.filter(isB),CJ=clus(LJ),CB=clus(LB);let i=0,j=0,pj=0,pb=0;const M=[];
 while(i<CJ.length||j<CB.length){if(j>=CB.length||(i<CJ.length&&pj/LJ.length<=pb/LB.length)){M.push(...CJ[i]);pj+=CJ[i].length;i++}else{M.push(...CB[j]);pb+=CB[j].length;j++}}
 const GB=[...M,...E.filter(e=>e.no&&e.no[0]==="G"&&!isJ(e)),...E.filter(e=>e.no&&e.no[0]==="B"&&!isB(e)&&!isMandala(e))];
 const out=[];for(const [g,cats] of GROUPS){if(g==="神・仏")out.push(...clus(GB).flat());else for(const c of cats)out.push(...clus(E.filter(e=>kindOf(e)===c)).flat())}
 const rest=E.filter(e=>!out.includes(e));E.length=0;E.push(...out,...rest)})();
const REALONLY=true;
;(()=>{const R={"amenominakanushi": 0.75, "dainichi": 0.75, "amaterasu": 0.743, "pleiades": 0.74, "suigetsu": 0.75, "benzaiten": 0.75, "miroku": 0.75, "arcturus": 0.75, "utsurobune": 0.72, "ganesha": 0.749, "satan": 0.75, "parvati": 0.749, "michael": 0.75, "amida": 0.702, "ashuku": 0.75, "ebisu": 0.75, "shaka": 0.75, "jurojin": 0.747, "seoritsu": 0.749, "daikoku": 0.75, "bishamon": 0.746, "fukujoju": 0.75, "fudo": 0.75, "hotei": 0.75, "fukurokuju": 0.727, "hosho": 0.75, "yakushi": 0.749, "rushana": 0.75, "takamimusubi": 0.75, "shokannon": 0.75, "juichimen": 0.75, "nyoirin": 0.75, "senju": 0.75, "batou": 0.75, "juntei": 0.75, "fukukenjaku": 0.75, "yakuo": 0.75, "jofukyo": 0.75, "myoken": 0.6667, "yoryu": 0.75, "gyoran": 0.75, "shogunjizo": 0.6667, "daigensui": 0.6667, "kamimusubi": 0.75, "umashiashikabi": 0.75, "amenotokotachi": 0.75, "kuninotokotachi": 0.75, "taho": 0.75, "izanagi": 0.75, "hodo": 0.75, "kaifuke": 0.75, "izanami": 0.75, "tenkurai": 0.75, "issaichiin": 0.75, "konohana": 0.75, "iwanaga": 0.75, "toyotamahime": 0.75, "tamayori": 0.75, "kichijoten": 0.75, "sekhmet": 0.75, "beelzebub": 0.75, "leviathan": 0.75, "ryujin": 0.75, "watatsumi": 0.75, "sirius": 0.75, "gabriel": 0.75, "seraphim": 0.75};for(const e of E){if(R[e.id]){e.img=`img/${e.id}_real.webp`;e.ar=R[e.id];e.real=`img/${e.id}_real_l.webp`;e.rar=R[e.id]}else{delete e.img;delete e.real}}})();
;(()=>{for(const i of ["tenjin","kanu","maso","yamatotakeru"]){const e=E.find(x=>x.id===i);if(e&&!e.tags.includes("人神"))e.tags.push("人神")}})();
const byId=Object.fromEntries(E.map(e=>[e.id,e]));

