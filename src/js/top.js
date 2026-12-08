/* ---------- top page ---------- */
const kd=e=>e.kind==="世界の神話"?"神":e.kind;
const has=(e,t)=>e.tags.some(x=>x.includes(t));
const cls=(e,t)=>!!e.facts[0]&&e.facts[0][1].includes(t);
const shinto=e=>e.facts[0]&&e.facts[0][1].includes("神道");
const TABS=[
 ["すべて",e=>true,[]],
 ["神",e=>e.kind==="神"||e.kind==="世界の神話",[["日本神話",e=>e.kind==="神"&&(shinto(e)||cls(e,"神仏習合")||e.id==="ebisu")],["ギリシャ神話",e=>e.tags.includes("ギリシャ神話")],["北欧神話",e=>e.tags.includes("北欧神話")],["エジプト神話",e=>e.tags.includes("エジプト神話")],["ケルト神話",e=>e.tags.includes("ケルト神話")],["インド神話",e=>cls(e,"ヒンドゥー")||e.tags.includes("インド神話")],["メソポタミア神話",e=>e.tags.includes("メソポタミア神話")],["中国神話",e=>e.tags.includes("中国神話")||["fukurokuju","jurojin"].includes(e.id)],["朝鮮・チベット",e=>e.tags.includes("朝鮮神話")||e.tags.includes("チベット")],["アイヌ",e=>e.tags.includes("アイヌ神話")],["東南アジア",e=>e.tags.includes("東南アジア神話")],["オセアニア",e=>e.tags.some(t=>/ハワイ|ポリネシア|マオリ|アボリジニ/.test(t))],["南北アメリカ",e=>(e.tags.includes("中南米・太平洋")&&!e.tags.some(t=>/ハワイ|ポリネシア|マオリ|アボリジニ/.test(t)))||e.tags.includes("北米先住民")||e.tags.includes("イヌイット神話")],["アフリカ",e=>e.tags.includes("アフリカ神話")],["中東・西アジア",e=>["ペルシャ神話","カナン神話","ヒッタイト神話","フェニキア神話","アルメニア神話"].some(t=>e.tags.includes(t))],["ヨーロッパ各地",e=>["スラヴ神話","バルト神話","フィンランド神話","ローマ神話"].some(t=>e.tags.includes(t))],["人神",e=>e.tags.includes("人神")]]],
 ["仏",e=>e.kind==="仏",[["如来",e=>cls(e,"如来")],["菩薩",e=>cls(e,"菩薩")],["明王",e=>cls(e,"明王")],["天部",e=>cls(e,"天部")],["羅漢",e=>cls(e,"羅漢")],["祖師・高僧",e=>cls(e,"祖師")],["曼荼羅",e=>e.id==="kongokai"||e.id==="taizokai"],["お経",e=>cls(e,"お経")]]],
 ["天使",e=>kd(e)==="天使",[["聖書の三大天使",e=>["michael","gabriel","raphael"].includes(e.id)],["エノク書",e=>has(e,"エノク書")],["天使の九階級",e=>has(e,"天使の九階級")],["そのほか",e=>!["michael","gabriel","raphael"].includes(e.id)&&!has(e,"エノク書")&&!has(e,"天使の九階級")]]],
 ["悪魔",e=>kd(e)==="悪魔",[["ソロモン72柱",e=>has(e,"ソロモン72柱")],["キリスト教悪魔",e=>e.tags.includes("キリスト教")],["グリモワール系",e=>e.tags.includes("グリモワール")],["堕天使",e=>e.tags.includes("堕天使")],["世界の悪魔",e=>e.tags.includes("世界の悪魔")]]],
 ["宇宙的存在",e=>kd(e)==="宇宙的存在",[["星の存在",e=>has(e,"宇宙的存在（スピリチュアル）")],["UFO・伝説",e=>!has(e,"宇宙的存在（スピリチュアル）")]]],
 ["妖怪",e=>e.kind==="妖怪",[["日本妖怪",e=>!["西洋の妖精","中国妖怪","都市伝説","精霊"].some(t=>e.tags.includes(t))],["中国妖怪",e=>e.tags.includes("中国妖怪")],["欧州妖精",e=>e.tags.includes("西洋の妖精")&&!e.tags.includes("精霊")],["都市伝説",e=>e.tags.includes("都市伝説")],["精霊",e=>e.tags.includes("精霊")]]],
 ["神獣・霊獣",e=>e.kind==="神獣・霊獣",[["四神",e=>e.tags.includes("四神")],["東洋",e=>e.tags.includes("東洋")&&!e.tags.includes("四神")],["西洋",e=>e.tags.includes("西洋")]]],
 ["神使",e=>e.kind==="神使",[["獣",e=>e.tags.includes("獣")],["鳥",e=>e.tags.includes("鳥")],["水辺・その他",e=>e.tags.includes("水辺・その他")]]],
 ["花",e=>e.kind==="花",[["日本の花",e=>e.tags.includes("日本の花")],["仏教の花",e=>e.tags.includes("仏教の花")],["世界の花",e=>e.tags.includes("世界の花")]]],
 ["パワーストーン",e=>e.kind==="パワーストーン",[["誕生石",e=>e.tags.some(t=>t.endsWith("月の誕生石"))],["そのほか",e=>!e.tags.some(t=>t.endsWith("月の誕生石"))]]],
 ["惑星",e=>e.kind==="惑星",[["太陽系",e=>!e.tags.includes("恒星")],["星",e=>e.tags.includes("恒星")]]],
 ["星座",e=>e.kind==="星座",[["火",e=>e.tags.includes("火のサイン")],["地",e=>e.tags.includes("地のサイン")],["風",e=>e.tags.includes("風のサイン")],["水",e=>e.tags.includes("水のサイン")]]],
 ["数字",e=>e.kind==="数字",[["一けたの数",e=>/^n[0-9]$/.test(e.id)],["縁起の良い数",e=>["n1","n3","n5","n7","n8"].includes(e.id)],["忌み数",e=>["n4","n9","n13","n666"].includes(e.id)],["宗教・スピリチュアル",e=>["n108","n666","angelnum","n11","n12","n22","n33"].includes(e.id)]]],
 ...FORTUNE_SOURCES.map(src=>[src.cat,e=>!!e.fortune&&e.fortune.src===src,src.subs.map(n=>[n,e=>!!e.fortune&&e.fortune.src===src&&e.fsub===n])])
];
const ENI={"開運":["開","#e0a020"],"願いごと":["願","#c98a1a"],"守り本尊":["尊","#a8762a"],"厄除け":["守","#5a5a6a"],"勝運":["勝","#d23a1c"],"商売繁盛":["商","#c99a00"],"学業":["学","#2f6fd6"],"縁結び":["縁","#d6489a"],"健康":["健","#3f9b3a"],"心の安らぎ":["安","#3f9b8a"],"未来":["未","#8e3fa8"]};
const GOOD=["開運","願いごと","守り本尊","厄除け","勝運","商売繁盛","学業","縁結び","健康","心の安らぎ","未来"];
let tab="すべて",sub="",good="",q="",gs=[];
let ga=[];const gmatch=e=>(!gs.length||gs.some(g=>e.en.includes(g)||e.sh.includes(g)))&&(!ga.length||ga.some(a=>e.at.includes(a)));const setA=a=>{ga=a;good=[...ga,...gs].join("・")};const setG=a=>{gs=a;good=[...ga,...gs].join("・")};
let grp="すべて";
try{const v=JSON.parse(localStorage.getItem("kz-tab")||"null");if(v&&TABS.some(t=>t[0]===v.t)){tab=v.t;sub=v.s||"";grp=v.g&&GROUPS.some(g=>g[0]===v.g)?v.g:"すべて"}}catch(_){}
const save=()=>{try{localStorage.setItem("kz-tab",JSON.stringify({t:tab,s:sub,g:grp}))}catch(_){}};
const CBG=new Set([]);
const cbg=e=>{if(!CBG.has(e.id)||!SC[e.id])return"";const sv=seed;seed=11;const g=SC[e.id]();seed=sv;return `<svg class="cbg" viewBox="560 40 520 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`};
const vlen=t=>[...t].reduce((a,c)=>a+(/[ -~｡-ﾟ]/.test(c)?.55:1),0);
const fitName=(t,max=9)=>{t=t.replace(/（.+?）/,"");const n=vlen(t);if(n<=max)return `<span class="fit" style="--n:${Math.max(n,4).toFixed(2)}">${esc(t)}</span>`;
 const ch=[...t];let best=-1,bd=1e9;const kind=c=>/[ァ-ヿ]/.test(c)?"k":/[ぁ-ゟ]/.test(c)?"h":/[一-龯々]/.test(c)?"j":"o";
 for(let i=1;i<ch.length;i++){const a=ch[i-1],b=ch[i];let ok=/[・／ 　＝=]/.test(a)||b==="（";let w=ok?0:(kind(a)!==kind(b)&&kind(a)!=="o"&&kind(b)!=="o"?3:99);if(w>=99)continue;const d=Math.abs(vlen(ch.slice(0,i).join(""))-n/2)+w;if(d<bd){bd=d;best=i}}
 if(best<0)return `<span class="fit" style="--n:${n.toFixed(2)}">${esc(t)}</span>`;
 const l1=ch.slice(0,best).join("").replace(/[ 　]$/,""),l2=ch.slice(best).join("").replace(/^[ 　]/,"");
 return `<span class="fit two" style="--n:${Math.max(vlen(l1),vlen(l2),4).toFixed(2)}">${esc(l1)}<br>${esc(l2)}</span>`};
