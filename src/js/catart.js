/* 一覧の分類タブ：トップの山水の絵（山の重なりと日輪）と同じ作りで、分類ごとに描いた小さな風景。
   120×72。空・遠い山・中の山・手前の山の4色と、分類を表す図案で構成する。 */
const CAT_SCENE={
 "すべて":{sky:["#f3e8d2","#e8d6b4"],far:"#cdb89a",mid:"#9fb3a0",near:"#3f6a5c",sun:"#d98b5f",acc:"#c9a66f",m:"sun",trees:1},
 "神・仏":{sky:["#f6e7bf","#efd28e"],far:"#d9bd7a",mid:"#b9984e",near:"#7a5a2a",sun:"#e9b94a",acc:"#b8903a",m:"lotus"},
 "神獣・神使":{sky:["#dff0e4","#bfe0cb"],far:"#9cc9b0",mid:"#5f9d84",near:"#2f6a58",sun:"#f6f3e6",acc:"#2f6a58",m:"fox"},
 "霊":{sky:["#cfc8e6","#a79dcb"],far:"#8a7fb4",mid:"#675c97",near:"#3d3566",sun:"#f4efd8",acc:"#e5dfff",m:"moon"},
 "宇宙":{sky:["#20315f","#3f5fa8"],far:"#3a4f8c",mid:"#28396f",near:"#172349",sun:"#9bb8ee",acc:"#cfe0ff",m:"planet"},
 "自然":{sky:["#e9f0d8","#cfe2b4"],far:"#b2cf94",mid:"#78a965",near:"#386a3f",sun:"#f0c875",acc:"#386a3f",m:"sun",trees:2},
 "神秘":{sky:["#e5d9f2","#c6b0e3"],far:"#a68cd0",mid:"#7f64b3",near:"#4c3a82",sun:"#f0e6ff",acc:"#6a4fa6",m:"eye"},
 "異界":{sky:["#d9d4ee","#b3accf"],far:"#9a93c4",mid:"#6f6aa3",near:"#3a3768",sun:"#f3e9d2",acc:"#a93a3a",m:"torii"},
 "概念":{sky:["#efe2d0","#e2c9a8"],far:"#d1b48e",mid:"#b28f68",near:"#7c5a3c",sun:"#fff6e6",acc:"#ae8957",m:"rings"},
 "哲学":{sky:["#d9e6ec","#b6cfdb"],far:"#9dbac9",mid:"#6f96ab",near:"#3b6479",sun:"#f4efe0",acc:"#558da3",m:"book"},
 "エネルギー":{sky:["#d5eeee","#a9dbdc"],far:"#83c3c5",mid:"#4fa0a4",near:"#23696f",sun:"#f6ffff",acc:"#2a9aa0",m:"pulse"},
 "科学":{sky:["#d8e4f6","#b3c9ec"],far:"#92b0e0",mid:"#6489cb",near:"#36579a",sun:"#f2f7ff",acc:"#4a8ad8",m:"atom"},
 "占い":{sky:["#f7e0c6","#f0c08e"],far:"#e0a56d",mid:"#c27a3e",near:"#7d4a22",sun:"#fff2d6",acc:"#d07a1a",m:"star"}
};
let catArtN=0;
const FRONT=new Set(["lotus","fox","eye","torii","book","flower","gem","heart","hourglass","tri","card","wing","horn","ghost","pillar","rune","num","chakra","tool","luck"]);
const catArt=(n,scene,cls="cat-art")=>{const s=scene||CAT_SCENE[n]||CAT_SCENE["すべて"],id="cg"+(catArtN++),sun=(cx=60,cy=34,r=11)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${s.sun}"/><circle cx="${cx}" cy="${cy}" r="${r+6}" fill="none" stroke="${s.acc}" stroke-width=".7" opacity=".45"/><circle cx="${cx}" cy="${cy}" r="${r+13}" fill="none" stroke="${s.acc}" stroke-width=".6" opacity=".28"/>`;
 const M={
  sun:()=>sun(),
  lotus:()=>`<g stroke="${s.acc}" stroke-width=".8" stroke-linecap="round">${[...Array(8)].map((_,i)=>`<path d="M60 34v-23" transform="rotate(${i*45+22.5} 60 34)" opacity=".5"/>`).join("")}</g>`+sun(60,34,10)+`<g fill="#fff8ea" stroke="${s.acc}" stroke-width=".9" transform="translate(0 -13)"><path d="M60 64q-8-9 0-20 8 11 0 20Z"/><path d="M60 64q-13-2-17-12 11-1 17 12Z"/><path d="M60 64q13-2 17-12-11-1-17 12Z"/></g>`,
  fox:()=>sun(60,32,12)+`<g transform="translate(0 -9)"><path d="M46 54l2-16 8 7q4-1.500 8 0l8-7 2 16q-4 9-14 10-10-1-14-10Z" fill="${s.near}"/><path d="M56 53h.01M64 53h.01" stroke="${s.sun}" stroke-width="2.400" stroke-linecap="round"/></g>`,
  moon:()=>`<path d="M66 18a15 15 0 1 0 8 27 12 12 0 0 1-8-27Z" fill="${s.sun}"/>`+`<g fill="#fff" opacity=".75"><path d="M26 50c-4-3-3-9 1-12 1 4 5 5 4 9-.5 2-2.500 4-5 3Z"/><path d="M92 44c-3-3-2-8 1-10 1 3 4 4 3 7-.5 2-2.500 4-4 3Z"/><path d="M84 58c-3-2-2-6 0-8 1 2 3 3 2 5-.5 2-1.500 3-2 3Z"/></g>`,
  planet:()=>`<g fill="${s.acc}"><circle cx="14" cy="14" r="1"/><circle cx="30" cy="26" r=".8"/><circle cx="96" cy="12" r="1.100"/><circle cx="108" cy="30" r=".8"/><circle cx="78" cy="20" r=".7"/><circle cx="44" cy="10" r=".7"/></g><circle cx="60" cy="34" r="12" fill="${s.sun}"/><ellipse cx="60" cy="34" rx="22" ry="5.500" fill="none" stroke="${s.acc}" stroke-width="1.600" transform="rotate(-18 60 34)"/>`,
  eye:()=>`<g stroke="${s.acc}" stroke-width=".8" opacity=".6">${[...Array(7)].map((_,i)=>`<path d="M60 34v-26" transform="rotate(${-60+i*20} 60 34)"/>`).join("")}</g><path d="M38 34q22-19 44 0-22 19-44 0Z" fill="#fff9ee"/><circle cx="60" cy="34" r="7" fill="${s.near}"/><circle cx="60" cy="34" r="2.800" fill="${s.sun}"/>`,
  torii:()=>`<circle cx="86" cy="20" r="7" fill="${s.sun}"/><g fill="${s.acc}"><rect x="46" y="32" width="3.500" height="26"/><rect x="70.500" y="32" width="3.500" height="26"/><path d="M40 29q20 4 40 0l-1.500 4q-18.500 3-37 0Z"/><rect x="45" y="37" width="30" height="2.600"/></g>`,
  rings:()=>`<circle cx="51" cy="34" r="15" fill="${s.sun}" opacity=".7" stroke="${s.acc}" stroke-width="1"/><circle cx="69" cy="34" r="15" fill="${s.sun}" opacity=".7" stroke="${s.acc}" stroke-width="1"/>`,
  book:()=>sun(60,24,9)+`<path d="M42 56q18-6 36 0V40q-18-6-36 0Z" fill="#fffaf0"/><path d="M60 37v17" stroke="${s.acc}" stroke-width="1"/><path d="M47 43q6-1 10 .5M47 48q6-1 10 .5M63 43.500q4-1.500 10-.5M63 48.500q4-1.500 10-.5" stroke="${s.acc}" stroke-width=".7" fill="none"/>`,
  pulse:()=>`<circle cx="60" cy="34" r="22" fill="${s.sun}" opacity=".35"/><circle cx="60" cy="34" r="13" fill="${s.sun}" opacity=".8"/><path d="M8 40h28l6-16 9 32 7-22 6 6h48" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`,
  atom:()=>`<g fill="none" stroke="${s.sun}" stroke-width="1.400">${[0,60,120].map(r=>`<ellipse cx="60" cy="34" rx="22" ry="8" transform="rotate(${r} 60 34)"/>`).join("")}</g><circle cx="60" cy="34" r="4" fill="${s.sun}"/>`,
  flower:()=>`<g fill="${s.sun}" stroke="${s.acc}" stroke-width=".8">${[...Array(6)].map((_,i)=>`<ellipse cx="60" cy="21" rx="6" ry="10" transform="rotate(${i*60} 60 34)"/>`).join("")}</g><circle cx="60" cy="34" r="5" fill="${s.acc}"/>`,
  gem:()=>`<path d="M44 26l8-10h16l8 10-16 22Z" fill="${s.sun}" stroke="${s.acc}" stroke-width="1"/><path d="M44 26h32M52 16l8 32 8-32" fill="none" stroke="${s.acc}" stroke-width=".8"/>`,
  wave:()=>`<g fill="none" stroke="${s.sun}" stroke-width="2" stroke-linecap="round">${[0,1,2].map(i=>`<path d="M14 ${22+i*10}q11-12 23 0t23 0 23 0 23 0" opacity="${1-i*.25}"/>`).join("")}</g>`,
  heart:()=>`<path d="M60 52 40 32c-8-12 9-20 20-8 11-12 28-4 20 8Z" fill="${s.sun}" stroke="${s.acc}" stroke-width="1"/>`,
  hourglass:()=>`<path d="M46 14h28M46 54h28M49 14c0 14 11 14 11 20 0-6 11-6 11-20M49 54c0-14 11-14 11-20 0 6 11 6 11 20Z" fill="${s.sun}" fill-opacity=".6" stroke="${s.acc}" stroke-width="1.6" stroke-linejoin="round"/>`,
  tri:()=>`<g fill="none" stroke="${s.sun}" stroke-width="1.6"><circle cx="60" cy="34" r="18"/><path d="M60 14 77 44H43Z"/><path d="M60 54 43 24h34Z" opacity=".6"/></g>`,
  card:()=>`<rect x="46" y="10" width="28" height="46" rx="3" fill="#fffaf0" stroke="${s.acc}" stroke-width="1.2"/><path d="M60 22l3 9 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1Z" fill="${s.sun}" stroke="${s.acc}" stroke-width=".7"/>`,
  wing:()=>sun(60,28,8)+`<g fill="#fffaf0" stroke="${s.acc}" stroke-width=".9"><path d="M54 32q-10-14-30-14 3 12 12 18-7 0-11-2 6 10 22 9 4 0 7-3Z"/><path d="M66 32q10-14 30-14-3 12-12 18 7 0 11-2-6 10-22 9-4 0-7-3Z"/></g>`,
  horn:()=>`<circle cx="60" cy="34" r="13" fill="${s.sun}"/><g fill="${s.acc}"><path d="M49 28q-7-4-6-15 8 3 11 11Z"/><path d="M71 28q7-4 6-15-8 3-11 11Z"/></g>`,
  ghost:()=>`<path d="M46 56V34a14 14 0 0 1 28 0v22l-5-5-4 5-5-5-5 5-4-5Z" fill="${s.sun}" opacity=".92"/><g fill="${s.near}"><circle cx="55" cy="33" r="2"/><circle cx="65" cy="33" r="2"/></g>`,
  pillar:()=>sun(60,22,8)+`<g fill="${s.sun}" stroke="${s.acc}" stroke-width=".8"><path d="M40 28 60 16l20 12Z"/><rect x="44" y="30" width="5" height="22"/><rect x="57.500" y="30" width="5" height="22"/><rect x="71" y="30" width="5" height="22"/><rect x="40" y="52" width="40" height="3"/></g>`,
  rune:()=>sun(60,34,17)+`<path d="M54 22v26M54 22l12 7-12 8M54 37l12 11" fill="none" stroke="${s.acc}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>`,
  num:()=>`<circle cx="60" cy="34" r="19" fill="${s.sun}" opacity=".85"/><text x="60" y="44" text-anchor="middle" font-size="28" font-family="serif" font-weight="700" fill="${s.acc}">7</text>`,
  chakra:()=>`<g fill="${s.sun}" stroke="${s.acc}" stroke-width=".8">${[...Array(8)].map((_,i)=>`<ellipse cx="60" cy="19" rx="4.500" ry="9" transform="rotate(${i*45} 60 34)"/>`).join("")}</g><circle cx="60" cy="34" r="6" fill="${s.acc}"/>`,
  tool:()=>`<g fill="none" stroke="${s.sun}" stroke-width="2.200" stroke-linecap="round"><path d="M60 14v40M52 20q8 4 16 0M52 48q8-4 16 0"/><circle cx="60" cy="34" r="5" fill="${s.acc}"/></g>`,
  luck:()=>`<circle cx="60" cy="38" r="16" fill="${s.sun}" stroke="${s.acc}" stroke-width="1"/><g fill="${s.acc}"><circle cx="54" cy="35" r="2"/><circle cx="66" cy="35" r="2"/><path d="M54 45q6 4 12 0" fill="none" stroke="${s.acc}" stroke-width="1.400"/></g>`,
  star:()=>`<path d="M60 14l4 15 15 5-15 5-4 15-4-15-15-5 15-5Z" fill="${s.sun}"/><path d="M90 16a8 8 0 1 0 5 13 6.500 6.500 0 0 1-5-13Z" fill="${s.sun}" opacity=".85"/><g fill="${s.sun}"><circle cx="24" cy="20" r="1.200"/><circle cx="34" cy="38" r=".9"/><circle cx="100" cy="44" r="1"/></g>`
 };
 let trees="";if(s.trees){const k=s.trees===2?16:9;for(let i=0;i<k;i++){const x=(i*127%112)+4,y=56+(i*53%10),h=7+(i*31%6);trees+=`<path d="M${x} ${y}l-3 ${h}h6Z"/>`}trees=`<g fill="${s.near}">${trees}</g>`}
 return `<svg class="${cls}" viewBox="0 0 120 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient></defs><rect width="120" height="72" fill="url(#${id})"/>${FRONT.has(s.m)?"":M[s.m]()}<path d="M0 46Q16 34 32 41T62 37 92 42 120 35V72H0Z" fill="${s.far}"/>${FRONT.has(s.m)?M[s.m]():""}<path d="M0 54Q22 44 42 51T82 49 120 51V72H0Z" fill="${s.mid}"/><path d="M0 62Q26 55 52 59T104 57 120 59V72H0Z" fill="${s.near}"/>${trees}</svg>`};

