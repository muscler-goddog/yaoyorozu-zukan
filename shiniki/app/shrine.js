import {sanctum} from './sanctum.js';
import {furniture,doors} from './ritual.js';
import * as T from '../vendor/three.js';
import {X,Y,Z,halls} from './plan.js';
import {finishes} from './finishes.js';
import {roof,linkRoof,porchRoof} from './roof.js';
import {hall} from './halls.js';

import {rng} from './space.js';
function motes(root){
  const r=rng(875),v=[];
  for(let i=0;i<264;i++)v.push(r(-7,7),r(1.33,5.3),r(-4.6,4.64));
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));
  const p=new T.Points(g,new T.PointsMaterial({color:0xffe9af,opacity:.34,transparent:true,
    size:.016,depthWrite:false,blending:T.AdditiveBlending}));
  p.name='LightDust';root.add(p);return p;
}

export function shrine(scene,lib,cfg,solids){
  const root=new T.Group(),m=finishes(lib);
  root.name='Yaoyorozu_Gongenzukuri';root.position.set(X,Y,Z);scene.add(root);
  for(const a of halls){
    hall(root,m,a,solids);
    if(a.name==='Heiden')linkRoof(root,m,a);else roof(root,m,a);
  }
  porchRoof(root,m);
  furniture(root,m,lib,solids);
  const door=doors(root,m,solids,cfg);
  const dust=motes(root);
  const mirror=sanctum(root,m,solids);
  root.traverse(o=>o.layers.enable(1));
  return {root,door,update(p,dt,t){
    door.update(p,dt);dust.visible=Math.abs(p.z-Z)<13;
    dust.position.set(.236*Math.cos(.22*t),.133*Math.sin(.34*t),.106*Math.sin(.21*t));
  },dispose(){mirror.dispose();for(const mat of Object.values(m))mat.map?.dispose();}};
}