const cardDesign=(()=>{
const T={"すべて":["#d4b77e","#211910","diamond"],"神":["#dabc7d","#211910","sun"],"仏":["#d7b36a","#41212c","lotus"],"神獣・霊獣":["#89c1a7","#10251f","cloud"],"神使":["#e0d3b3","#222222","gate"],"天使":["#c4d9ef","#192332","wing"],"悪魔":["#bd667a","#260c17","gothic"],"妖怪":["#aaa7c7","#171a28","moon"],"宇宙的存在":["#b1a0e7","#1b1731","galaxy"],"惑星":["#8baedb","#111d30","orbit"],"花":["#d5a9b7","#271922","flower"],"パワーストーン":["#b4a1d5","#22192c","gem"],"星座":["#a3b7eb","#151d32","star"],"数字":["#d4b687","#251e18","geometry"],"神・仏":["#e6ca8b","#211910","lotus"],"神獣・神使":["#89c5ac","#10251f","cloud"],"霊":["#bea2d8","#21172a","moon"],"宇宙":["#91b7e8","#111d30","orbit"],"自然":["#a8c88e","#1c2817","flower"],"占い":["#d8acd9","#2b192d","geometry"]};const theme=k=>T[k]||T['すべて'];const style=k=>`--c:${theme(k)[0]};--b:${theme(k)[1]}`;
const cpaths={sun:'M0 24V0H24 M4 19V4H19 M0 11Q14 15 11 0 M7 7L17 17',lotus:'M0 25V0H25 M1 1Q23 1 9 16Q13 3 1 1 M1 1Q1 23 16 9Q3 13 1 1 M3 3Q15 4 15 15Q4 15 3 3',cloud:'M0 24V0H24 M0 13Q10 20 12 9Q12 2 5 5Q1 9 7 10 M13 0Q20 10 9 12',gate:'M0 24V0H24 M4 4H21 M7 4V19 M4 9H17 M12 9V21',wing:'M0 26V0H26 M2 2Q8 15 25 6 M2 2Q15 8 6 25 M5 5Q14 12 20 10 M5 5Q12 14 10 20',gothic:'M0 25L3 3L25 0 M0 0L17 17L4 0 M0 4L17 17L0 0 M5 24L7 7L24 5',moon:'M0 24V0H24 M13 2A11 11 0 1 0 2 13A9 9 0 0 1 13 2Z M16 5L20 9M18 3V11',galaxy:'M0 22A22 22 0 0 0 22 0 M0 16A16 16 0 0 0 16 0 M0 0L17 17 M10 5L12 10L17 12L12 14L10 19L8 14L3 12L8 10Z',orbit:'M0 24V0H24 M2 17Q0 2 17 2 M6 21Q2 5 21 6 M8 8L19 19',flower:'M0 25V0H25 M3 3Q20 1 12 12Q1 20 3 3 M3 3Q15 9 20 20 M9 9Q18 6 17 15',gem:'M0 25V0H25 M0 0L13 4L17 17L4 13Z M13 4L4 13 M0 0L17 17 M0 19L19 0',star:'M0 25V0H25 M4 4L16 10L9 18 M4 4H8M6 2V6 M14 10H18M16 8V12',geometry:'M0 25V0H25 M4 4H20V20H4Z M4 4L20 20M20 4L4 20',diamond:'M0 24V0H24 M0 0L16 16L4 16Z'};
function frame(k,plate=false){const motif=theme(k)[2], w=plate?400:120,h=plate?185:190,scale=plate?1.5:1;return `<svg class="frame" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true"><path d="M12 4H${w-12}L${w-4} 12V${h-12}L${w-12} ${h-4}H12L4 ${h-12}V12Z" stroke-width="${plate?1.5:.8}" vector-effect="non-scaling-stroke"/><path d="M15 8H${w-15}L${w-8} 15V${h-15}L${w-15} ${h-8}H15L8 ${h-15}V15Z" stroke-width=".5" opacity=".65" vector-effect="non-scaling-stroke"/>${[[9,9,0],[w-9,9,90],[w-9,h-9,180],[9,h-9,270]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${scale})" stroke-width=".8" opacity=".8"><path d="${cpaths[motif]||cpaths.diamond}"/></g>`).join('')}<path d="M${w/2-5} ${h-7}L${w/2} ${h-12}L${w/2+5} ${h-7}L${w/2} ${h-2}Z" fill="currentColor" opacity=".85"/></svg>`}
/* 一覧カードの紋章用：カテゴリ紋様（角飾りから外側のL字を除いたもの） */
const glyph=k=>(cpaths[theme(k)[2]]||cpaths.diamond).replace(/^M0 \d+V0H\d+ ?/,"");
return {theme,frame,glyph};
})();
const sevenBuddhaSeals={
  bibashi:{ink:"#ecc28c",wash:"#9a594e66",art:'<path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(64 128) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(86 113) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(108 98) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(130 83) rotate(31.51)"/><path d="M0 12 Q-10 5 -11 -13 Q-4 -19 0 -14 Q4 -19 11 -13 Q10 5 0 12Z" fill="currentColor" fill-opacity=".15" transform="translate(152 68) rotate(31.51)"/><path d="M59 157 Q88 142 151 64" fill="none"/>'},
  shiki:{ink:"#ebe2ef",wash:"#75729a66",art:'<path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(0.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(45.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(90.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(135.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(180.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(225.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(270.00)"/><path d="M0 -7 Q-25 -27 0 -52 Q25 -27 0 -7Z" fill="currentColor" fill-opacity=".15" transform="translate(110 104) rotate(315.00)"/><circle cx="110" cy="104" r="7" fill="currentColor" fill-opacity=".15"/>'},
  bishafu:{ink:"#d5df9c",wash:"#6d813f66",art:'<path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(-63.03)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(-63.03)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(-31.51)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(-31.51)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(0.00)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(0.00)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(31.51)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(31.51)"/><path d="M0 0 Q-23 -29 0 -72 Q23 -29 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(106 135) rotate(63.03)"/><path d="M0 2 V-57" fill="none" transform="translate(106 135) rotate(63.03)"/><path d="M107 136 Q111 149 101 155" fill="none"/>'},
  kuruson:{ink:"#bbe1cb",wash:"#47796566",art:'<path d="M60 145 Q102 147 156 75" fill="none"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(72 140) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(72 140) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(87 128) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(87 128) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(102 116) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(102 116) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(117 104) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(117 104) rotate(78.50)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(132 92) rotate(-9.74)"/><path d="M0 0 Q-16 -12 0 -28 Q16 -12 0 0Z" fill="currentColor" fill-opacity=".15" transform="translate(132 92) rotate(78.50)"/>'},
  kunagon:{ink:"#f0b0a0",wash:"#a7465366",art:'<path d="M67 138 Q106 127 143 69 M111 111 Q129 113 153 107 M97 120 Q89 95 77 82" fill="none"/><circle cx="83" cy="106" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="83" cy="106" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="116" cy="131" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="116" cy="131" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="147" cy="117" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="147" cy="117" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="145" cy="85" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="145" cy="85" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="94" cy="83" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="94" cy="83" r="2" fill="currentColor" fill-opacity=".15"/><circle cx="111" cy="97" r="9" fill="currentColor" fill-opacity=".15"/><circle cx="111" cy="97" r="2" fill="currentColor" fill-opacity=".15"/>'},
  kashobutsu:{ink:"#dcc39f",wash:"#8d694b66",art:'<path d="M108 151 Q117 121 109 97 M61 99 Q109 78 160 99 M85 96 Q102 73 109 71 Q135 78 143 96 M72 102 V132 M91 94 V123 M139 94 V135 M152 98 V121 M109 146 Q89 148 80 155 M110 145 Q130 149 140 157" fill="none"/><circle cx="61" cy="94" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="80" cy="85" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="97" cy="78" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="121" cy="78" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="146" cy="86" r="4" fill="currentColor" fill-opacity=".15"/><circle cx="160" cy="93" r="4" fill="currentColor" fill-opacity=".15"/>'},
  shaka:{ink:"#f7dda0",wash:"#92783c70",art:'<path d="M110 167 Q113 141 110 121 M110 143 C97 125 61 115 66 86 C70 66 95 64 110 86 C125 64 150 66 154 86 C159 115 123 125 110 143Z" fill="currentColor" fill-opacity=".15"/><path d="M110 82 V142 M110 112 L83 93 M110 123 L137 101" fill="none"/>'}
};
/* 一覧カード：キャラクター画像は使わず、印の漢字・紋章・カテゴリ紋様で表す（詳細画面の画像は別） */
const cardHash=t=>[...t].reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,7);
const cardRing=e=>{
 const g=cardDesign.glyph(kd(e)),h=cardHash(e.id),n=8,a0=h%45;
 let o="";for(let i=0;i<n;i++){const a=a0+i*360/n;
  o+=`<g transform="rotate(${a}) translate(0 -76) rotate(-135) scale(.52)"><path d="${g}"/></g><circle r="1.6" transform="rotate(${a+180/n}) translate(0 -86)" fill="currentColor" stroke="none"/>`}
 return `<svg class="emb-ring" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle r="95" stroke-width=".9" opacity=".6"/><circle r="91" stroke-width=".5" opacity=".35"/><g stroke-width="1.6" opacity=".8">${o}</g><circle r="66" style="stroke:var(--c)" stroke-width="1.2" opacity=".75"/><circle r="70" style="stroke:var(--c)" stroke-width=".5" opacity=".5"/></svg>`};
const card=e=>{
 const seal=Object.hasOwn(sevenBuddhaSeals,e.id)?sevenBuddhaSeals[e.id]:null;
 const stamp=seal?`<svg viewBox="32 26 156 156" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="110" cy="104" r="75" stroke-width=".85" opacity=".58"/><circle cx="110" cy="104" r="68" stroke-width=".8" opacity=".34"/><g stroke-width="1.65">${seal.art}</g></svg>`:e.id==="satan"?`<span class="stamp-satan-glyph">${e.ch}</span>`:e.ch;
 const yomi=String(e.yomi||"").split("／")[0].trim();
 return `<a class="card vc em${seal?" seven-buddha-card":""}" data-kind="${esc(kd(e))}" href="#${e.id}" style="--c:${e.col};--k:${(TICON[kd(e)]||["","#c9a24a"])[1]};--frame-color:${cardDesign.theme(kd(e))[0]}${seal?`;--seal-ink:${seal.ink};--seal-wash:${seal.wash}`:""}">${cardDesign.frame(kd(e))}<span class="thumb emb" aria-hidden="true">${seal?"":cardRing(e)}<span class="stamp" style="--c:${e.col}">${stamp}</span>${yomi?`<span class="emb-yomi">${esc(yomi)}</span>`:""}</span><small class="no">${e.no}</small><b>${fitName(e.name)}</b></a>`;
};
const curTab=()=>TABS.find(t=>t[0]===tab)||TABS[0];
const TICON={"すべて":["全","#c9361b"],"神":["神","#c98a1a"],"仏":["仏","#b8862a"],"天使":["翼","#6a8ad0"],"悪魔":["魔","#a8203a"],"宇宙的存在":["星","#6a5ad0","宇宙"],"妖怪":["妖","#d0602a"],"神獣・霊獣":["獣","#2f9a6a","神獣"],"パワーストーン":["石","#9a5ad0","石"],"惑星":["惑","#3a6ad8"],"星座":["座","#4a5ab0"],"数字":["数","#d07a1a"],"タロットカード":["札","#b99ad9"],"神使":["使","#c87a3a"],"花":["花","#d06a9a"]};
const CAT={"すべて":"all","神":"kami","天使":"kami","仏":"hotoke","悪魔":"akuma","妖怪":"yokai","神獣・霊獣":"shinju","惑星":"cosmos","星座":"cosmos","宇宙的存在":"cosmos","数字":"kazu","タロットカード":"kazu","パワーストーン":"all","神使":"kami","花":"all"};
const GCAT={"神・仏":"kami","神獣・神使":"shinju","霊":"yokai","宇宙":"cosmos","自然":"all","占い":"kazu"};
let sub2="";
const inGroup=(e,g)=>g==="すべて"||GROUPS.find(x=>x[0]===g)[1].includes(kindOf(e));
const textOf=e=>e.fortune?e.text:[e.name,e.yomi,e.short,...e.tags,...e.keys,...e.en,...e.sh,...e.cards.map(c=>c[1])].join(" ");
/* 現在の条件（大分類・中分類・下位分類・内訳・テーマ/属性・フリーワード）に当てはまる項目 */
const selected=()=>{const t=q.trim(),T=curTab(),S=T[2].find(x=>x[0]===sub),S2=S?fortuneSub2(tab,sub).find(x=>x[0]===sub2):null;
 return allEntries().filter(e=>inGroup(e,grp)&&T[1](e)&&(!S||S[1](e))&&(!S2||S2[1](e))&&gmatch(e)&&(!t||textOf(e).includes(t)))};