/* 中分類の小さな絵：大分類（CAT_SCENE）の色を引き継ぎ、中分類ごとの図案に替える。 [大分類, 図案, 上書き] */
const MID_SCENE={
 "神":["神・仏","sun"],"仏":["神・仏","lotus"],
 "神獣・霊獣":["神獣・神使","fox"],"神使":["神獣・神使","fox",{sun:"#fff6e0",acc:"#c9a24a"}],
 "天使":["霊","wing"],"悪魔":["霊","horn",{sky:["#4a2030","#2b1220"],far:"#6a2a3a",mid:"#4a1c2c",near:"#240d16",sun:"#d23048",acc:"#7a1428"}],"妖怪":["霊","ghost"],
 "宇宙的存在":["宇宙","star"],"惑星":["宇宙","planet"],
 "花":["自然","flower",{sun:"#f6c6d6",acc:"#d77a9a"}],"パワーストーン":["自然","gem",{sun:"#bfe8ee",acc:"#4aa0b0"}],
 "図形":["神秘","tri"],"神具・法具":["神秘","tool",{sun:"#e8d08a",acc:"#9a7424"}],"縁起物":["神秘","luck",{sun:"#f4b4a0",acc:"#c24a3a"}],"文字":["神秘","book"],"曼荼羅":["神秘","lotus"],
 "天界・神域":["異界","sun",{sky:["#f6ecc8","#efd78e"],sun:"#fff6d0",acc:"#c9a24a"}],"浄土・仏国土":["異界","lotus",{sky:["#f6e0ea","#efc0d4"],acc:"#c9709a"}],
 "冥界・死後世界":["異界","moon",{sky:["#9a9ac8","#6a6a9c"]}],"地獄・刑罰世界":["異界","pulse",{sky:["#f0b8a0","#d97a60"],sun:"#ffe0a8",near:"#5a1c14",mid:"#8a3224",far:"#b8503c"}],
 "理想郷・楽園":["異界","flower",{sky:["#dff0d4","#b8e0b0"],far:"#a0d09a",mid:"#6fb070",near:"#2f6a48",sun:"#fff0b0",acc:"#e0a840"}],"魔境・精霊界":["異界","ghost",{sky:["#c4d8d0","#98bdb4"],far:"#78a49c",mid:"#4f847c",near:"#27504a"}],
 "狭間・境界領域":["異界","torii"],"宇宙・世界構造":["異界","planet",{sky:["#2a3a70","#4a62a8"],far:"#3a4f8c",mid:"#28396f",near:"#172349",sun:"#9bb8ee",acc:"#cfe0ff"}],
 "感情":["概念","heart",{sun:"#f6b8c4",acc:"#c85a74"}],"時間・運命":["概念","hourglass"],"心・意識":["概念","eye"],"人生・価値":["概念","gem",{sun:"#fff0c0",acc:"#b8903a"}],
 "思想・智慧":["哲学","pillar"],"哲学者":["哲学","book"],
 "音・周波数":["エネルギー","wave"],"チャクラ":["エネルギー","chakra"],"気・オーラ":["エネルギー","pulse"],
 "元素":["科学","atom"],
 "星座":["占い","star"],"数字":["占い","num"],"ルーン文字":["占い","rune"],"タロットカード":["占い","card"]
};
const midArt=n=>{const d=MID_SCENE[n];if(!d)return"";const base=CAT_SCENE[d[0]]||CAT_SCENE["すべて"];return catArt(n,{...base,m:d[1],trees:0,...(d[2]||{})},"mid-art")};
