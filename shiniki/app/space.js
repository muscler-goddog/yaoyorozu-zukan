import * as T from '../vendor/three.js';
import {activeFloor as storey,hallEnabled,X} from './daido-plan.js';
export const {sin,cos,abs,max,min,sqrt,PI,hypot}=Math;
export const tau=PI*2,clamp=(x,a=0,b=1)=>max(a,min(x,b));
export function smooth(a,b,x){ const t=clamp((x-a)/(b-a));return t*t*(3-2*t); }
export function rng(seed){
  return (a=0,b=1)=>{seed=seed*16807%2147483647;return a+(b-a)*seed/2147483647;};
}
export function center(z){
  if(z<0)return X*smooth(0,32,-z);
  return smooth(0,24,z)*smooth(144,115,z)*(5*sin(z*.073)+2.8*sin(z*.118));
}
export const stream=z=>Math.abs(z-84);
export const channel=x=>84+smooth(3,12,abs(x+2))*(.83*sin(.4*x)+.31*sin(1.4*x));
export const branch=(x,z)=>Math.abs(z-110-2*sin((x-center(110))*.32))<1.35&&x>center(110)-19&&x<center(110)+1;
export function pathHeight(z){
  return grade(z)+.22*Math.max(0,1-(stream(z)/5)**2);
}
export function grade(z){
  if(!hallEnabled){
    if(z>0)return -.006*z-.24*smooth(36,39,z);
    return .16*smooth(0,10,-z)+.16*smooth(19,39,-z);
  }
  if(z>0)return -.023*z-.96*smooth(36,39,z)+.21*sin(z*.096);
  const slope=-.026*z + 1.22*smooth(2,14,-z)+1.75*smooth(18,35,-z)+.32*smooth(35,48,-z);
  return slope+(1.584-slope)*smooth(6,2.6,abs(z+14));
}
export function terrain(x,z){
  const d=abs(x-center(z));
  const hill=1.44*sin(.16*x-.4)*cos(.18*z)+.82*sin(.31*x+.12*z)+.74*cos(.17*z-.34*x);
  const ripple=.097*sin(1.12*x+.3*z)*cos(1.4*z)+.06*sin(2.7*x-1.73*z)+.024*cos(4*z+2*x);
  const bank=smooth(2,9,d)*(.67+.2*sin(z*.34)+hill*.42)+smooth(6,28,d)*(1.8+hill*.62);
  const end=(hallEnabled?smooth(39,58,-z):smooth(96,120,-z))+smooth(164,188,z);
  const relief=hallEnabled?1:.075+.925*smooth(38,64,d);
  const natural=grade(z)-.075+relief*(bank+smooth(1.62,4.4,d)*ripple+end*(1.4+hill))+.033*smooth(1.58,1.93,d);
  // Broad levelled ground beneath the new hall; approach and outer hills remain continuous.
  const flat=Number(hallEnabled)*smooth(36,39,-z)*smooth(100,86,-z)*smooth(53,39,abs(x-X));
  const edge=abs(z-channel(x))+.17*sin(x*3.41+z)+.11*cos(x*1.8-z*.86);
  const brook=1-smooth(1.08,4.3,edge);
  const court=smooth(6,2.6,abs(z+14))*smooth(28,22,d);
  const ground=natural*(1-court)+court*(grade(-14)-.075);
  return (ground*(1-brook)+(grade(84)-1.24)*brook)*(1-flat)+flat*4;
}
export function walkingHeight(x,z,path){
  if(stream(z)<=5&&abs(x-center(z))<2.1)return pathHeight(z)+.01;
  if(z>=36&&z<39&&abs(x-center(z))<1.9)return grade(36+(Math.floor((z-36)/.375)+.5)*.375)+.03;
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