const selLabel=()=>sub?(sub2?sub+"／"+sub2:sub):(tab!=="すべて"?tab:grp);
const renderTabs=()=>{document.body&&document.body.dataset&&(document.body.dataset.cat=(tab!=="すべて"&&CAT[tab])||GCAT[grp]||"all");
 const gF=e=>grp==="すべて"||GROUPS.find(g=>g[0]===grp)[1].includes(kindOf(e));
 $("tabs").innerHTML=[["すべて",null,"全","#c9361b"],...GROUPS].map(([n,cats,ic,col])=>{const c=allEntries().filter(e=>inGroup(e,n)).length;return `<button role="tab" data-g="${n}" aria-selected="${!isKinshipRoute()&&n===grp}" style="--c:${col}"><i aria-hidden="true">${ic}</i><span class="ln">${n}</span><span class="sn" aria-hidden="true">${n}</span><small>${c}</small></button>`}).join("")+(KINSHIP_ENABLED?`<button type="button" role="tab" data-kinship aria-selected="${isKinshipRoute()}" style="--c:#c5a675"><i aria-hidden="true">系</i><span class="ln">家系図</span><span class="sn" aria-hidden="true">家系図</span></button>`:"");
 const T=curTab();const cats=grp==="すべて"?TABS.slice(1).map(t=>t[0]):GROUPS.find(g=>g[0]===grp)[1];
 const row1=[["すべて",e=>gF(e)],...cats.map(c=>[c,TABS.find(t=>t[0]===c)[1]])].map(([n,f])=>{const c=allEntries().filter(e=>gF(e)&&f(e)).length;const ic=TICON[n]||["","#c9a24a"];return `<button data-c="${n}" aria-pressed="${n===tab}" style="--c:${ic[1]}">${n}<small>${c}</small></button>`}).join("");
 const row2=T[2].length&&tab!=="すべて"?[["すべて",T[1]],...T[2]].map(([n,f])=>{const c=allEntries().filter(e=>T[1](e)&&f(e)).length;const v=n==="すべて"?"":n;return `<button data-s="${v}" aria-pressed="${v===sub}">${n}<small>${c}</small></button>`}).join(""):"";
 $("subtabs").innerHTML=`<div class="crow">${row1}</div>${row2?`<div class="srow">${row2}</div>`:""}`;
 $("subtabs").hidden=false;typeof paintTop==="function"&&paintTop();keepSel();};
