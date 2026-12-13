import {entry,locationName} from '../app/entrance.js';
import {ceremony} from '../app/ceremony.js';
import {strict as assert} from 'node:assert';
import {readFileSync} from 'node:fs';
import * as T from '../vendor/three.js';
import {landscape} from '../app/land.js';
import {forest} from '../app/forest.js';
import {hall} from '../app/halls.js';
import {furniture,doors} from '../app/ritual.js';
import {sanctum} from '../app/sanctum.js';
import {halls,X,Y,Z,deck,dais} from '../app/plan.js';
import {Walker} from '../app/walk.js';

const cfg=JSON.parse(readFileSync(new URL('../world.json',import.meta.url)));
const s=[],scene=new T.Scene(),m=new Proxy({},{
  get:(obj,key)=>obj[key]??=new T.MeshStandardMaterial({name:key})
});
const lib={mats:m,gate:new T.Group(),lamp:new T.Group(),imprint(){}};
landscape(scene,lib,cfg,s);forest(scene,lib,cfg,s);
for(const a of halls)hall(scene,m,a,s);
furniture(scene,m,lib,s);
const door=entry(scene,m,s,doors(scene,m,s,cfg));
ceremony(scene,m,s);
for(const [x,z,title] of [[0,10,'朝霧の参道'],[0,0,'鳥居'],[X,-38,'境内'],[X,-47,'拝殿'],[X,-54,'幣殿'],[X,-63,'本殿']]){
  assert.equal(locationName({x,z}),title);
}
const mirror=sanctum(scene,m,s);
const p=new Walker(cfg,s),dt=1/60;
function go(x,z,height,run=false){
  const dest=[x+X,z+Z];
  if(run)p.keys.add('ShiftLeft');
  for(let i=0;i<750;i++){
    if(Math.hypot(p.x-dest[0],p.z-dest[1])<.084)break;
    p.yaw=Math.atan2(p.x-dest[0],p.z-dest[1]);
    p.keys.add('KeyW');
    const before=p.y;
    p.tick(dt);door.update(p,dt);
    assert(Math.abs(p.y-before)<.113,'discontinuous floor');
  }
  p.stop();
  assert(Math.hypot(p.x-dest[0],p.z-dest[1])<.084,
    'blocked at '+[p.x-X,p.z-Z]+' en route to '+[x,z]);
  if(height!=null)assert(Math.abs(p.y-Y-height)<.06,'unexpected height');
}
for(const t of [-1,1]){
  p.place(X,Z+11.5);
  go(t*1.24,9);go(t*1.24,5.63,deck);
  p.keys.add('KeyW');p.tick(.48);p.stop();
  assert(p.z-Z>4.9);assert.match(door.prompt(p),/拝殿の戸を開く/);
  door.toggle(p);door.update(p,1);
  go(t*1.24,4.21,deck);go(0,1,deck);
  go(0,2.14,deck);door.toggle(p);door.update(p,1);
  assert.match(door.prompt(p),/拝殿の戸を開く/);
  door.toggle(p);door.update(p,1);go(0,-9.78,deck);go(0,-12.47,dais);
  p.keys.add('KeyW');p.tick(1);p.stop();assert(p.z-Z> -12.7);
  cfg.hondenAccess=false;door.toggle(p);door.update(p,1);
  assert.equal(scene.getObjectByName('Mitobira_L').rotation.y,0);
  cfg.hondenAccess=true;assert.match(door.prompt(p),/開く/);
  door.toggle(p);door.update(p,1);
  assert.equal(scene.getObjectByName('Mitobira_L').rotation.y,Math.PI/2);
  go(0,-15.91,dais);
  door.toggle(p);door.update(p,1);assert.match(door.prompt(p),/開く/);
  door.toggle(p);door.update(p,1);
  go(0,-11.62);door.toggle(p);door.update(p,1);
  go(0,-6.6,deck,true);go(0,3.42,deck,true);
  go(t*1.244,4.28,deck);go(t*1.244,5.182,deck);
  go(t*2.65,5.59,deck);go(t*9.75,5.73,deck);go(t*9.75,-5.71,deck,true);
  go(t*9.75,5.73,deck,true);go(t*1.25,5.36,deck);go(t*1.25,9.55);
  door.toggle({x:X,z:Z+6});door.update(p,1);
  go(t*12,10.12,null,true);go(t*12,-24,null,true);go(0,-25);
  console.log(t<0?'左':'右','昇降・開閉・本殿往復・縁側・背面 OK');
}
let count=0;
scene.traverse(o=>{
  if(o.userData.axis){
    count++;assert(o.userData.range.length===2);
    assert.equal(scene.getObjectByName(o.name),o);
  }
});
assert.equal(mirror.parent.name,'Shinkyo');
assert.equal(mirror.name,'Shinkyo_Surface');
assert(count>=30);
console.log('独立軸',count,'衝突形状',s.length);
