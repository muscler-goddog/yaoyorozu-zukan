import {flickering} from './flicker.js';
import * as T from '../vendor/three.js';
import {addMesh,Batches,Surface,channel,terrain,walkingHeight,center,grade,rng,cos,sin,smooth,tau,abs,min,max,clamp} from './space.js';

import {hallClearing as clearing} from './daido-plan.js';
function ground(scene,mat){
  const s=new Surface(),n=370,m=1024;
  // Denser lattice near the walkable area, skirts run into the foothills.
  const spread=(i,k)=>{const u=i/k*2-1;return .136*k*u+104*u**9;};
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const x=spread(i,n),z=spread(j,m)+34,drift=.21*sin(2.1*x-.38*z)+.14*cos(z*3.4+x);
    const edge=smooth(1.72,3.0,abs(x-center(z))+drift);
    const v=s.v(x,terrain(x,z),z,x*.28,z*.28,[.91,1,.96-edge*(.77+drift*.53)]);
    if(i&&j)s.quad(v-n-2,v-1,v,v-n-1);
  }
  addMesh(scene,s.geometry(),mat,false);
}
function paving(scene,path,mats,r){
  const s=new Surface(),w=path.width/2;
  // All joints are open. Worn upper arrises and bevels shade separately from the faces.
  function slab(x0,x1,z0,z1,border){
    const u=r(-9,9),v=r(-9,9),b=r(.61,1.01),h=r(-.007,.009)+(border?.033:0);
    const corner=()=>r(.012,.073),jag=()=>r(-.009,.009);
    const corners=[[x0+corner(),z0],[x0,z0+corner()],[x0,z1-corner()],[x0+corner(),z1],
      [x1-corner(),z1],[x1,z1-corner()],[x1,z0+corner()],[x1-corner(),z0]].map(([x,z])=>[x+jag(),z+jag()]);
    const cx=(x0+x1)/2,cz=(z0+z1)/2;
    const ring=(shrink,dy,shade)=>corners.map(([x,z])=>{
      const k=x+(cx-x)*shrink/(x1-x0),l=z+(cz-z)*shrink/(z1-z0);
      const moss=clamp((border?.79:.67*smooth(.68,1.72,abs(k)))+(.96-shade)*1.6);
      const c=b*shade;
      return s.v(k+center(l),grade(l)+h+dy,l,k*.62+u,l*.62+v,[c,c,c*(1-moss*.87)]);
    });
    const base=ring(0,-.15,.19),edge=ring(0,-.024,.44),lip=ring(.034,-.002,.82),top=ring(.063,.004,1);
    const mid=s.v(cx+center(cz),grade(cz)+h+.009,cz,cx*.62+u,cz*.62+v,[b,b,b*(border?.38:.99)]);
    for(let i=0;i<8;i++){
      const k=(i+1)%8;
      for(const [l,t] of [[base,edge],[edge,lip],[lip,top]])s.quad(l[i],l[k],t[k],t[i]);
      s.idx.push(mid,top[i],top[k]);
    }
  }
  let z=path.to;
  for(let j=0;z<path.from-.06;j++){
    if(z===36){z=39;continue;}
    if(z===79){z=89;continue;}
    const z1=min(path.from,z+r(.52,.82),z<36?36:z<79?79:Infinity);
    const x=j%3===1?[-w,r(-.95,-.74),r(-.19,.2),r(.72,1.04),w]:[-w,r(-.89,-.3),r(.33,.86),w];
    for(let i=0;i<x.length-1;i++)slab(x[i]+.009,x[i+1]-.009,z+.01,z1-.01,false);
    z=z1;
  }
  for(const d of [-1,1])for(let l=path.to;l<path.from;l++){
    if(l>=36&&l<39||l>=79&&l<89)continue;
    const x=d*(w+.135);
    slab(x-.115,x+.115,l+.009,l+.991,true);
  }
  addMesh(scene,s.geometry(),mats.paving,false);
}
function ridges(scene,r){
  for(let layer=0;layer<3;layer++){
    const s=new Surface(),n=800;
    for(let j=0;j<=12;j++)for(let i=0;i<=n;i++){
      const a=i*tau/n,t=j/12,u=a+layer*2.41;
      const l=92+layer*63+t*36+9*cos(u*6)*t+2*sin(u*39);
      const height=19+layer*17+9*sin(u*6)+5*cos(u*11)+2*sin(u*31)+1.5*cos(u*53)+r(-1.27,1.27);
      const k=s.v(l*sin(a),-13+t*height+5*t,34+2*l*cos(a),a,t,.68+.19*cos(a*43)+r(-.1,.13));
      if(i&&j)s.quad(k-n-2,k-1,k,k-n-1);
    }
    addMesh(scene,s.geometry(),new T.MeshBasicMaterial({vertexColors:true,color:[0x506761,0x8f9f99,0xc7c7b7][layer],side:T.DoubleSide}),false);
  }
}
function shrines(scene,lib,cfg,solids){
  const {gate,lamp,imprint}=lib;
  gate.position.set(0,grade(cfg.torii.z)-.031,cfg.torii.z);
  scene.add(gate);
  for(const sign of [-1,1]){
    const x=sign*cfg.torii.span/2,z=cfg.torii.z;
    solids.push({x,z,box:.739,r:0});imprint(x,z,1.56,.94);
  }
  const batch=new Batches(scene,26);
  lamp.updateMatrixWorld(true);
  const halo=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`varying vec2 c;
    void main(){
      c=position.xy;
      vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
      p.xy+=position.xy;p.z+=.33;
      gl_Position=projectionMatrix*p;
    }`,
    fragmentShader:`varying vec2 c;
    void main(){
      float a=max(0.,1.-length(c)*1.27);
      gl_FragColor=vec4(vec3(.92,.32,.059),.31*a*a*a);
    }`
  });
  flickering(halo,lib.clock,true);
  const plane=new T.PlaneGeometry(1.6,1.6);
  for(const [index,z] of cfg.lanterns.rows.entries())for(const k of [-1,1]){
    const x=center(z)+k*(index===0?3.32:2.56);
    const y=terrain(x,z)-.023;
    const glow=new T.Mesh(plane,halo);
    glow.position.set(x,y+1.59,z);
    scene.add(glow);
    solids.push({x,z,box:.41,r:.04});imprint(x,z,1.03,.94);
    lamp.traverse(m=>{
      if(!m.isMesh)return;
      batch.put(m.geometry,m.material,x,y,z,1,1,1,(k>0?1:-1)*.31,1,true);
    });
  }
  batch.finish();
}
function scatter(scene,lib,cfg,solids,r){
  const b=new Batches(scene,22);
  const rock=new T.IcosahedronGeometry(1,3);
  const p=rock.attributes.position,uv=rock.attributes.uv;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const f=1+.118*sin(4*x+z)*cos(3*y+z)+.082*cos(5*z-2*x);
    p.setXYZ(i,x*f,y*f,z*f);
    uv.setXY(i,x*.74+z*.23,z*.7+y*.44);
  }
  rock.computeVertexNormals();
  // Blend face and radial normals on the fractured boulders.
  const norm=rock.attributes.normal;
  for(let i=0;i<p.count;i++){
    const n=new T.Vector3().fromBufferAttribute(norm,i).lerp(new T.Vector3().fromBufferAttribute(p,i).normalize(),.54).normalize();
    norm.setXYZ(i,n.x,n.y,n.z);
  }
  rock.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(p.count*3).fill(1),3));
  for(let i=0;i<470;i++){
    const z=r(-54,162),x=r(-29,29),size=r(.22,1.45);
    if(Math.abs(z-84)<5||Math.abs(z-110)<4||Math.abs(z+14)<4||z>140||clearing(x,z)||abs(x-center(z))<3.05+size||solids.some(o=>(o.x-x)**2+(o.z-z)**2<(size+1.03)**2))continue;
    b.put(rock,lib.mats.rock,x,terrain(x,z)-.19*size,z,size,r(.47,1.14)*size,r(.58,.99)*size,r(0,tau),r(.62,1.22));
    lib.imprint(x,z,size*1.58,.87);
    solids.push({x,z,r:size*.965});
  }
  const bank=rng(1417);
  for(const s of [-1,1])for(let i=0;i<175;i++){
    const x=bank(-45,43);
    if(abs(x-center(84))<3.45)continue;
    const size=bank(.09,.88),z=channel(x)+s*bank(1.43,3.19);
    const y=terrain(x,z)-.13*size;
    b.put(rock,lib.mats.rock,x,y,z,size*1.24,size*bank(.56,1.13),size*.89,bank(0,tau),bank(.55,1.12));
    if(size>.41)solids.push({x,z,r:size*.84});
    lib.imprint(x,z,size*1.35,.83);
  }
  b.finish();
  const litter=new Surface();
  for(let i=0;i<9200;i++){
    const z=r(-38,162),x=r(0,1)**.26*2.32*(r()<.5?-1:1),a=r(0,tau),l=r(.026,.082),w=l*r(.24,.58);
    const c=new T.Color().setHSL(r(.047,.154),r(.33,.64),r(.14,.33));
    const pts=[[0,-l],[-w,-l*.26],[-w*.68,l*.49],[0,l],[w*.68,.54*l],[w,-.18*l],[0,0]].map(([u,v],j)=>{
      const dz=z+cos(a)*u+sin(a)*v,dx=x-sin(a)*u+cos(a)*v,X=dx+center(dz),Y=abs(dx)>1.695&&abs(dx)<1.93?grade(dz)+.057:walkingHeight(X,dz,cfg.path)+.009;
      return litter.v(X,Y+(j===6?.007:0),dz,0,0,c.clone().multiplyScalar(j===6?1.23:.78).toArray());
    });
    for(let j=0;j<6;j++)litter.idx.push(pts[6],pts[j],pts[(j+1)%6]);
  }
  addMesh(scene,litter.geometry(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}),false);
}
export function landscape(scene,lib,cfg,solids){
  const r=rng(cfg.seed);
  ground(scene,lib.mats.ground);paving(scene,cfg.path,lib.mats,r);
  ridges(scene,r);shrines(scene,lib,cfg,solids);scatter(scene,lib,cfg,solids,r);
}