const keepSel=()=>{for(const r of document.querySelectorAll("#tabs,#subtabs .crow,#subtabs .srow")){const b=r.querySelector("[aria-selected=true],[aria-pressed=true]");if(b&&r.scrollWidth>r.clientWidth+2){const x=b.getBoundingClientRect(),y=r.getBoundingClientRect();r.scrollLeft+=x.left-y.left-(y.width-x.width)/2}}};
const VD_FAV_KEY="yaoyorozu-favorites-v1",VD_BOOKMARK='<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M5 2H19V25L12 19L5 25Z"/></svg>';
let vdFavorites=new Set(),vdFavMode=false,vdStorageOK=true;
try{const a=JSON.parse(localStorage.getItem(VD_FAV_KEY)||"[]");if(Array.isArray(a))vdFavorites=new Set(a.filter(x=>typeof x==="string"))}catch(_){vdStorageOK=false}
const vdFavButton=e=>`<button type="button" class="vd-bookmark vd-detail-fav" data-vd-fav="${esc(e.id)}" aria-pressed="${vdFavorites.has(e.id)}" aria-label="${vdFavorites.has(e.id)?"お気に入り解除":"お気に入り登録"}" title="${vdFavorites.has(e.id)?"お気に入り解除":"お気に入り登録"}">${VD_BOOKMARK}</button><span class="vd-storage" role="status" ${vdStorageOK?"hidden":""}>端末に保存できません</span>`;
const vdSyncFav=()=>{$("fav-open").setAttribute("aria-pressed",String(vdFavMode));document.querySelectorAll("[data-vd-fav]").forEach(b=>{const yes=vdFavorites.has(b.dataset.vdFav),label=yes?"お気に入り解除":"お気に入り登録";b.setAttribute("aria-pressed",String(yes));b.setAttribute("aria-label",label);b.title=label});document.querySelectorAll(".vd-storage").forEach(b=>b.hidden=vdStorageOK)};
const vdLeaveFav=()=>{vdFavMode=false;vdSyncFav()};
const vdScrollFav=()=>$("count")?.scrollIntoView({block:"start"});
const CARD_BATCH_SIZE=36;
let cardObserver=null;
const stopCardObserver=()=>{cardObserver?.disconnect();cardObserver=null};
const renderCardBatches=entries=>{
 stopCardObserver();
 const cards=$("cards"),more=$("cards-more");
 let shown=0;
 const append=()=>{
  const next=entries.slice(shown,shown+CARD_BATCH_SIZE);
  cards.insertAdjacentHTML("beforeend",next.map(entry=>entry.fortune?entry.fortune.src.card(entry.fortune.item):card(entry)).join(""));
  shown+=next.length;
  more.hidden=shown>=entries.length;
  if(more.hidden){
   if(document.activeElement===more)cards.lastElementChild?.focus({preventScroll:true});
   stopCardObserver();
  }
 };
 cards.innerHTML="";
 more.onclick=append;
 append();
 if(!more.hidden&&typeof IntersectionObserver==="function"){
  const observer=new IntersectionObserver(([entry])=>{
   if(cardObserver===observer&&entry.isIntersecting)append();
  },{rootMargin:"0px 240px 480px"});
  cardObserver=observer;
  observer.observe(more);
 }
};
const list=()=>{
 const r=vdFavMode?E.filter(e=>vdFavorites.has(e.id)):selected();
 $("active").innerHTML=!vdFavMode&&(q.trim()||gs.length||ga.length)?`<div class="actb">${q.trim()?`<button data-rm="q">「${esc(q.trim())}」<b>×</b></button>`:""}${ga.map(g=>`<button data-rma="${esc(g)}">属性：${esc(g)}<b>×</b></button>`).join("")}${gs.map(g=>`<button data-rm="${esc(g)}">${esc(g)}<b>×</b></button>`).join("")}<button class="actm" data-open-s>条件を変える</button></div>`:"";
 $("count").textContent=vdFavMode?`お気に入り（${r.length}）`:`${good?good+"／":""}${selLabel()}（${r.length}）`;
 document.querySelectorAll(".egrid button").forEach(x=>x.classList.toggle("on",x.dataset.eg===good));
 {const sh=$("show");if(typeof paintTop==="function"&&sh&&sh.dataset&&sh.dataset.g!==good){sh.dataset.g=good;paintTop()}}
 $("mzban").innerHTML=!vdFavMode&&SHOWMORE&&(tab==="すべて"||tab==="仏")&&!q.trim()?`<div class="mzban"><b>両界曼荼羅の地図</b><span>タップでほとけを探せる</span><div><a href="#kongokai">金剛界 →</a><a href="#taizokai">胎蔵界 →</a></div></div>`:"";
 const tarotVisible=!vdFavMode&&tab==="タロットカード";
 $("tarot-draw").hidden=!tarotVisible;
 if(tarotVisible&&!$("tarot-draw").innerHTML)$("tarot-draw").innerHTML=tarotDrawMarkup();
 const s2=!vdFavMode?fortuneSub2(tab,sub):[];
 $("tarot-list-filters").innerHTML=s2.length?`<div class="tarot-filters" role="group" aria-label="${esc(sub)}の内訳">${[["すべて",()=>true],...s2].map(([n,f])=>{const v=n==="すべて"?"":n;const c=allEntries().filter(e=>curTab()[1](e)&&curTab()[2].find(x=>x[0]===sub)[1](e)&&f(e)).length;return `<button type="button" data-sub2="${esc(v)}" aria-pressed="${v===sub2}">${n}<small>${c}</small></button>`}).join("")}</div>`:"";
 renderCardBatches(r);
 if(!r.length)$("cards").innerHTML=`<p class="empty">見つかりませんでした。ほかの言葉やタブで探してみてください。</p>`;
 if(vdFavMode&&!r.length)$("cards").innerHTML='<p class="empty">お気に入りはまだありません。</p>';
 for(const b of $("goods").children)b.setAttribute("aria-pressed",b.dataset.g===good);};
