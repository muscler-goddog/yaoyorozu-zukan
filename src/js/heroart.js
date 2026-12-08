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
  :`<text x="${X}" y="${Y+54}" text-anchor="middle" font-family="'Shippori Mincho B1',serif" font-weight="800" font-size="150" fill="url(#${u}t)" filter="url(#${u}b)">${ch}</text>`;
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
