/* ---------- mandala maps ---------- */
const MZ={
taizokai:[{t:"胎蔵界曼荼羅の地図",d:"上が東。地名のように、ほとけたちの住む場所（院）が広がっています。ほとけの印をタップするとそのページへ、院の名前をタップすると説明が出ます。",vb:[900,1000],cmp:["東","南","西","北"],
 r:[["gai","外金剛部院",0,0,900,1000,"#c9b48a"],["monjuin","文殊院",70,70,760,90,"#e3c9a0"],["shakain","釈迦院",150,160,600,90,"#e8d4a8"],["henchi","遍知院",290,250,320,90,"#f0dcae"],
  ["jizoin","地蔵院",70,160,80,680,"#d8c7a0",1],["jogaiin","除蓋障院",750,160,80,680,"#d8c7a0",1],["kannonin","観音院",150,250,140,500,"#e9cdb4",1],["kongoshu","金剛手院",610,250,140,500,"#cfd2dc",1],
  ["chudai","中台八葉院",290,340,320,320,"#f3d9b0"],["jimyo","持明院",290,660,320,90,"#e2c6b8"],["kokuzoin","虚空蔵院",150,750,600,90,"#e8d4a8"],["soshitsuji","蘇悉地院",70,840,760,90,"#e3c9a0"]],
 p:[["monju",450,120,"文殊"],["shaka",450,210,"釈迦"],["issaichiin",370,300,"智印"],["butsugen",450,300,"仏眼"],["juntei",530,300,"准胝"],
  ["dainichi",450,500,"大日",34],["hodo",450,410,"宝幢"],["kaifuke",540,500,"開敷華王"],["amida",450,590,"無量寿"],["tenkurai",360,500,"天鼓雷音"],["fugen",518,432,"普賢"],["monju",518,568,"文殊"],["shokannon",382,568,"観音"],["miroku",382,432,"弥勒"],
  ["hannya",450,705,"般若",22],["fudo",375,705,"不動",22],["gozanze",525,705,"降三世",22],["daiitoku",580,705,"大威徳",18],
  ["kokuzo",400,795,"虚空蔵"],["senju",500,795,"千手"],["juichimen",450,885,"十一面"],["jizo",110,500,"地蔵"],["jogaisho",790,500,"除蓋障"],["kongosatta",680,500,"金剛薩埵"],
  ["shokannon",190,300,"聖観音",18],["fukukenjaku",255,300,"不空羂索",18],["byakue",190,395,"白衣",18],["tara",255,395,"多羅",18],["bikuchi",190,490,"毘倶胝",18],["hae",255,490,"葉衣",18],["daizuiku",190,585,"大随求",18],["batou",255,585,"馬頭",18],["nyoirin",190,680,"如意輪",18],["seishi",255,680,"勢至",18],
  ["taishaku",450,26,"帝釈天",18],["nitten",330,26,"日天",18],["bonten",570,26,"梵天",18],["ishanaten",35,30,"伊舎那天",18],["katen",865,30,"火天",18],["enmaten",865,500,"焔摩天",18],["kangiten",865,330,"歓喜天",18],["kishimojin",865,680,"鬼子母神",18],
  ["rasetsuten",865,970,"羅刹天",18],["suiten",450,970,"水天",18],["gatten",330,970,"月天",18],["chiten",570,970,"地天",18],["futen",35,970,"風天",18],["bishamon",35,500,"毘沙門天",18],["kuyo",35,330,"九曜",18],["nijuhasshuku",35,680,"二十八宿",18],
  ["daikoku",700,970,"大黒天",18],["benzaiten",200,970,"弁財天",18],["dakiniten",700,26,"荼枳尼天",18]],
 m:{gai:"いちばん外側。インドの神々や星の神が、仏教の守り神としてぐるりと囲みます。十二天は方角どおりにならびます。",monjuin:"文殊菩薩を中心とした、智慧の院です。",shakain:"お釈迦さまを中心とした院です。",henchi:"すべての仏の智慧を表す院。中心は炎の三角形です。",
  jizoin:"地蔵菩薩を中心とした院です。",jogaiin:"心のふたを取り除く、除蓋障菩薩の院です。",kannonin:"蓮華部院ともいい、観音のなかまが集まる院です。",kongoshu:"金剛部院ともいい、金剛薩埵を中心とした、力強い智慧の院です。",
  chudai:"八枚の蓮の花びらの中心に大日如来。東西南北に四仏、その間に四菩薩が座ります。",jimyo:"般若菩薩を中心に、明王たちがならぶ院です。",kokuzoin:"虚空蔵菩薩を中心とした院。千手観音もここにいます。",soshitsuji:"願いの成就を表す院です。"},
 deco:()=>{let o="";for(let i=0;i<8;i++){const a=i*45-90,r=a*Math.PI/180,x=450+92*Math.cos(r),y=500+92*Math.sin(r);o+=`<ellipse cx="${x}" cy="${y}" rx="44" ry="58" transform="rotate(${a+90} ${x} ${y})" fill="#f7b8a0" stroke="#b8503a" stroke-width="1.5" opacity=".75"/>`}
  return `<circle cx="450" cy="500" r="150" fill="none" stroke="#b8503a" stroke-width="2" stroke-dasharray="6 5"/>${o}<circle cx="450" cy="500" r="48" fill="#ffe3a8" stroke="#b8503a" stroke-width="2"/>`}}],
kongokai:[{t:"金剛界曼荼羅の地図",d:"九つの区画（九会）が、中央の成身会から①〜⑨の順にうずを巻くようにならびます。上が西。区画の名前をタップすると説明が出ます。",vb:[900,900],cmp:["西","北","東","南"],
 r:[["shiin","⑤四印会",0,0,300,300,"#d6dcea"],["ichiin","⑥一印会",300,0,300,300,"#e6e0c8"],["rishu","⑦理趣会",600,0,300,300,"#e6d6e6"],
  ["kuyoe","④供養会",0,300,300,300,"#d6e6e0"],["jojin","①成身会",300,300,300,300,"#f0dcae"],["gozanzee","⑧降三世会",600,300,300,300,"#ecd0cc"],
  ["misai","③微細会",0,600,300,300,"#d4dce6"],["sanmaya","②三昧耶会",300,600,300,300,"#dcd8ea"],["gozansan","⑨降三世三昧耶会",600,600,300,300,"#e6d4d0"]],
 p:[["dainichi",450,450,"大日",30],["amida",450,370,"無量寿",22],["ashuku",450,530,"阿閦",22],["hosho",370,450,"宝生",22],["fukujoju",530,450,"不空成就",22],
  ["dainichi",150,140,"大日",24],["dainichi",450,150,"大日",40],["kongosatta",750,150,"金剛薩埵",34],["gozanze",750,450,"降三世",34],["ishanaten",820,520,"大自在天",16],
  ["hachikuyo",150,450,"八供養",28],["dainichi",450,750,"大日（持ち物）",24],["dainichi",150,750,"大日",24],["gozanze",750,750,"降三世（持ち物）",24]],
 m:{jojin:"中心の会。大日如来を四仏が囲み、さらに多くの菩薩と、外側に二十天がならびます。下の拡大図でくわしく見られます。",sanmaya:"成身会のほとけたちを、人の姿ではなく持ち物（三昧耶形）で表した会です。",
  misai:"ほとけたちの智慧の細やかなはたらきを表す会。金剛杵の中にほとけが描かれます。",kuyoe:"菩薩たちが仏をもてなし、供養しあう様子を表した会です。",shiin:"大日如来と四人の菩薩だけに、ぐっと簡単にまとめた会です。",
  ichiin:"大日如来ただ一尊だけが描かれた会。すべてが大日如来に集まることを表します。",rishu:"『理趣経』の世界を表す会。中心は金剛薩埵です。",
  gozanzee:"金剛薩埵が降三世明王の姿になって、なかなか従わない神（大自在天）をしずめる会です。",gozansan:"降三世会のほとけたちを、持ち物で表した会です。"},
 deco:()=>{const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff8e0" stroke="#a08040" stroke-width="2"/>`;let o=ring(450,450,128);
  for(const [x,y] of [[150,140],[150,750],[450,750]])o+=ring(x,y,70)+[[-48,0],[48,0],[0,-48],[0,48]].map(([dx,dy])=>`<circle cx="${x+dx}" cy="${y+dy+(y===140?10:0)}" r="10" fill="#d8c090"/>`).join("");
  o+=ring(150,450,90)+ring(450,150,90)+ring(750,150,90)+ring(750,450,90)+ring(750,750,70);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;o+=`<path d="M${150+48*Math.cos(a)} ${750+48*Math.sin(a)} l6 -6 l6 6 l-6 6z" fill="#a08040"/>`}
  return o}},
 {t:"成身会の拡大図",d:"九会のまん中・成身会の中をのぞいた図です。下が東。グループの名前もタップできます。",vb:[900,900],cmp:["西","北","東","南"],
 r:[["outer","金剛界二十天",0,0,900,900,"#c9b48a"],["kengo","賢劫十六尊",70,70,760,760,"#e3cfa4"],["inner","成身会の内側",150,150,600,600,"#f3e2b8"]],
 p:[["dainichi",450,450,"大日如来",36],["shiharamitsu",450,385,"四波羅蜜",16],
  ["amida",450,270,"無量寿（阿弥陀）",30],["ashuku",450,630,"阿閦",30],["hosho",270,450,"宝生",30],["fukujoju",630,450,"不空成就",30],["kongosatta",372,742,"金剛薩埵",18],["juroku",528,742,"十六大菩薩",16],
  ["hachikuyo",200,200,"八供養",18],["hachikuyo",700,700,"八供養",18],["shisho",450,170,"四摂（鎖）",16],["shisho",450,800,"四摂（鉤）",16],
  ["kengo16",110,450,"賢劫十六尊",18],["kengo16",790,450,"賢劫十六尊",18],["nijutten",450,32,"二十天",18],["bonten",150,32,"梵天",16],["taishaku",750,32,"帝釈天",16],["nitten",150,868,"日天",16],["gatten",750,868,"月天",16],["suiten",35,250,"水天",16],["katen",865,250,"火天",16],["enmaten",35,650,"焔摩天",16],["bishamon",865,650,"毘沙門天",16],["kangiten",450,868,"毘那夜迦（歓喜天）",16]],
 m:{outer:"いちばん外側を守る二十の天部の神々。多くはもとインドの神々です。",kengo:"今の時代（賢劫）に現れる千の仏を代表する十六人の菩薩が、四辺に四人ずつならびます。",inner:"大日如来を中心に、四波羅蜜・四仏・十六大菩薩・八供養・四摂の菩薩たちが集まる、成身会の中心部です。"},
 deco:()=>{const ring=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||"#fff8e0"}" stroke="#a08040" stroke-width="2"/>`;let o=ring(450,450,270,"#fbefd0")+ring(450,450,80);
  for(const [x,y] of [[450,270],[450,630],[270,450],[630,450]]){o+=ring(x,y,78);for(const [dx,dy] of [[-48,0],[48,0],[0,-48],[0,48]])o+=`<circle cx="${x+dx}" cy="${y+dy}" r="11" fill="#e0c890" stroke="#a08040"/>`}
  for(const [dx,dy] of [[0,-56],[56,0],[0,56],[-56,0]])o+=`<circle cx="${450+dx}" cy="${450+dy}" r="9" fill="#e8b0c8" stroke="#a06080"/>`;
  for(const [x,y] of [[260,260],[640,260],[260,640],[640,640],[310,310],[590,310],[310,590],[590,590]])o+=`<circle cx="${x}" cy="${y}" r="10" fill="#f0b0b0" stroke="#a05050"/>`;
  for(const [x,y] of [[450,165],[735,450],[450,735],[165,450]])o+=`<rect x="${x-14}" y="${y-14}" width="28" height="28" fill="#c8d8f0" stroke="#5070a0" transform="rotate(45 ${x} ${y})"/>`;
  return o}}]};
