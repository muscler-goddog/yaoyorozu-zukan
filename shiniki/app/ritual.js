import * as T from '../vendor/three.js';
import {Workshop,sides,half} from './joinery.js';
import {block} from './halls.js';
import {X,Z,dais} from './plan.js';
import {cos,sin,PI,tau,abs,clamp} from './space.js';

function lantern(root,m,id,x,y,z,drop,k=1){
  const b=new Workshop(root,'Tsuridoro_'+id,x,y,z,0,'rotation.z',[-.21,.21]);
  const h=-drop;
  b.cyl(m.urushi,0,h/2,0,.014,drop);
  for(const a of [h+.17,h,h-.09])b.ring(m.gilt,0,a,0,.057,.013);
  b.lathe(m.raden,0,h,0,[[0,-.047],[.104,-.08],[.206,-.178],[.437,-.239],[.433,-.285],[.185,-.277],[.154,-.326],[0,-.326]],8);
  b.lathe(m.akari,0,h,0,[[.241,-.307],[.249,-.849]],8);
  for(let i=0;i<8;i++){
    const a=i*tau/8,u=sin(a),v=cos(a);
    b.cyl(m.urushi,.245*u,h-.593,.245*v,.019,.572);
    b.cyl(m.gilt,.423*u,h-.246,.423*v,.023,.112);
    b.pole(m.gilt,[.425*u,h-.224,.425*v],[.114*u,h-.119,.114*v],.012);
    b.box(m.urushi,.229*sin(a+PI/8),h-.592,.229*cos(a+PI/8),.082,.082,.023,0,a+PI/8,PI/4);
  }
  for(const a of [-.327,-.389,-.793,-.864]){
    b.lathe(m.gilt,0,h+a,0,[[.255,.018],[.26,-.018]],8);
  }
  b.lathe(m.raden,0,h,0,[[0,-.843],[.31,-.85],[.324,-.898],[.249,-.92],[.152,-.981],[.055,-.988],[0,-1.03]],8);
  b.lathe(m.gilt,0,h,0,[[.064,-.976],[.045,-1.046],[.091,-1.118],[0,-1.225]],12);
  b.finish().scale.setScalar(k);
  const glow=new T.Mesh(new T.PlaneGeometry(1.96,1.96),m.aura);
  glow.position.y=h-.57;glow.name='LanternLight';b.root.add(glow);
}
function offeringBox(root,m,s){
  const b=new Workshop(root,'Saisenbako',0,1.2,5.933,0,'position.y',[1.2,1.24]);
  for(const k of sides){
    b.box(m.sugi,k*.697,.126,0,.148,.24,.768);
    b.box(m.urushi,k*.697,.056,0,.196,.102,.82);
    b.box(m.hinoki,k*.867,.517,0,.115,.741,.759);
    b.box(m.hinoki,0,.543,k*.355,1.754,.62,.074);
    for(const y of [.24,.859]){
      b.box(m.sugi,0,y,k*.364,1.936,.089,.115);
      for(const t of sides)b.box(m.gilt,.865*t,y,k*.373,.125,.094,.13);
    }
    b.box(m.mon,0,.526,k*.405,.48,.48,.04);
  }
  b.box(m.urushi,0,.607,0,1.61,.041,.64);
  for(let i=-7;i<=7;i++)b.box(m.sugi,i*.109,.806,0,.049,.075,.659,0,0,.45);
  b.finish();block(s,0,5.94,1.86,.829);
}
function bell(root,m,lib){
  const rope=new T.Group();rope.name='Shimenawa';rope.position.set(0,.718,8.184);rope.scale.set(.815,.958,1.42);
  lib.gate.traverse(o=>{if(o.isMesh&&/^(rope[ABC]|washi)$/.test(o.material.name))rope.add(o.clone());});
  root.add(rope);
  const b=new Workshop(root,'Suzu',0,4.92,6.135,0,'rotation.x',[-.48,.48]);
  b.cyl(m.urushi,0,-.206,0,.022,.44);
  b.ring(m.gilt,0,-.424,0,.105,.026);
  b.lathe(m.gilt,0,-.457,0,[[.01,0],[.139,-.04],[.239,-.171],[.256,-.238],[.283,-.244],
    [.278,-.303],[.242,-.308],[.174,-.429],[.079,-.46],[.036,-.452]]);
  b.box(m.urushi,0,-.864,0,.028,.091,.365);b.finish();
  const cord=new Workshop(root,'SuzuO',0,4.012,6.135,0,'rotation.x',[-.43,.43]);
  for(let k=0;k<3;k++){
    const a=[];
    for(let j=0;j<=120;j++){
      const angle=j*.56+k*tau/3;
      a.push([.039*sin(angle),-j*.0119,.039*cos(angle)]);
    }
    cord.vine([m.beni,m.lime,m.straw][k],a,.041,120,7);
  }
  cord.lathe(m.gilt,0,-1.42,0,[[.104,0],[.104,-.065],[.128,-.099],[.128,-.139],[.086,-.167]]);
  for(let k=0;k<48;k++){
    const a=k*tau/48;
    cord.pole(m.straw,[.062*sin(a),-1.577,.062*cos(a)],[.15*sin(a),-1.971+.028*cos(k*7),.15*cos(a)],.012);
  }
  cord.finish();
}
export function furniture(root,m,lib,solids){
  bell(root,m,lib);offeringBox(root,m,solids);
  for(const t of sides){
    for(const [id,x,z,y,h,k] of [
      ['Kouhai',1.805,8.36,4.72,.67,.78],['Noki',5.42,5.77,5.74,.85,.94],
      ['HaidenA',3.64,2.61,5.722,1.016,1],['HaidenB',3.64,-2.56,5.722,1.016,1],
      ['HeidenA',2.13,-6.89,5.098,1.36,.78],['HeidenB',2.13,-9.78,5.098,1.36,.78],
      ['HondenA',3.48,-14.84,6.644,1.28,1],['HondenB',2.35,-18.5,6.644,1.947,.88]
    ])lantern(root,m,id+t,x*t,y,z,h/k,k);
  }
}
export function doors(root,m,solids,cfg){
  const leaves=[],gap=1.47;
  for(const t of sides){
    const b=new Workshop(root,'Mitobira_'+(t<0?'L':'R'),t*gap,dais,-13,0,'rotation.y',t<0?[0,half]:[-half,0]);
    const w=gap-.015,x=-t*w/2;
    b.box(m.urushi,x,1.703,0,w,3.392,.156);
    for(const k of sides){
      b.box(m.beni,x,1.712,k*.084,w-.208,3.096,.032);
      b.box(m.urushi,x,1.712,k*.107,w-.263,3.044,.043);
      b.box(m.mon,x,2.174,k*.148,.766,.766,.043);
      for(const u of [x-.564,x+.564])b.box(m.gilt,u,1.714,k*.133,.024,3.015,.023);
      for(const y of [.221,1.018,3.202])b.box(m.gilt,x,y,k*.134,w-.342,.027,.016);
      for(const y of [.357,1.529,3.052]){
        b.box(m.gilt,-t*.24,y,k*.161,.53,.153,.042);
        b.cyl(m.gilt,-t*.473,y,k*.167,.121,.045,half);
        for(const i of [1,2,3])b.cyl(m.urushi,-t*i*.116,y,k*.193,.023,.026,half);
      }
      b.cyl(m.gilt,x*1.64,1.395,k*.16,.123,.061,half);
      b.ring(m.gilt,x*1.64,1.301,k*.224,.102,.021);
    }
    b.cyl(m.gilt,0,1.701,0,.06,3.4);
    const leaf=b.finish();
    // Moving line of capsules covers the swept leaf, including its free end.
    const hits=Array.from({length:11},()=>{const o={x:0,z:0,r:.119};solids.push(o);return o;});
    leaves.push({t,leaf,hits});
  }
  let q=0,goal=0;
  function pose(){
    for(const {t,leaf,hits} of leaves){
      const angle=half*q*q*(3-2*q);
      leaf.rotation.y=-t*angle;
      hits.forEach((hit,i)=>{
        const u=gap*i/10;hit.x=X+t*(gap-u*cos(angle));hit.z=Z-13-u*sin(angle);
      });
    }
  }
  pose();
  function near(p){return abs(p.x-X)<2.21&&abs(p.z-Z+13.36)<3.57;}
  function inWay(p){return abs(p.x-X)<1.91&&p.z-Z<-12.67&&p.z-Z>-14.87;}
  return {
    prompt(p){
      if(!near(p))return '';
      if(!cfg.hondenAccess)return '御扉は閉ざされています';
      if(inWay(p))return '扉から少し離れてください';
      return goal?'E　御扉を閉じる':'E　御扉を開く';
    },
    toggle(p){if(near(p)&&cfg.hondenAccess&&!inWay(p))goal=1-goal;},
    update(p,dt){
      if(goal===q)return;
      if(inWay(p)&&!goal)goal=1;
      q=clamp(q+Math.sign(goal-q)*dt*1.12);pose();
    }
  };
}
export function gohei(root,m,x,y,z,id){
  const b=new Workshop(root,'Gohei_'+id,x,y,z,0,'rotation.z',[-.32,.32]);
  b.box(m.hinoki,0,.691,0,.035,1.382,.044);
  for(const t of sides){
    for(let i=0;i<4;i++){
      const u=t*(.094+.092*i),h=1.269-.194*i;
      b.box(m.lime,u,h,.022*i,.139,.257,.015,.08*i,.21*t,.185*t);
      b.box(m.lime,u+.05*t,h-.113,.022*i+.015,.16,.086,.022,0,.1*t,-.215*t);
    }
  }
  b.lathe(m.hinoki,0,0,0,[[.131,0],[.134,.08],[.084,.129],[.036,.211],[0,.211]],8);
  b.finish();
}
