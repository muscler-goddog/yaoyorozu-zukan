/* ---------- 詳細ページ上部の絵（専用の絵がない項目） ----------
   scenes.js の kz() から呼ぶ。カテゴリごとの背景（atmo）と、中央の紋章（漢字、図形はシンボル）を描く。
   座標は 1200×560、紋章の中心は (820,270)。乱数は id から作るので、同じ項目はいつも同じ絵になる。 */
const heroArt=(id,a,b,g,ch)=>{
 const e=byId[id]||{id,ch,kind:""},k=kd(e),th=cardDesign.theme(k),motif=th[2];
 let s=cardHash(id)%2147483646+1;const R=()=>(s=s*16807%2147483647)/2147483647,f=n=>+n.toFixed(1);
 const X=820,Y=270,u="ha"+id.replace(/[^\w]/g,""),sym=Object.hasOwn(symArt,id)?symArt[id]():null;
 const P=(r,deg)=>[f(X+r*Math.cos(deg*Math.PI/180)),f(Y+r*Math.sin(deg*Math.PI/180))];
 const ring=(n,fn,a0=0)=>[...Array(n)].map((_,i)=>fn(a0+i*360/n,i)).join("");
 const stars=(n,y1=0,y2=560,op=.7)=>[...Array(n)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(y1+R()*(y2-y1))}" r="${f(R()*1.4+.3)}" fill="#fff" opacity="${f(R()*op+.1)}"/>`).join("");
 const L=`stroke="${g}" fill="none"`;
 const A={
  /* 神：日の光、すやり霞 */
  sun:()=>{const n=36+(cardHash(id)%3)*6;return `<g opacity=".5">${ring(n,(d,i)=>{const [x1,y1]=P(240,d),[x2,y2]=P(i%2?560:760,d);return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${g}" stroke-width="${i%2?.6:1.2}" opacity="${i%2?.35:.6}"/>`},R()*10)}</g>
   <g fill="${g}" opacity=".07">${[[40,110,460,28],[120,150,300,18],[640,488,600,30],[860,452,360,20],[-40,420,380,26]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}"/>`).join("")}</g>`},
  /* 仏：光背と蓮の花びら */
  lotus:()=>{const pt=(n,r1,r2,w)=>ring(n,d=>{const da=w/2,p1=P(r1,d-da),p2=P(r1,d+da),t=P(r2,d),c1=P(r2*.96,d-da*.7),c2=P(r2*.96,d+da*.7);return `M${p1}Q${c1} ${t}Q${c2} ${p2}`});
   return `<path d="M${X-250} 560C${X-300} ${Y-60} ${X-150} ${Y-250} ${X} ${Y-300}C${X+150} ${Y-250} ${X+300} ${Y-60} ${X+250} 560" ${L} stroke-width="1.6" opacity=".45"/>
   <path d="M${X-215} 560C${X-260} ${Y-40} ${X-130} ${Y-215} ${X} ${Y-258}C${X+130} ${Y-215} ${X+260} ${Y-40} ${X+215} 560" ${L} stroke-width=".8" stroke-dasharray="3 7" opacity=".4"/>
   <path d="${pt(24,214,258,15)}" ${L} stroke-width="1" opacity=".42"/><path d="${pt(12,232,300,30)}" ${L} stroke-width=".8" opacity=".25"/>
   <g ${L} opacity=".3">${[0,1,2].map(i=>`<path d="M${X-300+i*40} ${540-i*14}Q${X} ${470-i*26} ${X+300-i*40} ${540-i*14}"/>`).join("")}</g>`},
  /* 天使：天からの光と翼の羽 */
  wing:()=>`<g fill="#fff" opacity=".045">${[-260,-120,40,190].map((x,i)=>`<path d="M${X+x} 0L${X+x+60+i*8} 0L${X+x*1.8+140} 560L${X+x*1.8-20} 560Z"/>`).join("")}</g>
   <g ${L} stroke-width="1" opacity=".38">${[1,-1].map(sd=>ring(11,(d,i)=>{const ang=(sd>0?-40:220)+i*(sd>0?7.5:-7.5),Ln=330-Math.abs(i-4)*16,[x1,y1]=[X+sd*150,Y+10],x2=x1+Ln*Math.cos(ang*Math.PI/180),y2=y1+Ln*Math.sin(ang*Math.PI/180),mx=(x1+x2)/2+sd*14,my=(y1+y2)/2-26;return `<path d="M${x1} ${y1}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}"/>`})).join("")}</g>`,
  /* 悪魔：ばら窓と、とげの輪 */
  gothic:()=>`<g ${L} opacity=".34"><circle cx="${X}" cy="${Y}" r="262" stroke-width="1.4"/><circle cx="${X}" cy="${Y}" r="240"/>
   ${ring(12,d=>{const [x1,y1]=P(162,d),[x2,y2]=P(240,d);return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke-width=".8"/>`})}
   ${ring(12,d=>{const l=P(168,d-12),r=P(168,d+12),t=P(232,d),c1=P(214,d-13),c2=P(214,d+13);return `<path d="M${l}Q${c1} ${t}Q${c2} ${r}" stroke-width="1"/>`},15)}
   ${ring(12,d=>{const [x,y]=P(251,d);return `<circle cx="${x}" cy="${y}" r="7"/>`},15)}
   <path d="${ring(48,(d,i)=>{const p=P(i%2?208:222,d);return (i?"L":"M")+p})}Z" stroke-width=".8"/></g>
   <g fill="${g}" opacity=".06">${[0,1,2,3].map(i=>`<path d="M${60+i*90} 560V${300-i*24}Q${60+i*90+30} ${240-i*24} ${60+i*90+60} ${300-i*24}V560Z"/>`).join("")}</g>`,
  /* 妖怪：月、たなびく雲、鬼火 */
  moon:()=>`<defs><mask id="${u}m"><rect width="1200" height="560" fill="#fff"/><circle cx="1056" cy="124" r="52" fill="#000"/></mask><radialGradient id="${u}w"><stop offset="0" stop-color="${g}" stop-opacity=".9"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient></defs>
   <circle cx="1030" cy="140" r="56" fill="#f2efe2" opacity=".85" mask="url(#${u}m)"/><circle cx="1030" cy="140" r="110" fill="#f2efe2" opacity=".05"/>
   <g ${L} stroke-width="1.4" opacity=".25">${[0,1,2,3,4].map(i=>{const y=150+i*88+R()*20,x=R()*400-200;return `<path d="M${f(x)} ${f(y)}q60 -22 120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0t120 0"/>`}).join("")}</g>
   ${[...Array(6)].map(()=>{const x=f(R()*1100+50),y=f(R()*380+60),r=f(R()*14+8);return `<g transform="translate(${x} ${y})"><circle r="${r*2.6}" fill="url(#${u}w)" opacity=".35"/><path d="M0 ${-r*1.6}Q${r} 0 0 ${r*.7}Q${-r} 0 0 ${-r*1.6}Z" fill="${g}" opacity=".5"/></g>`}).join("")}`,
  /* 神獣：瑞雲 */
  cloud:()=>{const cl=(x,y,sc,fl)=>`<g transform="translate(${x} ${y}) scale(${fl?-sc:sc} ${sc})"><path d="M-90 20Q-96 -10 -66 -16Q-62 -48 -26 -44Q-10 -70 22 -54Q52 -64 60 -32Q92 -30 90 0Q90 20 66 20Z"/><path d="M-60 -2a14 14 0 1 1 20 -10M-10 -28a16 16 0 1 1 24 -6M32 -14a12 12 0 1 1 18 -6"/><path d="M66 20Q120 22 150 4"/></g>`;
   return `<g ${L} stroke-width="1.6" opacity=".38">${[[110,140,1.1,0],[470,470,.9,1],[1080,450,1.2,1],[1110,120,.8,0],[300,330,.7,0]].map(([x,y,sc,fl])=>cl(x,y,sc,fl)).join("")}</g>${stars(30,0,300,.4)}`},
  /* 神使・神具：鳥居としめ縄 */
  gate:()=>`<g ${L} opacity=".34" stroke-width="1.6"><path d="M${X-300} ${Y-196}Q${X} ${Y-226} ${X+300} ${Y-196}L${X+290} ${Y-176}Q${X} ${Y-202} ${X-290} ${Y-176}Z" fill="${g}" fill-opacity=".1"/>
   <path d="M${X-260} ${Y-150}H${X+260}M${X-250} ${Y-138}H${X+250}"/><path d="M${X-206} ${Y-176}L${X-222} 560M${X-182} ${Y-176}L${X-196} 560M${X+206} ${Y-176}L${X+222} 560M${X+182} ${Y-176}L${X+196} 560"/>
   <path d="M${X-182} ${Y-110}Q${X} ${Y-60} ${X+182} ${Y-110}" stroke-width="5" stroke-dasharray="10 4"/>
   ${[-110,-36,36,110].map(x=>`<path d="M${X+x} ${Y-90+Math.abs(x)*-.12}l8 14l-12 0l10 16l-12 0l10 18" stroke-width="1.2"/>`).join("")}</g>`,
  /* 宇宙・惑星：軌道 */
  orbit:()=>`${stars(140)}<g ${L} opacity=".32">${[[300,96,-14],[420,140,-14],[540,190,-14]].map(([rx,ry,r],i)=>`<ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${X} ${Y})" stroke-width="${i===1?1.2:.8}"${i===2?' stroke-dasharray="3 8"':""}/>`).join("")}</g>
   ${[[300,96,200],[420,140,330],[540,190,40]].map(([rx,ry,t])=>{const x=X+rx*Math.cos(t*Math.PI/180),y=Y+ry*Math.sin(t*Math.PI/180),c=Math.cos(-14*Math.PI/180),sn=Math.sin(-14*Math.PI/180),px=X+(x-X)*c-(y-Y)*sn,py=Y+(x-X)*sn+(y-Y)*c;return `<circle cx="${f(px)}" cy="${f(py)}" r="6" fill="${g}" opacity=".7"/>`}).join("")}`,
  galaxy:()=>A.orbit(),
  /* 花・縁起物：舞う花びら */
  flower:()=>{const pet=(x,y,r,rot,op)=>`<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}">${ring(5,d=>`<path d="M0 0Q${f(-r*.5)} ${f(-r*.7)} 0 ${-r}Q${f(r*.5)} ${f(-r*.7)} 0 0Z" transform="rotate(${d})"/>`)}</g>`;
   return `<g fill="${g}">${[...Array(22)].map(()=>pet(f(R()*1200),f(R()*560),f(R()*14+8),f(R()*72),f(R()*.18+.06))).join("")}</g>
   <g ${L} opacity=".35" stroke-width="1">${ring(16,d=>{const p1=P(206,d-8),p2=P(206,d+8),t=P(250,d),c1=P(246,d-10),c2=P(246,d+10);return `<path d="M${p1}Q${c1} ${t}Q${c2} ${p2}"/>`})}</g>`},
  /* パワーストーン：結晶の面 */
  gem:()=>`${stars(40,0,560,.5)}<g ${L} opacity=".3" stroke-width="1">${ring(8,d=>{const a1=P(200,d-22.5),t=P(330,d),a2=P(200,d+22.5);return `<path d="M${a1}L${t}L${a2}M${X} ${Y}L${t}"/>`},R()*45)}<path d="M${ring(8,(d,i)=>(i?"L":"")+P(200,d-22.5)).slice(0)}Z"/></g>
   ${[...Array(7)].map(()=>{const x=f(R()*1100+50),y=f(R()*500+30),r=f(R()*8+5);return `<path d="M${x} ${y-r}L${x+r*.2} ${y}L${x} ${y+r}L${x-r*.2} ${y}ZM${x-r} ${y}L${x} ${y-r*.2}L${x+r} ${y}L${x} ${y+r*.2}Z" fill="#fff" opacity=".55"/>`}).join("")}`,
  /* 図形・数字：神聖幾何学の格子 */
  geometry:()=>{const r=64,pts=[];for(let j=-1;j<11;j++)for(let i=-1;i<22;i++){const x=i*r+(j%2?r/2:0),y=j*r*.866;pts.push(`<circle cx="${f(x)}" cy="${f(y)}" r="${r}"/>`)}
   return `<defs><radialGradient id="${u}f" cx="${X}" cy="${Y}" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="${u}g"><rect width="1200" height="560" fill="url(#${u}f)"/></mask></defs>
   <g ${L} stroke-width=".7" opacity=".2" mask="url(#${u}g)">${pts.join("")}</g>
   <g ${L} opacity=".35"><circle cx="${X}" cy="${Y}" r="250" stroke-dasharray="1 6"/><path d="M${X-330} ${Y}H${X+330}M${X} ${Y-300}V${Y+300}" stroke-width=".6"/>${ring(6,d=>{const p=P(250,d-90);return `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${g}"/>`})}</g>`},
  star:()=>stars(200),
  diamond:()=>A.sun()
 };
 const atmo=(A[motif]||A.diamond)();
 const gl=cardDesign.glyph(k);
 const glyphRing=ring(16,d=>`<g transform="translate(${P(174,d)}) rotate(${d+90-135}) scale(.62) translate(-12 -12)"><path d="${gl}"/></g>`);
 const center=e.img?"":sym?`<g transform="translate(${X} ${Y}) scale(1.72) translate(-110 -104)" fill="none" stroke="url(#${u}t)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" filter="url(#${u}b)">${sym.replace(/fill="currentColor"/g,`fill="${g}"`)}</g>`
  :"";
 return `<g class="ha" data-motif="${motif}"><defs>
  <radialGradient id="${u}bg" cx="${X}" cy="${Y}" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${b}"/><stop offset=".45" stop-color="${a}"/><stop offset="1" stop-color="#040303"/></radialGradient>
  <radialGradient id="${u}h" cx="${X}" cy="${Y}" r="250" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${g}" stop-opacity=".28"/><stop offset=".6" stop-color="${g}" stop-opacity=".08"/><stop offset="1" stop-color="${g}" stop-opacity="0"/></radialGradient>
  <linearGradient id="${u}t" x1="0" y1="${Y-90}" x2="0" y2="${Y+90}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffaf0"/><stop offset=".45" stop-color="${g}"/><stop offset="1" stop-color="color-mix(in srgb,${g} 55%,#5a3a10)"/></linearGradient>
  <filter id="${u}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="bl"/><feColorMatrix in="bl" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .55 0" result="gl"/><feMerge><feMergeNode in="gl"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs><rect width="1200" height="560" fill="url(#${u}bg)"/>${atmo}
 <circle cx="${X}" cy="${Y}" r="250" fill="url(#${u}h)"/>
 <g class="ha-ring" ${L}><circle cx="${X}" cy="${Y}" r="198" stroke-width="1.2" opacity=".6"/><circle cx="${X}" cy="${Y}" r="190" stroke-width=".6" stroke-dasharray="2 6" opacity=".5"/><g stroke-width="1.3" opacity=".55">${glyphRing}</g></g>
 <circle cx="${X}" cy="${Y}" r="156" fill="${e.img?"none":a}" fill-opacity=".72" stroke="url(#${u}t)" stroke-width="2.2"/><circle cx="${X}" cy="${Y}" r="148" ${L} stroke-width=".8" opacity=".55"/>
 ${center}</g>`};

