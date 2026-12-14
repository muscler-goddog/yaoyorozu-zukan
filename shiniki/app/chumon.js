import {Workshop,sides,half} from './joinery.js';
import {center,grade,terrain} from './space.js';
import {bracket,carving} from './roof.js';

function kawara(b,m){
  const W=9.65,D=4.66;
  for(const s of sides)for(const end of [false,true]){
    // Four matching roof surfaces. The corners sweep up independently of the main pitch.
    const point=(u,v,h=0)=>{
      const w=W-D*v,d=D*(1-v);
      const y=9.27+1.08*v+1.69*v*v+.98*u**6*(1-v)**2+h;
      return end?[s*w,y,d*u]:[w*u,y,s*d];
    };
    const n=end?36:76;
    b.strip(m.tile,n,16,(u,v)=>point(2*u-1,v),n/6,5);
    b.strip(m.wood,n,8,(u,v)=>point(2*u-1,v,-.24),n/8,4);
    for(const [a,c,mat] of [[.02,-.18,m.tile],[-.18,-.24,m.gold],[-.24,-.43,m.beni]])
      b.strip(mat,n,1,(u,v)=>point(2*u-1,0,a+(c-a)*v),n/6,.2);
    for(let j=0;j<n;j++){
      const u=(2*j+1)/n-1;
      // Tile rolls converge at the hip, with ceramic discs sealing their ends.
      b.vine(m.tile,Array.from({length:8},(_,i)=>point(u,i/7,.015)),.058,9,6);
      b.cyl(m.tile,...point(u,0,-.028),.095,.122,end?0:half,0,end?half:0);
      for(let i=0;i<2;i++){
        const v=.034+i*.11,h=-.46-i*.13;
        b.pole(m.red,point(u,v,h),point(u,.49,h),.113,.128);
        b.box(m.wall,...point(u,v,h),end?.085:.12,.115,end?.12:.085);
      }
    }
    for(let i=1;i<14;i++)b.strip(m.tile,n,1,(u,v)=>point(2*u-1,(i+v*.18)/14,.026*(1-v)),n/6,.05);
    if(end)for(const t of sides)b.vine(m.tile,Array.from({length:13},(_,i)=>point(t,i/12,.12)),.18,16,10);
  }
  for(let i=0;i<4;i++)b.box(m.tile,0,12.12+i*.112,0,10.7-i*.15,.119,.7-i*.09);
  b.cyl(m.tile,0,12.55,0,.168,10.75,0,0,half);
  for(const s of sides){
    b.relief(m.tile,5*s,12.02,0,[[0,0],[s*.5,.11],[s*.69,.91],[s*.22,.66],[0,.54]],.68);
    b.cyl(m.gold,5.35*s,12.43,0,.132,.71,half);
  }
}

