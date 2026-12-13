import * as T from '../vendor/three.js';
import {storey,X} from './plan.js';
export const {sin,cos,abs,max,min,sqrt,PI,hypot}=Math;
export const tau=PI*2,clamp=(x,a=0,b=1)=>max(a,min(x,b));
export function smooth(a,b,x){ const t=clamp((x-a)/(b-a));return t*t*(3-2*t); }
export function rng(seed){
  return (a=0,b=1)=>{seed=seed*16807%2147483647;return a+(b-a)*seed/2147483647;};
}
export function center(z){return smooth(0,18,-z)*(1.8*sin((-z-8)*.15)-.8);}
export function grade(z){
  return -.026*z + 1.22*smooth(2,14,-z)+1.75*smooth(18,35,-z)+.32*smooth(35,48,-z);
}
export function terrain(x,z){
  const d=abs(x-center(z));
  const hill=1.44*sin(.16*x-.4)*cos(.18*z)+.82*sin(.31*x+.12*z)+.74*cos(.17*z-.34*x);
  const ripple=.097*sin(1.12*x+.3*z)*cos(1.4*z)+.06*sin(2.7*x-1.73*z)+.024*cos(4*z+2*x);
  const bank=smooth(2,9,d)*(.67+.2*sin(z*.34)+hill*.42)+smooth(6,28,d)*(1.8+hill*.62);
  const end=smooth(39,58,-z)+smooth(15,42,z);
  const natural=grade(z)-.075+bank+smooth(1.62,4.4,d)*ripple+end*(1.4+hill)+.033*smooth(1.58,1.93,d);
  const flat=smooth(29,38,-z)*smooth(83,72,-z)*smooth(21,12,abs(x-X));
  const verge=smooth(1.65,3.02,d);
  const level=grade(z)-.075+(3.97+.29*ripple-grade(z)+.075)*verge;
  return natural*(1-flat)+flat*(z> -38?level:3.97+.29*ripple);
}
export function walkingHeight(x,z,path){
  return storey(x,z)??terrain(x,z)+.086*smooth(path.width*.5+.15,path.width*.5-.06,abs(x-center(z)))*
    smooth(path.from+.12,path.from-.03,z)*smooth(path.to-.1,path.to+.05,z);
}
// Shared indexed buffer builder. Constructed surfaces use winding visible from the outside.
export class Surface{
  p=[];uv=[];c=[];idx=[];
  v(x,y,z,u,v,c=1){this.p.push(x,y,z);this.uv.push(u,v);this.c.push(...(Array.isArray(c)?c:[c,c,c]));return this.p.length/3-1;}
  quad(a,b,c,d){this.idx.push(a,b,d,b,c,d);}
  geometry(){
    const geo=new T.BufferGeometry();
    for(const [n,data,stride] of [['position',this.p,3],['uv',this.uv,2],['color',this.c,3]])geo.setAttribute(n,new T.Float32BufferAttribute(data,stride));
    geo.setIndex(this.idx);geo.computeVertexNormals();return geo;
  }
}
export function addMesh(scene,geo,material,casts=true){
  const m=new T.Mesh(geo,material);m.castShadow=casts;m.receiveShadow=true;scene.add(m);return m;
}
// Local batches avoid drawing objects from the opposite end of the avenue.
export class Batches{
  groups=new Map();
  constructor(scene,span=15){this.scene=scene;this.span=span;}
  put(geo,mat,x,y,z,sx,sy,sz,ry=0,tint=1,cast=true,rx=0,rz=0){
    const name=[geo.id,mat.id,Math.floor(x/this.span),Math.floor(z/this.span)].join(':');
    if(!this.groups.has(name))this.groups.set(name,{geo,mat,cast,items:[]});
    const o=new T.Object3D();o.rotation.set(rx,ry,rz,'YXZ');o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.updateMatrix();
    this.groups.get(name).items.push([o.matrix,typeof tint==='number'?new T.Color(tint,tint,tint):tint]);
  }
  finish(){
    for(const {geo,mat,cast,items} of this.groups.values()){
      const m=new T.InstancedMesh(geo,mat,items.length);m.castShadow=cast;m.receiveShadow=true;
      items.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,c);});
      m.computeBoundingSphere();this.scene.add(m);
    }
    this.groups.clear();
  }
}
