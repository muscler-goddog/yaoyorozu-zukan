// Mesh recipes are batched by finish within each pivot, keeping moving parts independent.
import * as T from '../vendor/three.js';
import {Surface,PI,rng} from './space.js';
const v=(...a)=>new T.Vector3(...a);
const unitBox=new T.BoxGeometry(), post=new T.CylinderGeometry(1,1,1,20);
const up=v(0,1,0);
const reusable=new Map();
function shape(key,make){
  if(!reusable.has(key))reusable.set(key,make());
  return reusable.get(key);
}
export class Workshop{
  constructor(parent,name,x=0,y=0,z=0,turn=0,axis=null,range=null){
    const g=this.root=new T.Group();
    g.name=name;g.position.set(x,y,z);g.rotation.y=turn;
    if(axis)g.userData={axis,range,rest:turn};
    parent.add(g);
    this.bins=new Map();this.r=rng(6231);
  }
  add(mat,geo,x=0,y=0,z=0,w=1,h=1,d=1,rx=0,ry=0,rz=0){
    const t=new T.Object3D();t.position.set(x,y,z);t.scale.set(w,h,d);
    if(rx?.isQuaternion)t.quaternion.copy(rx);else t.rotation.set(rx,ry,rz,'YXZ');
    t.updateMatrix();
    if(!this.bins.has(mat))this.bins.set(mat,new Surface());
    const s=this.bins.get(mat),offset=s.p.length/3;
    const {position:p,uv,normal:n}=geo.attributes;
    const pt=v(),bright=this.r(.91,1.05),shift=this.r(0,1);
    const grain=mat.userData.grain;
    for(let i=0;i<p.count;i++){
      pt.fromBufferAttribute(p,i).applyMatrix4(t.matrix);
      let u=uv.getX(i),q=uv.getY(i);
      if(grain&&geo===unitBox){
        const a=n.getX(i)?d:w,b=n.getY(i)?d:h;
        [u,q]=a>b?[q*b*1.7+shift,u*a*.33]:[u*a*1.7+shift,q*b*.33];
      }
      s.v(pt.x,pt.y,pt.z,u,q,bright);
    }
    if(!s.normal)s.normal=[];
    // All transforms here are orthogonal with optional nonuniform scaling.
    for(let i=0;i<p.count;i++){
      pt.fromBufferAttribute(n,i);pt.set(pt.x/w,pt.y/h,pt.z/d).normalize().applyQuaternion(t.quaternion);
      s.normal.push(pt.x,pt.y,pt.z);
    }
    if(geo.index)for(const ix of geo.index.array)s.idx.push(offset+ix);
    else for(let i=0;i<p.count;i++)s.idx.push(offset+i);
  }
  box(m,...args){this.add(m,unitBox,...args);}
  cyl(m,x,y,z,r,h,rx=0,ry=0,rz=0){this.add(m,post,x,y,z,r,h,r,rx,ry,rz);}
  lathe(m,x,y,z,profile,sides=24){
    const g=shape('l'+sides+'/'+profile,()=>new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),sides));
    this.add(m,g,x,y,z);
  }
  ring(m,x,y,z,r,t,rx=0){
    const g=shape('r'+r+'/'+t,()=>new T.TorusGeometry(r,t,7,40));
    this.add(m,g,x,y,z,1,1,1,rx);
  }
  pole(m,a,b,r,d=0){
    const delta=v(...b).sub(v(...a)),p=v(...a).addScaledVector(delta,.5),len=delta.length();
    this.add(m,d?unitBox:post,p.x,p.y,p.z,r,len,d||r,new T.Quaternion().setFromUnitVectors(up,delta.normalize()));
  }
  vine(m,pts,r,segments=16,sides=5){
    const curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)));
    this.add(m,new T.TubeGeometry(curve,segments,r,sides));
  }
  relief(m,x,y,z,xy,d,bevel=.008){
    const geo=shape('p'+xy+'/'+d+'/'+bevel,()=>{
      const path=new T.Shape(xy.map(a=>new T.Vector2(...a)));
      return new T.ExtrudeGeometry(path,{depth:d,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1});
    });
    this.add(m,geo,x,y,z-d*.5);
  }
  // A curved strip with continuously interpolated normals and tiled UVs.
  strip(m,nu,nv,fn,su=1,sv=1){
    const sheet=new Surface();
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
      const u=i/nu,q=j/nv,p=sheet.v(...fn(u,q),u*su,q*sv);
      if(i*j)sheet.quad(p-nu-2,p-nu-1,p,p-1);
    }
    this.add(m,sheet.geometry());
  }
  finish(){
    for(const [mat,s] of this.bins){
      const geo=s.geometry();
      geo.setAttribute('normal',new T.Float32BufferAttribute(s.normal,3));
      const mesh=new T.Mesh(geo,mat);
      mesh.name=this.root.name+'_'+mat.name;
      mesh.castShadow=mesh.receiveShadow=!mat.isMeshBasicMaterial;
      this.root.add(mesh);
    }
    this.bins.clear();
    return this.root;
  }
}
export const sides=[-1,1],half=PI/2;
