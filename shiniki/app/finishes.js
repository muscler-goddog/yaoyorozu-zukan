import * as T from '../vendor/three.js';
import {tau,rng} from './space.js';
import {X,Y,Z} from './plan.js';

function tile(draw,w=512,h=w){
  const sheet=document.createElement('canvas');
  sheet.width=w;sheet.height=h;
  draw(sheet.getContext('2d'),rng(8349));
  const t=new T.CanvasTexture(sheet);
  t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
  return t;
}
function crest(c,variant){
  c.translate(256,256);
  function circle(r,fill,width=4){
    c.beginPath();c.arc(0,0,r,0,tau);
    if(fill){c.fillStyle=fill;c.fill();}
    else{c.lineWidth=width;c.stroke();}
  }
  const gold=c.createLinearGradient(-180,-180,170,240);
  for(const [k,color] of [[0,'#966028'],[.22,'#fff4b9'],[.46,'#e9b65e'],[.69,'#fff0a6'],[1,'#ad701e']])gold.addColorStop(k,color);
  c.strokeStyle=gold;
  if(variant){
    c.fillStyle=['','#371e19','#163030','#482322','#2d2626'][variant];
    c.fillRect(-256,-256,512,512);
    c.lineWidth=6;c.strokeRect(-238,-238,476,476);c.lineWidth=2;c.strokeRect(-228,-228,456,456);
    for(let k=0;k<4;k++){
      c.rotate(tau/4);
      c.beginPath();c.moveTo(0,-218);c.bezierCurveTo(132,-167,174,-94,196,-156);c.bezierCurveTo(224,-212,114,-217,146,-166);c.stroke();
      for(let j=0;j<5;j++){
        c.save();c.translate(169,-175);c.rotate(tau*j/5);c.fillStyle=gold;
        c.beginPath();c.ellipse(0,-24,11,23,0,0,tau);c.fill();c.restore();
      }
    }
    c.scale(.78,.78);
  }
  circle(242,'#231919');circle(231,null,13);circle(212);
  for(let j=0;j<8;j++){
    c.rotate(tau/8);
    c.fillStyle=gold;c.beginPath();c.moveTo(0,-62);c.bezierCurveTo(-75,-110,-25,-177,0,-197);
    c.bezierCurveTo(24,-177,75,-110,0,-62);c.fill();
    c.fillStyle=variant?['','#a43921','#366558','#c6784c','#6e3627'][variant]:'#422618';
    c.beginPath();c.moveTo(0,-71);c.quadraticCurveTo(-27,-138,0,-164);c.quadraticCurveTo(28,-128,0,-71);c.fill();
    c.beginPath();c.moveTo(-1,-82);c.lineTo(0,-147);c.stroke();
    c.save();c.rotate(tau/16);c.translate(0,-162);circle(12,gold);c.restore();
  }
  circle(52,null,6);circle(39,gold);
}
// Ambient occlusion beneath the roof and warm light reflected from wood. Analytic
// falloffs are fixed in the building, including when viewed from the outside.
function shade(mat,gloss){
  const kind=({shu:1,beni:1,lime:2,copper:3,gilt:4,ishi:5,hinoki:6,sugi:6})[mat.name]||0;
  mat.customProgramCacheKey=()=>'shrine'+gloss;

  mat.onBeforeCompile=s=>{
    s.uniforms.finishID={value:kind};
    s.vertexShader='varying vec3 localHall;\n'+s.vertexShader.replace('#include <project_vertex>',`
      localHall=(modelMatrix*vec4(transformed,1.)).xyz-vec3(${X},${Y}.0,${Z}.0);
      #include <project_vertex>`);
    s.fragmentShader='uniform float finishID; varying vec3 localHall;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 h=localHall;
      float side=abs(h.x);
      float back=smoothstep(4.,14.,-h.z);
      float inside=(1.-smoothstep(3.7,5.7,h.z))*(1.-smoothstep(20.,21.6,-h.z))
         *(1.-smoothstep(0.,1.3,side-mix(7.8,3.5,smoothstep(4.,6.,-h.z))))*(1.-smoothstep(5.4,7.3,h.y-1.4*back));
      float altar=1./(1.+.82*dot(h-vec3(0.,4.7,-18.6),h-vec3(0.,4.7,-18.6)));
      float lamps=1./(1.+2.5*dot(vec2(side-2.05,h.y-3.3),vec2(side-2.05,h.y-3.3))+pow(abs(mod(h.z+.45,2.9)-1.45),2.));
      vec3 L=vec3(1.,.692,.36);
      float floorH=1.2+.96*smoothstep(10.4,12.46,-h.z);
      float dh=h.y-floorH;
      float window=1.-smoothstep(.1,.75,abs(h.z)-4.25);
      float outerWall=mix(3.,5.,smoothstep(12.7,13.1,-h.z));
      float thickness=mix(9.,outerWall,smoothstep(4.9,5.1,-h.z));
      float roomEdge=abs(thickness-side);
      float endWall=min(abs(h.z+5.),abs(h.z-5.));
      float corner=min(min(roomEdge,endWall),abs(h.z+13.));
      float base=1.-smoothstep(0.,.38,abs(dh));
      vec3 worldN=inverseTransformDirection(normal,viewMatrix);
      vec3 key=vec3(-.78,5.12,-17.80)-h;
      float shine=max(.0,dot(normalize(key),worldN))/(.84+dot(key,key));
      float woodPath=(1.-smoothstep(.45,1.78,side))*base*smoothstep(3.,5.,abs(h.z));
      float weather=smoothstep(.88,1.53,roomEdge)*(1.-inside)*smoothstep(.1,1.21,dh);
      float underRoof=1.-smoothstep(0.,.82,abs(dh-4.44));
      float facing=dot(worldN,normalize(vec3(1.,.5,.58)))*.5+.5;
      float wet=(1.-smoothstep(.06,.57,abs(dh)))*(.95-.58*facing);
      float stripe=sin((h.x+h.z)*36.+sin(h.y*1.7))*.5+.5;
      float rough=fract(sin(dot(floor(h*45.),vec3(15.,47.,11.)))*1098.);
      float shelter=1.-smoothstep(.3,1.6,roomEdge);
      float exposure=(1.-inside)*(.25+.75*facing)*(1.-.57*shelter);
      if(finishID==1.){
        outgoingLight=mix(outgoingLight,outgoingLight.bgr*.4+vec3(.12,.07,.025),.18*exposure);
        outgoingLight*=1.-wet*.46-.086*stripe*exposure-.15*inside;
        outgoingLight+=vec3(.055,.026,.009)*smoothstep(.97,1.,rough)*stripe*exposure;
      }else if(finishID==2.){
        outgoingLight*=1.-.16*exposure*stripe-.19*underRoof-.25*wet;
      }else if(finishID==3.){
        outgoingLight*=mix(vec3(.7,.85,.86),vec3(1.16,1.2,1.11),.55+.28*sin(h.x*2.+sin(h.z))+.17*stripe);
      }else if(finishID==4.)outgoingLight*=.82+.19*facing+.11*rough;
      else if(finishID==5.)outgoingLight*=mix(vec3(.42,.51,.31),vec3(1.),smoothstep(.01,.25,h.y+.08*rough));
      else if(finishID==6.)outgoingLight*=1.+woodPath*.17-.21*wet-.14*exposure;
      outgoingLight*=1.-inside*(.12+.21*underRoof);

      outgoingLight+=diffuseColor.rgb*vec3(1.,.77,.55)*shine*5.2;
      float overhang=(1.-smoothstep(4.35,5.32,dh))*(1.-smoothstep(1.,2.,roomEdge));
      float occ=(1.-.55*base*(1.-smoothstep(.04,1.,corner)))
        *(1.-.43*underRoof*(1.-smoothstep(0.,1.7,corner)))*(1.-.51*(1.-smoothstep(-.2,.14,dh)));
      float floorShadow=1.-.45*smoothstep(0.,1.,base)*(1.-smoothstep(.1,.83,abs(side-5.4)))*(1.-smoothstep(.2,1.,abs(abs(h.z)-1.667)))*window;
      outgoingLight*=mix(vec3(.97),mix(vec3(.52,.46,.45),vec3(.16,.145,.132),back),inside);
      outgoingLight*=occ*floorShadow*(1.-.21*underRoof)*(1.-.12*overhang);
      // Project the divisions of the east lattice onto the tatami and boards.
      float ray=9.-h.x;
      float sill=dh+.395*ray;
      float crossZ=h.z+.37*ray;
      vec2 bars=vec2((crossZ+5.)*6.6,sill*2.16);
      vec2 shadow=smoothstep(vec2(.065),vec2(.24),abs(fract(bars+.5)-.5));
      float sunPatch=smoothstep(.81,1.11,sill)*(1.-smoothstep(3.06,3.55,sill))*
        (1.-smoothstep(4.24,4.91,abs(crossZ)))*smoothstep(.0,.42,abs(mod(crossZ+5.,3.333)-1.666)+.0);
      sunPatch*=1.-smoothstep(8.,9.,side);
      outgoingLight+=L*diffuseColor.rgb*sunPatch*(.12+.71*shadow.x*shadow.y)*(1.-smoothstep(.03,.16,abs(dh)))*window;
      outgoingLight+=diffuseColor.rgb*(vec3(1.,.61,.28)*(altar*1.31+.68*lamps*inside)+vec3(.029,.014,.008));
      ${gloss?`
      vec3 reflection=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      float band=pow(max(0.,1.-abs(reflection.y-.1)*.84),9.);
      outgoingLight+=${gloss===2?'vec3(.66,.416,.163)*(.072+.36*band+altar*.18+.69*shine)*(.77+.26*worldN.y+.23*worldN.x+.06*sin(h.y*8.+h.x*6.))':'vec3(.23,.22,.202)*(.012+.113*band+.148*pow(1.-max(0.,dot(normal,normalize(vViewPosition))),4.))'};`:''}
      #include <opaque_fragment>`);
  };
}
export function finishes({maps}){
  const out={};
  function material(name,color,map=null,grain=false,roughness=.78,gloss=0,normal=null,scale=.23){
    const m=new T.MeshStandardMaterial({map,color,roughness,metalness:gloss===2?.52:.015,
      vertexColors:true,normalMap:normal,normalScale:new T.Vector2(scale,scale),side:T.DoubleSide});
    m.name=name;m.userData.grain=grain;shade(m,gloss);
    m.name=name;out[name]=m;return m;
  }
  const wood=(name,tint,base,opacity,gloss=0)=>material(name,tint,tile(c=>{
    c.drawImage(maps.wood.image,0,0,512,512);
    c.fillStyle=base;c.globalAlpha=opacity;c.fillRect(0,0,512,512);
  }),true,gloss?.36:.68,gloss,maps['wood-n'],gloss?.085:.22);
  wood('shu',0xeedec9,'#c63418',.69);
  wood('beni',0xf8d3c4,'#b62011',.76);
  wood('hinoki',0xffedda,'#d89353',.44);
  wood('sugi',0xefbd8c,'#af5d2b',.41);
  wood('urushi',0xe3e1da,'#0c090b',.956,1);
  wood('raden',0xa6ccbf,'#07332e',.89,1);
  material('lime',0xf0e4cd,null,false,.96,0,maps['stone-n'],.11);
  material('ishi',0xe4dfce,maps.rock,true,.91,0,maps['rock-n'],.7);
  material('koke',0x908847,maps.moss,true);
  material('gilt',0xc8aa77,tile((c,r)=>{
    c.fillStyle='#efc878';c.fillRect(0,0,512,512);
    for(let i=0;i<1600;i++){
      c.fillStyle=r()<.5?'#5e24082a':'#ffeebb64';c.fillRect(r(0,512),r(0,512),r(.5,1.34),r(1,25));
    }
  }),false,.31,2,maps['wood-n'],.06);
  material('copper',0x9ec7bf,tile((c,r)=>{
    c.fillStyle='#365351';c.fillRect(0,0,512,512);
    c.globalAlpha=.28;c.drawImage(maps.rock.image,0,0,512,512);
    for(let y=0;y<512;y+=32)for(let x=-64;x<512;x+=128){
      const a=x+((y/32)%2?64:0);
      c.fillStyle=r()<.5?'#21160f22':'#b0c4a31c';c.fillRect(a,y,128,32);
      c.fillStyle='#030808a3';c.fillRect(a,y,128,2);c.fillRect(a,y,1.8,32);
      c.fillStyle='#e1ffec97';c.fillRect(a,y+2,128,1);
    }
  }),false,.57,0,maps['rock-n'],.11);
  material('seam',0x274140,null,false,.5);
  material('igusa',0xe3eddf,tile((c,r)=>{
    c.fillStyle='#838672';c.fillRect(0,0,1024,1024);
    for(let j=0;j<1024;j+=4)for(let i=0;i<1024;i+=14){
      c.fillStyle=r()<.5?'#c3c59e':'#babb9c';c.fillRect(i+j%8*.4,j,13.7,3.45);
      c.fillStyle='#ffffff50';c.fillRect(i+2,j,12,.86);
    }
  },1024,1024));
  material('hem',0x24342b);
  material('leaf',0x804d26);
  material('silk',0x42354f,null,false,.92,0,maps['wood-n'],.035);
  material('paper',0xfffaec,null,false,.99,0,maps['stone-n'],.08);
  material('flax',0xd3b675);
  material('green',0x36592c);
  material('yellow',0xe5a327);
  material('blue',0x2d506d);
  material('straw',0xe6bc72,maps.wood);
  material('mon',0xfff7ce,tile(c=>crest(c,0)),false,.43);
  for(let k=1;k<=4;k++)material('tenjo'+k,0xffefcf,tile(c=>crest(c,k)));
  const light=out.akari=new T.MeshBasicMaterial({map:tile(c=>{
    const g=c.createLinearGradient(0,0,0,256);
    g.addColorStop(0,'#8e410f');g.addColorStop(.51,'#fff2c6');g.addColorStop(1,'#a04b12');c.fillStyle=g;c.fillRect(0,0,256,256);
    c.fillStyle='#50280238';for(let j=0;j<256;j+=6)c.fillRect(0,j,256,1);
  },256),color:new T.Color(3.8,1.27,.43),side:T.DoubleSide});
  light.name='akari';
  out.aura=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 coord;
    void main(){coord=position.xy;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
      p.xy+=coord;p.z+=.29;gl_Position=projectionMatrix*p;}`,
    fragmentShader:`varying vec2 coord;
    void main(){float d=length(coord*vec2(1.,.86));
      gl_FragColor=vec4(1.,.39,.097,.32*pow(max(0.,1.-d),3.7));}`
  });
  return out;
}
