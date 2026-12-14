import assert from 'node:assert/strict';
import {X,Y,Z,deck,hallPlan as p,tatamiPlan as t,mats,floorHeight,hallClearing,placeName} from '../app/daido-plan.js';
const tiles=mats();
assert.equal(tiles.length,108);
const eps=1e-7;
for(const a of tiles){
  assert.equal(a.w,.955);assert.equal(a.d,1.91);
  assert(Math.abs(a.x)-a.w/2>=t.aisle/2-eps,'central aisle clear');
  assert(Math.abs(a.x)+a.w/2<p.width/2,'side border clear');
  assert(a.z-a.d/2>=t.front-t.rows*t.long-eps);
  assert(a.z+a.d/2<=p.front,'front wall clear');
  assert(a.z-a.d/2>-1.30,'goma area clear');
  assert(Math.abs(floorHeight(X+a.x,Z+a.z)-(Y+deck+t.thickness))<eps);
}
for(let i=0;i<tiles.length;i++)for(let j=i+1;j<tiles.length;j++){
  const a=tiles[i],b=tiles[j];
  assert(!(Math.abs(a.x-b.x)<(a.w+b.w)/2-eps&&Math.abs(a.z-b.z)<(a.d+b.d)/2-eps),'tatami overlap');
}
assert.equal(floorHeight(X,Z+p.stairFront),Y);
assert(Math.abs(floorHeight(X,Z+(p.stairBack+p.stairFront)/2)-(Y+deck/2))<eps);
assert.equal(floorHeight(X,Z+p.stairBack),Y+deck);
assert.equal(floorHeight(X,Z),Y+deck);
assert.equal(floorHeight(X+20,Z),undefined);
assert.equal(floorHeight(X,Z+20),undefined);
assert(hallClearing(X+14,Z-17));assert(hallClearing(X-14,Z+17));
assert(!hallClearing(0,0));
assert.equal(placeName({x:0,z:150}),'大鳥居');assert.equal(placeName({x:X,z:Z}),'大本堂');
assert.equal(placeName({x:X,z:Z+19}),'境内');
assert.equal(p.ceiling-deck,9.5);
console.log('大本堂：畳108枚・重複なし・通路・護摩壇離隔・階段床高・場所表示 OK');
