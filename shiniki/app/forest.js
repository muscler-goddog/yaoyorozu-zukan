import * as T from '../vendor/three.js';
import {branch,stream,Surface,Batches,terrain,center,rng,sin,cos,tau,abs,max,min,smooth} from './space.js';

function cedar(r,detail){
  const body=new Surface(),canopy=new Surface();
  const bend=r(-.8,.8),n=detail?17:8;
  // A deeply fluted root flare, a slight bend and a tapered, uneven shaft.
  let last;
  for(const [y,w] of [[-.8,.91],[0,.712],[.39,.588],[1.26,.489],[3.4,.431],[8,.365],[13,.32],[18,.211],[22,.124],[26,.01]]){
    const ring=[];
    for(let k=0;k<=n;k++){
      const a=tau*k/n;
      const f=1+(.048+.26*(1-smooth(0,1.3,y)))*cos(a*6)+.043*cos(a*4);
      const c=.56+.37*smooth(0,1.7,y)+.055*cos(a*6);
      ring.push(body.v(cos(a)*f*w+bend*y/26,y,sin(a)*f*w,k/n*1.7,y/2.94,[c,c+.39*(1-smooth(.2,1.2+.5*cos(a*5),y)),c]));
      if(k&&last)body.quad(last[k-1],ring[k-1],ring[k],last[k]);
    }
    last=ring;
  }
  // Woody stubs and overlaid sprays run in a spiral with variable internode length.
  const count=detail?63:26,low=r(5.1,10.9);
  for(let i=0;i<count;i++){
    const a=i*2.399+r(-.34,.34),f=i/count,h=low+(25.6-low)*f;
    const L=(1-f**1.63)*r(1.62,3.72)+.35;
    const rise=r(-.81,.9)+1.3*f**4;
    const shade=r(.39,.95)*(.76+.3*f);
    const base=bend*h/26;
    const X=(l,k)=>base+cos(a)*l-sin(a)*k, Z=(l,k)=>sin(a)*l+cos(a)*k;
    const wood=detail||i%2===0;
    if(wood){
      const root=[];
      for(let j=0;j<4;j++){
        const d=tau*j/4;
        root.push(body.v(X(0,cos(d)*.063),h+sin(d)*.063,Z(0,cos(d)*.063),j*.045,h,.42));
      }
      const end=body.v(X(L*.93,0),h+rise*.85,Z(L*.93,0),.1,h+1,.57);
      for(let j=0;j<4;j++)body.idx.push(root[j],root[(j+1)%4],end);
    }
    const spray=(angle,w,drop)=>{
      const u=r()>.5?.002:.502;
      const row=(t,half,height)=>[-1,1].map(k=>{
        const s=k*half*cos(angle);
        return canopy.v(X(t*L,s),h+height+rise*t+sin(angle)*k*half,Z(t*L,s),u+(k+1)*.248,t,
          [shade*.67,shade*.87,shade*.79].map(c=>c*(.49+.73*t)));
      });
      const p=row(0,w*.37,-.06),q=row(.51,w,.12),v=row(1.13,w*.31,drop);
      canopy.quad(...p,q[1],q[0]);canopy.quad(...q,v[1],v[0]);
    };
    spray(r(-.96,.96),max(.53,L*.42),r(-.38,.26));
    if(detail)spray(r(1.25,2.16),max(.71,L*.41),r(-.27,.24));
  }
  if(detail)for(let j=0;j<14;j++){
    const a=r(0,tau),h=r(2.5,low),l=r(.38,.67);
    const t=body.v(cos(a)*l,h+r(.018,.33),sin(a)*l,0,h+.5,.41);
    const v=[];
    for(let k=0;k<6;k++)v.push(body.v(.31*cos(a+.14*cos(tau*k/6)),h+.041*sin(tau*k/6),.31*sin(a+.14*cos(tau*k/6)),.08*k,h,.78));
    for(let k=0;k<6;k++)body.idx.push(v[k],v[(k+1)%6],t);
  }
  return [body.geometry(),canopy.geometry()];
}
function roots(s,x,y,z,size,r){
  for(let i=0;i<6;i++){
    const a=i*tau/6+r(-.23,.23),l=size*r(1.13,2.24),b=r(-.56,.56);
    let last;
    for(let k=0;k<=5;k++){
      const t=k/5,ang=a+t*b,w=size*(1-t*.94),ring=[];
      for(let j=0;j<=6;j++){
        const u=j/6*tau;
        const X=x+cos(ang)*(.18+l*t)-sin(ang)*cos(u)*w*.236;
        const Z=z+sin(ang)*(.18+l*t)+cos(ang)*cos(u)*w*.236;
        const Y=terrain(X,Z)-.045+sin(u)*w*.27+(1-t)**5*size*.88;
        ring.push(s.v(X,Y,Z,j/9,l*t*.67,[.5,.715,.48]));
        if(j&&k)s.quad(last[j-1],last[j],ring[j],ring[j-1]);
      }
      last=ring;
    }
  }
}
function tuft(r,fern){
  const s=new Surface(),count=fern?11:4;
  for(let i=0;i<count;i++){
    const a=i*2.4+r(-.6,.6),h=r(.44,.99),lean=fern?r(.19,.84):.18;
    const u=fern?r()<.5?[.045,.244]:[.268,.469]:[.195,.496];
    const v=fern?[.454,.91]:[.11,.235];
    let last;
    for(let j=0;j<=(fern?4:1);j++){
      const t=j/(fern?4:1),l=h*lean*t;
      const ring=[-1,1].map(k=>{
        const w=k*(fern?.136:.69)*h;
        const c=(.28+.77*t)*(.85+.25*cos(i*3.13));
        return s.v(l*cos(a)-w*sin(a),-.024+h*t*(1-(fern?.83*lean*t:0)),l*sin(a)+w*cos(a),u[(k+1)/2],v[0]+(v[1]-v[0])*t,[.8*c,1.07*c,c]);
      });
      if(j)s.quad(...last,ring[1],ring[0]);last=ring;
    }
  }
  return s.geometry();
}
import {hallEnabled,hallClearing as clearing} from './daido-plan.js';
export function forest(scene,lib,cfg,solids){
  const r=rng(cfg.seed+117),b=new Batches(scene,19),trunks=[],root=new Surface(), mats=lib.mats;
  const variants=[cedar(r,true),cedar(r,true),cedar(r,true),cedar(r,false),cedar(r,false)];
  const trunkLOD=new Map();
  for(let i=0;i<3;i++){
    for(let j=0;j<2;j++)trunkLOD.set(variants[i][j],variants[3+i%2][j]);
  }
  const trees=(x,z,size,h,featured=false)=>{
    if(z>=-10&&z<2&&abs(x+1)<5.5-.53*z)return;
    if(clearing(x,z)||branch(x,z)||stream(z)<3.8||z>143&&Math.abs(x)<4.6||Math.abs(z+14)<5.6&&abs(x-center(z))<11)return;
    const distance=abs(x-center(z)),near=distance<10&&z>-49&&z<165;
    if(!featured){
      if(distance<3.7&&z<170&&z>-42)return;
      if(distance<2.6&&z>=-50&&z<=18)return;
      if(trunks.some(t=>(t.x-x)**2+(t.z-z)**2<(t.scale+size)**2*1.21))return;
      if(solids.some(t=>(t.x-x)**2+(t.z-z)**2<(t.r+size*.72+.46)**2))return;
    }
    if(z> -14){
      h=r(1.16,1.53);size*=near?1.35:1.1;
      if(distance<3.45+size*.59||solids.some(t=>Math.hypot(t.x-x,t.z-z)<size*.68+(t.hx||t.box||t.r)))return;
    }
    const y=terrain(x,z),angle=r(0,tau);
    const gap=x>6&&x<40&&abs(z+1.47*x-2)<3.2;
    if(gap)h*=.52;
    trunks.push({x,z,scale:size});
    const [trunk,crown]=variants[Math.floor(near?r(0,3):r(3,5))];
    const tint=r(.66,1.31);
    // Keep the original seed sequence outside the portico sightline.
    if(hallEnabled&&z< -18&&z>=-36&&abs(x+2.56)<5+(-18-z)*.63){
      r();r();r();r();
      if(near)roots(new Surface(),x,y,z,size,r);
      return;
    }
    b.put(trunk,mats.bark,x,y,z,size,h,size,angle,tint);
    // Openings upslope let narrow pools of light fall through the stand.
    const k=r(.82,1.37)*(gap?.47:1);
    b.put(crown,mats.needles,x,y,z,k,h,k,angle,new T.Color(r(.74,1.22),r(.94,1.25),r(.81,1.14)));
    if(near)roots(root,x,y,z,size,r);
    const [west,east,north,south]=cfg.bounds;
    if(x>west-2&&x<east+2&&z>north-2&&z<south+2)solids.push({x,z,r:size*.674});
    lib.imprint(x,z,size*1.74,.86);
  };
  for(const [x,z,k,h] of [[-5.5,3.6,1.46,1.23],[5.3,3.3,1.45,1.18],[-5,-2.7,1.22,.98],[4.76,-3.8,1.01,1.11],[-4.44,-8.7,.85,1.05],[5.9,-11,1.3,1.3],[-4.36,7.1,.88,.95],[4.88,7.4,.98,1.2]]){
    if(!solids.some(s=>Math.hypot(x-s.x,z-s.z)<s.r+k*.74+.15))trees(x,z,k,h,true);
  }
  for(let i=0;i<1060;i++){
    const x=r(-43,43),z=r(-68,39);
    const size=r(.49,1.37);
    if(x>6&&x<28&&abs(z+x*1.18)<1.86&&r()<.83)continue;
    trees(x,z,size,r(.64,1.19)+size*.064);
  }
  for(let i=0;i<350;i++)trees(r(-38,38),r(-102,-68),r(.7,1.53),r(.73,1.29));
  for(let i=0;i<680;i++){
    const z=r(-116,22),x=r(-63,59);
    if(x< -38||x>38||z< -98)trees(x,z,r(.58,1.36),r(.72,1.19));
  }
  for(let i=0;i<2450;i++)trees(r(-54,51),r(32,192),r(.59,1.38),1);
  for(let i=0;i<265;i++){
    const z=r(-12,158);
    trees(center(z)+(i%2?1:-1)*r(4.1,10),z,r(.88,1.57),1);
  }
  mats.bark.side=T.DoubleSide;
  const start=scene.children.length;
  b.finish();
  const cells=scene.children.slice(start),levels=[];
  for(const cell of cells){
    const full=cell.geometry,coarse=trunkLOD.get(full);
    if(!coarse)continue;
    cell.boundingSphere.radius+=6;
    levels.push({cell,full,coarse});
  }
  const rootMesh=new T.Mesh(root.geometry(),mats.bark);rootMesh.receiveShadow=rootMesh.castShadow=true;scene.add(rootMesh);
  const ferns=[tuft(r,true),tuft(r,true)],grass=tuft(r,false);
  const under=new Batches(scene,13);
  for(let i=0;i<11800;i++){
    const z=r(-51,166),x=(r()<.5?-1:1)*(2.03+22*r()**1.8)+center(z);
    if(clearing(x,z)||branch(x,z)||stream(z)<2.34||abs(z+14)<2.4&&abs(x+1)<7)continue;
    const density=sin(1.6*x+z)*cos(.73*z-.4*x);
    if(r()+density*.62<.22)continue;
    const y=terrain(x,z),fern=r()<.265,size=(fern?r(.55,1.36):r(.18,.42))*min(1,.41+(abs(x-center(z))-2)*.74);
    const tint=r(.72,1.52);
    const rotation=r(0,tau),green=r(.79,1.17),blue=r(.69,1.12);
    if(solids.some(t=>t.box&&(t.x-x)**2+(t.z-z)**2<(t.box*1.33+.19)**2))continue;
    under.put(fern?ferns[+(r()<.5)]:grass,fern?mats.fern:mats.grass,x,y-.018,z,size,size,size,rotation,
      new T.Color(tint*green,tint,tint*blue),fern);
    if(fern)lib.imprint(x,z,.62*size,.47);
  }
  const edges=rng(42987),pebble=new T.IcosahedronGeometry(1,1);
  pebble.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(pebble.attributes.position.count*3).fill(1),3));
  for(let i=0;i<1850;i++){
    const z=edges(-79,-36),x=edges(-22,20),a=abs(x+2.56);
    const border=z<-70?2: z<-58?7:11;
    if(z>-41||a<border&&z>=-70||edges()<.42&&z>-56)continue;
    const size=edges(.028,.161),y=terrain(x,z);
    if(edges()<.53)under.put(pebble,mats.rock,x,y,z,size,size*.52,size*.86,edges(0,tau),edges(.51,1.14),false);
    else if(a>border+1||z<-71)under.put(ferns[i%2],mats.fern,x,y-.022,z,size*6,size*6,size*6,edges(0,tau),edges(.58,1.2),false);
  }
  under.finish();
  return camera=>{
    for(const {cell,full,coarse} of levels){
      const distance=cell.boundingSphere.center.distanceTo(camera.position);
      cell.geometry=distance>68?coarse:full;
    }
  };
}
