import {Workshop,sides,half} from './joinery.js';

function roofBand(b,m,point,count){
  const {tile,red,wood,gold}=m;
  for(const [offset,mat] of [[0,tile],[.28,wood]]){
    b.strip(mat,count,12,(u,v)=>point(u,v,offset),count,14);
  }
  for(const [drop,height,mat] of [[0,.21,tile],[.21,.18,red],[.39,.08,wood]]){
    b.strip(mat,count,1,(u,v)=>point(u,1,drop+height*v),count,1);
  }
  for(let i=0;i<count;i++){
    const u=(i+.5)/count;
    b.vine(tile,Array.from({length:7},(_,j)=>point(u,j/6,0)),.078,8,6);
    b.pole(tile,point(u,.975,.03),point(u,1.018,.03),.116);
    b.pole(wood,point(u,0,.37),point(u,1,.37),.122,.14);
    if(i%4===0)b.pole(gold,point(u,1.018,.03),point(u,1.022,.03),.045);
  }
}

function railing(b,m,x,z,length,turn){
  const rail=new Workshop(b.root,'高欄',x,1.2,z,turn);
  for(let i=0;i<=Math.ceil(length/1.65);i++){
    const a=length*(i/Math.ceil(length/1.65)-.5);
    rail.box(m.red,a,.55,0,.14,1.1,.14);
    rail.lathe(m.black,a,1,0,[[.115,0],[.08,.09],[.102,.16],[0,.3]],10);
    rail.cyl(m.gold,a,1.08,0,.1,.034);
  }
  for(const y of [.18,.58,.96])rail.box(y>.9?m.black:m.red,0,y,0,length,.105,.13);
  rail.finish();
}

