import * as T from '../vendor/three.js';
import {Workshop,sides,half} from './joinery.js';
import {Batches,center,grade,terrain,pathHeight,stream,branch,rng} from './space.js';

function stoneAsset(name,stone,kind){
  const b=new Workshop(new T.Group(),name);
  const slab=(y,w,h)=>b.box(stone,0,y,0,w,h,w);
  const turn=(y,profile,n=20)=>{
    const last=profile.at(-1);
    const closed=[[0,0],...profile];
    if(last[0]>0)closed.push([0,last[1]]);
    b.lathe(stone,0,y,0,closed,n);
  };
  slab(.04,.94,.36);
  slab(.28,.79,.14);
  if(kind===0){
    slab(.58,.65,.49);
    turn(.82,[[.14,0],[.3,.09],[.36,.26],[.32,.46],[.18,.57]]);
    // A square fire element with upturned corners and a closed soffit.
    slab(1.405,.69,.072);
    for(let i=0;i<4;i++){
      const face=(x,y,z)=>[[x,y,z],[-z,y,x],[-x,y,-z],[z,y,-x]][i];
      b.strip(stone,12,6,(u,v)=>{
        const t=2*u-1,w=.416-.302*v;
        return face(t*w,1.42+.31*v*v+.093*t**4*(1-v),w);
      });
      b.strip(stone,12,1,(u,v)=>{
        const t=1-2*u;
        return face(.416*t,1.42+.093*t**4-.064*v,.416);
      });
      b.strip(stone,12,1,(u,v)=>{
        const t=1-2*u;
        return face(.416*t*(1-v),1.356+.093*t**4*(1-v),.416*(1-v));
      });
    }
    slab(1.71,.24,.071);
    turn(1.736,[[.11,0],[.24,.11],[.25,.25],[.15,.27],[.22,.42],[0,.65]]);
  }else if(kind===1){
    slab(.51,.69,.36);slab(.75,.79,.13);slab(1.04,.49,.48);
    for(let j=0;j<6;j++)slab(1.33+j*.087,1.03-j*.13,.09);
    for(const x of sides)for(const z of sides)b.box(stone,x*.41,1.51,z*.41,.15,.38,.15,0,0,-x*.18);
    turn(1.83,[[.15,0],[.09,.15],[.09,.86],[0,1.13]]);
    for(let j=0;j<9;j++)b.cyl(stone,0,2.015+j*.078,0,.195-.011*j,.041);
  }else if(kind===2){
    b.relief(stone,0,.33,0,[[-.31,0],[.31,0],[.31,1.13],[.24,1.34],[0,1.5],[-.24,1.34],[-.31,1.13]],.32,.041);
    b.ring(stone,0,1.45,.17,.136,.019);
  }else{
    turn(.34,[[.38,0],[.39,.11],[.3,.19],[.25,.73],[.22,.87],[.12,.94]]);
    turn(1.2,[[.09,0],[.193,.09],[.245,.24],[.22,.39],[.15,.47],[0,.51]]);
    b.ring(stone,0,1.32,-.19,.47,.055);
    for(const s of sides){
      b.vine(stone,[[s*.21,1.12,0],[s*.27,.88,.12],[s*.08,.94,.29],[s*.04,1.15,.32]],.074);
      b.vine(stone,[[s*.036,1.45,.24],[s*.09,1.44,.222],[s*.154,1.46,.19]],.014);
      b.cyl(stone,s*.224,1.38,0,.05,.21);
      for(let j=0;j<3;j++)b.vine(stone,[[s*.29,.87-j*.089,.01],[s*.19,.78-j*.086,.24],[0,.75-j*.09,.307]],.019);
    }
    b.vine(stone,[[0,1.46,.23],[0,1.38,.267]],.022);
    b.vine(stone,[[-.06,1.335,.202],[0,1.324,.22],[.06,1.335,.202]],.012);
  }
  return b.finish().children[0].geometry;
}

