import {walkingHeight,clamp,cos,sin,abs,max,hypot} from './space.js';
// Capsule footprint on the height field. Solid circles and axis-aligned plinths.
export class Walker {
  keys=new Set();
  constructor(config,solids){
    this.config=config;this.solids=solids;this.reset();
  }
  reset(){this.place(...this.config.spawn);}
  place(x,z,yaw=0,pitch=0){
    this.x=x;this.z=z;this.yaw=yaw;this.pitch=pitch;this.y=walkingHeight(x,z,this.config.path);
    this.vy=this.vx=this.vz=0;this.grounded=true;this.keys.clear();this.queued=false;
  }
  stop(){this.keys.clear();this.queued=false;this.vx=this.vz=0;}
  look(dx,dy,factor){this.yaw-=dx*factor*.0019;this.pitch=clamp(this.pitch-dy*factor*.0019,-1.47,1.47);}
  tick(seconds){
    for(let t=0;t<seconds;t+=1/120)this.step(Math.min(1/120,seconds-t));
  }
  step(dt){
    const cfg=this.config, down=key=>Number(this.keys.has('Key'+key));
    const side=down('D')-down('A'), fwd=down('W')-down('S'), speed=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?cfg.sprint:cfg.speed)/max(1,hypot(side,fwd));
    const mix=1-Math.exp(-16*dt);
    this.vx+=((side*cos(this.yaw)-fwd*sin(this.yaw))*speed-this.vx)*mix;
    this.vz+=((-fwd*cos(this.yaw)-side*sin(this.yaw))*speed-this.vz)*mix;
    let x=this.x+this.vx*dt,z=this.z+this.vz*dt;
    if(this.grounded&&this.queued){this.vy=3.23;this.grounded=false;}
    this.queued=false;
    const [left,right,end,start]=cfg.bounds;
    for(let pass=0;pass<3;pass++){
      x=clamp(x,left,right);z=clamp(z,end,start);
      let touched=false;
      for(const s of this.solids){
        if(s.disabled)continue;
        let dx=x-s.x,dz=z-s.z;
        const r=.265+s.r,w=s.hx||s.box||0,h=s.hz||s.box||0;
        if(abs(dx)>r+w||abs(dz)>r+h)continue;
        dx-=clamp(dx,-w,w);dz-=clamp(dz,-h,h);
        const d=hypot(dx,dz);
        if(d<r&&d>.000001){x+=dx*(r/d-1);z+=dz*(r/d-1);touched=true;}
      }
      if(!touched)break;
    }
    const g=walkingHeight(x,z,cfg.path);
    if(!Number.isFinite(g+this.y)||this.y<g-2||this.y< -15)return this.reset();
    this.x=x;this.z=z;
    this.vy-=dt*cfg.gravity;this.y+=dt*this.vy;
    if(this.grounded||this.y<=g){this.y=g;this.vy=0;this.grounded=true;}
  }
  apply(camera){
    camera.rotation.set(this.pitch,this.yaw,0,'YXZ');camera.position.set(this.x,this.y+this.config.eye,this.z);
  }
}
