p='/home/claude/amaterasu.html';s=open(p).read()
def rep(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep('tab="すべて";sub=""','grp="すべて";tab="すべて";sub=""',2)
rep('E.sort((a,b)=>{const pa=a.no?NOPFX.indexOf(a.no[0]):99,pb=b.no?NOPFX.indexOf(b.no[0]):99;return pa-pb||(a.no<b.no?-1:a.no>b.no?1:0)});',
'''E.sort((a,b)=>{const pa=a.no?NOPFX.indexOf(a.no[0]):99,pb=b.no?NOPFX.indexOf(b.no[0]):99;return pa-pb||(a.no<b.no?-1:a.no>b.no?1:0)});
const GROUPS=[["神・仏",["神","仏"],"神","#c98a1a"],["神獣・神使",["神獣・霊獣","神使"],"獣","#2f9a6a"],["霊",["天使","悪魔","妖怪"],"霊","#8a5ab0"],["宇宙",["宇宙的存在","惑星"],"宙","#3a6ad8"],["自然",["花","パワーストーン"],"然","#3f9b3a"],["占い",["星座","数字"],"占","#d07a1a"]];
const kindOf=e=>e.kind==="世界の神話"?"神":e.kind;
const grpOf=c=>(GROUPS.find(g=>g[1].includes(c))||["すべて"])[0];
/* 神・仏は強い順に混ぜる（番号は変えない）：日本の神と仏（如来・菩薩・明王・天部）を、グループのまとまりを保ったまま交互に */
;(()=>{const isJ=e=>e.no&&e.no[0]==="G"&&e.no<"G05000",isB=e=>e.no&&e.no[0]==="B"&&e.no<"B20000";
 const clus=L=>{const C=[];for(const e of L){if(C.length&&e.facts.some(f=>f[0]==="グループ"))C[C.length-1].push(e);else C.push([e])}return C};
 const LJ=E.filter(isJ),LB=E.filter(isB),CJ=clus(LJ),CB=clus(LB);let i=0,j=0,pj=0,pb=0;const M=[];
 while(i<CJ.length||j<CB.length){if(j>=CB.length||(i<CJ.length&&pj/LJ.length<=pb/LB.length)){M.push(...CJ[i]);pj+=CJ[i].length;i++}else{M.push(...CB[j]);pb+=CB[j].length;j++}}
 const GB=[...M,...E.filter(e=>e.no&&e.no[0]==="G"&&!isJ(e)),...E.filter(e=>e.no&&e.no[0]==="B"&&!isB(e))];
 const out=[];for(const [g,cats] of GROUPS){if(g==="神・仏")out.push(...GB);else out.push(...E.filter(e=>cats.includes(kindOf(e))))}
 const rest=E.filter(e=>!out.includes(e));E.length=0;E.push(...out,...rest)})();''')
rep('try{const v=JSON.parse(localStorage.getItem("kz-tab")||"null");if(v&&TABS.some(t=>t[0]===v.t)){tab=v.t;sub=v.s||""}}catch(_){}',
    'let grp="すべて";\ntry{const v=JSON.parse(localStorage.getItem("kz-tab")||"null");if(v&&TABS.some(t=>t[0]===v.t)){tab=v.t;sub=v.s||"";grp=v.g&&GROUPS.some(g=>g[0]===v.g)?v.g:"すべて"}}catch(_){}')
rep('localStorage.setItem("kz-tab",JSON.stringify({t:tab,s:sub}))','localStorage.setItem("kz-tab",JSON.stringify({t:tab,s:sub,g:grp}))')
i=s.index(' $("tabs").innerHTML=TABS.map(');end='$("subtabs").hidden=!T[2].length;typeof paintTop==="function"&&paintTop();};';j=s.index(end,i)
s=s[:i]+''' const gF=e=>grp==="すべて"||GROUPS.find(g=>g[0]===grp)[1].includes(kindOf(e));
 $("tabs").innerHTML=[["すべて",null,"全","#c9361b"],...GROUPS].map(([n,cats,ic,col])=>{const c=n==="すべて"?E.length:E.filter(e=>cats.includes(kindOf(e))).length;return `<button role="tab" data-g="${n}" aria-selected="${n===grp}" style="--c:${col}"><i aria-hidden="true">${ic}</i><span class="ln">${n}</span><span class="sn" aria-hidden="true">${n}</span><small>${c}</small></button>`}).join("");
 const T=curTab();const cats=grp==="すべて"?TABS.slice(1).map(t=>t[0]):GROUPS.find(g=>g[0]===grp)[1];
 const row1=[["すべて",e=>gF(e)],...cats.map(c=>[c,TABS.find(t=>t[0]===c)[1]])].map(([n,f])=>{const c=E.filter(e=>gF(e)&&f(e)).length;const ic=TICON[n]||["","#c9a24a"];return `<button data-c="${n}" aria-pressed="${n===tab}" style="--c:${ic[1]}">${n}<small>${c}</small></button>`}).join("");
 const row2=T[2].length&&tab!=="すべて"?[["すべて",T[1]],...T[2]].map(([n,f])=>{const c=E.filter(e=>T[1](e)&&f(e)).length;const v=n==="すべて"?"":n;return `<button data-s="${v}" aria-pressed="${v===sub}">${n}<small>${c}</small></button>`}).join(""):"";
 $("subtabs").innerHTML=`<div class="crow">${row1}</div>${row2?`<div class="srow">${row2}</div>`:""}`;
 $("subtabs").hidden=false;typeof paintTop==="function"&&paintTop();};'''+s[j+len(end):]
rep('const r=E.filter(e=>T[1](e)&&(!S||S[1](e))&&gmatch(e)','const gF=e=>grp==="すべて"||GROUPS.find(g=>g[0]===grp)[1].includes(kindOf(e));\n const r=E.filter(e=>gF(e)&&T[1](e)&&(!S||S[1](e))&&gmatch(e)')
rep('${sub||tab}（${r.length}）','${sub||(tab!=="すべて"?tab:grp)}（${r.length}）')
rep('$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b&&!b.disabled){tab=b.dataset.t;sub="";save();renderTabs();list()}});',
    '$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b&&!b.disabled){grp=b.dataset.g;tab="すべて";sub="";save();renderTabs();list()}});')
rep('$("subtabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b){sub=b.dataset.s;save();renderTabs();list()}});',
    '$("subtabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.c!==undefined){tab=b.dataset.c;sub=""}else sub=b.dataset.s;save();renderTabs();list()});')
rep('if(tab!==tt){tab=tt;sub=""}','if(tab!==tt){tab=tt;sub="";grp=tt==="すべて"?"すべて":grpOf(tt)}')
s=s.replace('</style>','''
#subtabs .crow,#subtabs .srow{display:flex;flex-wrap:wrap;gap:6px}
#subtabs .srow{margin-top:10px;padding-top:10px;border-top:1px dashed var(--line)}
#subtabs .crow button[aria-pressed=true]{border-color:var(--c);color:#fff8e4;box-shadow:inset 0 -2px 0 var(--c)}
</style>''',1)
open(p,'w').write(s);print('ok')
