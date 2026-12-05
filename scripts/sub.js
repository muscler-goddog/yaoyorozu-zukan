const fs=require('fs');const s=fs.readFileSync('/tmp/t.js','utf8');
global.document={getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},body:{},fonts:null};global.window={addEventListener(){}};global.location={hash:""};global.localStorage={getItem:()=>null,setItem(){}};
eval(s.replace(/route\(\);\s*\}\s*$/,'global.__E=E;global.__T=TABS;global.__kd=kd;}'));
const no=[];for(const e of __E){const T=__T.find(t=>t[0]===__kd(e));if(T&&T[2].length&&!T[2].some(x=>x[1](e)))no.push(__kd(e)+":"+e.name)}
console.log(no.length,no.join(" / "));
const T=__T.find(t=>t[0]==="神");for(const [n,f] of T[2])console.log(n,__E.filter(e=>T[1](e)&&f(e)).length);