const mzPin=([id,x,y,lb,r=26])=>{const e=byId[id];if(!e)return"";const fs=Math.max(13,Math.min(17,r*.62));
 const face=e.img?`<clipPath id="cp${id}${x}${y}"><circle cx="${x}" cy="${y}" r="${r-3}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#fff8ea" stroke="${e.col}" stroke-width="3"/><image href="${U(e.img.replace(".webp","_l.webp"))}" x="${x-r*1.25}" y="${y-r*.95}" width="${r*2.5}" height="${r*2.5}" clip-path="url(#cp${id}${x}${y})" preserveAspectRatio="xMidYMin slice"/>`
  :`<circle cx="${x}" cy="${y}" r="${r}" fill="${e.col}" stroke="#fff8ea" stroke-width="2.5"/><text x="${x}" y="${y}" font-size="${r*1.05}" text-anchor="middle" dominant-baseline="central" fill="#fff" font-family="serif" font-weight="700">${e.ch}</text>`;
 return `<a href="#${id}" class="pin" aria-label="${esc(e.name)}">${face}<text x="${x}" y="${y+r+fs*.95}" font-size="${fs}" text-anchor="middle" class="plab">${lb}</text></a>`};
const mzOne=(z,ix)=>{const [W,H]=z.vb;
 const reg=z.r.map(([k,n,x,y,w,h,c,v])=>`<g class="ar" data-k="${k}" data-i="${ix}" role="button" tabindex="0" aria-label="${n}"><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" rx="8" fill="${c}" stroke="#7a5a30" stroke-width="2" stroke-dasharray="${k==="gai"||k==="outer"?"0":"8 5"}"/></g>`).join("");
 const lab=z.r.map(([k,n,x,y,w,h,c,v])=>{const big=k==="gai"||k==="outer"||k==="kengo"||k==="inner";if(z.r.length===3&&k==="inner")return"";
  const [lx,ly]=k==="gai"?[250,62]:k==="outer"?[300,62]:big?[x+w-14,y+(k==="kengo"?34:56)]:v?[x+w/2,y+h-60]:[x+w-12,y+22];
  return `<text class="rlab" data-k="${k}" data-i="${ix}" x="${lx}" y="${ly}" font-size="${v?17:17}" text-anchor="${v?"middle":"end"}" ${v?'style="writing-mode:vertical-rl"':""}>${n}</text>`}).join("");
 const [tN,tE,tS,tW]=z.cmp;const cmp=`<g transform="translate(${W/2} ${H+66})" pointer-events="none" opacity=".9"><circle r="34" fill="#fff8e6" stroke="#7a5a30" stroke-width="2"/><path d="M0 -34 L7 0 L0 34 L-7 0Z" fill="#b8503a"/><path d="M-34 0 L0 7 L34 0 L0 -7Z" fill="#7a5a30"/><text y="-44" font-size="15" text-anchor="middle" class="cmp">${tN}</text><text x="50" y="5" font-size="15" text-anchor="middle" class="cmp">${tE}</text><text y="56" font-size="15" text-anchor="middle" class="cmp">${tS}</text><text x="-50" y="5" font-size="15" text-anchor="middle" class="cmp">${tW}</text></g>`;
 return `<h2>${z.t}</h2><p>${z.d}<span class="mzh">（地図は左右にスクロールできます）</span></p><div class="mzw"><svg viewBox="0 0 ${W} ${H+132}" role="img" aria-label="${z.t}"><defs><pattern id="paper${ix}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#efe2c2"/><path d="M0 20h40M20 0v40" stroke="#d8c8a0" stroke-width=".6"/></pattern></defs><rect width="${W}" height="${H+132}" fill="url(#paper${ix})"/>${reg}<g pointer-events="none">${z.deco()}</g>${lab}${z.p.map(mzPin).join("")}${cmp}</svg></div><div class="mzp" id="mzp${ix}"><p>院の名前や区画をタップしてね。印をタップするとそのほとけのページへ。</p></div>`};
