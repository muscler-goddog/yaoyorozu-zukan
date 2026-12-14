import * as T from '../vendor/three.js';
import {Workshop,sides,half} from './joinery.js';
import {PI,tau,sin,cos,rng} from './space.js';
import {block} from './halls.js';

export function braid(root,m){
  const b=new Workshop(root,'Shimenawa',0,0,8.53),r=rng(927);
  function strand(u,a,k){
    const rad=(.117-.062*u*u)*k;
    return [u*2.46,4.047+.569*u*u+rad*cos(a+u*32),rad*sin(a+u*32)];
  }
  for(let j=0;j<3;j++){
    const a=j*tau/3;
    for(let i=0;i<10;i++){
      const pts=[];
      for(let n=0;n<=190;n++){
        const u=n/95-1;
        const p=strand(u,a,1);
        const d=(.079-.032*u*u)*(i?1:0),ang=a+i*tau/9+u*67;
        p[1]+=d*cos(ang);p[2]+=d*sin(ang);
        pts.push(p);
      }
      b.vine(i%3?m.flax:m.straw,pts,i?.031:.073,190,6);
    }
  }
  for(let j=0;j<245;j++){
    const u=r(-.99,.99),a=tau*Math.floor(r(0,3))/3;
    const p=strand(u,a,1.66),q=strand(u+.014,a,1.94);
    q[1]-=r(.02,.109);b.pole(m.flax,p,q,.0027,.003);
  }
  b.finish();
  for(const u of [-.72,-.36,.36,.72]){
    const g=new Workshop(root,'Shide_'+u,2.46*u,4.03+.569*u*u,8.699,0,'rotation.x',[-.19,.19]);
    g.box(m.paper,0,-.155,0,.126,.31,.008);
    for(let j=0;j<4;j++){
      const x=.079*j,y=-.284-j*.148;
      g.strip(m.paper,5,5,(a,v)=>[x+(a-.5)*.143+v*.033,y-.19*v+.033*a,.016*j+.033*v+.014*sin(a*PI)]);
      if(j<3)g.box(m.paper,x+.065,y-.147,.021*j+.03,.142,.058,.008,.24,0,-.24);
    }
    g.finish();
  }
}
function curtain(root,m,z,y,width,depth,id){
  const b=new Workshop(root,'Maku_'+id,0,y,z,0,'rotation.x',[-.1,.1]);
  const line=(u,v)=>[(u-.5)*width,-v*(depth+.068*sin(u*PI)**2),.041*cos(u*tau*23)];
  b.strip(m.silk,184,6,line);
  for(const k of [.085,.922])b.strip(m.flax,184,1,(u,v)=>{
    const p=line(u,k+v*.023);p[2]+=.009;return p;
  });
  for(const i of [-1,0,1]){
    b.box(m.mon,i*width*.32,-depth*.52,.048,.348,.348,.008);
  }
  b.cyl(m.sugi,0,0,0,.046,width+.36,0,0,half);
  b.finish();
}
function sakaki(root,m,s,t){
  const x=2.65*t,z=-3.99;
  const b=new Workshop(root,'Masakaki_'+t,x,1.2,z);
  b.box(m.urushi,0,.11,0,.54,.22,.54);
  b.cyl(m.hinoki,0,1.38,0,.034,2.62);
  b.cyl(m.hinoki,0,2.55,0,.031,.906,0,0,half);
  const color=[m.green,m.yellow,m.beni,m.paper,m.blue];
  color.forEach((c,j)=>b.strip(c,8,20,(u,v)=>[t*((j+u-2.5)*.144+.021*sin(6*v)),2.55-v*2.17,.072+.036*sin(5*u+j)+.018*sin(9*v+j)]));
  const r=rng(3124+t);
  for(let j=0;j<7;j++){
    const a=(j-3)*.114,h=r(.47,.724)-Math.abs(a)*.57;
    b.pole(m.sugi,[0,2.52,0],[a,2.52+h,.058],.009);
    for(let i=0;i<9;i++){
      const q=r(.25,1),d=i%2?1:-1;
      b.strip(m.green,2,5,(u,v)=>[q*a+d*v*.135,2.52+h*q+v*.09+.032*sin(PI*v)*(u-.5),.07+.03*sin(i)+.048*(u-.5)*sin(PI*v)]);
    }
  }
  b.finish();block(s,x,z,.61,.59);
}
function drum(root,m,s){
  const x=-6.76,z=-1.45;
  const b=new Workshop(root,'Taiko',x,2.32,z,.73,'rotation.x',[-.035,.035]);
  b.lathe(m.sugi,0,0,0,[[.516,-.502],[.559,-.43],[.624,-.23],[.644,0],[.624,.23],[.559,.43],[.516,.502]],48);
  for(const t of sides){
    b.cyl(m.flax,0,t*.49,0,.542,.066);
    b.ring(m.urushi,0,t*.44,0,.56,.019,half);
    for(let j=0;j<42;j++)b.cyl(m.urushi,.541*sin(j*tau/42),t*.477,.541*cos(j*tau/42),.022,.046);
    for(const k of [.453,.482])b.ring(m.sugi,0,t*.524,0,k,.004,half);
  }
  b.finish().rotation.set(1.34,.73,0,"YXZ");
  const stand=new Workshop(root,'Taiko_Dai',x,1.2,z,.73);
  for(const t of sides){
    stand.box(m.urushi,0,.079,.319*t,1.64,.158,.168);
    for(const k of sides)stand.pole(m.beni,[.58*k,.11,.32*t],[-.516*k,.793,.32*t],.105,.104);
    stand.box(m.gilt,t*.681,.079,.319*t,.075,.166,.17);
    const stick=new Workshop(stand.root,'Bachi_'+t,t*.15,.216,.754,0,'rotation.x',[-1.4,.62]);
    stick.cyl(m.hinoki,0,.231,0,.026,.462);stick.finish().rotation.x=-.19;
  }
  stand.box(m.sugi,0,.214,.754,.73,.072,.105);
  for(const k of sides)stand.box(m.sugi,k*.291,.129,.553,.082,.143,.461);
  stand.finish();block(s,x,z,1.87,1.86);
}
export function ceremony(root,m,s){
  curtain(root,m,-4.764,4.78,3.24,.667,'Haiden');
  curtain(root,m,-10.28,5.228,5.54,.553,'Heiden');
  drum(root,m,s);
  for(const t of sides){
    sakaki(root,m,s,t);
    const b=new Workshop(root,'Tamagushi_an_'+t,t*4.09,1.2,-3.93);
    for(const k of sides){
      b.box(m.hinoki,k*.646,.062,0,.161,.124,.587);
      b.box(m.hinoki,k*.646,.387,0,.124,.71,.311);
    }
    b.box(m.hinoki,0,.762,0,1.738,.089,.605);
    b.box(m.hinoki,0,.327,0,1.47,.12,.068);
    b.box(m.paper,0,.815,0,1.23,.013,.48);
    gohei(root,m,t*4.09,2.02,-3.93,'Haiden'+t);
    b.finish();block(s,t*4.09,-3.93,1.72,.61);
    const blind=new Workshop(root,'Misu_Heiden_'+t,t*2.14,5.12,-11.67,0,'scale.y',[.22,1]);
    for(let i=0;i<38;i++)blind.box(m.hinoki,0,-i*.029,0,1.26,.026,.02);
    for(const k of sides)blind.box(m.raden,.582*k,-.54,0,.105,1.13,.04);
    blind.box(m.raden,0,-1.093,0,1.29,.098,.055);blind.finish();
    const cushion=new Workshop(root,'Zabuton_'+t,6.59,1.284,t*1.03);
    cushion.add(m.silk,new T.SphereGeometry(1,28,14),0,0,0,.493,.085,.469);cushion.finish();
  }
  const coin=new Workshop(root,'Saisen_Coin',.24,1.875,5.905,0,'rotation.x',[-PI,PI]);
  coin.cyl(m.gilt,0,0,0,.012,.002);coin.finish();
}

export function gohei(root,m,x,y,z,id){
  const b=new Workshop(root,'Gohei_'+id,x,y,z,0,'rotation.z',[-.32,.32]);
  b.box(m.hinoki,0,.691,0,.035,1.382,.044);
  for(const t of sides){
    for(let i=0;i<4;i++){
      const u=t*(.094+.092*i),h=1.269-.194*i;
      b.box(m.lime,u,h,.022*i,.139,.257,.015,.08*i,.21*t,.185*t);
      b.box(m.lime,u+.05*t,h-.113,.022*i+.015,.16,.086,.022,0,.1*t,-.215*t);
    }
  }
  b.lathe(m.hinoki,0,0,0,[[.131,0],[.134,.08],[.084,.129],[.036,.211],[0,.211]],8);
  b.finish();
}
