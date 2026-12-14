// Phase 3A: one continuous esoteric Buddhist hall. Original procedural architecture.
// Architectural visualization, not a structurally engineered building or ritual manual.
import * as T from '../vendor/three.js';
import {Workshop,sides,half} from './joinery.js';
import {finishes} from './finishes.js';
import {terrain,walkingHeight} from './space.js';
import {X,Y,Z,deck,hallPlan as P,tatamiPlan as TP,mats} from './daido-plan.js';
const pi=Math.PI;
const clamp=x=>Math.max(0,Math.min(1,x));
function hit(s,x,z,w,d){const o={x:X+x,z:Z+z,hx:w/2,hz:d/2,r:0};s.push(o);return o;}
function mat(name,color,props={}){const m=new T.MeshStandardMaterial({color,roughness:.82,vertexColors:true,side:T.DoubleSide,...props});m.name=name;return m;}
function materials(lib){
  const m=finishes(lib);
  // Old shrine shaders contain three-room-specific lighting. Retain texture craftsmanship, not that lighting.
  for(const a of Object.values(m))if(a.isMeshStandardMaterial){a.onBeforeCompile=()=>{};a.customProgramCacheKey=()=>a.name;}
  // Exterior palette: clear vermilion and white plaster, less brown overall.
  m.shu.color.set(0xfff1e5);m.beni.color.set(0xffe8da);m.sugi.color.set(0x76523b);m.hinoki.color.set(0x937255);
  m.lime.color.set(0xf2eee5);m.hem.color.set(0x2d302a);m.gilt.roughness=.48;
  m.tile=mat('Daido_Kawara',0x55575c,{map:lib.maps.rock,normalMap:lib.maps['rock-n'],normalScale:new T.Vector2(.11,.11)});
  m.ridge=mat('Daido_Ridge',0x393e43,{map:lib.maps.rock});
  m.ember=mat('Daido_Ember',0xc46020,{emissive:0xf36b22,emissiveIntensity:.9});
  m.flame=mat('Daido_Flame',0xffe6aa,{emissive:0xffa12a,emissiveIntensity:1.8});
  m.brocade=mat('Daido_Brocade',0x744b2c,{map:m.gilt.map,roughness:.96});
  m.cloth=mat('Daido_Cloth',0x502f2a,{map:lib.maps.wood,roughness:1});
  m.ash=mat('Daido_Ash',0x4d4a42,{map:lib.maps.rock});
  return m;
}
function boxRun(b,m,a,c,y,h,w){b.pole(m,[a[0],y,a[1]],[c[0],y,c[1]],w,h);}
function foundation(root,m,s){
  const b=new Workshop(root,'Daido_StonePlinth');
  b.box(m.ishi,0,.22,0,26.75,.44,32.75);
  b.box(m.ishi,0,.48,0,26.55,.14,32.55);
  b.box(m.sugi,0,.86,0,26.65,.55,32.65);
  // Independent boards on a continuous structural floor, including the external veranda.
  const n=110,span=33/n;
  for(let i=0;i<n;i++)b.box(i%9===3?m.sugi:m.hinoki,0,deck-.085,-16.5+(i+.5)*span,27,.17,span-.003);
  for(const t of sides){
    for(let i=0;i<=8;i++){
      const z=-15+i*3.75;
      b.box(m.ishi,t*12.1,.22,z,.75,.43,.75);
      b.box(m.sugi,t*12.1,.72,z,.54,.58,.54);
    }
  }
  // Eight visible stone steps; matching continuous collision ramp in daido-plan.
  const N=8,run=P.stairFront-P.stairBack;
  for(let i=0;i<N;i++){
    const h=(i+1)*deck/N;
    const z=P.stairFront-(i+.5)*run/N;
    b.box(m.ishi,0,h/2,z,2*P.stairHalf,h,run/N+.006);
    b.box(m.ishi,0,h-.032,z+run/N*.43,2*P.stairHalf+.055,.065,.055);
  }
  for(const t of sides){
    b.pole(m.ishi,[t*(P.stairHalf+.25),.10,P.stairFront],[t*(P.stairHalf+.25),deck+.10,P.stairBack],.5,.45);
    hit(s,t*(P.stairHalf+.25),(P.stairFront+P.stairBack)/2,.5,run);
  }
  b.finish();
  const r=new Workshop(root,'Daido_VerandaRail');
  function rail(x1,z1,x2,z2){
    const n=Math.ceil(Math.hypot(x2-x1,z2-z1)/1.8);
    for(let i=0;i<=n;i++){
      const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n;
      r.box(m.shu,x,deck+.5,z,.18,1,.18);
      r.cyl(m.gilt,x,deck+1.04,z,.125,.085);
    }
    for(const h of [.24,.56,.94])r.pole(h>.8?m.urushi:m.shu,[x1,deck+h,z1],[x2,deck+h,z2],.14,.12);
    hit(s,(x1+x2)/2,(z1+z2)/2,Math.abs(x2-x1)+.18,Math.abs(z2-z1)+.18);
  }
  for(const t of sides){rail(t*13.42,-16.42,t*13.42,16.42);rail(t*3.55,16.42,t*13.42,16.42);}
  rail(-13.42,-16.42,13.42,-16.42);r.finish();
}
function column(b,m,x,z){
  const top=P.eave-.83,h=top-deck;
  b.box(m.ishi,x,deck+.12,z,.91,.24,.91);
  b.cyl(m.shu,x,deck+.24+(h-.24)/2,z,.37,h-.24);
  b.cyl(m.urushi,x,deck+.31,z,.405,.17);
  b.cyl(m.gilt,x,deck+.46,z,.392,.04);
  b.box(m.beni,x,top-.08,z,.91,.30,.91);
  for(let k=0;k<3;k++){
    const y=top+.13+k*.26,span=.9+k*.39;
    b.box(m.shu,x,y,z,span,.15,.37);b.box(m.shu,x,y,z,.37,.15,span);
    for(const t of sides){b.box(m.beni,x+t*(span/2-.11),y+.13,z,.26,.15,.37);b.box(m.beni,x,y+.13,z+t*(span/2-.11),.37,.15,.26);}
  }
}
function walls(root,m,s){
  const b=new Workshop(root,'Daido_Frame');
  for(const t of sides)for(let i=0;i<=8;i++){
    const z=-15+i*3.75;column(b,m,t*12,z);hit(s,t*12,z,.75,.75);
  }
  for(const t of sides)for(const x of [-8,-4,4,8]){column(b,m,x,t*15);hit(s,x,t*15,.75,.75);}
  // Rear centre pillar omitted for altar; no posts in the central nave.
  for(const t of sides){
    for(const y of [deck+3.5,deck+6.6,P.ceiling]){
      b.box(m.shu,t*12,y,0,.39,.31,30.6);
      b.box(m.shu,0,y,t*15,24.6,.31,.39);
    }
    // Exposed rafters/truss expression; final structural engineering out of scope.
  }
  for(let k=0;k<=6;k++)b.box(m.sugi,0,P.ceiling+.17,-15+5*k,24.65,.45,.42);
  b.finish();
  function panel(x,z,w,turn,window=false){
    const b=new Workshop(root,`Daido_WallPanel_${x}_${z}`,x,deck,z,turn);
    const depth=.28;
    b.box(m.lime,0,1.4,0,w,2.8,depth);
    b.box(m.sugi,0,1.4,-.155,w,2.8,.045);
    for(let i=0;i<=Math.ceil(w/.28);i++)b.box(m.shu,-w/2+i*w/Math.ceil(w/.28),1.4,.151,.025,2.8,.019);
    b.box(m.lime,0,7.85,0,w,2.85,depth);
    b.box(m.sugi,0,7.85,-.155,w,2.85,.045);
    b.box(m.lime,0,6.2,0,w,.72,depth);
    if(window){
      const n=Math.ceil(w/.24);
      // Open timber lattice for side lighting.
      for(let i=0;i<=n;i++)b.box(m.shu,(i/n-.5)*w,4.35,0,.09,3.1,.19);
      for(let j=0;j<=5;j++)b.box(m.beni,0,2.8+j*3.1/5,0,w,.105,.2);
    }else{
      b.box(m.lime,0,4.35,0,w,3.1,depth);
      // Interior wood face; exterior retains white plaster.
      b.box(m.sugi,0,4.35,-.15,w,3.1,.045);
      for(let i=0;i<=Math.ceil(w/.6);i++)b.box(m.urushi,-w/2+i*w/Math.ceil(w/.6),4.35,-.182,.025,3.1,.03);
    }
    for(const y of [.12,2.8,5.9,6.62,9.3])b.box(m.beni,0,y,0,w,.18,.38);
    b.finish();
  }
  for(const t of sides){
    for(let i=0;i<8;i++)panel(t*12,-13.125+3.75*i,3.01,t*half,[1,2,4,5,6].includes(i));
    hit(s,t*12,0,.34,30);
  }
  // Rear wall, front wall pockets with a single central entry.
  for(let i=0;i<6;i++)panel(-10+4*i,-15,3.26,pi,false);
  const rear=new Workshop(root,'Daido_BackCentre');column(rear,m,0,-15);rear.finish();
  hit(s,0,-15,24,.34);
  for(const t of sides){
    for(const [x,w,window] of [[3.015,1.23,false],[6,3.26,true],[10,3.26,true]])panel(t*x,15,w,0,window);
    hit(s,t*7.2,15,9.6,.34);
  }
  // Front central bay: white plaster facade with vermilion framing, not a giant timber board.
  const front=new Workshop(root,'Daido_EntryLintel');
  front.box(m.lime,0,deck+6.55,15,5.2,5.9,.30);
  front.box(m.sugi,0,deck+6.55,14.84,5.0,5.6,.04);
  front.box(m.beni,0,deck+3.62,15,5.65,.36,.52);
  front.box(m.beni,0,deck+9.40,15,5.75,.26,.42);
  for(const t of sides){
    front.box(m.shu,t*2.66,deck+6.55,15,.24,5.9,.40);
    front.box(m.gilt,t*2.38,deck+7.72,15.19,.34,.05,.06);
  }
  for(let i=0;i<=8;i++)front.box(m.shu,-2.2+i*.55,deck+6.65,15.18,.06,2.0,.07);
  for(let j=0;j<=3;j++)front.box(m.shu,0,deck+5.7+j*.68,15.18,4.5,.06,.07);
  front.box(m.gilt,0,deck+3.45,15.25,5.0,.035,.04);
  front.finish();
}
function roof(root,m){
  // Single hip-and-gable roof, continuous lower hip and upper gable; no overlapping old roofs.
  const W=14.2,D=17.2,E=P.eave,H=P.ridge-E,cut=.32,hip=5.8,R=W-hip;
  const lift=(x,z)=>.42*(Math.abs(x)/W)**7*(Math.abs(z)/D)**7;
  const height=(x,z,t)=>E+H*(.66*t+.34*t*t)+lift(x,z)*(1-t);
  const shell=new Workshop(root,'Daido_IrimoyaRoof');
  function f(u,t,side){const x=(W-hip*Math.min(t/cut,1))*(2*u-1),z=side*D*(1-t);return [x,height(x,z,t),z];}
  function g(u,t,side){const x=side*(W-hip*t/cut),z=D*(1-t)*(2*u-1);return [x,height(x,z,t),z];}
  for(const t of sides){
    shell.strip(m.tile,48,32,(u,v)=>f(u,v,t),W*2/1.2,D/1.2);
    shell.strip(m.tile,48,12,(u,v)=>g(u,v*cut,t),D*2/1.2,hip/1.2);
    // Batten-like raised vertical tile ribs, converging only on hips; under-surface is continuous.
    for(let i=0;i<=86;i++){
      const u=i/86;
      shell.strip(m.ridge,2,25,(a,v)=>{const p=f(u,v,t);p[0]+=(a-.5)*.075;p[1]+=.035+.035*Math.sin(a*pi);return p;},1,1);
    }
    for(let i=0;i<=100;i++)shell.strip(m.ridge,2,10,(a,v)=>{const p=g(i/100,v*cut,t);p[2]+=(a-.5)*.065;p[1]+=.04+.025*Math.sin(a*pi);return p;});
    // Eave fascia and exposed rafters beneath the tile edge.
    for(let i=0;i<=94;i++){
      const x=-W+i*2*W/94;
      shell.box(m.sugi,x,E-.35,t*(D-.70),.135,.19,1.35,-t*.12);
      shell.box(m.lime,x,E-.35,t*(D+.015),.14,.19,.08);
    }
    shell.box(m.beni,0,E-.43,t*(D-.08),W*2,.29,.21);
    shell.box(m.ridge,0,E-.16,t*D,W*2,.21,.25);
    for(let i=0;i<=110;i++)shell.box(m.sugi,t*(W-.65),E-.35,-D+i*2*D/110,1.3,.17,.12,0,0,t*.12);
    shell.box(m.beni,t*(W-.08),E-.43,0,.21,.29,D*2);
    shell.box(m.ridge,t*W,E-.16,0,.25,.21,D*2);
    // Upper triangular gable surface and timber lattice.
    shell.strip(m.lime,32,12,(u,v)=>{const z=D*(1-cut)*(2*u-1),q=1-Math.abs(z)/D;return [t*R,E+H*(.66*cut+.34*cut*cut)+v*(height(t*R,z,q)-height(t*R,z,cut)),z];});
    const bottom=height(t*R,0,cut);
    for(let i=-5;i<=5;i++){
      const z=i*D*(1-cut)/5.6,q=1-Math.abs(z)/D,h=height(t*R,z,q)-bottom;
      if(h>.15)shell.box(m.shu,t*(R+.02),bottom+h/2,z,.22,h,.19);
    }
    for(const k of sides){
      const pts=[];for(let i=0;i<=12;i++)pts.push(g((k+1)/2,cut*i/12,t).map((v,j)=>j===1?v+.10:v));
      shell.vine(m.ridge,pts,.125,16,8);
    }
  }
  // Ridge cap and end details (plain, not oversized decorative crest).
  shell.box(m.ridge,0,P.ridge+.13,0,R*2+.42,.32,.58);
  shell.pole(m.ridge,[-R-.28,P.ridge+.35,0],[R+.28,P.ridge+.35,0],.18,.21);
  for(const t of sides)shell.box(m.ridge,t*(R+.13),P.ridge+.38,0,.35,.52,.67);
  shell.finish();
}
function ceiling(root,m){
  const b=new Workshop(root,'Daido_CofferedCeiling'),y=P.ceiling,nx=12,nz=15,dx=24/nx,dz=30/nz;
  b.box(m.sugi,0,y+.13,0,24,.24,30);
  for(let i=0;i<=nx;i++)b.box(m.urushi,-12+i*dx,y-.07,0,.16,.22,30);
  for(let j=0;j<=nz;j++)b.box(m.urushi,0,y-.07,-15+j*dz,24,.22,.16);
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const x=-12+(i+.5)*dx,z=-15+(j+.5)*dz;
    b.box((i+j)%5===0?m.sugi:m.hinoki,x,y-.03,z,dx-.19,.05,dz-.19);
    // Subtle alternating decorative corners, no large crest repeated over every panel.
    if((i+j)%5===0)for(const a of sides)for(const c of sides)b.box(m.gilt,x+a*.73,y-.066,z+c*.73,.18,.025,.18,0,pi/4);
  }
  b.finish();
}
function tatami(root,m){
  const b=new Workshop(root,'Daido_Tatami_Kyoma');
  for(const a of mats()){
    b.box(m.igusa,a.x,deck+TP.thickness/2,a.z,a.w-.002,TP.thickness,a.d-.002);
    // Long edges only, level with the tatami face, no oversized cross-grid.
    for(const t of sides)b.box(m.hem,a.x+t*(a.w/2-.009),deck+TP.thickness+.001,a.z,.018,.003,a.d-.002);
  }
  b.finish();
}
function entry(root,m,s){
  const leaves=[];
  const track=new Workshop(root,'Daido_DoorTrack');
  track.box(m.sugi,0,deck+3.65,15.08,10.1,.19,.43);track.finish();
  for(const t of sides){
    const b=new Workshop(root,'Daido_Door_'+t,t*1.2,deck,15.23,0,'position.x',t>0?[1.2,3.68]:[-3.68,-1.2]);
    b.box(m.sugi,0,1.77,0,2.39,3.52,.17);
    for(let i=0;i<=10;i++)b.box(m.beni,-1.1+i*.22,2.32,.108,.075,1.95,.075);
    for(let j=0;j<=5;j++)b.box(m.beni,0,1.34+j*.39,.113,2.32,.075,.085);
    for(const k of sides){b.box(m.urushi,k*1.12,1.76,0,.15,3.52,.24);b.box(m.urushi,0,k*1.68+1.76,0,2.39,.15,.24);}
    b.box(m.gilt,-t*.91,1.24,.138,.085,.32,.065);
    leaves.push([t,b.finish(),hit(s,t*1.2,15.23,2.39,.21)]);
  }
  let q=0,target=0;
  const near=p=>Math.abs(p.x-X)<3.1&&Math.abs(p.z-Z-15.23)<3.2;
  const blocked=p=>Math.abs(p.x-X)<2.75&&Math.abs(p.z-Z-15.23)<.65;
  return {prompt(p){return !near(p)?'':target&&blocked(p)?'戸口から少し離れてください':target?'E　大本堂の戸を閉じる':'E　大本堂の戸を開く';},
    toggle(p){if(near(p)&&(!target||!blocked(p)))target=1-target;},
    update(p,dt){if(!target&&blocked(p))target=1;if(q===target)return false;q=clamp(q+Math.sign(target-q)*dt*1.1);const v=q*q*(3-2*q);for(const [t,g,h] of leaves){g.position.x=t*(1.2+2.48*v);h.x=X+g.position.x;}return true;}};
}
function lantern(b,m,x,y,z,top=P.ceiling-.2){
  b.pole(m.gilt,[x,top,z],[x,y+.48,z],.018);
  b.cyl(m.gilt,x,y+.35,z,.31,.10);b.cyl(m.gilt,x,y-.36,z,.32,.10);
  b.lathe(m.gilt,x,y+.37,z,[[.43,0],[.35,.07],[.19,.21],[.12,.28]],6);
  b.cyl(m.akari,x,y,z,.242,.61);
  for(let i=0;i<6;i++){
    const a=2*pi*i/6;b.box(m.gilt,x+.27*Math.cos(a),y,z+.27*Math.sin(a),.05,.66,.05);
  }
  b.cyl(m.gilt,x,y-.47,z,.12,.19);
}
function offeringTable(b,m,x,z,w=2.5,d=.8,y=deck){
  b.box(m.urushi,x,y+.77,z,w,.13,d);
  b.box(m.gilt,x,y+.66,z,w-.10,.045,d-.05);
  for(const a of sides)for(const c of sides){b.box(m.sugi,x+a*(w/2-.16),y+.36,z+c*(d/2-.13),.17,.72,.17);b.box(m.gilt,x+a*(w/2-.16),y+.06,z+c*(d/2-.13),.2,.08,.2);}
}
function candle(b,m,x,y,z){
  b.lathe(m.gilt,x,y,z,[[.15,0],[.15,.04],[.055,.10],[.045,.35],[.09,.40],[.09,.45]],16);
  b.cyl(m.paper,x,y+.60,z,.044,.30);
  b.lathe(m.flame,x,y+.75,z,[[0,0],[.026,.035],[.018,.09],[0,.14]],12);
}
function altar(root,m,s){
  const b=new Workshop(root,'Daido_Shumidan');
  const z=-10.9,top=deck+.82;
  b.box(m.ishi,0,deck+.13,z,16.8,.26,6.6);
  b.box(m.urushi,0,deck+.54,z,16.4,.56,6.25);
  b.box(m.sugi,0,top-.06,z,16.65,.12,6.5);
  for(const y of [deck+.27,top-.19])b.box(m.gilt,0,y,z+3.16,16.4,.045,.07);
  for(let i=0;i<14;i++)b.box(m.beni,-7.7+i*1.18,deck+.53,z+3.13,1.04,.34,.04);
  // Keep inner altar behind a low, visible boundary rather than an invisible collision plane.
  for(const t of sides){b.box(m.urushi,t*4.2,top+.43,z+3.22,8.0,.18,.14);for(let i=0;i<=4;i++)b.box(m.shu,t*(.35+i*1.9),top+.21,z+3.22,.105,.42,.105);}
  hit(s,0,z,16.85,6.65);
  // Independent gold-lacquer dais for the provisional devotional image (not a 3D Buddha statue).
  b.box(m.urushi,0,top+.26,-12.1,4.9,.52,3.0);
  b.box(m.gilt,0,top+.53,-12.1,5.05,.09,3.15);
  offeringTable(b,m,0,-8.7,3.8,.78,top);
  for(const t of sides){candle(b,m,t*1.47,top+.84,-8.65);b.lathe(m.gilt,t*.62,top+.84,-8.65,[[.13,0],[.15,.035],[.06,.11],[.20,.22],[.20,.27]],18);}
  b.finish();
  // Canopy: eight-sided, carved layers and dangling ornaments, independently named.
  const c=new Workshop(root,'Daido_Tengai',0,0,-11.6);
  c.cyl(m.urushi,0,7.75,0,2.8,.14);c.cyl(m.gilt,0,7.89,0,2.92,.11);
  c.lathe(m.gilt,0,7.94,0,[[2.90,0],[2.64,.16],[1.9,.45],[.62,.63],[.19,.70]],8);
  c.pole(m.gilt,[0,8.64,0],[0,P.ceiling-.12,0],.053);
  for(let i=0;i<24;i++){
    const a=i*pi/12,x=2.68*Math.sin(a),z=2.68*Math.cos(a),h=.37+(i%3)*.12;
    c.pole(m.gilt,[x,7.74,z],[x,7.74-h,z],.018);
    c.lathe(m.gilt,x,7.74-h-.15,z,[[0,0],[.085,.10],[.04,.20],[.05,.29],[0,.34]],12);
  }
  for(let i=0;i<8;i++){
    const a=i*pi/4,x=2.32*Math.sin(a),z=2.32*Math.cos(a);
    c.cyl(m.gilt,x,7.67,z,.21,.16);
  }
  c.finish();
  const h=new Workshop(root,'Daido_Doban');
  for(const t of sides){
    const x=t*4.15,z=-10.7;
    h.pole(m.gilt,[x,P.ceiling-.12,z],[x,7.6,z],.023);
    h.cyl(m.gilt,x,7.55,z,.35,.16);
    for(let i=0;i<6;i++){
      const a=2*pi*i/6;h.box(i%2?m.brocade:m.silk,x+.26*Math.cos(a),6.45,z+.26*Math.sin(a),.29,2.0,.055,0,-a+half);
      h.pole(m.gilt,[x+.26*Math.cos(a),5.45,z+.26*Math.sin(a)],[x+.26*Math.cos(a),5.06,z+.26*Math.sin(a)],.027);
    }
  }
  h.finish();
}
function goma(root,m,s){
  const b=new Workshop(root,'Daido_Gomadan'),z=-3.35;
  // Raised fire-resistant stone area; never on the tatami field.
  b.box(m.ishi,0,deck+.055,z,4.8,.11,4.1);
  b.box(m.urushi,0,deck+.48,z,3.4,.80,2.8);
  b.box(m.gilt,0,deck+.20,z,3.5,.075,2.9);
  for(const t of sides){b.box(m.gilt,t*1.58,deck+.54,z,.06,.64,2.73);b.box(m.gilt,0,deck+.54,z+t*1.28,3.25,.64,.06);}
  b.box(m.urushi,0,deck+.91,z,3.6,.16,3.0);
  b.box(m.ishi,0,deck+1.00,z,1.4,.11,1.4);
  b.lathe(m.gilt,0,deck+1.02,z,[[.59,0],[.62,.05],[.60,.17],[.51,.27],[.46,.28]],24);
  b.cyl(m.ash,0,deck+1.20,z,.44,.08);
  for(let i=0;i<7;i++)b.box(m.sugi,(i%3-1)*.17,deck+1.26+Math.floor(i/3)*.10,z+(i%2-.5)*.20,.48,.09,.10,0,(i%2)*half);
  // Goma flames are intentionally unlit in this first walking scene.
  for(const t of sides){candle(b,m,t*1.42,deck+1.0,z+.97);b.lathe(m.gilt,t*1.05,deck+1.0,z-.9,[[.10,0],[.12,.04],[.06,.09],[.17,.16],[.17,.21]],16);}
  for(const t of sides){
    // Six small offering vessels, visual study only, not a definitive ritual arrangement.
    for(let i=0;i<3;i++)b.lathe(m.gilt,t*(.65+i*.27),deck+1.0,z+1.02,[[.075,0],[.092,.035],[.048,.075],[.108,.13],[.108,.17]],16);
  }
  b.finish();hit(s,0,z,4.82,4.12);
  const f=new Workshop(root,'Daido_VajraBell');
  offeringTable(f,m,3.8,z,1.6,.72);
  f.lathe(m.gilt,3.55,deck+.84,z,[[.18,0],[.165,.08],[.12,.28],[.06,.35],[.04,.54],[.09,.59],[.025,.68]],24);
  f.pole(m.gilt,[4.03,deck+.94,z-.25],[4.03,deck+.94,z+.25],.038);
  for(const t of sides)for(let i=0;i<5;i++){
    const a=2*pi*i/5;f.pole(m.gilt,[4.03+.09*Math.cos(a),deck+.94+.09*Math.sin(a),z+t*.18],[4.03,deck+.94,z+t*.34],.025);
  }
  f.finish();hit(s,3.8,z,1.68,.78);
}
function clothFrame(root,m,name,x,y,z,turn,w,h){
  const b=new Workshop(root,name,x,y,z,turn);
  b.box(m.brocade,0,0,0,w+.42,h+.40,.105);
  b.box(m.cloth,0,0,.057,w+.10,h+.10,.03);
  for(const t of sides){b.box(m.gilt,0,t*(h/2+.17),.078,w+.48,.075,.12);b.box(m.gilt,t*(w/2+.17),0,.078,.055,h+.40,.11);}
  b.cyl(m.sugi,0,h/2+.24,0,.10,w+.64,0,0,half);
  b.cyl(m.sugi,0,-h/2-.24,0,.10,w+.64,0,0,half);
  return b.finish();
}
async function imagePlane(parent,url,w,h,{transparent=false}={}){
  try{
    const tex=await new T.TextureLoader().loadAsync(url);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    const r=tex.image.width/tex.image.height;
    const W=Math.min(w,h*r),H=W/r;
    const material=new T.MeshStandardMaterial({map:tex,transparent,alphaTest:transparent?.35:0,roughness:.93,side:T.DoubleSide,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.18});
    material.name='Daido_Artwork';const p=new T.Mesh(new T.PlaneGeometry(W,H),material);p.position.z=.09;p.castShadow=false;p.receiveShadow=false;parent.add(p);return true;
  }catch(e){console.warn('大本堂：画像未取得',url);return false;}
}