const mzHTML=e=>{try{const L=MZ[e.id];return L?`<section class="mz">${L.map(mzOne).join("")}</section>`:""}catch(_){return""}};
const mzBind=e=>{const L=MZ[e.id];if(!L)return;
 document.querySelectorAll(".mz svg").forEach(sv=>{const go=t=>{const g=t.closest("[data-k]");if(!g)return;const i=+g.dataset.i,k=g.dataset.k,z=L[i],a=z.r.find(r=>r[0]===k);
   const ids=[...new Set(z.p.filter(([id,x,y])=>x>a[2]&&x<a[2]+a[4]&&y>a[3]&&y<a[3]+a[5]&&!z.r.some(r=>r!==a&&r[4]*r[5]<a[4]*a[5]&&x>r[2]&&x<r[2]+r[4]&&y>r[3]&&y<r[3]+r[5])).map(p=>p[0]))].filter(i=>byId[i]);
   sv.querySelectorAll(".ar").forEach(x=>x.classList.toggle("on",x.dataset.k===k));
   $("mzp"+i).innerHTML=`<h3>${a[1].replace(/^[①-⑨]/,"")}</h3><p>${z.m[k]||""}</p>${ids.length?`<div class="rel">${ids.map(i=>`<a href="#${i}">${esc(byId[i].name)} →</a>`).join("")}</div>`:""}`};
  sv.addEventListener("click",ev=>{if(!ev.target.closest("a"))go(ev.target)});
  sv.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&!ev.target.closest("a"))go(ev.target)})});
 document.querySelectorAll(".mzw").forEach(w=>{w.scrollLeft=(w.scrollWidth-w.clientWidth)/2})};

