import {Workshop,sides} from './joinery.js';

export function irimoya(root,{tile,wood,red,wall,gold}){
  const b=new Workshop(root,'入母屋',0,0,0,Math.PI/2);
  // The four hips share the same endpoints at every course.
  function point(end,sign,u,t){
    const x=18-4*t,z=15-7*t;
    const y=11.35+1.85*t+1.13*t*t+.68*u**6*(1-t)**2;
    return end?[sign*x,y,u*z]:[u*x,y,sign*z];
  }
  for(const sign of sides){
    for(const end of [false,true]){
      const p=(u,t)=>point(end,sign,u,t);
      const count=end?108:90;
      const line=(u,a=0,c=1,offset=0)=>Array.from({length:9},(_,i)=>{
        const [x,y,z]=p(u,a+(c-a)*i/8);
        return [x,y+offset,z];
      });
      for(const offset of [0,-.27]){
        b.strip(offset?wood:tile,count,24,(s,t)=>{
          const v=p(2*s-1,t);v[1]+=offset;return v;
        },count,24);
      }
      b.strip(red,count,1,(s,t)=>{
        const v=p(2*s-1,0);v[1]-=.3*t;return v;
      },count,1);
      for(let i=0;i<count;i++){
        const u=2*(i+.5)/count-1;
        b.vine(tile,line(u),.069,12,6);
        const [x,y,z]=p(u,0);
        b.cyl(tile,x,y,z,.098,.12,end?0:Math.PI/2,0,end?Math.PI/2:0);
        const path=line(u,0,.51,-.35);
        for(let j=0;j<8;j+=2)b.pole(wood,path[j],path[j+2],.13,.16);
      }
      for(let j=1;j<=24;j++)b.vine(tile,Array.from({length:17},(_,i)=>p(i/8-1,j/24)),.023,24);
      if(!end)for(const side of sides)b.vine(tile,line(side),.185,24,10);
    }
    const top=(x,t)=>[x,14.33+3*t+2.25*t*t,sign*8*(1-t)];
    b.strip(tile,60,24,(s,t)=>top(28*s-14,t),60,24);
    for(let i=0;i<=60;i++){
      const line=Array.from({length:9},(_,j)=>top(i*28/60-14,j/8));
      b.vine(tile,line,.071,12);
    }
    for(let j=0;j<24;j++)b.pole(tile,top(-14,j/24),top(14,j/24),.032);
    for(const side of sides){
      const x=14*side;
      b.strip(wall,1,24,(u,t)=>[x,14.33+(3*t+2.25*t*t)*u,sign*8*(1-t)],4,2);
      for(let j=0;j<16;j++){
        for(const [offset,drop,mat,size] of [[.19,.19,red,.43],[.44,.28,wood,.18],[.55,.29,gold,.042],[.23,-.07,tile,.23]]){
          const edge=t=>{const v=top(x+side*offset,t);v[1]-=drop;return v;};
          b.pole(mat,edge(j/16),edge((j+1)/16),size+.04,size);
        }
      }
    }
    b.box(red,14*sign,14.48,0,.48,.35,15.6);
    b.box(red,14*sign,16.05,0,.42,.24,8);
    b.lathe(wood,14.38*sign,17.76,0,[[0,0],[.41,.51],[.24,.74],[.57,1.22],[.12,1.69]]);
    b.cyl(gold,14.8*sign,18.37,0,.18,.09,0,0,Math.PI/2);
    b.lathe(tile,14*sign,19.48,0,[[.55,0],[.43,.32],[.48,.58],[.25,.81],[0,1.04]]);
    for(let j=-4;j<=4;j++){
      const t=1-Math.abs(j)/5,h=3*t+2.25*t*t;
      b.box(red,14*sign,14.33+h/2,j*1.6,.26,h,.25);
    }
  }
  b.box(tile,0,19.68,0,28.5,.42,.53);
  b.cyl(tile,0,19.91,0,.19,28.7,0,0,Math.PI/2);
  b.finish();
}
