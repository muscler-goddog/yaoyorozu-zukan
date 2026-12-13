import {Workshop,sides,half} from './joinery.js';
import {PI,abs,cos,min,sin} from './space.js';

// Shaped, nested hijiki arms on square bearing blocks.
export function bracket(b,m,x,y,z){
  const {shu,raden,lime,gilt,beni}=m;
  for(let k=0;k<3;k++){
    const w=.35+.19*k,h=y+k*.295;
    b.box(k===1?raden:beni,x,h,z,w*1.15,.14,.39);
    b.box(shu,x,h+.112,z,w*2,.145,.21);
    b.box(shu,x,h+.107,z,.2,.152,w*2);
    for(const t of sides)for(const a of [0,1]){
      const u=x+(a?0:w-.09)*t,v=z+(a?w-.09:0)*t;
      b.box(k===2?beni:shu,u,h+.237,v,.206,.142,.206);
      b.box(lime,u,h+.212,v,.23,.046,.23);
      b.box(gilt,u,h+.137,v,.143,.026,.222);
    }
  }
}
// Mirrored carved scrolls and pierced frog-leg strut.
export function carving(b,m,x,y,z,w,k=1){
  const r=w*.48;
  for(const t of sides){
    const a=r*t;
    b.relief(m.raden,x,y,z,[[0,.12*k],[.43*a,-.10*k],[.92*a,-.19*k],[a,-.24*k],
      [.54*a,-.24*k],[.33*a,-.2*k],[.18*a,-.06*k],[0,-.08*k]],.085);
    b.vine(m.hinoki,[[x,y+.12*k,z+.055],[x+.38*a,y-.085*k,z+.055],[x+.8*a,y-.14*k,z+.055],
      [x+.94*a,y+.035*k,z+.055],[x+.78*a,y+.15*k,z+.055],[x+.61*a,y+.06*k,z+.055],
      [x+.7*a,y-.02*k,z+.055]],.022*k,16);
    b.vine(m.sugi,[[x+.16*a,y+.17*k,z],[x+.34*a,y+.015*k,z],[x+.52*a,y+.105*k,z],[x+.48*a,y+.19*k,z]],.051*k,9);
  }
  b.box(m.sugi,x,y+.1*k,z,.34*k,.26*k,.158);
  b.cyl(m.sugi,x,y+.08*k,z+.096,.158*k,.082,half);
  for(let j=0;j<6;j++){
    const a=j*PI/3;
    b.cyl(m.hinoki,x+.089*k*sin(a),y+.08*k+.089*k*cos(a),z+.146,.049*k,.046,half);
  }
}
function pendant(b,m,y,z,k,principal){
  // Carved wood wings, with a single raised metal boss on the front gable.
  for(const t of sides){
    const a=k*t;
    b.relief(m.sugi,0,y,z,[[0,0],[.58*a,-.41*k],[.39*a,-.45*k],[.46*a,-.66*k],[.28*a,-.59*k],[.17*a,-.87*k],[0,-.99*k]],.136);
    b.vine(m.hinoki,[[0,y-.1*k,z+.09],[.47*a,y-.373*k,z+.09],[.27*a,y-.448*k,z+.09],[.32*a,y-.567*k,z+.09],[.22*a,y-.538*k,z+.09],[0,y-.921*k,z+.09]],.023,21);
  }
  if(!principal)return;
  const h=y-.53*k;
  b.ring(m.gilt,0,h,z+.15,.338,.022);
  b.cyl(m.gilt,0,h,z+.162,.075,.121,half);
  for(let j=0;j<8;j++){
    const a=j*PI/4;
    b.strip(m.gilt,10,12,(u,v)=>{
      const r=.069+v*.241,w=(2*u-1)*.064*sin(PI*v)**.69;
      return [r*sin(a)+w*cos(a),h+r*cos(a)-w*sin(a),z+.131+.082*sin(PI*u)*sin(PI*v)];
    });
  }
}
// Layered bargeboard and a gilded edge follow the roof profile, including its return.
function verge(b,m,r,y,z,depth){
  for(const [finish,h,drop,offset] of [[m.beni,.52,-.35,0],[m.lime,.46,-.19,.04],
    [m.urushi,.43,0,.096],[m.gilt,.036,-.35,.105],[m.gilt,.028,-.06,.115],[m.seam,.09,.08,.124]]){
    b.strip(finish,52,1,(u,v)=>{const x=(2*u-1)*r;return [x,y(x)+drop-h*v,z+offset];},6,1);
  }
  b.strip(m.sugi,52,1,(u,v)=>{const x=(2*u-1)*r;return [x,y(x)-.869,z-depth*v];},5,1);
}
function gable(b,m,r,y,z,base,k){
  b.strip(m.lime,44,1,(u,v)=>{const x=r*(2*u-1);return [x,base+(y(x)-base-.18)*v,z-.43];});
  for(let i=-2;i<=2;i++){
    const x=i*r*.26,h=y(x)-base-.21;
    if(h>.1)b.box(m.shu,x,base+h/2,z-.37,.145,h,.21);
  }
  b.box(m.beni,0,base+.04,z-.27,r*1.65,.22,.34);
  b.box(m.gilt,0,base+.168,z-.27,r*1.66,.034,.35);
  carving(b,m,0,base+.49,z-.21,r*1.38,1.36);
  verge(b,m,r,y,z,.46);
  pendant(b,m,y(0)-.04,z+.19,k,z===5.43);
}
function eave(b,m,w,d,y,tall){
  for(const [finish,h,drop,out] of [[m.sugi,.68,0,0],[m.beni,.33,-.47,.03],[m.lime,.087,-.407,.05],
    [m.urushi,.38,0,.071],[m.gilt,.042,-.31,.083],[m.seam,.125,.07,.09]]){
    b.strip(finish,48,1,(u,v)=>{const x=w*(2*u-1);return [x,y(x)+drop-h*v,d+out];},w*1.3,1);
  }
  b.strip(m.beni,48,1,(u,v)=>{const x=(w-(tall?2.6*v:0))*(2*u-1);return [x,y(x)-.56+.38*v,d-v*(tall?2.6:1.48)];},w*2,2);
  const n=Math.ceil(2*w/.296);
  for(let i=0;i<=n;i++){
    const x=(i/n-.5)*(w*2-.14);
    for(const j of [0,1]){
      const h=y(x)-.7-.235*j,z=d-.09-.513*j;
      const len=tall?min(2.22,.19+w-abs(x)):1.37;
      b.box(m.shu,x,h+len*.077,z-len*.49,.126,.175,len,.162);
      b.box(m.lime,x,h-.009,z+.054,.13,.162,.057,.162);
      b.box(m.gilt,x,h-.01,z+.09,.079,.096,.017,.162);
    }
    if(i%17===4&&tall)b.box(m.gilt,x,y(x)-.177,d+.097,.098,.098,.032,0,0,PI/4);
  }
}
export function roof(parent,m,a){
  const W=a.w/2+2.32,D=a.d/2+2.12,E=a.e,H=a.r-E;
  const lift=x=>.73*(x/W)**6,cut=2.39/D;
  const top=(x,t)=>E+lift(x)+H*(.54*t+.46*t*t);
  const ridge=W-D*cut;
  for(const sign of sides){
    const b=new Workshop(parent,a.name+'_Hira_'+sign,0,0,a.z,sign<0?PI:0);
    const at=(u,t)=>{
      const x=(W-D*min(cut,t))*(2*u-1);
      return [x,top(x,t),D*(1-t)];
    };
    for(const [l,h] of [[0,cut],[cut,1]]){
      b.strip(m.copper,52,18,(u,v)=>at(u,l+(h-l)*v),W*.94,D*(h-l)*.52);
    }
    for(let i=-Math.floor(W/.51);i<=Math.floor(W/.51);i++){
      const x=i*.51,last=abs(x)>ridge?(W-abs(x))/D:1;
      b.strip(m.seam,2,16,(u,v)=>[x+(u-1/2)*.047,top(x,v*last)+.041*(1-abs(2*u-1))+.006,D*(1-v*last)]);
    }
    if(sign===1&&a.name==='Haiden'){
      for(let j=0;j<28;j++){
        const x=(j%2?1:-1)*(3.71+b.r(0,.16)),t=b.r(.11,.21);
        b.box(m.leaf,x,top(x,t)+.044,D*(1-t),.043,.009,.094,.53,b.r(-.75,.75));
      }
    }
    eave(b,m,W,D,x=>top(x,0),true);
    for(const t of sides){
      const path=[];
      for(let j=0;j<=9;j++){
        const q=cut*j/9,x=t*(W-D*q);
        path.push([x,top(x,q)+.076,D*(1-q)]);
      }
      b.vine(m.seam,path,.146,16,9);
      b.box(m.gilt,t*(W-.09),top(W,0)-.09,D+.13,.24,.37,.26);
    }
    b.finish();

    const g=new Workshop(parent,a.name+'_Tsuma_'+sign,0,0,a.z,sign*half);
    g.strip(m.copper,32,14,(u,v)=>{
      const t=v*cut,p=(2*u-1)*D*(1-t);
      return [p,top(W-D*t,t)-.73*(1-(p/(D*(1-t)))**6)*(1-v),W-D*t];
    },D*.86,1);
    for(let j=-10;j<=10;j++){
      g.strip(m.seam,2,12,(u,v)=>{
        const t=v*cut,p=(.096*j)*D*(1-t);
        return [p+(u-.5)*.067,top(W-D*t,t)-.73*(1-(.096*j)**6)*(1-v)+.047*(1-abs(2*u-1))+.003,W-D*t];
      });
    }
    eave(g,m,D,W,x=>E+.73*(x/D)**6,false);
    gable(g,m,D*(1-cut),x=>top(ridge,1-abs(x)/D),ridge+.09,top(ridge,cut)-.12,1.25);
    g.box(m.seam,0,top(ridge,1)+.19,ridge-.04,.54,.6,.82);
    g.box(m.sugi,0,top(ridge,1)+.17,ridge+.399,.47,.47,.075);
    g.finish();
  }
  const b=new Workshop(parent,a.name+'_Mune',0,0,a.z);
  for(const [mat,h,t,w] of [[m.seam,.05,.236,.72],[m.gilt,.154,.04,.73],[m.urushi,.295,.25,.52],[m.seam,.472,.15,.66]]){
    b.strip(mat,32,4,(u,v)=>{
      const x=(2*u-1)*(ridge+.23),q=4*v;
      return [x,top(x,1)+h+(q>=1&&q<=2?t/2:-t/2),w*(q===1||q===0||q===4?-.5:.5)];
    });
  }
  b.finish();
}
export function linkRoof(parent,m,a){
  const b=new Workshop(parent,'Heiden_Ryousage',0,0,a.z);
  for(const t of sides){
    const y=x=>a.r-(a.r-a.e)*(abs(x)/4.26)**.83;
    b.strip(m.copper,12,18,(u,v)=>[t*4.26*u,y(4.26*u),14*(v-.5)],1.7,5);
    for(let i=0;i<=28;i++)b.strip(m.seam,2,9,(u,v)=>[t*4.26*v,y(4.26*v)+.046*(1-abs(u*2-1)),.5*i-7+.044*u]);
    const edge=new Workshop(parent,'Heiden_Noki_'+t,0,0,a.z,t*half);
    eave(edge,m,4.02,4.26,()=>a.e,false);edge.finish();
  }
  b.box(m.seam,0,a.r,0,.49,.48,13.7);b.finish();
}
export function porchRoof(parent,m){
  const b=new Workshop(parent,'Haiden_Kouhai');
  for(const [r,z,start,base,amp,curve] of [[3.69,5.43,1.8,8.21,2.67,false],[3.65,9.02,5.36,6.28,1.55,true]]){
    const roofline=x=>base+amp*(curve?Math.exp(-((x/r*2.05)**2))+.084*(x/r)**8:1-(abs(x)/r)**.83);
    const sheet=(x,v)=>roofline(x)+v*(curve?1.27:.67);
    b.strip(m.copper,48,10,(u,v)=>{const x=(u*2-1)*r;return [x,sheet(x,v),z+(start-z)*v];},3,1.8);
    for(let i=-9;i<=9;i++){
      const x=i*r/9;
      b.strip(m.seam,2,6,(u,v)=>[x+.047*(u-.5),sheet(x,v)+.05*(1-abs(2*u-1)),z+(start-z)*v]);
      b.box(m.shu,x,roofline(x)-.32+(sheet(x,1)-roofline(x))*.46,(start+z)/2,.138,.14,z-start,curve?.33:.18);
    }
    for(const t of sides)b.strip(m.urushi,1,1,(u,v)=>[t*r,sheet(r,v)-.83*u,z+(start-z)*v]);
    gable(b,m,r,roofline,z,base-.52,curve?.88:1.12);
  }
  b.finish();
}
