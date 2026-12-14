import * as T from '../vendor/three.js';
import {Workshop,sides} from './joinery.js';
import {X,Y,Z,deck,mats} from './daido-plan.js';
import {irimoya} from './irimoya.js';
import {appointments} from './dainichi.js';
import {ceremony} from './goma.js';
import {portico} from './portico.js';

export function finishes(lib){
  const palette={wood:0x563324,red:0x9b3924,wall:0xe2dac5,gold:0xbf9149,tile:0x373940,
    bronze:0x906032,stone:0x8d887f,black:0x281914,straw:0xada274,edge:0x29382f};
  return Object.fromEntries(Object.entries(palette).map(([name,color])=>{
    const m=new T.MeshStandardMaterial({color,vertexColors:true,side:T.DoubleSide,roughness:.8});
    m.name=name;
    if(['wood','red','black','stone'].includes(name)){
      const key=name==='stone'?'stone':'wood';
      m.map=lib.maps[key];m.normalMap=lib.maps[key+'-n'];
      m.normalScale.setScalar(.32);m.userData.grain=true;
      m.color.multiplyScalar(name==='red'?3.7:2.35);
    }
    if(name==='gold'||name==='bronze'){
      m.metalness=.42;m.roughness=.46;
    }
    if(name==='stone'){
      m.onBeforeCompile=shader=>{
        shader.uniforms.moss={value:lib.maps.moss};
        shader.vertexShader='varying vec3 blockPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\nblockPos=position;');
        shader.fragmentShader='uniform sampler2D moss; varying vec3 blockPos;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
          #include <map_fragment>
          vec3 growth=texture2D(moss,blockPos.xz*.43+blockPos.y*.2).rgb;
          float damp=1.-smoothstep(.02,.11+.23*growth.g,blockPos.y);
          diffuseColor.rgb=mix(diffuseColor.rgb,growth,.63*damp);
        `);
      };
    }
    if(['tile','wall','gold','red','straw'].includes(name)){
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=256;
      const ctx=canvas.getContext('2d');
      const pixels=ctx.createImageData(256,256);
      for(let i=0;i<65536;i++){
        const x=i%256,y=Math.floor(i/256);
        const grain=12*Math.sin(x*.41+y*.11)+8*Math.sin(y*.12);
        const tone=name==='straw'?209+grain+23*Math.sin(y*1.57):
          219+grain*.52+15*Math.sin(i*278.21)+9*Math.cos(y*.037+x*.08);
        pixels.data.set([tone,tone,tone,255],i*4);
      }
      ctx.putImageData(pixels,0,0);
      const variation=new T.CanvasTexture(canvas);
      variation.wrapS=variation.wrapT=T.RepeatWrapping;
      if(name==='red')m.roughnessMap=variation;
      else m.map=variation;
      m.bumpMap=variation;m.bumpScale=name==='wall'?.012:.002;
    }
    return [name,m];
  }));
}

function structure(root,m,block){
  const {red,wood,wall,stone,black,gold}=m;
  const b=new Workshop(root,'七間堂');
  for(let k=0;k<3;k++){
    for(let j=0;j<15;j++)for(let i=0;i<12;i++){
      if(i&&i<11&&j&&j<14)continue;
      b.box(stone,(i-5.5)*2.25,.18+k*.36,(j-7)*2.2,2.242,.355,2.196);
    }
  }
  b.box(stone,0,1.08,0,27.1,.12,33.1);
  for(let i=0;i<90;i++)b.box(wood,(i-44.5)*.3,1.17,0,.298,.06,33);
  for(let i=0;i<8;i++){
    const h=(i+1)*.15;
    b.box(stone,0,h/2,19-(i+.5)*.3125,10,h,.3125);
  }
  for(const s of sides){
    block(s*13.5,0,.12,33);
    block(s*9.25,16.5,8.5,.12);
    block(s*5,17.75,.1,2.5);
    block(s*12,0,.28,30);
    block(s*7.2,15,9.6,.32);
  }
  block(0,-16.5,27,.12);
  block(0,-15,24,.32);
  function column(x,z){
    const floor=z< -7&&z> -15&&Math.abs(x)<11?2.1:deck;
    b.cyl(red,x,(floor+9.6)/2,z,.39,9.6-floor);
    b.lathe(stone,x,floor,z,[[.6,0],[.6,.12],[.52,.22],[.47,.31],[.38,.32]]);
    for(const y of [floor+.38,8.55,9.17]){
      b.cyl(black,x,y,z,.42,.22);
      b.cyl(gold,x,y+.085,z,.43,.037);
    }
    for(let k=0;k<3;k++){
      const y=9.48+k*.43,span=1.1+k*.86;
      b.box(red,x,y,z,span,.28,.44);
      b.box(red,x,y,z,.44,.28,span);
      for(const s of sides){
        b.box(wood,x+s*(span-.36)/2,y+.21,z,.39,.18,.46);
        b.box(wood,x,y+.21,z+s*(span-.36)/2,.46,.18,.39);
      }
    }
    block(x,z,.75,.75);
  }
  for(const s of sides){
    b.box(wood,0,10.96,s*15,24.86,.48,.67);
    b.box(wood,12*s,10.96,0,.67,.48,30.72);
    for(let j=-6;j<=6;j++){
      const x=j*1.93;
      b.box(red,x,11.24+.16*(x/12)**6,s*15,.21,.45,.57);
    }
    for(const x of [-12,-8,-4,-2.4,2.4,4,8,12])column(x,s*15);
    for(let z=-10;z<=10;z+=5){
      column(s*12,z);
      column(s*10.35,z);
    }
    for(let j=0;j<6;j++){
      const z=j*5-12.5;
      b.box(wall,s*12,2.15,z,.26,1.9,5);
      b.box(wall,s*12,8.55,z,.26,4.3,5);
      for(let i=-11;i<=11;i++)b.box(wood,s*12,4.75,z+i*.2,.21,3.3,.073);
      for(let i=0;i<=6;i++)b.box(wood,s*12,3.1+i*.55,z,.25,.075,5);
    }
    for(const y of [1.57,3.11,6.4,8.54,9.33,10.77]){
      b.box(red,s*12,y,0,.53,.31,30.4);
      if(y>6.3)b.box(red,0,y,s*15,24.6,.31,.53);
      else b.box(red,s*7.2,y,15,9.6,.31,.53);
    }
    b.box(wall,s*7.2,5.95,15,9.6,9.5,.29);
    b.box(wood,s*10.35,10.66,0,.55,.62,30);
  }
  b.box(wall,0,5.95,-15,24,9.5,.31);
  for(const y of [1.57,3.11,6.4])b.box(red,0,y,-15.23,24,.26,.24);
  for(let j=-9;j<=9;j++)b.box(wood,j*.213,2.29,-15.2,.205,2.16,.13);
  for(let j=-7;j<=7;j++)b.box(wood,j*.26,4.76,-15.23,.063,2.83,.087);
  for(const y of [3.36,4.73,6.12])b.box(red,0,y,-15.24,4.06,.116,.14);
  b.box(wall,0,8.46,15,4.8,4.48,.3);
  b.box(red,0,6.2,15,5.5,.36,.72);
  for(let z=-15;z<=15;z+=5)b.box(wood,0,10.68,z,25,.53,.54);
  b.finish();
}

function entrance(root,m,block){
  const doors=sides.map(s=>{
    const b=new Workshop(root,'板戸',s*1.2,deck,15.26);
    for(let j=0;j<10;j++)b.box(m.wood,(j-4.5)*.24,2.44,0,.239,4.88,.18);
    for(const y of [.28,2.34,4.61]){
      b.box(m.black,0,y,0,2.4,.22,.24);
      for(let i=-3;i<=3;i++)b.cyl(m.gold,i*.31,y,.13,.044,.045,Math.PI/2);
    }
    b.ring(m.gold,-s*.95,1.33,.15,.125,.024);
    return {s,panel:b.finish(),hit:block(s*1.2,15.26,2.4,.2)};
  });
  let open=false,slide=0;
  const near=p=>Math.abs(p.x-X)<3&&Math.abs(p.z-Z-15.26)<3;
  const occupied=p=>Math.abs(p.z-Z-15.26)<.5&&Math.abs(p.x-X)<2.7;
  return {
    prompt:p=>near(p)?(open?'E　引き戸を閉める':'E　引き戸を開ける'):'',
    toggle(p){if(near(p)&&(!open||!occupied(p)))open=!open;},
    update(p,dt){
      if(!open&&slide>0&&occupied(p))open=true;
      const target=open?2.35:0;
      if(slide===target)return false;
      slide+=Math.sign(target-slide)*Math.min(Math.abs(target-slide),dt*2.2);
      for(const {s,panel,hit} of doors){
        panel.position.x=s*(1.2+slide);hit.x=X+panel.position.x;
      }
      return true;
    }
  };
}

function interior(root,m,block){
  const b=new Workshop(root,'外陣と内陣');
  const {wood,red,black,edge,straw,gold}=m;
  for(const {x,z,w,d} of mats()){
    b.box(edge,x,1.217,z,w-.003,.036,d-.004);
    b.box(straw,x,1.234,z,w-.057,.012,d-.009);
  }
  for(let i=0;i<5;i++){
    const h=.18*(i+1);
    b.box(wood,0,deck+h/2,-6.18-i*.36,23.96,h,.36);
    b.box(black,0,deck+h-.035,-6.02-i*.36,23.96,.065,.06);
  }
  b.box(wood,0,1.65,-11.4,23.98,.9,7.2);
  for(let x=-12;x<12;x+=2)for(let z=-15;z<15;z+=2){
    b.box(wood,x+1,10.79,z+1,2,.18,2);
    b.box(black,x,10.57,z+1,.16,.28,2);
    b.box(black,x+1,10.57,z,2,.28,.16);
    b.cyl(gold,x,10.41,z,.118,.07);
    b.ring(black,x+1,10.69,z+1,.44,.045,Math.PI/2);
  }
  for(const s of sides){
    for(const z of [-10,-5,0,5,10]){
      const x=6.8*s;
      b.cyl(black,x,8.59,z,.032,3.8);
      b.lathe(black,x,6.4,z,[[.06,.12],[.59,.22],[.69,.18],[.42,.39],[.18,.49],[.08,.66]],8);
      b.cyl(gold,x,5.79,z,.47,.1);
      b.cyl(m.paper,x,6.2,z,.365,.77);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        b.cyl(black,x+.38*Math.cos(a),6.18,z+.38*Math.sin(a),.026,.8);
      }
      b.lathe(gold,x,5.49,z,[[.018,0],[.12,.09],[.065,.17],[.38,.26]],12);
    }
    for(const z of [3.4,6.8,10.2])for(const x of [2.6,5.4,8.2]){
      b.box(edge,x*s,1.29,z,.69,.1,.64);
      b.box(wood,x*s,1.34,z,.64,.015,.6);
    }
  }
  function altar(z,y,width,depth,height){
    let base=y;
    for(const [size,ratio,mat] of [[1,.12,black],[.97,.04,gold],[.93,.1,red],[.86,.42,wood],[.93,.1,red],[.97,.04,gold],[1,.18,black]]){
      const h=height*ratio;
      b.box(mat,0,base+h/2,z,width*size,h,depth*size);base+=h;
    }
    for(let i=-4;i<=4;i++){
      const x=i*width*.093;
      b.box(gold,x,y+.47*height,z+depth*.432,.04,height*.42,.04);
      b.ring(gold,x,y+.47*height,z+depth*.44,height*.12,.012);
    }
    block(0,z,width,depth);
  }
  altar(-11.4,2.1,6.8,3.9,1.31);
  // Suspended baldachin above the crown, with layered lacquered rails.
  for(let i=0;i<3;i++){
    b.box(i===1?gold:black,0,9.98+i*.12,-11.4,5.1+i*.34,.12,4+i*.34);
  }
  for(const s of sides){
    for(const z of [-13.28,-9.52])b.cyl(gold,s*2.28,10.43,z,.044,.58);
    const x=s*3.59;
    b.cyl(gold,x,9.55,-10,.036,2.2);
    b.cyl(gold,x,8.76,-10,.058,1.12,0,0,Math.PI/2);
    for(const k of [-1,0,1]){
      const h=k===0?4.57:4.13;
      b.strip(k===0?red:black,5,24,(u,v)=>[x+.27*k+.251*(u-.5),8.74-h*v,-10+.06*Math.sin(12*v+u)],1,3);
      b.cyl(gold,x+.27*k,8.74-h,-10,.041,.265,0,0,Math.PI/2);
    }
    if(s===1)for(let i=-5;i<=5;i++){
      b.box(wood,i*2,3.04,-14.79,1.98,1.87,.15);
      b.box(red,i*2,4.02,-14.75,2,.12,.22);
    }
  }
  for(let i=-10;i<=10;i++){
    const x=i*.24;
    b.cyl(gold,x,9.81,-9.38,.018,.26);
    b.lathe(gold,x,9.56,-9.38,[[0,0],[.082,.11],[.024,.18]]);
  }
  altar(-3.65,deck,3.24,2.14,.65);
  b.box(edge,0,1.28,-1.78,.97,.16,.88);
  b.lathe(gold,0,1.85,-3.65,[[.52,0],[.63,.1],[.62,.155],[.5,.155],[.46,.04]]);
  b.cyl(black,0,1.89,-3.65,.47,.08);
  b.finish();
}

export async function buildHall(scene,lib,solids){
  const root=new T.Group(),m=finishes(lib);
  root.position.set(X,Y,Z);scene.add(root);
  function block(x,z,w,d){
    const hit={x:X+x,z:Z+z,hx:w/2,hz:d/2,r:0};
    solids.push(hit);return hit;
  }
  structure(root,m,block);
  irimoya(root,m);
  m.paper=new T.MeshBasicMaterial({color:0xffda94});
  portico(root,m,block);
  interior(root,m,block);
  await appointments(root,m,block);
  const animate=ceremony(root,m);
  const door=entrance(root,m,block);
  root.traverse(o=>o.layers.enable(1));
  return {root,finishes:m,door,update(p,dt,t){
    animate(p,t);
    return door.update(p,dt);
  },dispose(){
    const textures=new Set();
    root.traverse(o=>{
      if(o.material?.map)textures.add(o.material.map);
      if(o.material?.bumpMap)textures.add(o.material.bumpMap);
    });
    for(const map of textures)if(!Object.values(lib.maps).includes(map))map.dispose();
  }};
}
