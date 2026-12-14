import * as T from '../vendor/three.js';
import {Workshop,sides,half} from './joinery.js';
import {shinkyo,mirrorStand,reflection} from './shinkyo.js';
import {gohei} from './ceremony.js';
import {carving} from './roof.js';
import {block} from './halls.js';
import {sin,cos,PI,rng} from './space.js';
import {dais} from './plan.js';

function blinds(root,m,x,y,z,id){
  const b=new Workshop(root,'Misu_'+id,x,y,z,0,'scale.y',[.18,1]);
  const w=1.33,h=2.33;
  for(let j=0;j<67;j++)b.box(j%4?m.hinoki:m.sugi,0,-j*h/67,0,w,.028,.02);
  for(const u of [-.587,-.34,0,.34,.587]){
    const edge=Math.abs(u)>.5;
    b.box(m.raden,u,-h/2,0,edge?.164:.017,h,.033);
    if(edge)for(let k=0;k<16;k++)b.box(m.mon,u,-.1-.14*k,.021,.093,.093,.015);
  }
  b.box(m.raden,0,-h+.055,0,w,.131,.052);
  b.cyl(m.gilt,0,-h,0,.045,w+.188,0,0,half);
  for(const t of sides){
    b.vine(m.beni,[[t*.31,0,.065],[t*.07,-.62,.093],[t*.54,-.97,.133],[t*.586,-1.47,.136]],.027);
    b.lathe(m.gilt,t*.586,-1.42,.13,[[.052,0],[.062,-.088],[.041,-.12],[.082,-.318],[0,-.32]],14);
  }
  b.finish();
}
function sakaki(b,m,x,z){
  b.lathe(m.lime,x,0,z,[[.083,0],[.113,.043],[.162,.237],[.08,.359],[.067,.478],[.108,.518],[.093,.527]],20);
  const r=rng(31113);
  for(let j=0;j<7;j++){
    const u=(j-3)*.135,v=r(-.23,.23),h=1.4-.045*(j-3)**2+r(-.15,.15);
    b.pole(m.sugi,[x,.37,z],[x+u,h,z+v],.009);
    for(let i=0;i<9;i++){
      const t=i%2?-1:1,p=r(.28,1),y=.39+(h-.39)*p;
      const a=x+u*p,c=z+v*p;
      b.strip(m.koke,2,5,(l,q)=>[a+t*q*.156,y+.111*q+.022*sin(PI*l),c+.063*(2*l-1)*sin(PI*q)+q*.082]);
    }
  }
}
function offerings(root,m,s){
  const b=new Workshop(root,'Shinsen_Dai',0,dais,-17.08);
  block(s,0,-17.08,3,.712);
  for(const t of sides){
    for(const k of sides){
      b.box(m.hinoki,t*1.24,.397,k*.204,.113,.794,.113);
      b.box(m.gilt,t*1.24,.069,k*.204,.119,.052,.119);
    }
    b.box(m.sugi,t*1.24,.045,0,.175,.09,.624);
  }
  b.box(m.sugi,0,.327,0,2.45,.166,.076);
  b.box(m.hinoki,0,.76,0,2.93,.149,.673);
  b.box(m.lime,0,.84,0,2.82,.018,.591);
  for(let j=-2;j<=2;j++){
    const x=j*.523;
    b.lathe(m.hinoki,x,.85,0,[[.174,0],[.174,.137],[.253,.155],[.253,.212],[.239,.215],[.235,.181],[0,.181]],8);
    b.cyl(m.urushi,x,.92,.166,.042,.021,half);
    b.lathe(m.lime,x,1.031,0,[[.069,0],[.084,.021],[.153,.058],[.171,.082],[.157,.091],[0,.071]],24);
    if(Math.abs(j)===2)b.lathe(m.lime,x,1.114,0,[[.078,0],[.084,.189],[.046,.266],[.035,.356],[.069,.393],[0,.396]]);
    else if(j===0)b.lathe(m.lime,x,1.106,0,[[.146,0],[.102,.056],[.021,.115],[0,.121]]);
    else for(const [u,v,h] of [[-.068,.058,0],[.079,.054,0],[0,-.052,0],[0,0,.098]]){
      b.add(m.shu,new T.SphereGeometry(.071,12,8),x+u,1.169+h,v);
    }
  }
  b.finish();
}
export function sanctum(root,m,s){
  const b=new Workshop(root,'Shinza',0,dais,-19);
  block(s,0,-19.56,7.23,2.71);
  // Three progressively recessed levels support the mirror, flanked by folded wings.
  for(const [width,depth,h,mat] of [[7.27,2.56,.19,m.urushi],[6.76,2.183,.371,m.beni],[4.3,1.66,.625,m.urushi],[3.87,1.52,.801,m.beni]]){
    b.box(mat,0,h/2,0,width,h,depth);
    b.box(m.gilt,0,h-.056,0,width+.04,.023,depth+.033);
    b.box(m.urushi,0,h,0,width+.111,.065,depth+.13);
  }
  carving(b,m,0,.526,.914,3.85,.866);
  for(const t of sides){
    for(let i=0;i<4;i++){
      const x=t*(.45+i*.9),tilt=t*(i%2?-.31:.31);
      b.box(m.raden,x,2.05,-1.19,.949,3.29,.071,0,tilt);
      b.box(m.gilt,x+t*.45,2.05,-1.186-t*.45*sin(tilt),.028,3.28,.117,0,tilt);
    }
    for(const u of [1.968,3.644]){
      b.cyl(m.beni,t*u,1.99,-.401,.112,3.84);
      for(const y of [.67,.79,3.18,3.48])b.cyl(m.gilt,t*u,y,-.401,.134,.071);
    }
    blinds(root,m,t*2.828,5.75,-18.74,t);
    gohei(root,m,t*1.316,3,-18.645,t);
    const branch=new Workshop(root,'Sakaki_'+t,t*2.868,2.6,-18.16);
    sakaki(branch,m,0,0);branch.finish();
  }
  for(const [h,d,w,mat] of [[3.44,.28,7.83,m.urushi],[3.59,.073,7.96,m.gilt],[3.7,.172,8.25,m.beni]]){
    b.box(mat,0,h,-.18,w,d,.771);
  }
  carving(b,m,0,3.155,.069,3.24,1.15);
  for(let i=-5;i<=5;i++){
    const x=.62*i;
    b.box(m.hinoki,x,3.84,-.14,.19,.189,1.29);
    b.box(m.gilt,x,3.84,.516,.146,.139,.045);
  }
  b.finish();offerings(root,m,s);
  const altar=new T.Group();altar.name='Kagami';altar.position.set(0,4.209,-18.932);root.add(altar);
  const pool=new T.PointLight(0xffdfae,5.4,5.25,2);
  pool.position.set(.43,5.28,-17.69);pool.name='Shinza_Light';root.add(pool);
  const disc=reflection();
  shinkyo(altar,m,disc);mirrorStand(altar,m);
  return disc;
}
