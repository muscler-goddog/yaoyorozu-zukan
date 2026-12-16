/* ---------- 図形のシンボル（一覧カード・詳細ページで漢字のかわりに描く） ----------
   座標は中心 (110,104)・半径およそ70 の枠に収める（一覧カードの印 viewBox="22 16 176 176" と同じ）。
   fill="currentColor" fill-opacity は面、それ以外は線（stroke は呼び出し側で currentColor）。 */
const symArt=(()=>{
 const C=[110,104],f=n=>+n.toFixed(1),P=(r,a)=>[f(C[0]+r*Math.cos(a*Math.PI/180)),f(C[1]+r*Math.sin(a*Math.PI/180))];
 const circ=(x,y,r,fl)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}"${fl?` fill="currentColor" fill-opacity="${fl}"`:""}/>`;
 const poly=(pts,fl)=>`<path d="M${pts.map(p=>p.join(" ")).join("L")}Z"${fl?` fill="currentColor" fill-opacity="${fl}"`:""}/>`;
 const line=(a,b)=>`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
 const hex=(r,rot=-90,n=6)=>[...Array(n)].map((_,i)=>P(r,rot+i*360/n));
 /* 花・種：六角格子の円 */
 const lattice=(r,rings)=>{const out=[[0,0]];for(let k=1;k<=rings;k++)for(let s=0;s<6;s++)for(let j=0;j<k;j++){const a=(s*60-90)*Math.PI/180,b=((s+2)*60-90)*Math.PI/180;out.push([r*(k*Math.cos(a)+j*Math.cos(b)),r*(k*Math.sin(a)+j*Math.sin(b))])}return out};
 /* 生命の花：19の円と外周の円だけ（小さな一覧カードでも潰れないように） */
 const flower=()=>{const r=21;return `<g stroke-width="2.4">${lattice(r,2).map(([x,y])=>circ(C[0]+x,C[1]+y,r)).join("")}</g>`+circ(110,104,3*r)};
 const seed=()=>{const r=25;return circ(110,104,2*r,".1")+lattice(r,1).map(([x,y])=>circ(C[0]+x,C[1]+y,r)).join("")+circ(110,104,2*r)+circ(110,104,2*r+5)};
 const vesica=()=>{const r=42,d=21,h=Math.sqrt(r*r-d*d);return `<path d="M110 ${f(104-h)}A${r} ${r} 0 0 1 110 ${f(104+h)}A${r} ${r} 0 0 1 110 ${f(104-h)}Z" fill="currentColor" fill-opacity=".22"/>${circ(110-d,104,r)}${circ(110+d,104,r)}<path d="${line([110,f(104-h-10)],[110,f(104+h+10)])}${line([110-d-r,104],[110+d+r,104])}" stroke-width="1" opacity=".6"/>`};
 const metatron=()=>{const d=29,pts=[[110,104],...hex(d),...hex(2*d)];let l="";for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)l+=line(pts[i],pts[j]);return `<path d="${l}" stroke-width=".8" opacity=".75"/>${pts.map(([x,y])=>circ(x,y,12.5,".14")).join("")}`};
 /* 五つの正多面体（簡単な投影図） */
 const solid=(kind,cx,cy,s)=>{const Q=(r,a)=>[f(cx+r*s*Math.cos(a*Math.PI/180)),f(cy+r*s*Math.sin(a*Math.PI/180))],o=[cx,cy];let p="";
  if(kind==="tetra"){const v=[0,1,2].map(i=>Q(1,-90+i*120));p=poly(v,".12")+`<path d="${v.map(x=>line(o,x)).join("")}"/>`}
  if(kind==="cube"){const v=[0,1,2,3,4,5].map(i=>Q(1,-90+i*60));p=poly(v,".12")+`<path d="${line(o,v[0])}${line(o,v[2])}${line(o,v[4])}"/>`}
  if(kind==="octa"){const t=Q(1,-90),b=Q(1,90),l=Q(.85,180),r=Q(.85,0),fr=[f(cx-.25*s),f(cy+.22*s)],bk=[f(cx+.25*s),f(cy-.22*s)];p=poly([t,r,b,l],".12")+`<path d="${[l,fr,r].map((x,i,a)=>i?line(a[i-1],x):"").join("")}${line(t,fr)}${line(b,fr)}"/><path d="${line(l,bk)}${line(bk,r)}${line(t,bk)}${line(b,bk)}" stroke-dasharray="2 2" opacity=".6"/>`}
  if(kind==="icosa"){const h=[0,1,2,3,4,5].map(i=>Q(1,-90+i*60)),t=[0,1,2].map(i=>Q(.5,90+i*120));p=poly(h,".12")+poly(t)+`<path d="${t.map((x,i)=>[3,4,5].map(k=>line(x,h[(k+2*i)%6])).join("")).join("")}"/>`}
  if(kind==="dodeca"){const D=[...Array(10)].map((_,i)=>Q(1,-90+i*36)),Pn=[0,1,2,3,4].map(i=>Q(.52,90+i*72));p=poly(D,".12")+poly(Pn)+`<path d="${Pn.map((x,i)=>line(x,D[(2*i+5)%10])).join("")}"/>`}
  return p};
 const platonic=()=>["tetra","cube","octa","dodeca","icosa"].map((k,i)=>{const [x,y]=P(46,-90+i*72);return solid(k,x,y,19)}).join("")+circ(110,104,70)+circ(110,104,9,".2");
 /* 黄金比：フィボナッチの正方形と、らせん */
 const golden=()=>{const k=2.5,W=34*k,H=21*k,x0=110-W/2,y0=104-H/2;
  /* 長方形から正方形を左・上・右・下の順に切り取り、各正方形に四分円をつなげる */
  let x=x0,y=y0,w=W,h=H,sq="",arc=`M${f(x0)} ${f(y0+H)}`;
  for(let i=0;i<8;i++){const d=i%4,s=(d%2?w:h);let r;
   if(d===0){r=[x,y];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x+s)} ${f(y)}`;x+=s;w-=s}
   else if(d===1){r=[x,y];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x+s)} ${f(y+s)}`;y+=s;h-=s}
   else if(d===2){r=[x+w-s,y];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x+w-s)} ${f(y+s)}`;w-=s}
   else {r=[x,y+h-s];arc+=`A${f(s)} ${f(s)} 0 0 1 ${f(x)} ${f(y+h-s)}`;h-=s}
   sq+=`<rect x="${f(r[0])}" y="${f(r[1])}" width="${f(s)}" height="${f(s)}"/>`}
  return `<rect x="${f(x0)}" y="${f(y0)}" width="${f(W)}" height="${f(H)}" fill="currentColor" fill-opacity=".1"/><g stroke-width=".8" opacity=".7">${sq}</g><path d="${arc}" stroke-width="2.4"/>`};
 const tree=()=>{const S=[[0,0],[1,1],[-1,1],[1,3],[-1,3],[0,4],[1,5],[-1,5],[0,6],[0,8]].map(([x,y])=>[f(110+x*31),f(104-68+y*17)]);
  const E=[[0,1],[0,2],[0,5],[1,2],[1,5],[1,3],[2,5],[2,4],[3,4],[3,5],[3,6],[4,5],[4,7],[5,6],[5,8],[5,7],[6,7],[6,8],[6,9],[7,8],[7,9],[8,9]];
  return `<path d="${E.map(([a,b])=>line(S[a],S[b])).join("")}" stroke-width="1.2"/>${S.map(([x,y])=>circ(x,y,9.5,".22")).join("")}`};
 const yantra=()=>{const T=(top,base,up)=>{const y1=104+top,y2=104+base,w=Math.abs(base-top)*.62;return up?poly([[110,f(y1)],[f(110+w),f(y2)],[f(110-w),f(y2)]]):poly([[110,f(y1)],[f(110+w),f(y2)],[f(110-w),f(y2)]])};
  const tri=[[-46,30,1],[-36,24,1],[-26,18,1],[-16,12,1],[44,-30,0],[36,-22,0],[28,-15,0],[18,-8,0],[10,-2,0]].map(([a,b,u])=>T(a,b,u)).join("");
  const pet=(n,r1,r2)=>[...Array(n)].map((_,i)=>{const a=i*360/n-90,da=180/n,p1=P(r1,a-da),p2=P(r1,a+da),tp=P(r2,a);return `M${p1[0]} ${p1[1]}Q${P(r2*.98,a-da*.6).join(" ")} ${tp[0]} ${tp[1]}Q${P(r2*.98,a+da*.6).join(" ")} ${p2[0]} ${p2[1]}`}).join("");
  const g=12,R=74,b=`M${110-R} ${104-R}H${110-g}V${104-R-6}H${110+g}V${104-R}H${110+R}V${104-g}H${110+R+6}V${104+g}H${110+R}V${104+R}H${110+g}V${104+R+6}H${110-g}V${104+R}H${110-R}V${104+g}H${110-R-6}V${104-g}H${110-R}Z`;
  return `<path d="${b}" stroke-width="1"/>${circ(110,104,67,".08")}<path d="${pet(16,58,67)}" stroke-width=".8"/>${circ(110,104,58)}<path d="${pet(8,47,58)}" stroke-width=".9"/>${circ(110,104,47)}<g stroke-width="1">${tri}</g>${circ(110,104,2.6,"1")}`};
 const pentagram=()=>{const v=[0,1,2,3,4].map(i=>P(62,-90+i*72));return circ(110,104,68)+`<path d="${[0,2,4,1,3].map((k,i)=>(i?"L":"M")+v[k].join(" ")).join("")}Z" fill="currentColor" fill-opacity=".14" stroke-width="2"/>`};
 const hexagram=()=>{const a=[0,1,2].map(i=>P(62,-90+i*120)),b=[0,1,2].map(i=>P(62,90+i*120));return circ(110,104,68)+poly(a,".12")+poly(b,".12")};
 const taiji=()=>{const r=60;const d=r/7,yb=104+r/2;return `<path fill-rule="evenodd" d="M110 ${104-r}A${r} ${r} 0 0 0 110 ${104+r}A${r/2} ${r/2} 0 0 0 110 104A${r/2} ${r/2} 0 0 1 110 ${104-r}ZM110 ${f(yb-d)}A${f(d)} ${f(d)} 0 1 0 110 ${f(yb+d)}A${f(d)} ${f(d)} 0 1 0 110 ${f(yb-d)}Z" fill="currentColor" fill-opacity=".85"/>${circ(110,104,r)}${circ(110,104-r/2,d,".85")}`};
 const manji=()=>{/* 卍（左まんじ）：上の腕は左、右の腕は上、下の腕は右、左の腕は下へ曲がる */const a=40,w=10;
  const arm=`M110 104V${104-a}H${110-a}`;const g=[0,90,180,270].map(r=>`<path d="${arm}" transform="rotate(${r} 110 104)"/>`).join("");
  return circ(110,104,70,".06")+`<g stroke-width="${w}" stroke-linecap="square" stroke-linejoin="miter" opacity=".9">${g}</g>`};
 const ouro=()=>{const r=50;let sc="";for(let i=0;i<26;i++){const a=-70+i*12.4;const p1=P(r-7,a),p2=P(r,a+5),p3=P(r+7,a);sc+=`M${p1.join(" ")}L${p2.join(" ")}L${p3.join(" ")}`}
  const hd=P(r,-90);return `<path d="M${P(r+9,-62).join(" ")}A${r+9} ${r+9} 0 1 1 ${P(r+9,-104).join(" ")}" stroke-width="1.4"/><path d="M${P(r-9,-62).join(" ")}A${r-9} ${r-9} 0 1 1 ${P(r-9,-104).join(" ")}" stroke-width="1.4"/><path d="${sc}" stroke-width=".8" opacity=".7"/><path d="M${hd[0]-30} ${hd[1]-6}Q${hd[0]-14} ${hd[1]-22} ${hd[0]+16} ${hd[1]-12}Q${hd[0]+30} ${hd[1]-6} ${hd[0]+26} ${hd[1]+2}L${hd[0]+8} ${hd[1]+1}L${hd[0]+24} ${hd[1]+10}Q${hd[0]+10} ${hd[1]+20} ${hd[0]-30} ${hd[1]+10}Z" fill="currentColor" fill-opacity=".3"/>${circ(hd[0]+6,hd[1]-8,2.4,"1")}`};
 const fruit=()=>{const d=29,pts=[[110,104],...hex(d),...hex(2*d)];return `<g stroke-width="2">${pts.map(([x,y])=>circ(x,y,d/2)).join("")}</g>`};
 const egg=()=>{const r=22,pts=[...hex(2*r),[110,f(104-9)],[110,f(104+9)]];return `<g stroke-width="2">${pts.map(([x,y])=>circ(x,y,r)).join("")}</g>`+circ(110,104,70)};
 const merkaba=()=>{const a=[0,1,2].map(i=>P(62,-90+i*120)),b=[0,1,2].map(i=>P(62,90+i*120)),v=[...a,...b];return circ(110,104,68)+poly(a,".12")+poly(b,".12")+`<path d="${v.map(x=>line([110,104],x)).join("")}" stroke-width="1" stroke-dasharray="2 2" opacity=".7"/>`+circ(110,104,3,"1")};
 const torus=()=>{const rx=70,ry=34;return `<ellipse cx="110" cy="104" rx="${rx}" ry="${ry}" fill="currentColor" fill-opacity=".08" stroke-width="2.2"/><ellipse cx="110" cy="104" rx="26" ry="10" stroke-width="2"/><path d="M110 ${104-ry}C140 ${104-ry} 164 ${104-12} 164 104C164 ${104+12} 140 ${104+ry} 110 ${104+ry}C80 ${104+ry} 56 ${104+12} 56 104C56 ${104-12} 80 ${104-ry} 110 ${104-ry}Z" stroke-width="1" opacity=".6"/><path d="M110 28V180" stroke-width="1" stroke-dasharray="3 3" opacity=".6"/>`};
 return {floweroflife:flower,seedoflife:seed,vesicapiscis:vesica,metatroncube:metatron,platonicsolids:platonic,goldenratio:golden,treeoflife:tree,sriyantra:yantra,pentagram,hexagram,taijitu:taiji,manji,ouroboros:ouro,fruitoflife:fruit,eggoflife:egg,merkaba,torus};
})();
/* 一覧カードの印として登録（如来のシンボルと同じ表示を使う） */
Object.entries(symArt).forEach(([id,fn])=>{if(!Object.hasOwn(sevenBuddhaSeals,id))sevenBuddhaSeals[id]={ink:"#e8d3a0",wash:"#6a548a66",art:fn(),sym:true}});
