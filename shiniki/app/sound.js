import {rng,smooth,stream} from './space.js';
import {X,Z,floorHeight as storey} from './daido-plan.js';

// Filtered wind. No external audio assets.
export function soundscape(){
  let ctx,master,wind,noise,filter,water,nextBell=8,nextBird=3,nextStep=0;
  function tone(start,hz,end,duration,volume){
    const voice=ctx.createOscillator(),env=gain(master,0);
    voice.frequency.setValueAtTime(hz,start);
    voice.frequency.exponentialRampToValueAtTime(end,start+duration);
    env.gain.setValueAtTime(0,start);
    env.gain.linearRampToValueAtTime(volume,start+.031);
    env.gain.exponentialRampToValueAtTime(.00001,start+duration);
    voice.connect(env);voice.start(start);voice.stop(start+duration);
    voice.onended=()=>env.disconnect();
  }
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
      const flow=source(),band=ctx.createBiquadFilter();
      flow.loop=true;band.type='bandpass';band.frequency.value=1700;
      water=gain(master,0);flow.connect(band).connect(water);flow.start();
    }
    if(!ctx)return;
    if(enabled)ctx.resume().catch(()=>{});
    master.gain.setTargetAtTime(enabled?.69:0,ctx.currentTime,.11);

  }
  function update(p){
    if(!ctx||ctx.state!=='running')return;
    const z=p.z-Z,x=Math.abs(p.x-X),wood=storey(p.x,p.z)!==undefined;
    const room=wood?smooth(16.5,13,z)*smooth(12.1,10.7,x)*smooth(-16.5,-13,z):0;
    const depth=room*(.5+.5*smooth(1,-12,z));
    const now=ctx.currentTime;
    water.gain.setTargetAtTime(.034*(1-smooth(0,18,stream(p.z))),now,.34);
    const speed=Math.hypot(p.vx,p.vz);
    if(p.grounded&&speed>.65&&now>=nextStep){
      const step=source(),env=gain(master,0),low=ctx.createBiquadFilter();
      low.frequency.value=wood?470:710;
      step.connect(low).connect(env);
      env.gain.linearRampToValueAtTime(.016,now+.009);
      env.gain.exponentialRampToValueAtTime(.0001,now+.14);
      step.start(now,now%4,.15);
      step.onended=()=>env.disconnect();
      nextStep=now+Math.max(.26,1.38/speed);
    }
    if(now>nextBell){
      for(const [hz,level] of [[147,.031],[148,.014],[320,.009],[439,.005]])tone(now,hz,hz,11,level);
      nextBell=now+69;
    }
    if(now>nextBird){
      tone(now,1760,3140,.24,.013*(1-.88*room));
      tone(now+.21,2550,1900,.21,.009*(1-.88*room));
      nextBird=now+11+4*Math.sin(now);
    }
    wind.gain.setTargetAtTime(.058-.055*depth,ctx.currentTime,.36);
    filter.frequency.setTargetAtTime(785+89*Math.sin(ctx.currentTime*.57)-535*depth,ctx.currentTime,.4);
  }
  return {activate,update,dispose(){ctx?.close();}};
}