export function pilgrimage(scene,lib,solids){
  const random=rng(8793),stone=lib.mats.monument;
  const wood=new T.MeshStandardMaterial({map:lib.maps.wood,color:0xb89572,vertexColors:true,side:T.DoubleSide});

  const roof=wood.clone();roof.color.set(0x474846);
  const hits=(x,z,hx,hz)=>solids.push({x,z,hx,hz,r:0});
  const monuments=['五輪塔','宝篋印塔','供養塔','地蔵'].map((name,i)=>stoneAsset(name,stone,i));
  const batch=new Batches(scene,28);
  const rock=new T.BoxGeometry();
  const wall=new T.MeshStandardMaterial({map:lib.maps.rock,normalMap:lib.maps['rock-n'],roughness:.87});
  const cap=new T.MeshStandardMaterial({map:lib.maps.moss,color:0x91ac72});
  for(const s of sides){
    for(let z=-7;z<143;z+=.87){
      const x=center(z)+s*3.32;
      if(stream(z)<5.7||branch(x,z)||z%24>19||z<0||z>139)continue;
      const y=terrain(x,z),angle=Math.atan2(center(z+.5)-center(z-.5),1);
      for(let j=0;j<3;j++)batch.put(rock,wall,x,y+.23*j,z,.56,.245,.87,angle,random(.46,.9),true,random(-.041,.041));
      batch.put(rock,cap,x,y+.61,z,.59,random(.064,.135),.9,angle,random(.65,1.1));
      hits(x,z,.28,.43);
    }
    for(let z=-3;z<142;z+=random(5,10)){
      const count=Math.floor(random(3,8));
      for(let j=0;j<count;j++){
        const dz=z+random(-2.3,2.3),x=center(dz)+s*random(4.4,10.7),kind=Math.floor(random(0,4));
        const k=kind===3?random(.58,1.16):random(1.12,1.74);
        const radius=kind===3?.5*k:.66*k;
        if(branch(x,dz)||stream(dz)<5||solids.some(o=>Math.hypot(x-o.x,dz-o.z)<radius+(o.hx||o.box||o.r||.5)))continue;
        const y=terrain(x,dz);
        const angle=-s*random(.8,1.67);
        batch.put(monuments[kind],stone,x,y-.03,dz,k,k,k,angle,random(.78,1.32),true,random(-.045,.045));
        hits(x,dz,radius*.85,radius*.85);lib.imprint(x,dz,k,.93);
      }
    }
  }
  const passage=new Workshop(scene,'石橋と石段');
  for(let i=0;i<8;i++){
    const z=36+(i+.5)*.375;
    passage.box(lib.mats.paving,center(z),grade(z)-.09,z,3.8,.24,.377);
  }
  for(let i=0;i<24;i++){
    const z=79+(i+.5)*10/24;
    passage.box(lib.mats.paving,center(z),pathHeight(z)-.19,z,4.38,.38,.429);
  }
  for(const s of sides){
    const p=(z,h)=>[center(z)+s*2,pathHeight(z)+h,z];
    for(let i=0;i<=10;i++){
      const z=79+i;
      passage.box(stone,...p(z,.48),.23,1.06,.23);
      passage.cyl(stone,...p(z,1.06),.18,.11);
      hits(center(z)+s*2,z,.14,.51);
      if(i)for(const height of [.29,.87])passage.pole(stone,p(z-1,height),p(z,height),.155,.155);
    }
    hits(s*24.65+center(84),84,22.58,1.44);
  }
  passage.finish();
  function shelter(name,x,z,width,height,depth){
    const y=terrain(x,z),b=new Workshop(scene,name,x,y,z);
    const r=width*.043;
    for(const s of sides)for(const t of sides){
      const dx=s*width*.37,dz=t*depth*.35;
      b.cyl(stone,dx,-.29,dz,r*1.48,1.08);
      b.cyl(wood,dx,height/2,dz,r,height);
      b.box(wood,dx,height-.22,dz,r*3.2,r*1.4,r*3.2);
      hits(x+dx,z+dz,r,r);
    }
    for(const s of sides){
      b.box(wood,0,height-.31,s*depth*.35,width,.37,width*.062);
      const top=(u,v)=>[width*(u-.5)*(1.31-.25*v),height+width*(.21*v*v+.073*v+.055*(2*u-1)**6),s*depth*.73*(1-v)];
      b.strip(roof,32,12,top,10,4);
      for(let j=0;j<=24;j++)b.vine(roof,Array.from({length:6},(_,i)=>top(j/24,i/5)),width*.009,8);
      for(let j=0;j<24;j++)b.pole(wood,top(j/24,0),top((j+1)/24,0),width*.024,width*.03);
      for(const end of sides)b.strip(wood,1,12,(u,v)=>[s*width*(.655-.125*v),height+width*(.055+u*(.21*v*v+.073*v)),end*depth*.73*(1-v)],3,2);
    }
    b.box(roof,0,height+width*.296,0,width*1.15,width*.044,width*.051);
    b.box(stone,0,.38,0,width*.66,.78,depth*.59);
    hits(x,z,width*.33,depth*.3);
    b.box(stone,0,1.19,-.32,width*.71,.94,.12);
    b.box(wood,0,.69,.65,1.4,.1,.38);
    for(const s of sides)b.lathe(stone,s*.38,.74,.66,[[.07,0],[.13,.12],[.12,.14]]);
    b.lathe(stone,0,.79,.09,[[.23,0],[.19,.36],[.12,.53],[.13,.63],[0,.75]]);
    b.finish();
  }
  for(const [x,z] of [[center(110)-18,110+2*Math.sin(-18*.32)],[center(57)+6,57],[center(24)-6,24]])shelter('石祠',x,z,2.17,1.89,1.44);
  for(let j=0;j<32;j++){
    const x=center(110)-j*.52,z=110+2*Math.sin(-j*.52*.32);
    batch.put(rock,wall,x,terrain(x,z)-.023,z,.58,.13,1.05,random(-.24,.24),.83);
  }
  for(const s of sides){
    for(let z=-95;z<=162;z+=1.5){
      const x=s>0?44:-49;
      batch.put(rock,wall,x,terrain(x,z)+.37,z,.28,1.55,1.48,0,.84);
      hits(x,z,.14,.75);
    }
    for(let x=-49;x<=44;x+=1.5){
      if(s>0&&Math.abs(x)<4)continue;
      const z=s>0?162:-95;
      batch.put(rock,wall,x,terrain(x,z)+.37,z,1.48,1.55,.28,0,.88);
      hits(x,z,.75,.14);
    }
  }
  batch.finish();
}