const heroBg=()=>{let st="";const R=(a,b)=>a+Math.random()*(b-a);for(let i=0;i<90;i++)st+=`<circle cx="${R(0,1200).toFixed(0)}" cy="${R(0,600).toFixed(0)}" r="${R(.6,2.2).toFixed(1)}" fill="#fff" opacity="${R(.35,1).toFixed(2)}"${i%6?"":` class="tw" style="animation-delay:${R(0,4).toFixed(1)}s"`}/>`;
 let rays="";for(let i=0;i<28;i++){const a=i*Math.PI*2/28,w=.05;rays+=`<path d="M0 0L${(Math.cos(a-w)*1400).toFixed(0)} ${(Math.sin(a-w)*1400).toFixed(0)}L${(Math.cos(a+w)*1400).toFixed(0)} ${(Math.sin(a+w)*1400).toFixed(0)}Z"/>`}
 const cl=(x,y,k,o)=>`<g opacity="${o}" transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="120" ry="34"/><ellipse cx="-60" cy="-18" rx="60" ry="34"/><ellipse cx="40" cy="-26" rx="70" ry="42"/><ellipse cx="100" cy="-6" rx="50" ry="26"/></g>`;
 return `<svg class="hbg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="hsun" cx="50%" cy="20%" r="75%"><stop offset="0" stop-color="#5a3e10"/><stop offset=".35" stop-color="#2a1c08"/><stop offset="1" stop-color="#0b0907"/></radialGradient><radialGradient id="hsg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff4d0" stop-opacity=".85"/><stop offset=".3" stop-color="#e8b850" stop-opacity=".45"/><stop offset="1" stop-color="#c99a30" stop-opacity="0"/></radialGradient><linearGradient id="hnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07061a"/><stop offset=".6" stop-color="#1a1236"/><stop offset="1" stop-color="#2e1a3e"/></linearGradient><radialGradient id="hmist" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9a6ad0" stop-opacity=".35"/><stop offset="1" stop-color="#9a6ad0" stop-opacity="0"/></radialGradient></defs>
 <g class="li"><rect width="1200" height="600" fill="url(#hsun)"/><g class="rays" transform="translate(600 110)" fill="#e8c060" opacity=".1">${rays}</g><circle cx="600" cy="110" r="190" fill="url(#hsg)"/><g fill="#c9a24a" opacity=".12">${cl(170,540,1.3,.9)}${cl(1030,560,1.5,.9)}${cl(620,610,1.8,.95)}${cl(380,470,.8,.6)}${cl(860,480,.9,.6)}</g></g>
 <g class="sh"><rect width="1200" height="600" fill="url(#hnight)"/>${st}<g transform="translate(1120 70)"><circle r="46" fill="#f6eecf"/><circle cx="20" cy="-10" r="43" fill="#0c0a20"/></g><ellipse cx="250" cy="560" rx="420" ry="120" fill="url(#hmist)"/><ellipse cx="950" cy="580" rx="460" ry="110" fill="url(#hmist)"/></g></svg>`};
