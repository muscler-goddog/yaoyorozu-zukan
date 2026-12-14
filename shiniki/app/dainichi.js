import * as T from '../vendor/three.js';
import {Workshop,sides} from './joinery.js';

const circle=2*Math.PI;
function flower(b,m,x,y,z,r,n){
  for(let i=0;i<n;i++){
    const a=i*circle/n;
    b.strip(m,6,8,(u,v)=>{
      const w=(2*u-1)*.88*Math.sin(Math.PI*v)**.72*r*3/n;
      return [x+Math.cos(a)*r*v-Math.sin(a)*w,y+Math.sin(a)*r*v+Math.cos(a)*w,z+.16*r*Math.sin(v*Math.PI)*Math.sin(u*Math.PI)];
    });
  }
}

export function dainichi(root,m){
  const b=new Workshop(root,'大日如来 智拳印',0,3.41,-11.55);
  const {gold,bronze,black,red}=m;
  // Layered lotus throne with cupped, overlapping petals.
  b.lathe(bronze,0,0,0,[[2,0],[2.13,.15],[1.56,.42],[2,.81],[2,.93],[0,.93]],56);
  for(let row=0;row<2;row++)for(let i=0;i<26;i++){
    const a=(i+row*.5)*circle/26;
    b.strip(row?gold:bronze,8,10,(u,v)=>{
      const angle=a+(u-.5)*.35*Math.sin(Math.PI*v)**.6;
      const r=1.56+.61*v+.22*Math.sin(Math.PI*v)*Math.sin(Math.PI*u);
      return [r*Math.cos(angle),.1+.27*row+.69*v,r*Math.sin(angle)];
    });
  }
  for(const r of [1.04,1.16,1.61,1.72,2.13,2.26])b.ring(gold,0,3.72,-1.27,r,.038);
  for(let i=0;i<72;i++){
    const a=i*circle/72;
    const radial=(r,t)=>[r*Math.cos(a+t),3.72+r*Math.sin(a+t),-1.27];
    b.vine(gold,[radial(1.17,0),radial(1.94,-.043),radial(i%2?2.4:2.67,0),radial(1.94,.043),radial(1.17,0)],.022);
    if(i%4===0)flower(b,gold,...radial(1.91,0),.24,8);
  }
  // Cross sections describe the seated robe, narrowing at the waist.
  b.strip(bronze,96,44,(u,v)=>{
    const a=circle*u,h=v*2.42;
    const pleat=.036*Math.cos(24*a+3*h);
    const w=.78+1.26*Math.exp(-((h-.4)**2)/.21)+.31*Math.exp(-((h-1.96)**2)/.23)+pleat;
    return [w*Math.sin(a),.92+h,(.56+.96*Math.exp(-((h-.4)**2)/.26)+pleat)*Math.cos(a)];
  });
  for(const s of sides){
    for(let j=0;j<8;j++){
      const y=1.21+j*.063;
      b.vine(gold,[[s*1.82,y-.12,.4],[s*1.38,y,.99],[s*.67,y+.06,1.39],[0,y-.09,1.49-j*.061]],.028);
    }
    b.vine(bronze,[[0,1.57,1.09],[s*.57,1.59,1.12],[s*1.38,1.36,.79]],.24);
    b.vine(gold,[[s*.63,3.01,0],[s*1,2.86,.12],[s*1.16,2.18,.44],[s*.94,2.11,.7]],.263,24,16);
    b.vine(gold,[[s*1.01,2.13,.6],[s*.77,2.23,.84],[s*.33,2.64-.17*s,.95]],.185,24,16);
    for(let j=0;j<4;j++)b.vine(gold,[[s*.82,3.04-j*.06,.32],[s*.54,2.69-j*.08,.55],[0,2.46-j*.09,.66]],.038);
    b.vine(bronze,[[s*.91,2.14,.67],[s*.75,2,.89],[s*.52,1.74,.97]],.105);
  }
  // Left index rises through the encircling fingers of the right fist.
  for(const s of sides){
    const y=2.66-s*.21;
    b.vine(gold,[[s*.42,y-.08,.94],[s*.21,y,1],[s*.08,y,1.02]],.17,12,14);
    for(let i=0;i<(s===1?3:4);i++){
      const h=y-.14+.095*i;
      b.vine(gold,[[s*.22,h,1.05],[s*.13,h,1.18],[-s*.054,h,1.18],[-s*.12,h,1.07]],.052,12,9);
    }
    b.vine(gold,[[s*.24,y+.08,1.06],[s*.14,y+.16,1.15],[s*.03,y+.12,1.21]],.066);
  }
  b.vine(gold,[[.09,2.54,1.05],[.018,2.71,1.06],[.015,3.07,1.07]],.068);
  b.lathe(gold,0,3.18,0,[[.43,0],[.4,.19],[.37,.6],[.49,.69]]);
  b.lathe(bronze,0,3.33,0,[[.89,0],[.42,.083],[.36,.084]]);
  // Continuous facial surface with cheek, brow, nasal bridge and mouth volumes.
  function facePoint(u,v){
    const a=(u-.5)*circle,t=Math.PI*v;
    const y=4.13-.765*Math.cos(t),x=.635*Math.sin(a)*Math.sin(t)**.83*(.89+.19*v);
    const bump=(cx,cy,w,h)=>Math.exp(-(((Math.abs(x)-cx)/w)**2+((y-cy)/h)**2));
    const face=.085*bump(.29,3.98,.2,.19)+.069*bump(.24,4.34,.21,.09)
      -.065*bump(.24,4.18,.16,.09)+.15*bump(0,4.09,.083,.25)+.108*bump(0,3.96,.11,.071)
      +.08*bump(0,3.77,.25,.13)+.045*bump(0,3.56,.19,.11);
    return [x,y,.61*Math.cos(a)*Math.sin(t)**.76+face*Math.max(0,Math.cos(a))];
  }
  b.strip(gold,128,88,facePoint);
  function feature(material,side,coords,radius){
    const points=coords.map(([x,y])=>{
      const t=Math.acos((4.13-y)/.765),v=t/Math.PI;
      const radiusX=.635*Math.sin(t)**.83*(.89+.19*v);
      const p=facePoint(.5+side*Math.asin(x/radiusX)/circle,v);
      p[2]+=.008;
      return p;
    });
    b.vine(material,points,radius,22,8);
  }
  for(const s of sides){
    feature(black,s,[[.095,4.16],[.15,4.142],[.225,4.132],[.3,4.14],[.36,4.159],[.4,4.184]],.012);
    feature(bronze,s,[[.095,4.31],[.17,4.346],[.265,4.369],[.36,4.354],[.435,4.31]],.015);
    feature(black,s,[[0,3.762],[.048,3.768],[.105,3.764],[.153,3.777],[.18,3.79]],.009);
    feature(bronze,s,[[0,3.742],[.051,3.738],[.105,3.744],[.15,3.764]],.016);
    b.vine(gold,[[s*.55,4.23,0],[s*.71,4.25,.015],[s*.64,3.76,.08],[s*.55,3.89,.04]],.083);
    b.ring(gold,s*.65,3.69,.09,.134,.026);
  }
  b.cyl(gold,0,4.36,.59,.034,.095,Math.PI/2);
  b.lathe(black,0,4.52,0,[[.57,0],[.61,.16],[.49,.43],[.22,.58],[.28,.77],[0,.89]]);
  for(const y of [4.54,4.64,5.09])b.ring(gold,0,y,0,y>5?.29:.625,.042,Math.PI/2);
  for(let i=0;i<12;i++){
    const a=i*circle/12;
    b.strip(gold,8,9,(u,v)=>{
      const t=a+(u-.5)*.55*(1-v**2),r=.62+.11*v;
      return [r*Math.sin(t),4.56+v*(i%2?.44:.63),r*Math.cos(t)];
    });
  }
  flower(b,red,0,4.78,.69,.146,8);
  b.finish();
}

