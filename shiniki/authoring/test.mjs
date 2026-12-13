import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import {Walker} from '../app/walk.js';
import {center,grade,walkingHeight} from '../app/space.js';
const cfg=JSON.parse(readFileSync(new URL('../world.json',import.meta.url)));
export function check(config,solids){
  const p=new Walker(config,solids);
  const dt=1/60;
  function aim(x,z){
    p.yaw=Math.atan2(p.x-x,p.z-z);
    p.keys.add('KeyW');
    p.tick(dt);
  }
  p.place(0,config.path.from);
  let elapsed=0,top=0,air=0;
  while(p.z>config.path.to&&elapsed<48){
    if(elapsed>=10&&elapsed<10+dt)p.queued=true;
    aim(center(p.z-.6),p.z-.6);
    top=Math.max(top,p.y-walkingHeight(p.x,p.z,cfg.path));
    if(!p.grounded)air+=dt;
    elapsed+=dt;
  }
  assert.ok(p.z<=config.path.to);
  assert.ok(elapsed>35&&elapsed<38);
  assert.ok(air>.54&&air<.8&&top>.42&&top<.62&&p.grounded);
  p.place(-cfg.torii.span/2,2.5);p.keys.add('KeyW');p.tick(3);assert.ok(p.z>=.99&&p.z<=1.02);
  const column=p.z;
  p.place(3.32,6.6);p.keys.add('KeyW');p.tick(2);assert.ok(p.z>4.93&&p.z<5.01);
  const lamp=p.z;
  p.place(0,0);p.keys.add('KeyD');p.tick(4);assert.ok(p.x<1.8&&p.x>1.68);
  p.y=-31;p.tick(dt);assert.equal(p.z,cfg.spawn[1]);
  p.place(0,17);p.keys.add('KeyS');p.tick(2);assert.equal(p.z,18);
  return {elapsed,air,top,column,lamp,grade:grade(-38)-grade(12)};
}

// Construct the same collider set without a GL context. Hardware, image decoding
// and the decorative GLB surfaces are irrelevant for movement assertions.
import * as T from '../vendor/three.js';
import {landscape} from '../app/land.js';
import {forest} from '../app/forest.js';
const scene=new T.Scene(),solids=[];
const mats=Object.fromEntries(['ground','paving','rock','bark','grass','fern','needles'].map(n=>[n,new T.MeshBasicMaterial()]));
const lib={mats,gate:new T.Group(),lamp:new T.Group(),imprint(){}};
landscape(scene,lib,cfg,solids);
const firstTree=solids.length;
forest(scene,lib,cfg,solids);
console.log('経路確認',solids.length,check(cfg,solids));
const player=new Walker(cfg,solids);
for(const [x,direction] of [[-7,'KeyA'],[7,'KeyD']]){
  player.place(0,1.6);
  player.keys.add(direction);
  player.tick(5.1);
  console.log('林内',x,player.x,player.z);
  assert(Math.abs(player.x)>5.5);
  assert(player.grounded);
}
let contacts=0,trees=0;
for(const [index,o] of solids.entries()){
  if(o.box||Math.abs(o.x)>19||o.z< -40||o.z>13)continue;
  const z=o.z+o.r+.79;
  if(solids.some(s=>s!==o&&Math.hypot(o.x-s.x,z-s.z)<s.r+(s.box||0)+.37))continue;
  player.place(o.x,z);
  player.keys.add('KeyW');
  for(let i=0;i<60;i++){
    player.tick(1/60);
    assert(Math.hypot(player.x-o.x,player.z-o.z)>=o.r+.26);
  }
  contacts++;
  if(index>=firstTree)trees++;
}
assert(contacts>50&&trees>20);
console.log('個別衝突確認',contacts,'うち樹木',trees);