const KINSHIP_ENABLED=false;
const KINSHIP_HASH="#kinship-chart";
const isKinshipRoute=()=>KINSHIP_ENABLED&&location.hash===KINSHIP_HASH;
const kinshipBirth={
 kagutsuchi:"伊邪那美命から",
 amaterasu:"伊邪那岐命の左目から",
 tsukuyomi:"伊邪那岐命の右目から",
 susanoo:"伊邪那岐命の鼻から"
};
const kinshipCard=(id,label="")=>{
 const entry=id?byId[id]:null;
 const portrait=entry&&(entry.real||(entry.img&&entry.img.replace(".webp","_l.webp")));
 const name=entry?entry.name.replace(/（.*$/,""):label;
 const birth=kinshipBirth[id];
 const contents=`<span class="kin-portrait" aria-hidden="true">${portrait?`<img src="${esc(U(portrait))}" alt="" loading="lazy" decoding="async">`:`<span class="kin-mark">${esc(entry?.ch||name[0])}</span>`}</span>
  <strong>${esc(name)}</strong>${birth?`<span class="kin-birth">${esc(birth)}</span>`:""}`;
 return entry?`<a class="kin-node" data-kind="${esc(kd(entry))}" href="#${esc(entry.id)}">${contents}</a>`:`<div class="kin-node" data-kind="神">${contents}</div>`;
};
const kinshipOrigins=[
 "amenominakanushi","takamimusubi","kamimusubi","umashiashikabi","amenotokotachi"
];
const kinshipGenerations=[
 [["kuninotokotachi"]],
 [[null,"豊雲野神"]],
 [[null,"宇比地邇神"],[null,"須比智邇神"]],
 [[null,"角杙神"],[null,"活杙神"]],
 [[null,"意富斗能地神"],[null,"大斗乃弁神"]],
 [[null,"淤母陀琉神"],[null,"阿夜訶志古泥神"]]
];
const kinshipDescendantRow=(classes,cards)=>`<div class="kin-descendant-row ${classes}">${cards.map(([id,label])=>`<div>${kinshipCard(id,label)}</div>`).join("")}</div>`;
const kinshipDescendants=()=>`
 <div class="kin-descent-stem kin-descent-first"></div>
 ${kinshipDescendantRow("kin-couple kin-couple-first",[["ninigi"],["konohana"]])}
 <div class="kin-descent-stem kin-descent-couple-first"></div>
 ${kinshipDescendantRow("kin-sibling-row kin-four-children kin-hoori-family",[["hoderi"],[null,"火須勢理命"],["hoori"],["toyotamahime"]])}
 <div class="kin-descent-stem kin-descent-hoori"></div>
 ${kinshipDescendantRow("kin-couple kin-couple-last",[["tamayori"],["ugaya"]])}
 <div class="kin-descent-stem kin-descent-couple-last"></div>
 ${kinshipDescendantRow("kin-sibling-row kin-four-children",[[null,"五瀬命"],[null,"稲氷命"],[null,"御毛沼命"],["jimmu"]])}`;
