import * as T from '../vendor/three.js';
import {Workshop,sides,half} from './joinery.js';
import {sin,cos,tau} from './space.js';

// Mirror coordinates originate at the centre of its disc, normal +Z.
// Keep the optical layer independent of its metal backing and its wooden stand.
export function shinkyo(parent,m,disc){
  const b=new Workshop(parent,'Shinkyo',0,0,0,0,'rotation.y',[-.25,.25]);
  b.root.userData.aperture={node:'Shinkyo_Surface',radius:.59,normal:[0,0,1]};
  b.cyl(m.raden,0,0,-.057,.698,.121,half);
  for(const [r,t] of [[.603,.023],[.638,.012],[.705,.028]])b.ring(m.gilt,0,0,.028,r,t);
  for(let i=0;i<48;i++){
    const a=i*tau/48;b.cyl(m.gilt,.67*sin(a),.67*cos(a),.024,.014,.026,half);
    if(i%2===0)b.box(m.gilt,.746*sin(a),.746*cos(a),-.041,.051,.077,.056,0,0,-a);
  }
  disc.name='Shinkyo_Surface';disc.position.z=.016;b.root.add(disc);
  return b.finish();
}
export function mirrorStand(parent,m){
  const b=new Workshop(parent,'Kagami_Tate');
  for(const t of sides){
    b.relief(m.urushi,0,0,0,[[0,-1.054],[.536*t,-1.054],[.29*t,-.83],[.545*t,-.611],[.674*t,-.33],
      [.619*t,-.269],[.496*t,-.48],[.219*t,-.639],[0,-.705]],.215);
    b.vine(m.gilt,[[.464*t,-1.018,.114],[.212*t,-.891,.114],[.452*t,-.682,.114],
      [.577*t,-.539,.114],[.639*t,-.338,.114]],.021);
  }
  b.box(m.urushi,0,-1.138,0,1.298,.152,.625);
  b.box(m.gilt,0,-1.102,0,1.325,.037,.638);
  b.box(m.mon,0,-.902,.123,.304,.304,.028);
  b.finish();
}
export function reflection(){
  const disc=new T.Reflector(new T.CircleGeometry(.59,80),{textureWidth:384,textureHeight:384,
    color:0xbfbab2,clipBias:.002,multisample:0});
  // Only architecture on layer 1 is within the mirror's sightline.
  disc.camera.layers.set(1);
  const render=disc.onBeforeRender;
  disc.onBeforeRender=function(renderer,scene,camera,...rest){
    if(camera.position.z> -59.8)return;
    render.call(this,renderer,scene,camera,...rest);
  };
  return disc;
}
