import {rng,smooth} from './space.js';
import {X,Z,storey} from './plan.js';

// Generated wind, footsteps and two early reflections. No external audio assets.
export function soundscape(){
  let ctx,master,wind,noise,last,travel=0,filter;
  function gain(target,level){
    const node=ctx.createGain();node.gain.value=level;node.connect(target);return node;
  }
  function source(){
    const s=ctx.createBufferSource();s.buffer=noise;return s;
  }
  function activate(enabled){
    if(!window.AudioContext)return;
    if(enabled&&!ctx){
      ctx=new AudioContext();
      master=gain(ctx.destination,.001);
      noise=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate);
      const r=rng(29351),a=noise.getChannelData(0);
      for(let i=0;i<a.length;i++)a[i]=r(-1,1);
      const air=source();air.loop=true;
      wind=gain(master,.036);filter=ctx.createBiquadFilter();
      filter.frequency.value=760;filter.Q.value=-4;
      air.connect(filter).connect(wind);air.start();
    }
    if(!ctx)return;
    if(enabled)ctx.resume().catch(()=>{});
    master.gain.setTargetAtTime(enabled?.69:0,ctx.currentTime,.11);
    last=null;travel=0;
  }
  function step(wood,mat,room){
    const now=ctx.currentTime;
    const impact=gain(master,1);
    const scratch=source(),low=ctx.createBiquadFilter();
    low.frequency.value=mat?760:wood?1250:2510;
    scratch.connect(low).connect(impact);scratch.start(now,1,.153);
    if(wood&&!mat){
      const body=ctx.createOscillator();
      body.frequency.setValueAtTime(162+room*33,now);
      body.frequency.exponentialRampToValueAtTime(87,now+.076);
      body.connect(gain(impact,.28));body.start(now);body.stop(now+.146);
      for(const delay of [.053,.103]){
        const echo=ctx.createDelay();echo.delayTime.value=delay;
        impact.connect(echo).connect(gain(master,room*.012/delay));
      }
    }
    impact.gain.setValueAtTime(mat?.07:.15,now);
    impact.gain.exponentialRampToValueAtTime(.0001,now+.14);
  }
  function update(p){
    if(!ctx||ctx.state!=='running')return;
    const z=p.z-Z,x=Math.abs(p.x-X),wood=storey(p.x,p.z)!==undefined;
    const room=wood?smooth(6.25,2.1,z)*smooth(9.1,7.6,x):0;
    const depth=room*(.5+.5*smooth(1,-12,z));
    wind.gain.setTargetAtTime(.058-.055*depth,ctx.currentTime,.36);
    filter.frequency.setTargetAtTime(785+89*Math.sin(ctx.currentTime*.57)-535*depth,ctx.currentTime,.4);
    if(last&&p.grounded)travel+=Math.min(1,Math.hypot(p.x-last.x,p.z-last.z));
    last={x:p.x,z:p.z};
    if(travel>.938){
      step(wood,x<5.4&&Math.abs(z)<3.6,depth);travel=0;
    }
  }
  return {activate,update,dispose(){ctx?.close();}};
}
