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
  while(p.z>config.path.to&&elapsed<82){
    if(elapsed>=2&&elapsed<2+dt)p.queued=true;
    aim(center(p.z-.6),p.z-.6);
    top=Math.max(top,p.y-walkingHeight(p.x,p.z,cfg.path));
    if(!p.grounded)air+=dt;
    elapsed+=dt;
  }
  assert.ok(p.z<=config.path.to);
  assert.ok(elapsed>57&&elapsed<66);
  assert.ok(air>.54&&air<.8&&top>.42&&top<.62&&p.grounded);
  p.place(-cfg.torii.span/2,152.5);p.keys.add('KeyW');p.tick(3);assert.ok(p.z>=150.99&&p.z<=151.02);
  const column=p.z;
  p.place(3.32,156.6);p.keys.add('KeyW');p.tick(2);assert.ok(p.z>154.67&&p.z<154.74);
  const lamp=p.z;
  p.place(0,150);p.keys.add('KeyD');p.tick(4);assert.ok(p.x<1.8&&p.x>1.68);
  p.y=-31;p.tick(dt);assert.equal(p.z,cfg.spawn[1]);
  p.place(0,163);p.keys.add('KeyS');p.tick(2);assert.equal(p.z,164);
  return {elapsed,air,top,column,lamp,grade:grade(-38)-grade(163)};
}

// Construct the same collider set without a GL context. Hardware, image decoding
// and the decorative GLB surfaces are irrelevant for movement assertions.
import * as T from '../vendor/three.js';
import {landscape} from '../app/land.js';
import {pilgrimage} from '../app/pilgrimage.js';
import {chumon} from '../app/chumon.js';
import {forest} from '../app/forest.js';
const scene=new T.Scene(),solids=[];
const mats=Object.fromEntries(['ground','paving','rock','bark','grass','fern','needles','monument','red','wall','tile','gold','bronze','black','edge','wood','stone'].map(n=>[n,new T.MeshBasicMaterial()]));
const lib={maps:{wood:null,rock:null,'rock-n':null,moss:null},mats,gate:new T.Group(),lamp:new T.Group(),imprint(){}};
landscape(scene,lib,cfg,solids);
pilgrimage(scene,lib,solids);
chumon(scene,lib,mats,solids);
const firstTree=solids.length;
forest(scene,lib,cfg,solids);
console.log('経路確認',solids.length,check(cfg,solids));
const player=new Walker(cfg,solids);
assert(!scene.getObjectByName('手水舎'));
assert(scene.getObjectByName('中門・霞の楼'));
for(const dx of [-1.6,0,1.6]){
  player.place(center(-14)+dx,-10);
  player.keys.add('KeyW');player.tick(2.5);
  assert(player.z< -18,'open middle bay');
}
player.place(center(-14)+4,-10);
player.keys.add('KeyW');player.tick(2);
assert(player.z> -12,'side screen blocks movement');
let contacts=0,trees=0;
for(const [index,o] of solids.entries()){
  if(o.box||o.hx||Math.abs(o.x)>19||o.z< -40||o.z>159)continue;
  const z=o.z+o.r+.79;
  if(solids.some(s=>s!==o&&Math.hypot(o.x-s.x,z-s.z)<s.r+(s.hx||s.box||0)+.37))continue;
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
// The inactive hall must leave no raised floor or invisible stairs.
assert(grade(-38)-grade(163)<1.6);
for(let z=-74;z<=-39;z+=.25)assert(Math.abs(walkingHeight(-2.56,z,cfg.path)-.245)<.04);
for(let x=-21;x<=19;x+=.25)assert(Math.abs(walkingHeight(x,-14,cfg.path)-.085)<.09);