function tendrils(b,m,x,y,z,scale){
  for(const s of sides){
    for(const [r,mat] of [[.088,m.wood],[.023,m.gold]]){
      const path=[[0,0],[.37,.33],[.83,.18],[1.3,.03],[1.6,.27],[1.42,.39],[1.31,.26]];
      b.vine(mat,path.map(([u,v])=>[x+s*u*scale,y+v*scale,z+.12*v+(r<.04?.075:0)]),r*scale);
    }
    for(let j=0;j<3;j++){
      const a=s*(.36+j*.31)*scale;
      b.relief(m.red,x+a,y+.12*scale,z,[[0,0],[s*.25,.14],[s*.28,.36],[s*.09,.27]],.13);
    }
  }
  b.ring(m.gold,x,y+.23,z+.12,.14,.026);
}
export function portico(root,m,block){
  const {wood,black,red,gold,stone,tile,wall}=m;
  const b=new Workshop(root,'裳階と縁');
  for(const s of sides){
    // Shared corner elevations keep the four skirt pitches watertight.
    for(const side of [true,false]){
      const point=(u,v,d)=>{
        const w=12+4*v,l=15+4*v,k=2*u-1;
        const h=8.32-2.42*v+.55*v*v+.58*v*k**8-d;
        return side?[s*w,h,k*l]:[k*w,h,s*l];
      };
      roofBand(b,m,point,side?110:92);
      for(const end of sides)if(side)b.pole(tile,point(end>0?1:0,0,0),point(end>0?1:0,1,0),.17);
    }
    railing(b,m,s*13.32,0,32.5,half);
    railing(b,m,s*9.17,16.24,8.3,0);
    for(let z=-15;z<=15;z+=5){
      b.pole(red,[s*12,5.45,z],[s*14.34,6.52,z],.28,.28);
      b.box(red,s*13,6.46,z,2.9,.28,.38);
      b.box(wood,s*14.1,6.64,z,.6,.29,.9);
      if(z>-15)for(let j=0;j<12;j++)b.box(wood,s*11.84,2.01,z-2.5+(j+.5)*5/12,.095,1.59,.407);
    }
    for(const x of [-12,-8,-4,4,8,12]){
      b.pole(red,[x,5.34,s*15],[x,6.53,s*17.46],.24,.31);
      b.box(red,x,6.51,s*16.18,.38,.25,2.95);
      b.box(wood,x,6.74,s*17,.96,.23,.59);
    }
    for(const x of [-10,-6,6,10]){
      const outer=Math.abs(x)>7,w=outer?2.35:3.31;
      for(const face of sides){
        const z=s*15+face*.19;
        b.box(black,x,3.65,z,w,2.82,.085);
        for(let i=-7;i<=7;i++)b.box(wood,x+w*i/15,3.65,z+face*.09,.068,2.83,.11);
        for(let i=-5;i<=5;i++)b.box(red,x,3.65+i*.266,z+face*.12,w,.059,.117);
        for(const k of sides)b.box(red,x+k*w/2,3.65,z+face*.14,.15,3,.15);
        b.box(wood,x,1.78,z,3.58,.99,.14);
        if(outer)b.vine(red,Array.from({length:15},(_,j)=>[x+w*(j/14-.5),4.88+.38*Math.sin(Math.PI*j/14),z+face*.21]),.093);
      }
      tendrils(b,m,x,5.34,s*15.29,.97);
    }
  }
  railing(b,m,0,-16.24,26.64,0);
  b.finish();

  const porch=new Workshop(root,'唐破風向拝');
  const curve=u=>7.86+1.11*Math.cos(Math.PI*u)-.135*Math.cos(2*Math.PI*u)+.63*u**8;
  const profile=(u,v,d)=>[(2*u-1)*7.7,curve(2*u-1)+1.95*(1-v)**2-d,15+7*v];
  roofBand(porch,m,profile,56);
  for(const [drop,width,mat] of [[.04,.15,black],[.22,.13,wood],[.38,.25,red],[.66,.05,gold]]){
    for(let i=0;i<80;i++)porch.pole(mat,profile(i/80,1,drop),profile((i+1)/80,1,drop),width,.25);
  }
  for(const s of sides){
    const x=s*4.32;
    porch.lathe(stone,x,0,20.6,[[.69,0],[.69,.28],[.47,.47],[.4,.54]]);
    porch.cyl(red,x,3.27,20.6,.38,5.65);
    block(x,20.6,1.04,1.04);
    for(let i=0;i<3;i++){
      porch.box(wood,x,5.86+i*.22,20.6,1.05+i*.39,.25,.7+i*.24);
      porch.cyl(gold,x,.64+i*.09,20.6,.403,.037);
    }
    porch.box(red,x,6.32,18.52,.48,.43,6.27);
    porch.pole(wood,[x,5.53,20.6],[x,6.52,21.88],.29,.31);
    const a=s*3.32;
    porch.cyl(black,a,5.45,20.5,.031,1.19);
    porch.lathe(black,a,4.78,20.5,[[.49,0],[.56,.08],[.13,.32],[.06,.43]],8);
    porch.cyl(m.paper,a,4.38,20.5,.32,.81);
    porch.cyl(gold,a,3.95,20.5,.42,.12);
    for(let j=0;j<8;j++)porch.cyl(black,a+.32*Math.sin(j*half/2),4.38,20.5+.32*Math.cos(j*half/2),.024,.82);
    const l=6.25*s;
    porch.lathe(stone,l,0,19.64,[[.72,0],[.74,.22],[.41,.42],[.24,.6],[.21,1.58],[.51,1.77],[.62,1.91],[.39,2]],8);
    porch.cyl(m.paper,l,2.32,19.64,.33,.64);
    for(let j=0;j<6;j++)porch.cyl(stone,l+.36*Math.cos(j*Math.PI/3),2.32,19.64+.36*Math.sin(j*Math.PI/3),.073,.69);
    porch.lathe(stone,l,2.63,19.64,[[.76,0],[.85,.12],[.27,.47],[.14,.59],[.21,.75],[0,.99]],8);
    block(l,19.64,1.3,1.3);
  }
  porch.box(red,0,6.09,20.6,10.34,.48,.56);
  porch.box(wood,0,6.36,20.6,10.68,.094,.63);
  for(const x of [-2.55,0,2.55])tendrils(porch,m,x,6.42,20.65,x? .74:1.23);
  porch.lathe(wood,0,7.05,21.88,[[0,0],[.32,.38],[.18,.53],[.54,1.02],[.27,1.4]]);
  for(const s of sides){
    porch.vine(wood,[[s*4.24,6.31,20.6],[s*3,6.58,20.6],[s*1.8,7.33,20.6],[0,7.51,20.6]],.156);
    porch.box(red,s*2.7,7.28,20.6,.24,.81,.3);
  }
  porch.cyl(gold,0,7.96,22.36,.145,.11,half);
  // Offset offering chest leaves the centre of the stairs open.
  const chest=2.32;
  porch.box(black,chest,.57,19.78,2.05,1.14,1.07);
  for(let j=0;j<15;j++)porch.box(wood,chest+(j-7)*.131,.58,20.33,.12,.94,.08);
  for(let i=0;i<8;i++)porch.box(wood,chest,1.17,19.78+(i-3.5)*.14,2.18,.088,.072,.34);
  for(const y of [.16,1.02])porch.box(red,chest,y,19.78,2.16,.138,1.19);
  porch.ring(gold,chest,.6,20.39,.226,.031);
  block(chest,19.78,2.17,1.18);
  porch.finish();
}