export async function appointments(root,m,block){
  dainichi(root,m);
  const b=new Workshop(root,'荘厳');
  const {wood,red,gold,bronze,black}=m;
  await Promise.all(sides.map(async s=>{
    const x=s*6.72;
    const texture=await new T.TextureLoader().loadAsync('assets/daido_'+(s>0?'taizokai':'kongokai')+'.jpg').catch(()=>null);
    if(!texture)return;
    texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
    const silk=new T.MeshBasicMaterial({map:texture,color:0xb6a88b,side:T.DoubleSide});
    b.box(black,x,5.9,-12.6,5.4,6.66,.13);
    b.box(red,x,5.9,-12.51,5.12,5.24,.08);
    b.add(silk,new T.PlaneGeometry(4.97,4.97*texture.image.height/texture.image.width),x,5.9,-12.44);
    for(const y of [2.56,9.23])b.cyl(gold,x,y,-12.58,.08,5.76,0,0,Math.PI/2);
    for(const dx of [-2,2])b.cyl(black,x+dx,9.91,-12.6,.032,1.43);
    block(x,-12.6,5.4,.19);
  }));
  for(const s of sides){
    const x=2.77*s;
    b.lathe(gold,x,3.41,-10.6,[[.28,0],[.16,.2],[.3,.46],[.19,.68],[.15,.89],[.22,.96]]);
    for(let i=-2;i<=2;i++){
      const y=4.99+.23*Math.cos(i*2);
      b.pole(m.edge,[x,4.3,-10.6],[x+i*.21,y,-10.57],.022);
      flower(b,i%2?m.wall:red,x+i*.21,y,-10.56,.185,9);
    }
    b.lathe(gold,x,3.41,-9.78,[[.21,0],[.28,.08],[.09,.21],[.057,.82],[.22,.94],[.2,1]]);
    b.cyl(m.paper,x,4.59,-9.78,.077,.4);
    b.lathe(gold,s*1.82,3.41,-9.79,[[.23,0],[.1,.17],[.34,.24],[.36,.29]]);
    for(let j=0;j<3;j++)b.lathe(m.wall,s*1.82+(j-1)*.17,3.7,-9.79,[[.086,0],[.094,.079],[0,.127]]);
    for(let j=0;j<5;j++)b.lathe(bronze,s*(.73+j*.17),1.85,-2.83,[[.067,0],[.04,.056],[.088,.11],[.084,.146]]);
  }
  for(let i=0;i<12;i++)b.box(wood,-1.15+(i%4)*.079,1.89+.064*Math.floor(i/4),-3.65,.073,.06,.77);
  b.lathe(gold,1.22,1.85,-3.96,[[.175,0],[.11,.28],[.047,.31],[.047,.52],[.084,.58],[0,.69]]);
  b.lathe(bronze,1.17,1.85,-3.39,[[.12,0],[.21,.17],[.18,.27],[.22,.3]]);
  b.cyl(gold,0,1.91,-2.81,.047,.68,0,0,Math.PI/2);
  for(const s of sides)for(let i=0;i<4;i++){
    const a=i*Math.PI/2;
    b.vine(gold,[[s*.09,1.91,-2.81],[s*.19,1.91+.066*Math.cos(a),-2.81+.066*Math.sin(a)],[s*.34,1.91,-2.81]],.015);
  }
  for(let i=-5;i<=5;i++){
    const x=i*1.89;
    flower(b,gold,x,8.94,15.36,.28,10);
    for(const s of sides)b.vine(wood,[[x,8.88,15.34],[x+s*.53,8.7,15.34],[x+s*.84,9,15.34],[x+s*.63,9.16,15.34],[x+s*.49,9,15.34]],.065);
  }
  b.finish();
}