const kinshipMarkup=()=>`<section class="band kinship" aria-labelledby="kinship-heading"><div class="wrap">
 <h2 id="kinship-heading">家系図</h2>
 <div class="kin-zoom" role="group" aria-label="家系図の表示倍率">
  <button type="button" data-kin-zoom="-10" aria-label="縮小">−</button>
  <button type="button" data-kin-zoom="100" aria-label="表示倍率を100%に戻す"><output id="kin-zoom-level" aria-live="polite">100%</output></button>
  <button type="button" data-kin-zoom="10" aria-label="拡大">＋</button>
 </div>
 <div class="kin-viewport" id="kin-viewport" tabindex="0" role="region" aria-label="家系図。枠内をスクロールできます">
 <div class="kin-sheet" id="kin-sheet">
  <section class="kin-era"><h3>天地のはじまり · 別天神</h3>
  <ol class="kin-origins">${kinshipOrigins.map(id=>`<li>${kinshipCard(id)}</li>`).join("")}</ol></section>
  <section class="kin-era"><h3>神世七代</h3>
  <ol class="kin-generations">${kinshipGenerations.map((group,i)=>`<li><span>第${i+1}代</span><div>${group.map(([id,name])=>kinshipCard(id,name)).join("")}</div></li>`).join("")}</ol>
  <p>第7代</p>
  <div class="kin-family">
  <div class="kin-pair">
   <div>${kinshipCard("izanagi")}</div>
   <div>${kinshipCard("izanami")}</div>
  </div>
  <div class="kin-shared-child" aria-label="伊邪那岐命と伊邪那美命の子">
   <div>${kinshipCard("kagutsuchi")}</div>
  </div>
  <ul class="kin-children" aria-label="伊邪那岐命の禊で生まれた三貴子">
   <li>${kinshipCard("amaterasu")}
    <ul class="kin-line" aria-label="天照大御神の系譜">
     <li>${kinshipCard("oshihomimi")}</li>
    </ul>
   </li>
   <li>${kinshipCard("tsukuyomi")}</li>
   <li>${kinshipCard("susanoo")}</li>
  </ul>${kinshipDescendants()}</div></section>
  <p class="kin-source">國學院大學『古事記』解説 ／ <a href="https://kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/01-Studies-on-the-Kojiki-Chapter-1-Heaven-and-Earth-First-Become-Active.pdf">天地のはじまり</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/wp-content/uploads/2025/03/02-Studies-on-the-Kojiki-Chapter-2-The-Seven-Generations-of-the-Age-of-Deities.pdf">神世七代</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/shinmei/izanakinokami/">禊</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/shinmei/masakatsuakatsukachihayahiamenooshihomiminomikoto/">誓約・天孫降臨</a> ／ <a href="https://kojiki.kokugakuin.ac.jp/about-kojiki/outline/">神武天皇まで</a></p>
 </div></div></div></section>`;
