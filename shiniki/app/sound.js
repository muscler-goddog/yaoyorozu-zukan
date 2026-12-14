import {rng,smooth} from './space.js';
import {X,Z,floorHeight as storey} from './daido-plan.js';

// Filtered wind. No external audio assets.
export function soundscape(){
  let ctx,master,wind,noise,filter;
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

  }
  function update(p){
    if(!ctx||ctx.state!=='running')return;
    const z=p.z-Z,x=Math.abs(p.x-X),wood=storey(p.x,p.z)!==undefined;
    const room=wood?smooth(16.5,13,z)*smooth(12.1,10.7,x)*smooth(-16.5,-13,z):0;
    const depth=room*(.5+.5*smooth(1,-12,z));
    wind.gain.setTargetAtTime(.058-.055*depth,ctx.currentTime,.36);
    filter.frequency.setTargetAtTime(785+89*Math.sin(ctx.currentTime*.57)-535*depth,ctx.currentTime,.4);
  }
  return {activate,update,dispose(){ctx?.close();}};
}