function porch(root,m,s){
  const b=new Workshop(root,'Daido_Kohai'),front=18.65,back=14.9,W=4.75;
  const arch=x=>deck+4.0+1.65*Math.exp(-Math.pow(x/2.15,2))+.48*Math.pow(Math.abs(x)/W,5);
  for(const t of sides){
    const x=t*3.95,z=17.9,g=terrain(X+x,Z+z)-Y,top=arch(x)-.40;
    b.box(m.ishi,x,g+.14,z,.83,.28,.83);
    b.cyl(m.shu,x,(g+.28+top)/2,z,.32,top-g-.28);
    b.cyl(m.gilt,x,g+.36,z,.35,.09);
    for(let i=0;i<3;i++){
      b.box(m.beni,x,top-.25+i*.15,z,.82+i*.23,.15,.42);
      b.box(m.shu,x,top-.25+i*.15,z,.42,.15,.82+i*.23);
    }
    b.pole(m.shu,[x,top,z],[x,top,back],.30,.30);
    hit(s,x,z,.78,.78);
  }
  const e=deck+3.55;
  b.box(m.shu,0,e,17.9,8.5,.27,.39);
  b.box(m.shu,0,e,back,8.5,.28,.39);
  b.strip(m.tile,48,20,(u,v)=>{const x=W*(2*u-1);return [x,arch(x)+.35*v,front+(back-front)*v];},9,4);
  for(let i=0;i<=50;i++){
    const x=W*(2*i/50-1);
    b.strip(m.ridge,2,14,(u,v)=>[x+.08*(u-.5),arch(x)+.06+.35*v,front+(back-front)*v]);
    b.cyl(m.ridge,x,arch(x)-.03,front,.10,.14,half);
    b.pole(m.shu,[x,arch(x)-.20,front],[x,arch(x)+.15,back],.105,.14);
  }
  for(const [mat,dy] of [[m.beni,-.23],[m.gilt,-.31],[m.ridge,-.06]])
    b.strip(mat,48,1,(u,v)=>{const x=W*(2*u-1);return [x,arch(x)+dy-.13*v,front+.04];});
  b.strip(m.lime,48,8,(u,v)=>{const x=W*(2*u-1);return [x,e+.13+(arch(x)-.4-e)*v,front-.31];});
  for(const t of sides)b.pole(m.shu,[t*3.95,e+.05,front-.26],[t*1.2,arch(t*1.2)-.35,front-.26],.13,.12);
  b.finish();
}
function saisen(root,m,s,cfg){
  const b=new Workshop(root,'Daido_Saisenbako');
  const z=20.45,y=walkingHeight(X,Z+z,cfg.path)-Y;
  b.box(m.ishi,0,y+.04,z,2.50,.08,1.25);
  b.box(m.sugi,0,y+.45,z,2.22,.76,1.06);
  b.box(m.urushi,0,y+.11,z,2.34,.13,1.16);
  // Open top with individual slats, dark interior and ornamental fittings.
  b.box(m.urushi,0,y+.81,z,2.21,.05,1.05);
  for(let i=0;i<11;i++)b.box(m.hinoki,-.95+i*.19,y+.91,z,.11,.06,1.00,0,0,.28);
  for(const t of sides){
    b.box(m.urushi,t*1.10,y+.84,z,.13,.16,1.16);
    b.box(m.urushi,0,y+.84,z+t*.53,2.30,.16,.12);
    for(const q of sides)b.box(m.gilt,t*1.02,y+.43,z+q*.54,.095,.64,.035);
  }
  b.box(m.gilt,0,y+.14,z+.55,2.05,.045,.045);
  for(let j=0;j<7;j++){
    const a=(j-3)*.38;
    // Small stylized lotus petals distributed across the centre.
    b.box(m.gilt,.19*Math.sin(a),y+.49+.13*Math.cos(a),z+.57,.038,.15,.025,0,0,-a);
  }
  b.finish();hit(s,0,z,2.50,1.25);
}
async function artworks(root,m){
  const icon=clothFrame(root,m,'Daido_Honzon_ProvisionalPainting',0,5.02,-12.50,0,3.8,4.8);
  // The project-owned Dainichi image is a provisional sacred painting, not a fabricated 3D sculpture.
  const left=clothFrame(root,m,'Daido_Kongokai',-11.65,5.2,-6.2,half,3.5,4.2);
  const right=clothFrame(root,m,'Daido_Taizokai',11.65,5.2,-6.2,-half,3.5,4.2);
  const status=await Promise.all([
    imagePlane(icon,'assets/daido_honzon.webp',3.8,4.8,{transparent:true}),
    imagePlane(left,'assets/daido_kongokai.jpg',3.5,4.2),
    imagePlane(right,'assets/daido_taizokai.jpg',3.5,4.2)
  ]);
  if(!status[1]||!status[2])console.warn('両界曼荼羅の未取得画像は空の掛け軸で表示。入手スクリプトを実行してください。');
  return status;
}
export async function shrine(scene,lib,cfg,solids){
  const root=new T.Group(),m=materials(lib);
  root.name='Yaoyorozu_Daido_Phase3B';root.position.set(X,Y,Z);scene.add(root);
  foundation(root,m,solids);walls(root,m,solids);roof(root,m);ceiling(root,m);tatami(root,m);
  const door=entry(root,m,solids);porch(root,m,solids);saisen(root,m,solids,cfg);altar(root,m,solids);goma(root,m,solids);
  const lights=new Workshop(root,'Daido_Tsuridoro');
  for(const t of sides)for(const z of [10,3,-4,-10])lantern(lights,m,t*6.3,6.75,z);
  lights.finish();
  // Few local lights for warmth. Static scene shadows remain the existing sunrise renderer.
  const key=new T.PointLight(0xffd69a,180,12,2);key.position.set(0,6.5,-9.2);root.add(key);
  const fire=new T.PointLight(0xffc88a,55,6,2);fire.position.set(0,3,-3.35);root.add(fire);
  const artStatus=await artworks(root,m);root.userData.artStatus=artStatus;
  root.traverse(o=>o.layers.enable(1));
  return {root,door,update(p,dt){return door.update(p,dt);},dispose(){const textures=new Set();for(const a of Object.values(m))if(a.map)textures.add(a.map);root.traverse(o=>{if(o.material?.map)textures.add(o.material.map);});for(const t of textures)t.dispose();}};
}
// Workshop already batches by material within independent construction groups.
// Do not use the old shrine's rope/mirror-specific optimization.
export function batchStatic(){return ()=>false;}
