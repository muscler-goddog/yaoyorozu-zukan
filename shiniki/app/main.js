import {chumon} from './chumon.js';
import {streamWater} from './water.js';
import {hallEnabled} from './daido-plan.js';
import {buildHall,finishes} from './hondo.js';
import {pilgrimage} from './pilgrimage.js';
import * as T from '../vendor/three.js';
import {library} from './materials.js';
import {landscape} from './land.js';
import {forest} from './forest.js';
import {Walker} from './walk.js';
import {sunrise} from './sunrise.js';
import {controls} from './controls.js';

async function boot(){
  const cfg=await fetch('world.json').then(res=>res.json());
  const canvas=document.querySelector('canvas');
  const renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',alpha:false});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(49,1,.049,410);
  const lib=await library(cfg);
  const solids=[];
  landscape(scene,lib,cfg,solids);
  pilgrimage(scene,lib,solids);
  const updateTrees=forest(scene,lib,cfg,solids);
  const temple=hallEnabled?await buildHall(scene,lib,solids):null;
  chumon(scene,lib,temple?.finishes??finishes(lib),solids);
  const water=streamWater(scene,lib);
  const player=new Walker(cfg,solids), light=sunrise(renderer,scene,camera,cfg);
  const ui=controls({player,light,canvas,renderer,cfg,temple});
  let last=performance.now(),elapsed=0;
  const frame=now=>{
    const dt=Math.min(Math.max(0,(now-last)/1000),.12);last=now;
    if(!document.hidden){
      elapsed+=dt;
      lib.clock.value=elapsed;
      if(ui.walking())player.tick(dt);
      player.apply(camera);
      updateTrees(camera);
      water.visible=Math.abs(camera.position.z-84)<48;
      if(temple)temple.root.visible=player.z<74;
      const moved=temple?.update(player,dt,elapsed);
      if(moved)renderer.shadowMap.needsUpdate=true;
      light.render();ui.update(now);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  window.addEventListener('pagehide',e=>{
    if(e.persisted)return;
    ui.dispose();temple?.dispose();light.dispose();
    water.dispose();
    const assets=new Set([...Object.values(lib.maps),lib.ao]);
    scene.traverse(m=>{if(m.geometry){assets.add(m.material);assets.add(m.geometry);if(m.isInstancedMesh)assets.add(m);}});
    for(const a of assets)a.dispose();
    renderer.dispose();
  });
}
boot().catch(e=>{
  console.error(e);document.querySelector('#loading').textContent='神域を読み込めません。ローカルサーバーでの起動と WebGL 2 の設定をご確認ください。';
});
