import {ceremony} from './ceremony.js';
import {entry} from './entrance.js';
import {sanctum} from './sanctum.js';
import {furniture,doors} from './ritual.js';
import * as T from '../vendor/three.js';
import {X,Y,Z,halls} from './plan.js';
import {finishes} from './finishes.js';
import {roof,linkRoof,porchRoof} from './roof.js';
import {hall} from './halls.js';

import {rng,tau} from './space.js';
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
  const door=entry(root,m,solids,doors(root,m,solids,cfg));
  ceremony(root,m,solids);
  const papers=root.children.filter(o=>o.name.startsWith("Shide_"));
  const dust=motes(root);
  const mirror=sanctum(root,m,solids);
  root.traverse(o=>o.layers.enable(1));
  return {root,door,update(p,dt,t){
    papers.forEach((o,i)=>o.rotation.x=.055+.051*Math.sin(t*1.21+i));
    door.update(p,dt);dust.visible=Math.abs(p.z-Z)<13;
    dust.position.set(.236*Math.cos(.22*t),.133*Math.sin(.34*t),.106*Math.sin(.21*t));
  },dispose(){mirror.dispose();for(const mat of Object.values(m))mat.map?.dispose();}};
}

// Only the runtime batches immovable parts. The editable model retains its hierarchy.
export function batchStatic(root){
  const groups=new Map();
  for(const o of root.children.slice()){
    if(!o.isGroup||o.userData.axis||!o.children.every(c=>c.isMesh))continue;
    const zone=o.name.split('_')[0];
    o.updateMatrix();
    for(const c of o.children){
      const id=zone+'_'+c.material.name;
      if(!groups.has(id))groups.set(id,[]);
      c.geometry.applyMatrix4(o.matrix);
      groups.get(id).push(c);
    }
    root.remove(o);
  }
  for(const [name,list] of groups){
    const obj=list[0];
    if(list.length>1){
      const g=T.mergeGeometries(list.map(o=>o.geometry));
      for(const o of list)o.geometry.dispose();
      obj.geometry=g;
    }
    obj.name=name;root.add(obj);
  }
  // A reduced three-strand rope for the distant approach only.
  const distant=new T.Group(),mat=root.getObjectByName('Shimenawa_flax').material;
  for(let j=0;j<3;j++){
    const curve=new T.CatmullRomCurve3(Array.from({length:79},(_,i)=>{
      const u=i/39-1,a=j*tau/3+32*u,r=.108-.062*u*u;
      return new T.Vector3(2.46*u,4.047+.569*u*u+r*Math.cos(a),8.53+r*Math.sin(a));
    }));
    const g=new T.TubeGeometry(curve,78,.092,6);
    g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));
    distant.add(new T.Mesh(g,mat));
  }
  const fine=root.children.filter(o=>/^(Shimenawa_|Kagami|Sakaki_|Shinza_|Shinsen_|Honden_|Heiden_|Misu_|Saisen_Coin|Taiko|Bachi_|Tamagushi_|Masakaki_|Gohei_|Zabuton_|Mitobira_|Haiden_tenjo|Haiden_igusa|Haiden_hem|Tsuridoro_(Haiden|Honden|Heiden))/.test(o.name));
  root.add(distant);
  return p=>{
    const far=p.z>Z+34;
    if(distant.visible===far&&fine[0].visible!==far)return;
    distant.visible=far;
    for(const o of fine)o.visible=!far;
    return true;
  };
}