const bindKinshipZoom=()=>{
 const viewport=$("kin-viewport"),sheet=$("kin-sheet"),level=$("kin-zoom-level");
 const controls=viewport.previousElementSibling;
 let zoom=100;
 const setZoom=value=>{
  const next=Math.max(60,Math.min(160,value));
  const ratio=next/zoom;
  const left=(viewport.scrollLeft+viewport.clientWidth/2)*ratio-viewport.clientWidth/2;
  const top=(viewport.scrollTop+viewport.clientHeight/2)*ratio-viewport.clientHeight/2;
  zoom=next;
  sheet.style.zoom=zoom/100;
  level.value=zoom+"%";
  viewport.scrollLeft=left;viewport.scrollTop=top;
  controls.querySelector('[data-kin-zoom="-10"]').disabled=zoom===60;
  controls.querySelector('[data-kin-zoom="10"]').disabled=zoom===160;
 };
 controls.addEventListener("click",event=>{
  const button=event.target.closest("[data-kin-zoom]");
  if(!button)return;
  const step=Number(button.dataset.kinZoom);
  setZoom(step===100?100:zoom+step);
 });
};
const top=(showKinship=false)=>{
 const d=new Date(),td=E[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%E.length];
 $("app").innerHTML=`<header class="thero band" data-yy="">${heroBg()}<div class="wrap tgrid">
<div><div class="tlogo"><span class="seal" aria-hidden="true">八百万</span><h1 class="big">八百万図鑑</h1></div><p class="kick" id="kick"></p><p class="sub" id="tsub" style="margin-top:10px"></p>
<div class="tchips"><span>収録 <b>${allEntries().length}</b> 項目</span></div>
</div>
<div class="show" id="show" aria-live="polite"></div>
</div></header>
<div class="tabbar"><div class="wrap"><div class="tabs" id="tabs" role="tablist" aria-label="種類"></div></div></div>
<div class="band listtop" style="padding-top:0" ${showKinship?"hidden":""}><div class="wrap fl">
<div class="chips subtabs" id="subtabs"></div>
<details class="gfilter" open hidden><summary>ご利益でしぼりこむ</summary><div class="chips" id="goods" style="margin-top:10px">${GOOD.map(g=>`<button data-g="${g}">${g}</button>`).join("")}</div></details>
<div id="mzban"></div><div id="active"></div><section id="tarot-draw" aria-labelledby="tarot-draw-heading" hidden></section><h2 id="count" style="margin-top:8px"></h2>
<div id="tarot-list-filters"></div>
<div class="cards" id="cards"></div>
<button type="button" id="cards-more" aria-controls="cards" hidden>さらに表示</button>
</div></div>${showKinship?kinshipMarkup():""}`;
 renderTabs();
 document.querySelector(".tchips").addEventListener("click",e=>{const b=e.target.closest("button[data-jt]");if(!b)return;tab=b.dataset.jt;sub="";sub2="";save();renderTabs();list();document.querySelector(".tabbar").scrollIntoView({behavior:"smooth"})});
 $("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(KINSHIP_ENABLED&&b.hasAttribute("data-kinship")){location.hash=KINSHIP_HASH;return}vdLeaveFav();grp=b.dataset.g;tab="すべて";sub="";sub2="";save();if(showKinship){location.hash="";return}renderTabs();list()});
 $("subtabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;vdLeaveFav();if(b.dataset.c!==undefined){tab=b.dataset.c;sub=""}else sub=b.dataset.s;sub2="";save();renderTabs();list()});
 $("tarot-draw").addEventListener("click",event=>{
  const reset=event.target.closest("[data-tarot-reset]");
  const slot=event.target.closest("[data-tarot-draw-slot]");
  if(!reset&&!slot)return;
  const index=reset?0:Number(slot.dataset.tarotDrawSlot);
  if(reset)tarotSpread.fill(null);else drawTarotSlot(index);
  $("tarot-draw").innerHTML=tarotDrawMarkup();
  $("tarot-draw").querySelector(reset?'[data-tarot-draw-slot="0"]':`[data-tarot-result-slot="${index}"]`)?.focus({preventScroll:true});
 });
 $("tarot-list-filters").addEventListener("click",event=>{
  const button=event.target.closest("[data-sub2]");
  if(!button)return;
  sub2=button.dataset.sub2;
  paintTop();list();
  $("tarot-list-filters").querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
 });
 $("goods").addEventListener("click",e=>{const b=e.target.closest("button");if(b){good=good===b.dataset.g?"":b.dataset.g;list()}});
 if(good)$("goods").parentElement.open=true;
 if(showKinship)bindKinshipZoom();else list();};