/* ---------- 詳細ページ上部の仮イラスト（専用の絵がない項目） ----------
   手描き風の仮イラスト（scenes.js の既存の絵）と同じ描き方で、カテゴリ・地域ごとの風景に
   その項目の漢字（印）を組み合わせる。図形だけは heroArt（シンボルの紋章）を使う。 */
const illus=(id,a,b,g,ch)=>{
 const e=byId[id]||{id,ch,kind:"",tags:[],facts:[],col:g},k=kd(e),T=e.tags||[],has2=t=>T.some(x=>x.includes(t)),f1=(e.facts&&e.facts[0]&&e.facts[0][1])||"";
 let s=cardHash(id)%2147483646+1;const R=()=>(s=s*16807%2147483647)/2147483647,f=n=>+n.toFixed(1);
 const col=e.col||g,mx=(c,t)=>hexMix(col,c,t),u="il"+id.replace(/[^\w]/g,"");
 const keepCh=["文字","ルーン文字","数字"].includes(e.kind),gly=cardDesign.glyph(k);
 const txt=(x,y,size,fill,op=1)=>keepCh?`<text x="${x}" y="${f(y+size*.36)}" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="${size}" fill="${fill}" opacity="${op}">${ch}</text>`:"";
 const halo=(c,o=.3)=>`<g transform="translate(820 250)"><g class="rays">${rays(32,150,560,14,c,o)}</g>${keepCh?`<circle r="205" fill="${c}" opacity=".12"/><circle r="168" fill="none" stroke="${c}" stroke-width="4" opacity=".7"/>`:""}</g>`;
 const medal=(x,y,r,bg,ink,ring)=>keepCh?`<g><circle cx="${x}" cy="${y}" r="${r+18}" fill="${ring}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${bg}" stroke="${ring}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r-12}" fill="none" stroke="${ring}" stroke-width="2" stroke-dasharray="4 7" opacity=".8"/>${txt(x,y,r*1.15,ink)}</g>`:"";
 const mount=(c,y=430,o=1)=>`<path d="M0 560L0 ${y}L${f(120+R()*60)} ${y-70}L${f(260+R()*60)} ${y-20}L${f(400+R()*60)} ${y-110}L${f(560+R()*40)} ${y-30}L${f(700+R()*60)} ${y-90}L${f(880+R()*60)} ${y-10}L${f(1020+R()*60)} ${y-120}L1200 ${y-40}L1200 560Z" fill="${c}" opacity="${o}"/>`;
 const petals=(n,c)=>[...Array(n)].map(()=>{const x=f(R()*1200),y=f(R()*520),r=f(R()*10+8),rt=f(R()*360);return `<g transform="translate(${x} ${y}) rotate(${rt})"><path d="M0 0Q${-r*.6} ${-r*.8} 0 ${-r*1.6}Q${r*.6} ${-r*.8} 0 0Z" fill="${c}" opacity=".8"/></g>`}).join("");
 const flower5=(x,y,r,c1,c2)=>`<g transform="translate(${x} ${y})">${[0,1,2,3,4].map(i=>`<path d="M0 0Q${-r*.75} ${-r*.55} ${-r*.3} ${-r*1.1}Q0 ${-r*.9} 0 ${-r*.98}Q0 ${-r*.9} ${r*.3} ${-r*1.1}Q${r*.75} ${-r*.55} 0 0Z" transform="rotate(${i*72})" fill="${c1}" stroke="#fff" stroke-width="3"/>`).join("")}<circle r="${r*.38}" fill="${c2}"/></g>`;
 const X=820;
 /* 図形 */
 if(e.kind==="図形")return heroArt(id,a,b,g,ch);
 /* 仏 */
 if(k==="仏"){const c=mx("#ffd36b",.55);
  if(f1.includes("明王"))return myo("#1a0606","#2a0a0a",txt(0,0,150,"#ffd36b"));
  if(f1.includes("天部"))return tenno(mx("#1a1030",.7),mx("#6a4a8a",.5),c,`<circle r="96" fill="#2a1a10" stroke="${c}" stroke-width="5"/>${txt(0,0,110,c)}`);
  return `${sky(u,mx("#2a1030",.75),mx("#c89a5a",.5))}${halo(c,.28)}${seat(mx("#d06a8a",.45),mx("#f7c6d8",.4))}<g transform="translate(0 -10)">${medal(X,250,105,mx("#3a2010",.75),c,c)}</g>`}
 /* 天使 */
 if(k==="天使")return keepCh?angel(u,mx("#4a6a9a",.6),mx("#e8f0ff",.55),mx("#ffffff",.75),mx("#8aa0c8",.4),`<circle r="92" fill="#fffaf0" stroke="#e8c878" stroke-width="6"/><ellipse cy="-128" rx="70" ry="14" fill="none" stroke="#ffd36b" stroke-width="8"/>${txt(0,0,104,mx("#5a6a9a",.3))}`):`${sky(u,mx("#4a6a9a",.6),mx("#e8f0ff",.55))}${wings(mx("#ffffff",.75),mx("#8aa0c8",.4))}${clouds(.85)}`;
 /* 悪魔 */
 if(k==="悪魔"&&!keepCh){let st="";for(let i=0;i<50;i++)st+=`<circle cx="${f(R()*1200)}" cy="${f(R()*400)}" r="${f(R()*1.3+.4)}" fill="#fff" opacity="${f(R()*.5+.2)}"/>`;return `${sky(u,mx("#0a0208",.75),mx("#4a0a1a",.5))}${st}<circle cx="1040" cy="130" r="58" fill="${mx("#ff6a5a",.5)}" opacity=".75"/><circle cx="1040" cy="130" r="104" fill="${mx("#ff3a4a",.4)}" opacity=".12"/><g transform="translate(820 260)">${bwing(mx("#3a0a1a",.6))}</g><path d="M0 560 L0 490 Q200 450 420 490 Q640 520 860 480 Q1040 450 1200 490 L1200 560Z" fill="#0a0810"/>`}
 if(k==="悪魔")return dark(u,mx("#0a0208",.75),mx("#4a0a1a",.5),mx("#ff3a4a",.4),`${bwing(mx("#3a0a1a",.6))}${keepCh?`<circle r="96" fill="#1a0608" stroke="${mx("#c0304a",.4)}" stroke-width="6"/>${txt(0,0,110,mx("#ff8a8a",.4))}`:""}`);
 /* 妖怪：月夜の提灯 */
 if(k==="妖怪"){const paper=mx("#f6e2b4",.8),ink=mx("#3a0a06",.6),glow=mx("#ffb04a",.6);
  const ribs=[...Array(9)].map((_,i)=>{const y=-130+i*32.5,w=Math.sqrt(Math.max(0,1-Math.pow((y)/150,2)))*112;return `<path d="M${f(-w)} ${f(y)}Q0 ${f(y+8)} ${f(w)} ${f(y)}" stroke="${mx("#a06a30",.5)}" stroke-width="2.5" fill="none" opacity=".7"/>`}).join("");
  return `${sky(u,mx("#05060e",.8),mx("#2a3a5a",.6))}${[...Array(50)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(R()*320)}" r="${f(R()*1.4+.4)}" fill="#fff" opacity="${f(R()*.6+.2)}"/>`).join("")}
  <circle cx="1040" cy="110" r="58" fill="#f6f1d8"/><circle cx="1040" cy="110" r="100" fill="#f6f1d8" opacity=".12"/>
  <g fill="#fff" opacity=".1"><ellipse cx="300" cy="150" rx="240" ry="26"/><ellipse cx="900" cy="200" rx="200" ry="20"/></g>
  ${mount(mx("#141c24",.75),470)}${ygr(mx("#0e1418",.8))}
  ${[...Array(5)].map(()=>{const x=f(R()*1000+100),y=f(R()*300+80),r=f(R()*10+10);return `<g transform="translate(${x} ${y})"><circle r="${r*2.4}" fill="#8ad0ff" opacity=".14"/><path d="M0 ${-r*1.8}Q${r} 0 0 ${r*.7}Q${-r} 0 0 ${-r*1.8}Z" fill="#a8e0ff" opacity=".7"/></g>`}).join("")}
  <g transform="translate(${X} 270)"><path d="M0 -250V-180" stroke="#2a1a10" stroke-width="5"/><circle r="230" fill="${glow}" opacity=".16"/><rect x="-56" y="-190" width="112" height="28" rx="6" fill="#2a1a10"/><rect x="-56" y="160" width="112" height="28" rx="6" fill="#2a1a10"/>
  <ellipse rx="120" ry="160" fill="${paper}" stroke="#8a4a20" stroke-width="4"/>${ribs}${txt(0,0,140,ink)}</g>`}
 /* 神獣：瑞雲と宝珠 */
 if(k==="神獣・霊獣"){const c=mx("#ffd36b",.5);
  return `${bsky(u,mx("#0a2a2a",.7),mx("#7ac0b0",.55))}${mount(mx("#2a4a4a",.7),470,.8)}
  <g transform="translate(${X} 270)">${[...Array(12)].map((_,i)=>`<path d="M0 -112Q${-26} -150 0 -186Q${26} -150 0 -112Z" transform="rotate(${i*30})" fill="${mx("#ff9a3a",.45)}" opacity=".85"/>`).join("")}
  <path d="M0 -150Q70 -90 96 -10Q110 90 0 108Q-110 90 -96 -10Q-70 -90 0 -150Z" fill="${mx("#e8f6f0",.7)}" stroke="${c}" stroke-width="6"/>${txt(0,10,112,mx("#1a4a3a",.5))}</g>${clouds(.75)}`}
 /* 神使：鳥居と絵馬 */
 if(k==="神使"){const wood=mx("#e8c48a",.8);
  return `${sky(u,mx("#2a3a5a",.65),mx("#f0c8a0",.55))}${mount(mx("#3a4a3a",.7),440,.8)}${ground(mx("#3a2a1a",.7))}${torii(560,300,1.1)}${torii(1080,320,.9)}
  <g transform="translate(${X} 280)"><path d="M-70 -200Q0 -240 70 -200" stroke="#c8402a" stroke-width="5" fill="none"/><path d="M-150 -90L0 -190L150 -90V140H-150Z" fill="${wood}" stroke="#7a4a20" stroke-width="7"/><path d="M-150 -90H150" stroke="#7a4a20" stroke-width="4"/>${txt(0,30,150,mx("#3a1a0a",.6))}</g>`}
 /* 花 */
 if(k==="花"){const c1=mx("#ffd0e0",.55),c2=mx("#ffd36b",.5);
  return `${sky(u,mx("#3a2a4a",.6),mx("#f8e0e8",.55))}${mount(mx("#5a7a5a",.6),470,.7)}${ground(mx("#3a5a3a",.65))}${petals(26,c1)}
  ${flower5(X,270,170,c1,c2)}<g>${txt(X,270,96,mx("#5a1a2a",.5))}</g>`}
 /* 縁起物：赤と金の青海波の上に、その縁起物そのものの図案（招き猫・だるま・熊手など）を大きく置く。世界のお守りは藍の地 */
 if(k==="縁起物"){const gold=mx("#ffd36b",.75),world=T.includes("世界のお守り"),ink="#2a1208",lin=`stroke="${ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  let w="";for(let j=0;j<8;j++)for(let i=0;i<14;i++){const x=i*96+(j%2?48:0),y=330+j*34;w+=`<path d="M${x-48} ${y}A48 48 0 0 1 ${x+48} ${y}M${x-34} ${y}A34 34 0 0 1 ${x+34} ${y}M${x-20} ${y}A20 20 0 0 1 ${x+20} ${y}" stroke="${gold}" stroke-width="3" fill="${world?"#0f1a3a":mx("#7a1a14",.7)}" opacity="${world?.8:1}"/>`}
  const koban=(x,y,r=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${r})"><ellipse rx="46" ry="30" fill="#ffd36b" ${lin} stroke-width="4"/><ellipse rx="32" ry="19" fill="none" stroke="#a07a20" stroke-width="2.5"/><path d="M-14 -7H14M-14 0H14M-14 7H14" stroke="#a07a20" stroke-width="2.5"/></g>`;
  const spark=(x,y,r)=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="#fff6c8"/>`;
  const G={
  /* 招き猫：右手（向かって左）を上げた白猫、赤い首輪と鈴、小判 */
  manekineko:()=>`<ellipse cx="0" cy="130" rx="150" ry="20" fill="#000" opacity=".25"/><path d="M-100 140Q-120 20 -60 -10H60Q120 20 100 140Z" fill="#fffaf0" ${lin}/><path d="M60 40Q120 40 118 100Q112 130 80 130" fill="#fffaf0" ${lin}/><path d="M-66 30Q-170 30 -158 -70Q-154 -120 -126 -116Q-104 -112 -108 -70L-100 -40Z" fill="#fffaf0" ${lin}/><ellipse cx="-134" cy="-92" rx="13" ry="10" fill="#f0a0a0"/>
   <path d="M-120 -140L-96 -196L-52 -150ZM120 -140L96 -196L52 -150Z" fill="#fffaf0" ${lin}/><path d="M-100 -150L-92 -178L-68 -156ZM100 -150L92 -178L68 -156Z" fill="#f0a0a0"/><ellipse cx="0" cy="-90" rx="124" ry="100" fill="#fffaf0" ${lin}/>
   <path d="M-76 -80Q-60 -100 -44 -80M44 -80Q60 -100 76 -80" fill="none" ${lin}/><path d="M-12 -62L12 -62L0 -50Z" fill="#e87a7a" stroke="${ink}" stroke-width="3"/><path d="M0 -50Q-4 -34 -24 -36M0 -50Q4 -34 24 -36" fill="none" stroke="${ink}" stroke-width="4"/><path d="M-60 -60H-110M-60 -46L-106 -36M60 -60H110M60 -46L106 -36" stroke="${ink}" stroke-width="3"/><ellipse cx="-80" cy="-50" rx="14" ry="9" fill="#f6b0b0" opacity=".7"/><ellipse cx="80" cy="-50" rx="14" ry="9" fill="#f6b0b0" opacity=".7"/>
   <path d="M-86 6Q0 40 86 6L80 28Q0 60 -80 28Z" fill="#d83a2a" ${lin} stroke-width="4"/><circle cx="0" cy="40" r="17" fill="#ffd36b" stroke="${ink}" stroke-width="4"/><path d="M-12 40H12" stroke="${ink}" stroke-width="3"/>${koban(0,92,.9)}`,
  /* だるま：赤い胴に白い顔、まゆ毛とひげ、金の文字 */
  darumadoll:()=>{const st=[[-94,106,-16],[-70,114,-9],[-46,118,-4],[94,106,16],[70,114,9],[46,118,4]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="26" transform="rotate(${r} ${x} ${y})" fill="#e8b44a"/>`).join("");
   const brow=m=>`<g transform="scale(${m} 1)"><path d="M-8 -70Q-14 -98 -44 -102Q-80 -104 -100 -74Q-70 -88 -8 -70Z" fill="#2a1210"/><path d="M-96 -66Q-110 -30 -92 -4Q-80 10 -56 4Q-76 0 -84 -14Q-92 -38 -96 -66Z" fill="#2a1210"/><path d="M-92 -8Q-100 24 -70 34Q-44 40 -26 24Q-50 28 -62 16Q-74 6 -92 -8Z" fill="#2a1210"/></g>`;
   return `<ellipse cx="0" cy="146" rx="130" ry="14" fill="#000" opacity=".25"/><circle r="146" fill="#d02a22" ${lin}/><path d="M-120 -86Q0 -170 120 -86Q60 -130 0 -132Q-60 -130 -120 -86Z" fill="#e8584a" opacity=".6"/>${st}
   <path d="M-104 -50Q-104 -114 0 -114Q104 -114 104 -50V20Q104 84 0 84Q-104 84 -104 20Z" fill="#f6e8e2" stroke="${ink}" stroke-width="4"/>
   <circle cx="-50" cy="-28" r="38" fill="#f4c4a0"/><circle cx="50" cy="-28" r="38" fill="#f4c4a0"/>
   <circle cx="-50" cy="-28" r="29" fill="#fff" stroke="#c8a040" stroke-width="5"/><circle cx="50" cy="-28" r="29" fill="#fff" stroke="#c8a040" stroke-width="5"/><circle cx="-50" cy="-28" r="14" fill="#2a1210"/><circle cx="50" cy="-28" r="14" fill="#2a1210"/><circle cx="-45" cy="-34" r="4" fill="#fff"/><circle cx="55" cy="-34" r="4" fill="#fff"/>
   ${brow(1)}${brow(-1)}<path d="M-24 22Q-12 2 0 22Q12 2 24 22" fill="none" stroke="#d83a2a" stroke-width="6" stroke-linecap="round"/><path d="M-46 52Q0 36 46 52" fill="none" stroke="#d83a2a" stroke-width="8" stroke-linecap="round"/><path d="M-34 62L-52 74M-14 62L-18 76M14 62L18 76M34 62L52 74" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
   <text x="0" y="134" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="62" fill="#e8b44a">福</text>`},
  /* 熊手：竹の爪の上に小判、おかめ、扇、松竹梅の飾り */
  kumade:()=>`<path d="M-8 150V10M8 150V10" stroke="#9a6a2a" stroke-width="10" stroke-linecap="round"/><path d="M-8 150V10M8 150V10" stroke="#e0b060" stroke-width="3"/><path d="M-130 -90C-130 -30 -90 -10 -50 -10M130 -90C130 -30 90 -10 50 -10M-70 -130C-70 -60 -50 -20 -26 -10M70 -130C70 -60 50 -20 26 -10M0 -150V-10" fill="none" stroke="#9a6a2a" stroke-width="14" stroke-linecap="round"/><path d="M-130 -90C-130 -30 -90 -10 -50 -10M130 -90C130 -30 90 -10 50 -10M-70 -130C-70 -60 -50 -20 -26 -10M70 -130C70 -60 50 -20 26 -10M0 -150V-10" fill="none" stroke="#e8c880" stroke-width="4" stroke-linecap="round"/>
   <path d="M-100 -40H100V60H-100Z" fill="#d02a22" ${lin} stroke-width="4"/><path d="M-100 -4H100M-100 28H100" stroke="#ffd36b" stroke-width="3"/>${koban(-56,-70,.8,-14)}${koban(58,-72,.8,14)}${koban(0,-100,.9)}
   <g transform="translate(0 10)"><circle r="38" fill="#fff4e0" ${lin} stroke-width="4"/><path d="M-22 -4Q-14 -14 -6 -4M6 -4Q14 -14 22 -4" fill="none" stroke="${ink}" stroke-width="3"/><ellipse cx="-24" cy="10" rx="9" ry="6" fill="#f0a0a0"/><ellipse cx="24" cy="10" rx="9" ry="6" fill="#f0a0a0"/><path d="M-8 18Q0 26 8 18" fill="none" stroke="#c83a3a" stroke-width="3"/><path d="M-36 -18Q0 -50 36 -18Q0 -30 -36 -18Z" fill="${ink}"/></g>
   <path d="M-100 60L-70 110L-40 60M100 60L70 110L40 60" fill="#ffd36b" ${lin} stroke-width="3"/>`,
  /* 破魔矢：白い羽、金の矢じり、赤い紐と絵馬札 */
  hamaya:()=>`<g transform="rotate(-38)"><path d="M0 -190V150" stroke="#e8c880" stroke-width="12" stroke-linecap="round"/><path d="M0 -190V150" stroke="${ink}" stroke-width="2"/><path d="M0 -218L22 -170H-22Z" fill="#ffd36b" ${lin} stroke-width="4"/><path d="M-10 150L-32 60L-8 80ZM10 150L32 60L8 80ZM0 150L0 70" fill="#fffaf0" ${lin} stroke-width="3"/><path d="M-34 120L-8 116V150L-34 156ZM34 120L8 116V150L34 156Z" fill="#d02a22" ${lin} stroke-width="3"/>
   <path d="M-8 -60Q0 -50 8 -60M-8 -40Q0 -30 8 -40" stroke="#d02a22" stroke-width="9" fill="none"/>
   <path d="M-7 20L-60 120M7 20L60 120" stroke="#d02a22" stroke-width="5" fill="none"/><circle cx="0" cy="20" r="12" fill="#d02a22" ${lin} stroke-width="3"/></g>
   <g transform="translate(58 70) rotate(8)"><path d="M-56 -50H56V50H-56Z" fill="#fff4e0" ${lin} stroke-width="4"/><path d="M-56 -50L0 -86L56 -50Z" fill="#c83a2a" ${lin} stroke-width="4"/><text x="0" y="22" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="62" fill="#c83a2a">祈</text></g>`,
  /* 絵馬：五角形の板に馬と金の飾り、祈願の紐 */
  ema:()=>`<path d="M0 -190V-150" stroke="#d02a22" stroke-width="5"/><path d="M-170 -50L0 -150L170 -50V150H-170Z" fill="#e8c48a" ${lin}/><path d="M-148 -50L0 -134L148 -50V132H-148Z" fill="#fff0cc" stroke="#9a6a2a" stroke-width="3"/><path d="M-170 -50L0 -150L170 -50" fill="none" stroke="#a04a20" stroke-width="12" stroke-linejoin="round"/><circle cx="0" cy="-168" r="12" fill="#d02a22"/>
   <text x="0" y="86" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="190" fill="#7a3a1a">馬</text><circle cx="-100" cy="-20" r="40" fill="#d83a2a" opacity=".85"/><path d="M-100 -52V12M-132 -20H-68" stroke="#fff4e0" stroke-width="4" opacity=".5"/><path d="M-130 112H130" stroke="#c83a2a" stroke-width="5"/>`,
  /* 宝船：金の帆に「宝」、波、荷の宝珠 */
  takarabune:()=>`<path d="M0 -190V60" stroke="#7a4a20" stroke-width="10"/><path d="M8 -180Q130 -130 128 10L8 30Z" fill="#fff4e0" ${lin} stroke-width="4"/><text x="64" y="-6" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="86" fill="#d02a22">宝</text><path d="M-8 -150L-96 -118L-8 -90Z" fill="#d02a22" ${lin} stroke-width="3"/>
   <path d="M-190 40Q-170 100 -110 130H110Q170 100 190 20L150 50Q0 70 -150 50Z" fill="#ffd36b" ${lin}/><path d="M-150 66Q0 86 150 66" fill="none" stroke="#a07a20" stroke-width="4"/><circle cx="-60" cy="30" r="24" fill="#fff6c8" stroke="${ink}" stroke-width="4"/><circle cx="-8" cy="36" r="18" fill="#f08a6a" stroke="${ink}" stroke-width="4"/>
   <path d="M-210 150Q-180 118 -150 150T-90 150T-30 150T30 150T90 150T150 150T210 150" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>`,
  /* 打ち出の小槌：金の槌から小判と光がこぼれる */
  uchidenokozuchi:()=>`<g transform="rotate(-32)"><path d="M-14 20H14V190H-14Z" fill="#a0642a" ${lin} stroke-width="4"/><rect x="-100" y="-110" width="200" height="140" rx="22" fill="#ffd36b" ${lin}/><path d="M-100 -76H100M-100 -2H100" stroke="#a07a20" stroke-width="5"/><ellipse cx="-100" cy="-40" rx="14" ry="70" fill="#e8b84a" ${lin} stroke-width="4"/><ellipse cx="100" cy="-40" rx="14" ry="70" fill="#e8b84a" ${lin} stroke-width="4"/><circle cx="0" cy="-40" r="22" fill="#d02a22" stroke="${ink}" stroke-width="4"/><path d="M0 190V220" stroke="#d02a22" stroke-width="5"/></g>
   ${koban(110,120,.8,20)}${koban(150,70,.65,-20)}${koban(60,150,.7,-8)}${spark(-130,-110,22)}${spark(120,-130,16)}${spark(160,10,12)}`,
  /* お多福：ふくよかな白い顔、ほほ紅、細い目、黒髪 */
  okame:()=>`<path d="M-150 -30Q-170 -160 0 -170Q170 -160 150 -30Q130 -100 0 -104Q-130 -100 -150 -30Z" fill="${ink}" ${lin} stroke-width="4"/><ellipse cx="0" cy="20" rx="138" ry="140" fill="#fff4e8" ${lin}/><path d="M-120 -64Q0 -140 120 -64Q60 -90 0 -90Q-60 -90 -120 -64Z" fill="${ink}"/><circle cx="0" cy="-108" r="14" fill="#d02a22" stroke="${ink}" stroke-width="3"/><circle cx="-70" cy="-96" r="9" fill="#ffd36b"/><circle cx="70" cy="-96" r="9" fill="#ffd36b"/>
   <path d="M-86 -22Q-62 -44 -38 -22M38 -22Q62 -44 86 -22" fill="none" ${lin} stroke-width="6"/><path d="M-70 -64Q-58 -76 -44 -66M44 -66Q58 -76 70 -64" fill="none" stroke="${ink}" stroke-width="4"/><ellipse cx="-80" cy="34" rx="30" ry="22" fill="#f08a8a" opacity=".75"/><ellipse cx="80" cy="34" rx="30" ry="22" fill="#f08a8a" opacity=".75"/><path d="M-4 -4Q0 20 8 24" fill="none" stroke="${ink}" stroke-width="4"/><path d="M-26 68Q0 84 26 68Q0 64 -26 68Z" fill="#d02a22" ${lin} stroke-width="3"/>`,
  /* ひょっとこ：口をとがらせ、目の大きさが違う顔、手ぬぐい */
  hyottoko:()=>`<ellipse cx="0" cy="20" rx="130" ry="146" fill="#e8a060" ${lin}/><path d="M-132 -50Q0 -170 132 -50L130 -12Q0 -70 -130 -12Z" fill="#3a5aa0" ${lin}/><path d="M-100 -76Q0 -122 100 -76M-110 -48Q0 -96 110 -48" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M118 -40Q160 -10 150 50Q140 20 120 14Z" fill="#3a5aa0" ${lin} stroke-width="4"/>
   <circle cx="-48" cy="-6" r="22" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="-44" cy="-4" r="9" fill="${ink}"/><path d="M34 -10Q54 -26 76 -10" fill="none" ${lin} stroke-width="6"/><path d="M-88 -34Q-48 -60 -20 -36" fill="none" stroke="${ink}" stroke-width="5"/><path d="M2 -38L-8 34H18Z" fill="#d88a50" stroke="${ink}" stroke-width="3"/>
   <ellipse cx="6" cy="84" rx="24" ry="30" fill="#c83a2a" ${lin} stroke-width="4"/><circle cx="6" cy="84" r="9" fill="${ink}"/><ellipse cx="-70" cy="48" rx="20" ry="14" fill="#e87a6a" opacity=".6"/><ellipse cx="80" cy="50" rx="20" ry="14" fill="#e87a6a" opacity=".6"/>`,
  /* ビリケン：とがった頭、にっこり顔、足の裏をなでる福の神 */
  billiken:()=>`<path d="M-90 150Q-110 60 -70 20H70Q110 60 90 150Z" fill="#f0d8a0" ${lin}/><path d="M-130 150H130V176H-130Z" fill="#d02a22" ${lin} stroke-width="4"/><path d="M-60 100Q-26 70 0 110Q26 70 60 100" fill="#fff4d8" ${lin} stroke-width="4"/><path d="M-110 70Q-150 30 -120 -10M110 70Q150 30 120 -10" fill="none" ${lin} stroke-width="14"/>
   <path d="M0 -216Q70 -150 100 -70Q110 20 0 34Q-110 20 -100 -70Q-70 -150 0 -216Z" fill="#f6e2b4" ${lin}/><path d="M0 -216Q-14 -236 4 -250" fill="none" ${lin} stroke-width="6"/><path d="M-60 -64Q-44 -88 -26 -64M26 -64Q44 -88 60 -64" fill="none" ${lin} stroke-width="6"/><path d="M-50 -14Q0 40 50 -14Q0 8 -50 -14Z" fill="#d02a22" ${lin} stroke-width="4"/><ellipse cx="-62" cy="-30" rx="18" ry="11" fill="#f0a0a0" opacity=".7"/><ellipse cx="62" cy="-30" rx="18" ry="11" fill="#f0a0a0" opacity=".7"/>${spark(-130,-150,18)}${spark(130,-130,14)}`,
  /* 四つ葉のクローバー：ハート形の葉が四枚、細い茎 */
  fourleafclover:()=>{const leaf=r=>`<path d="M0 0C-70 -30 -92 -100 -50 -124C-26 -136 -6 -118 0 -92C6 -118 26 -136 50 -124C92 -100 70 -30 0 0Z" transform="rotate(${r})" fill="#4aa83a" ${lin} stroke-width="4"/><path d="M0 -8L0 -96" transform="rotate(${r})" stroke="#bff0a0" stroke-width="3"/>`;return `<path d="M0 0Q-10 100 40 170" fill="none" stroke="#2a7a2a" stroke-width="12" stroke-linecap="round"/>${[0,90,180,270].map(r=>leaf(r+45)).join("")}<circle r="9" fill="#2a7a2a"/>${spark(120,-120,16)}${spark(-130,100,12)}`},
  /* ハムサ：目を描いた手のひらのお守り */
  hamsa:()=>`<path d="M-60 150C-110 130 -110 40 -100 10L-96 -70Q-96 -90 -80 -90Q-66 -90 -64 -70L-62 -30V-130Q-62 -150 -46 -150Q-30 -150 -30 -130V-48L-30 -170Q-30 -190 -14 -190Q2 -190 2 -170V-48L2 -140Q2 -158 18 -158Q34 -158 34 -140V-30L36 -90Q38 -106 52 -102Q68 -98 66 -80L64 20Q100 0 108 40Q104 100 60 150Z" fill="#3a8ab0" ${lin}/>
   <g transform="translate(-8 30)"><path d="M-62 0Q0 -48 62 0Q0 48 -62 0Z" fill="#fff4e0" stroke="${ink}" stroke-width="4"/><circle r="24" fill="#1f4aa8" stroke="${ink}" stroke-width="4"/><circle r="10" fill="${ink}"/><circle cx="-6" cy="-6" r="4" fill="#fff"/></g>${spark(-130,-120,16)}${spark(130,-100,12)}`,
  /* 蹄鉄：先を上にしてつるす（幸運がこぼれない向き）。釘穴と金の輝き */
  horseshoe:()=>`<path d="M-120 -150C-150 -20 -130 110 -60 150H-30L-40 110C-80 80 -92 0 -80 -150ZM120 -150C150 -20 130 110 60 150H30L40 110C80 80 92 0 80 -150Z" fill="#b0b8c4" ${lin} stroke-width="5"/><path d="M-120 -150H-80M120 -150H80" ${lin}/><path d="M-76 -130C-90 -20 -80 60 -40 110M76 -130C90 -20 80 60 40 110" fill="none" stroke="#e8eef8" stroke-width="4" opacity=".7"/>${[-100,-70,-30].map((y,i)=>`<circle cx="${-100+i*(i>1?0:3)}" cy="${y+i*0}" r="0"/>`).join("")}
   ${[[-100,-90],[-104,-40],[-98,10],[-80,60]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="11" fill="${ink}"/>`).join("")}${[[100,-90],[104,-40],[98,10],[80,60]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="11" fill="${ink}"/>`).join("")}${spark(0,-30,34)}${spark(-20,-120,14)}`,
  /* ナザール・ボンジュウ：青い同心円の邪視よけ */
  nazar:()=>`<circle r="170" fill="#1f4aa8" ${lin}/><circle r="124" fill="#fff" stroke="${ink}" stroke-width="3"/><circle r="84" fill="#5aa8e8" stroke="${ink}" stroke-width="3"/><circle r="40" fill="#0a1a4a" stroke="${ink}" stroke-width="3"/><circle cx="-12" cy="-12" r="9" fill="#fff" opacity=".8"/><path d="M-170 -24Q-130 -90 -60 -150" fill="none" stroke="#fff" stroke-width="5" opacity=".35"/>`
  };
  const SC2={kumade:1.3,hamaya:1.2,ema:1.05,nazar:1},art=G[id]?`<g transform="translate(${X} 285) scale(${SC2[id]||1})">${G[id]()}</g>`:`<g transform="translate(${X} 250)"><ellipse rx="150" ry="110" fill="${gold}" stroke="#a07a20" stroke-width="8"/><ellipse rx="126" ry="88" fill="none" stroke="#a07a20" stroke-width="3"/>${txt(0,0,120,"#7a3a10")}</g>`;
  return `${sky(u,world?"#0e1634":"#2a0808",world?"#2a4a8a":"#a8301e")}${halo(gold,.22)}${w}${art}${[[420,120,22],[1080,110,26],[560,470,16],[1100,420,20],[300,300,14]].map(([x,y,r])=>spark(x,y,r)).join("").replace(/fill="#fff6c8"/g,`fill="${gold}" opacity=".7"`)}`}
 /* 神具・法具：三方にのせて */
 if(k==="神具・法具"){const wood=mx("#e8d0a0",.8),c=mx("#ffd36b",.5);
  return `${washi(u,mx("#1a1a2a",.7),mx("#8a7a6a",.55))}<rect y="400" width="1200" height="160" fill="${mx("#5a3a20",.7)}"/><path d="M0 400H1200" stroke="#2a1a0a" stroke-width="6"/>${torii(X,190,1.9,"#c8402a")}
  <g transform="translate(${X} 300)"><path d="M-150 60H150L130 90H-130Z" fill="${wood}" stroke="#7a5a30" stroke-width="5"/><rect x="-100" y="90" width="200" height="110" fill="${wood}" stroke="#7a5a30" stroke-width="5"/><circle cy="150" r="26" fill="#7a5a30" opacity=".6"/>${medal(0,-40,96,"#2a1a10",c,c)}</g>`}
 /* 宇宙的存在・音・チャクラ・気・オーラ */
 if(k==="宇宙的存在")return `${cosmos(u,mx("#02030c",.8),mx("#2a2a6a",.6),180)}${star(1040,120,5,"#cfe0ff")}${star(560,90,3,"#ffe0c0")}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#a0b0ff",.5)}" opacity=".6"><ellipse rx="300" ry="80" transform="rotate(-14)" stroke-width="3"/><ellipse rx="380" ry="110" transform="rotate(-14)" stroke-width="1.5" stroke-dasharray="6 10"/></g>${medal(X,270,104,mx("#0a0a2a",.7),mx("#e0e8ff",.5),mx("#a0b0ff",.5))}`;
 if(k==="音・周波数")return `${sky(u,mx("#021a1e",.75),mx("#2a7a8a",.55))}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#a0f0f0",.5)}">${[...Array(8)].map((_,i)=>`<circle r="${140+i*48}" stroke-width="${4-i*.4}" opacity="${(.7-i*.08).toFixed(2)}"/>`).join("")}</g><path d="M0 470${[...Array(24)].map((_,i)=>`Q${i*50+25} ${i%2?430:510} ${i*50+50} 470`).join("")}" stroke="${mx("#a0f0f0",.5)}" stroke-width="4" fill="none" opacity=".6"/>${medal(X,270,104,mx("#02282e",.7),mx("#e0ffff",.5),mx("#80e0e0",.4))}`;
 if(k==="チャクラ"){const c=mx("#ffffff",.3);return `${sky(u,mx("#0a0414",.8),mx("#5a2a6a",.5))}${halo(c,.24)}${lot(X,330,2.6,mx("#ffffff",.2),mx("#ffffff",.5))}${medal(X,250,96,mx("#140818",.6),c,c)}`}
 if(k==="気・オーラ"){const c=mx("#c0ffe0",.5);return `${sky(u,mx("#021410",.8),mx("#2a6a5a",.55))}${[5,4,3,2,1].map(i=>`<ellipse cx="${X}" cy="280" rx="${100+i*55}" ry="${130+i*60}" fill="${c}" opacity="${(.05+i*.0).toFixed(2)}"/>`).join("")}<path d="M${X-260} 560Q${X-200} 280 ${X} 60Q${X+200} 280 ${X+260} 560" fill="none" stroke="${c}" stroke-width="3" opacity=".5"/>${medal(X,270,100,mx("#042a20",.7),c,c)}`}
 if(k==="数字")return numS(u,mx("#1a1408",.7),mx("#8a6a3a",.5),ch,mx("#ffe0a0",.5));
 if(k==="惑星")return planetS(u,`${pball(170,mx("#1a1a3a",.5),mx("#e0e8ff",.5),u)}${txt(0,0,130,"#ffffff",.85)}`);
 if(k==="パワーストーン")return gm(u,mx("#1a1a2a",.4),mx("#ffffff",.5));
 /* 神（日本）・世界の神話：地域ごとの風景 */
 const sun=(y=210,r=100)=>medal(X,y,r,mx("#3a2010",.7),mx("#ffe0a0",.6),mx("#ffd36b",.55));
 /* 異界・思想・感情などのカテゴリ：日本の神の鳥居にならないよう、世界観ごとに描き分ける */
 const KS={
  "天界・神域":()=>`${sky(u,mx("#1a1840",.65),mx("#f6dca0",.5))}${halo(mx("#ffd36b",.55),.22)}${[[200,360,.7],[520,430,.5],[1080,380,.8]].map(([x,y,o])=>`<path d="M${x-130} ${y}L${x-90} ${y-50}L${x-40} ${y-20}L${x} ${y-80}L${x+50} ${y-30}L${x+100} ${y}Q${x} ${y+40} ${x-130} ${y}Z" fill="${mx("#e8d8b0",.4)}" opacity="${o*.6}"/>`).join("")}${clouds(.6)}${sun(250,100)}`,
  "浄土・仏国土":()=>`${sky(u,mx("#2a1030",.65),mx("#f8d0b0",.5))}${halo(mx("#ffd8a0",.55),.26)}${petals(16,mx("#ffd0e0",.5))}${lot(X,490,2.6)}${lot(X-330,520,1.3,mx("#f7b6cf",.4),mx("#fdd7e6",.4))}${lot(X+330,520,1.3,mx("#f7b6cf",.4),mx("#fdd7e6",.4))}${clouds(.4)}${sun(240,100)}`,
  "冥界・死後世界":()=>`${cosmos(u,mx("#06060e",.8),mx("#262650",.6),70)}<circle cx="1040" cy="120" r="54" fill="#d8dcf0" opacity=".8"/><circle cx="1040" cy="120" r="100" fill="#8a90d0" opacity=".12"/><g fill="#8a90d0" opacity=".12"><ellipse cx="400" cy="420" rx="300" ry="30"/><ellipse cx="900" cy="470" rx="320" ry="34"/></g><path d="M0 500Q300 470 600 500T1200 500V560H0Z" fill="${mx("#10102a",.7)}"/><g stroke="#aab0f0" stroke-width="2" fill="none" opacity=".35">${[0,1,2,3].map(i=>`<path d="M${i*60} ${510+i*10}q${60} -14 ${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0t${120} 0"/>`).join("")}</g>${[...Array(5)].map((_,i)=>`<g transform="translate(${f(200+R()*900)} ${f(120+R()*280)})"><circle r="26" fill="#8ad0ff" opacity=".13"/><path d="M0 -20Q9 0 0 9Q-9 0 0 -20Z" fill="#a8e0ff" opacity=".6"/></g>`).join("")}${medal(X,250,96,mx("#10102a",.7),mx("#c8ccf8",.5),mx("#8a90d0",.5))}`,
  "地獄・刑罰世界":()=>`${sky(u,mx("#120303",.85),mx("#8a2208",.55))}<circle cx="1040" cy="120" r="56" fill="${mx("#ff6a4a",.5)}" opacity=".75"/><circle cx="1040" cy="120" r="102" fill="#ff3a1a" opacity=".12"/>${flm(820,590,110,["#7a0a06","#c8300e","#ff7a18","#ffc04a"])}${mount(mx("#0a0202",.9),500,1)}${[...Array(26)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(R()*480)}" r="${f(R()*2+.8)}" fill="#ffb04a" opacity="${f(R()*.6+.2)}"/>`).join("")}`,
  "理想郷・楽園":()=>`${sky(u,mx("#1a3a4a",.55),mx("#f8e8b8",.5))}${halo(mx("#fff0b0",.5),.16)}${mount(mx("#4a7a5a",.6),460,.8)}${ground(mx("#2a5a3a",.65))}${petals(30,mx("#ffd0e0",.5))}${clouds(.4)}${sun(230,100)}`,
  "魔境・精霊界":()=>`${sky(u,mx("#04201c",.7),mx("#3a8a78",.6))}${mount(mx("#0e2a26",.8),440,.9)}${[...Array(26)].map(()=>`<circle cx="${f(R()*1200)}" cy="${f(R()*540)}" r="${f(R()*2+.8)}" fill="#c8ffb0" opacity="${f(R()*.6+.2)}"/>`).join("")}<g fill="#fff" opacity=".1"><ellipse cx="300" cy="420" rx="320" ry="36"/><ellipse cx="900" cy="380" rx="300" ry="30"/></g>${ygr(mx("#06161a",.85))}${medal(X,250,96,mx("#082220",.65),mx("#b0ffe0",.45),mx("#7ad8c0",.5))}`,
  "狭間・境界領域":()=>`${sky(u,mx("#241848",.6),mx("#f0a878",.5))}<circle cx="${X}" cy="330" r="130" fill="#ffd8a0" opacity=".55"/>${sea(mx("#3a2a58",.6),mx("#1a1430",.7),400)}${torii(X-4,200,2.3,mx("#c8402a",.7))}<g fill="#fff" opacity=".12"><ellipse cx="300" cy="380" rx="300" ry="20"/></g>`,
  "宇宙・世界構造":()=>`${cosmos(u,mx("#02030c",.8),mx("#26286a",.6),190)}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#a0b0ff",.5)}" opacity=".6"><ellipse rx="300" ry="80" transform="rotate(-14)" stroke-width="3"/><ellipse rx="380" ry="110" transform="rotate(-14)" stroke-width="1.5" stroke-dasharray="6 10"/></g>${star(1040,120,5,"#cfe0ff")}${star(560,90,3,"#ffe0c0")}${medal(X,270,100,mx("#0a0a2a",.6),mx("#dfe8ff",.5),mx("#8aa0ff",.5))}`,
  "感情":()=>`${sky(u,mx("#2a0a18",.7),mx("#e8a0a8",.5))}${[5,4,3,2,1].map(i=>`<ellipse cx="${X}" cy="270" rx="${90+i*58}" ry="${110+i*52}" fill="${mx("#ffb0c0",.5)}" opacity="${(.06+(5-i)*.012).toFixed(3)}"/>`).join("")}${petals(14,mx("#ffd0dc",.5))}${medal(X,270,100,mx("#3a1020",.6),mx("#ffd8e0",.5),mx("#e8a0b0",.5))}`,
  "心・意識":()=>`${sky(u,mx("#0e0a24",.75),mx("#6a4a9a",.5))}${[0,1,2,3,4,5].map(i=>`<circle cx="${X}" cy="270" r="${130+i*46}" fill="none" stroke="${mx("#d8c8ff",.5)}" stroke-width="${(2.4-i*.3).toFixed(1)}" opacity="${(.55-i*.08).toFixed(2)}"/>`).join("")}${medal(X,270,100,mx("#180e30",.6),mx("#e8dcff",.5),mx("#b8a0e8",.5))}`,
  "時間・運命":()=>`${sky(u,mx("#1a1208",.7),mx("#a87a3a",.5))}<g transform="translate(${X} 270)" fill="none" stroke="${mx("#ffe0a0",.5)}"><circle r="230" stroke-width="3" opacity=".5"/><circle r="214" stroke-width="1" stroke-dasharray="3 7" opacity=".5"/>${[...Array(12)].map((_,i)=>`<path d="M0 -230V-204" stroke-width="${i%3?2:5}" transform="rotate(${i*30})" opacity=".6"/>`).join("")}<path d="M0 0L0 -170M0 0L110 40" stroke-width="3" opacity=".4"/></g>${medal(X,270,96,mx("#2a1c0a",.6),mx("#ffe8b0",.5),mx("#e0b860",.5))}`,
  "人生・運命":()=>KS["時間・運命"](),
  "人生・価値":()=>`${washi(u,mx("#241a08",.7),mx("#c0a060",.5))}${halo(mx("#ffe0a0",.5),.18)}${medal(X,270,100,mx("#2a1c0a",.6),mx("#ffe8b0",.5),mx("#e0b860",.5))}`,
  "哲学者":()=>`${temple(u,mx("#10201e",.7),mx("#8ab0a8",.5))}${clouds(.3)}${medal(X,290,96,mx("#10201e",.65),mx("#d8f0e8",.5),mx("#93b8ad",.5))}`,
  "哲学":()=>KS["哲学者"](),
  "思想・智慧":()=>KS["哲学者"](),
  "文字":()=>`${washi(u,mx("#1a1208",.7),mx("#9a7a4a",.5))}<g fill="none" stroke="${mx("#ffe0a0",.5)}" opacity=".3"><circle cx="${X}" cy="270" r="214" stroke-width="2"/><circle cx="${X}" cy="270" r="232" stroke-width="1" stroke-dasharray="3 8"/></g>${medal(X,270,100,mx("#241808",.65),mx("#ffe8b8",.5),mx("#d4b070",.5))}`,
  "ルーン文字":()=>`${nord(u,mx("#06101a",.75),mx("#2a4a5a",.6))}<g fill="#fff" opacity=".1"><path d="M560 560L640 300L720 560ZM900 560L980 330L1060 560Z"/></g>${medal(X,260,100,mx("#0e1e2a",.65),mx("#d8f0ff",.5),mx("#91b7c5",.5))}`
 };
 if(KS[e.kind])return KS[e.kind]();
 if(e.kind==="世界の神話"){
  if(has2("ギリシャ")||has2("ローマ"))return `${temple(u,mx("#1a1a3a",.6),mx("#8a9ac8",.5))}${clouds(.5)}${sun(300,96)}`;
  if(has2("北欧")||has2("フィンランド")||has2("バルト")||has2("スラヴ"))return `${nord(u,mx("#05081a",.7),mx("#2a3a5a",.6))}${sun(230,100)}`;
  if(has2("ケルト"))return `${celt(u,mx("#1a3a3a",.6),mx("#8ab0a0",.5))}${sun(220,96)}`;
  if(has2("エジプト"))return `${sky(u,mx("#2a1a4a",.6),mx("#f0b070",.5))}<path d="M440 470L600 250L760 470ZM700 470L900 190L1100 470Z" fill="${mx("#c8964a",.7)}"/><path d="M600 250L640 470H760ZM900 190L960 470H1100Z" fill="#000" opacity=".18"/><rect y="460" width="1200" height="100" fill="${mx("#d8a860",.7)}"/>${[1,-1].map(sd=>`<path d="M${X+sd*110} 150Q${X+sd*240} 110 ${X+sd*330} 140Q${X+sd*230} 170 ${X+sd*110} 190Z" fill="${mx("#ffd36b",.6)}" opacity=".85"/>`).join("")}${sun(160,88)}`;
  if(["ハワイ","ポリネシア","マオリ","アボリジニ","オセアニア"].some(has2))return `${sky(u,mx("#0a2a4a",.6),mx("#f0c090",.5))}${sea(mx("#1a4a6a",.6),mx("#0a2a4a",.6),420)}<path d="M180 430Q260 360 360 430Z" fill="${mx("#2a4a2a",.6)}"/>${sun(220,100)}`;
  if(["メソポタミア","カナン","ヒッタイト","フェニキア","ペルシャ","アルメニア","アステカ","マヤ","インカ","中南米"].some(has2))return `${meso(u,mx("#2a1a3a",.6),mx("#f0c080",.5))}${sun(200,90)}`;
  if(has2("インド")||has2("東南アジア")||has2("ヒンドゥー"))return `${sky(u,mx("#2a0a2a",.6),mx("#f0a060",.5))}${halo(mx("#ffd36b",.5),.25)}${lot(X,470,2.2)}${sun(250,100)}`;
  if(has2("中国")||has2("朝鮮")||has2("チベット"))return `${bsky(u,mx("#1a2a2a",.6),mx("#c0d8c8",.5))}<g fill="${mx("#2a3a3a",.6)}">${[[560,470,140,300],[700,470,110,360],[1000,470,150,330],[1120,470,90,260]].map(([x,y,w,h])=>`<path d="M${x-w} ${y}Q${x-w*.4} ${y-h*.6} ${x} ${y-h}Q${x+w*.4} ${y-h*.6} ${x+w} ${y}Z"/>`).join("")}</g><rect y="460" width="1200" height="100" fill="${mx("#1a2a2a",.65)}"/>${sun(220,100)}`;
  if(has2("アフリカ"))return `${sky(u,mx("#3a1a0a",.6),mx("#f0a040",.5))}<rect y="440" width="1200" height="120" fill="${mx("#6a4a1a",.65)}"/>${[[300,440,1],[1080,450,.8]].map(([x,y,sc])=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0 0V-120" stroke="#2a1a0a" stroke-width="10"/><ellipse cy="-130" rx="110" ry="26" fill="#2a1a0a"/></g>`).join("")}${sun(230,110)}`;
  if(has2("北米")||has2("イヌイット"))return `${nord(u,mx("#05101a",.7),mx("#2a4a5a",.6))}${sun(230,100)}`;
  return `${sky(u,mx("#1a1430",.62),mx("#e0b890",.5))}${halo(mx("#ffd36b",.5),.2)}${clouds(.3)}${mount(mx("#2a2a3a",.6),460,.85)}${sun(250,104)}`;
 }
 /* 日本の神：朝日と鳥居 */
 return `${sky(u,mx("#1a2a4a",.62),mx("#f0c8a0",.5))}${clouds(.35)}${mount(mx("#2a3a4a",.6),450,.85)}${ygr(mx("#1a2a1a",.7))}${medal(X,190,104,mx("#c8402a",.45),"#fff6e0",mx("#ffd36b",.5))}${torii(X,300,1.9)}`;
};
