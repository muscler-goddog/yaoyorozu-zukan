import {Workshop,half,sides} from './joinery.js';
import {PI,abs} from './space.js';
import {bracket,carving} from './roof.js';
import {X,Z,deck} from './plan.js';

export function block(solids,x,z,w,d){
  const collider={x:x+X,z:z+Z,hx:w/2,hz:d/2,r:0};
  solids.push(collider);return collider;
}
function pillar(b,m,x,z,f,e,r=.235){
  b.cyl(m.shu,x,(f+e-.88)/2,z,r,e-f-.88);
  b.lathe(m.urushi,x,f,z,[[r*1.39,0],[r*1.4,.09],[r*1.23,.14],[r*1.15,.3],[r*1.05,.34],[r,.34]]);
  for(const y of [f+.11,f+.314,e-1.39,e-1.17])b.cyl(m.gilt,x,y,z,r*(y<f+.3?1.37:1.14),.044);
  b.box(m.beni,x,e-1.156,z,r*2.4,.27,r*2.4);
  bracket(b,m,x,e-1.01,z);
}
function handrail(b,m,s,x1,z1,x2,z2,y){
  z1-=b.root.position.z;z2-=b.root.position.z;
  const dx=x2-x1,dz=z2-z1,n=Math.ceil(Math.hypot(dx,dz)/1.52);
  for(let i=0;i<=n;i++){
    const x=x1+dx*i/n,z=z1+dz*i/n;
    b.box(m.shu,x,y+.458,z,.134,.97,.134);
    b.box(m.urushi,x,y+.931,z,.167,.12,.167);
    b.lathe(m.gilt,x,y+.97,z,[[.103,0],[.099,.055],[.061,.065],[.096,.123],[.066,.182],[0,.255]],10);
  }
  for(const h of [.17,.58,.79]){
    const a=[x1,y+h,z1],c=[x2,y+h,z2];
    if(h>.7)b.pole(m.urushi,a,c,.07);
    else b.pole(m.shu,a,c,.094,.091);
  }
  block(s,(x1+x2)/2,(z1+z2)/2+b.root.position.z,abs(dx)+.1,abs(dz)+.1);
}
function deckwork(root,m,a,s){
  const b=new Workshop(root,a.name+'_En',0,0,a.z),f=a.f;
  const front=a.z===0,back=a.z===-17;
  const x=a.w/2+(front?1.5:back?1.35:0),z=a.d/2+(front?1.5:back?1.35:0);
  const limit=(u,v)=>back&&v>4&&abs(u)<3.025;
  // Narrow the veranda at the link to leave room for the stairwell.
  const beams=(mat,y,h,d,v)=>{
    if(limit(0,v)){
      for(const k of sides)b.box(mat,k*(x+3)/2,y,v,x-3,h,d);
    }else b.box(mat,0,y,v,2*x,h,d);
  };
  const rows=Math.round(2*z/.273);
  for(let i=0;i<rows;i++){
    const v=z*(1-(2*i+1)/rows);
    if(!front&&!back&&v>2.47)continue;
    beams((i%6===2)?m.sugi:m.hinoki,f-.067,.134,2*z/rows-.008,v);
  }
  const feet=Math.ceil(2*x/1.9);
  for(let i=0;i<=feet;i++){
    const u=(x-.19)*(i*2/feet-1),crop=back&&abs(u)<3?1.38:0;
    b.box(m.sugi,u,f-.244,-crop/2,.183,.233,2*z-crop);
    for(const v of [z-.19,-z+.19,0]){
      if(limit(u,v))continue;
      b.box(m.ishi,u,.09,v,.617,.35,.617);
      b.box(m.koke,u,.036,v,.627,.067,.627);
      b.box(m.sugi,u,(f-.14)/2,v,.293,f-.46,.293);
    }
  }
  for(const t of sides){
    beams(m.beni,f-.414,.212,.253,t*(z-.19));
    if(!front&&!back)continue;
    handrail(b,m,s,t*(x-.131),a.z-z+.122,t*(x-.131),a.z+z-.122,f);
    for(const k of sides){
      const gap=front&&k===1?2.48:back&&k===-1?0:3.04;
      handrail(b,m,s,t*gap,a.z+k*(z-.122),t*(x-.131),a.z+k*(z-.122),f);
    }
  }
  // Deep shadow and stone perimeter behind the outer piers.
  b.box(m.urushi,0,(f-.28)*.5,0,a.w-.37,f-.28,a.d-.42);
  b.box(m.ishi,0,.16,0,a.w+.04,.47,a.d+.04);
  if(back){
    for(const t of sides){
      block(s,t*3,-11.65,.14,2.92);
      b.box(m.beni,t*3,f-.36,4.56,.19,.7,1.46);
    }
  }
  b.finish();
}
function ceiling(root,m,a){
  const b=new Workshop(root,a.name+'_Gotenjo',0,0,a.z);
  const h=a.e-(a.name==="Heiden"?.436:.79),n=Math.round(a.w),k=Math.round(a.d);
  b.box(m.sugi,0,h+.108,0,a.w+.2,.11,a.d+.2);
  for(let i=0;i<=n;i++){
    const x=i-n/2;
    b.box(m.beni,x,h-.034,0,.082,.17,k);
    b.box(m.gilt,x,h-.122,0,.013,.014,k);
    for(let j=0;j<k&&i<n;j++){
      const v=j-k/2;
      const tile=m['tenjo'+(1+(i+j+(i*j)%3)%4)];
      b.box(tile,x+.5,h+.011,v+.5,.951,.038,.951);
      b.box(m.gilt,x,h-.115,v,.14,.051,.14);
    }
  }
  for(let i=0;i<=k;i++){
    b.box(m.beni,0,h-.034,i-k/2,n,.16,.082);
    b.box(m.gilt,0,h-.119,i-k/2,n,.014,.013);
  }
  b.finish();
}
function tatami(root,m){
  const b=new Workshop(root,'Haiden_Tatami');
  for(let i=-3;i<3;i++)for(let j=-2;j<2;j++){
    const x=(i+.5)*1.8,z=(j+.5)*1.8;
    for(const t of sides){
      const q=j%2===0;
      const u=x+(q?.45*t:0),v=z+(q?0:.45*t);
      b.box(m.igusa,u,deck+.019,v,.896,.038,1.796,0,q?0:half);
      for(const sign of sides)b.box(m.hem,u+(q?.438*sign:0),deck+.039,v+(q?0:.438*sign),.019,.006,1.794,0,q?0:half);
    }
  }
  b.finish();
}
function screen(parent,m,name,x,f,z,w,h,angle){
  const b=new Workshop(parent,name,x,f,z,angle,'localX',[-w*.88,0]);
  for(let i=-1;i<=1;i++)b.box(m.urushi,i*w*.475,h/2,0,.084,h,.107);
  const n=Math.ceil(w/.151);
  for(let i=1;i<n;i++)b.box(m.sugi,w*(i/n-.5),h/2,0,.042,h,.061);
  for(let j=0;j<=6;j++)b.box(j%3?m.sugi:m.urushi,0,h*j/6,0,w,j%3?.038:.089,.11);
  b.finish();
}
function walls(parent,m,a,s){
  const {w,d,z,f,e,n,m:ny,name}=a,h=e-f-1.85;
  const b=new Workshop(parent,name+'_Hashira',0,0,z);
  for(let i=0;i<=n;i++)for(let j=0;j<=ny;j++){
    if(i&&i<n&&j&&j<ny)continue;
    const x=w*(i/n-.5),v=d*(j/ny-.5);
    if(name==='Heiden'&&i===1)continue;
    pillar(b,m,x,v,f,e);
    block(s,x,z+v,.46,.46);
  }
  if(name==='Haiden'){
    tatami(parent,m);
    for(const t of sides)for(const k of sides){
      pillar(b,m,t*5.4,k*d/6,f,e,.205);block(s,t*5.4,k*d/6,.411,.411);
    }
    for(const t of sides)b.box(m.sugi,t*5.4,e-1.04,0,.276,.39,d);
  }
  b.finish();
  for(const side of [false,true])for(const t of sides){
    if(name==='Heiden'&&!side)continue;
    const angle=side?t*half:t===1?0:PI;
    const x0=side?t*w/2:0,z0=z+(side?0:t*d/2);
    const total=side?d:w,num=side?ny:n,span=total/num;
    const key=name+(side?'_Side_':'_Wall_')+t;
    const g=new Workshop(parent,key,x0,f,z0,angle);
    g.box(m.sugi,0,h+.12,0,total+.48,.217,.32);
    g.box(m.gilt,0,h-.007,0,total+.32,.038,.349);
    g.box(m.beni,0,h+.877,0,total+.42,.296,.34);
    g.box(m.raden,0,h+.723,0,total+.26,.062,.353);
    g.box(m.lime,0,h+1.269,0,total,.584,.166);
    for(let i=0;i<num;i++){
      const u=(i+.5)*span-total/2;
      const entrance=!side&&abs(u)<.01&&(name==='Haiden'||t>0);
      const x=x0+(side?0:t*u),v=z0-(side?t*u:0);
      g.box(m.urushi,u,h+.465,0,span,.52,.116);
      carving(g,m,u,h+.47,.083,span-.43);
      // The interior face of the ranma also carries its own carving.
      carving(g,m,u,h+.473,-.167,span-.48,.92);
      if(entrance)continue;
      block(s,x,v,side?.186:span,side?span:.186);
      const open=name==='Haiden'&&(side||t===1&&abs(u)<5)||name==='Heiden'&&i===1;
      const sill=open?.77:h;
      g.box(m.lime,u,sill/2,0,span,sill,.151);
      const boards=Math.ceil(span/.248);
      for(let j=0;j<boards;j++)g.box(m.sugi,u+((j+.5)/boards-.5)*span,.38,0,span/boards-.006,.63,.182);
      g.box(m.sugi,u,.696,0,span,.079,.205);
      for(const y of [.122,sill-.074])g.box(m.shu,u,y,0,span,.151,.232);
      if(open){
        screen(parent,m,key+'_Koshido_'+i,x,f+sill,v,span-.32,h-sill,angle);
      }else{
        for(const k of sides)g.box(m.shu,u+span*.465*k,h/2,.014,.095,h,.174);
        g.box(m.beni,u,.598,0,span,.122,.191);
        g.box(m.gilt,u,.666,0,span,.026,.192);
        if(name==='Honden'&&side){
          g.box(m.tenjo2,u,h*.56,-.127,.769,.769,.028);
          for(const k of sides){
            g.box(m.gilt,u+span*.415*k,h/2,-.12,.017,h*.913,.022);
            g.box(m.gilt,u,h*(.5+k*.446),-.12,span*.834,.024,.024);
          }
        }
        if(name==='Honden'||name==='Heiden')g.box(m.urushi,u,h/2,-.091,span,h-.094,.046);
      }
    }
    g.finish();
  }
}
function stairs(root,m,s){
  const b=new Workshop(root,'Kaidan');
  for(const [z,f,rise,width,run,n] of [[9,0,1.2,5,2.5,7],[-10.45,1.2,.96,5.88,1.98,6]]){
    for(let j=0;j<n;j++){
      const y=rise*(j+1)/n,v=z-run*(j+.5)/n;
      b.box(z>0&&j<2?m.ishi:m.sugi,0,f+y/2,v,width,y,run/n);
      b.box(z>0&&j<2?m.ishi:m.hinoki,0,f+y-.035,v+.023,width+.03,.072,run/n+.048);
    }
    for(const k of sides){
      const x=(width/2-.09)*k;
      block(s,x,z-run/2,.127,run);
      for(const j of [0,1]){
        const v=z-run*j,y=f+rise*j;
        b.box(m.shu,x,y+.503,v,.177,1.153,.177);
        b.lathe(m.gilt,x,y+1.08,v,[[.136,0],[.122,.054],[.086,.086],[.115,.161],[0,.272]],16);
      }
      for(const h of [.31,.816,.958])b.pole(h>.9?m.urushi:m.shu,[x,f+h,z],[x,f+h+rise,z-run],.074);
    }
  }
  b.box(m.hinoki,0,2.073,-12.711,5.97,.173,.579);
  b.finish();
}
export function hall(root,m,a,s){
  deckwork(root,m,a,s);ceiling(root,m,a);walls(root,m,a,s);
  if(a.name!=='Haiden')return;
  stairs(root,m,s);
  const b=new Workshop(root,'Kouhai_Hashira');
  for(const t of sides){
    pillar(b,m,2.46*t,8.22,.219,5.91,.233);
    b.box(m.ishi,2.46*t,.1,8.22,.783,.35,.783);
    block(s,2.46*t,8.22,.56,.56);
    b.box(m.beni,2.46*t,5.17,6.4,.302,.42,3.9);
  }
  b.box(m.shu,0,4.92,8.23,5.91,.41,.35);
  b.box(m.urushi,0,4.69,8.23,5.95,.119,.37);
  b.box(m.gilt,0,4.743,8.23,5.95,.028,.39);
  carving(b,m,0,5.53,8.37,3.95,1.68);
  b.finish();
}