export function chumon(scene,lib,p,solids){
  const Z=-14,X=center(Z),Y=grade(Z);
  const b=new Workshop(scene,'中門・霞の楼',X,Y,Z);
  const red=p.red.clone();red.color.multiplyScalar(.69);
  red.color.lerp(p.wood.color,.32);
  const gold=p.bronze.clone();gold.roughness=.78;
  const edge=p.edge.clone();edge.color.set(0x273c32);
  const m={...p,edge,red,gold,shu:red,beni:red,raden:p.edge,lime:p.wall,gilt:gold,sugi:p.wood,hinoki:p.wood};
  const hit=(x,z,hx,hz)=>solids.push({x:X+x,z:Z+z,hx,hz,r:0});
  const posts=[-6.9,-2.8,2.8,6.9];
  b.box(m.wood,0,5.08,0,15.8,.23,5.94);
  for(let i=-21;i<=21;i++)b.box(m.red,i*.36,4.87,0,.135,.21,6.04);
  for(const s of sides){
    const z=1.87*s;
    for(const x of posts){
      b.cyl(m.stone,x,-.08,z,.58,.52);
      b.cyl(m.black,x,.24,z,.438,.17);
      b.cyl(red,x,2.16,z,.375,3.84);
      b.cyl(m.gold,x,.34,z,.413,.04);
      bracket(b,m,x,4.02,z);
      hit(x,z,.46,.46);
      lib.imprint(X+x,Z+z,1.13,.85);
    }
    for(const h of [3.54,3.99,4.77])b.box(red,0,h,z,14.95,.26,.37);
    b.box(m.wall,0,3.77,z,13.8,.28,.16);
    b.box(m.wall,0,6.96,z*.85,13.68,3.58,.2);
    for(const x of [-6.75,-4.55,-2.42,0,2.42,4.55,6.75]){
      b.box(red,x,6.77,z*.91,.24,3.25,.31);
      bracket(b,m,x,7.94,z*1.02);
      b.box(red,x,8.78,z*1.32,.34,.23,1.97);
    }
    for(const h of [5.43,6.12,7.54,7.96,8.68])b.box(red,0,h,z*.96,14.47,.185,.245);
    for(const x of [-5.63,-1.19,1.19,5.63]){
      b.box(m.black,x,6.84,z*.916,1.86,1.31,.1);
      for(let i=-7;i<=7;i++)b.box(m.wood,x+i*.119,6.84,z*.97,.061,1.32,.084);
      for(const h of [6.43,7.22])b.box(red,x,h,z*1.01,1.91,.066,.065);
    }
    for(const x of [-4.85,0,4.85])carving(b,m,x,4.42,z*1.126,x?2.4:3.4);
    // Side bays screened on both faces, open central bay.
    for(const t of sides){
      const x=t*4.85;
      b.box(m.stone,x,.03,z,4.08,.39,.48);
      for(let j=-10;j<=10;j++){
        b.box(m.edge,x+j*.168,.79,z,.106,1.2,.098);

      }
      for(const h of [.46,1.12])b.box(red,x,h,z,4,.125,.18);
      hit(x,z,2,.23);
    }
    const x=s*6.9;
    b.box(m.wall,x,1.98,0,.19,3.95,3.74);
    b.box(m.wall,x*.98,6.94,0,.17,3.49,3.35);
    hit(x,0,.21,1.86);
    for(const h of [.26,1.13,3.51,3.98,4.76,5.45,6.12,7.54,7.96,8.68])
      b.box(red,x,h,0,.32,.19,4.31);
    for(const v of [-1,0,1])b.box(red,x,6.65,v*1.64,.34,3.1,.23);
    for(const end of [false,true]){
      const len=end?2.88:7.76,n=end?6:16;
      const rail=(u,h,w,a,d,mat)=>end?b.box(mat,s*7.76,h,u,d,a,w):b.box(mat,u,h,s*2.88,w,a,d);
      for(const h of [5.19,5.46,5.81,6.07])rail(0,h,len*2+.25,h===5.19?.17:.089,.143,red);
      rail(0,6.135,len*2+.28,.05,.154,m.black);
      for(let j=-n;j<=n;j++){
        const u=j*len/n;
        rail(u,5.69,.101,.99,.104,red);
        if(j%2===0)rail(u,6.21,.126,.098,.136,m.black);
      }
    }
  }
  kawara(b,m);
  b.finish();
  // Low stone tamagaki follows the terrain beyond the wing bays.
  const fence=new Workshop(scene,'中門・玉垣');
  for(const s of sides){
    let prev;
    for(let i=0;i<=24;i++){
      const x=X+s*(7.34+i*.55),y=terrain(x,Z),main=i%4===0;
      fence.box(m.stone,x,y+.46,Z,main?.31:.17,main?1.62:1.3,.25);
      if(main)fence.box(m.stone,x,y+1.29,Z,.38,.13,.37);
      if(prev)for(const h of [.19,1.04])fence.pole(m.stone,[prev.x,prev.y+h,Z],[x,y+h,Z],.16,.26);
      prev={x,y};hit(x-X,0,.28,.17);
    }
  }
  fence.finish();
}
