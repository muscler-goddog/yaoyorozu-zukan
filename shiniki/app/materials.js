import {flickering} from './flicker.js';
import * as T from '../vendor/three.js';
import {clamp,smooth} from './space.js';
export async function library(config){
  const loader=new T.TextureLoader(), glb=new T.GLTFLoader();
  const maps={},clock={value:0};
  const packed=['wood','cedar','stone','rock','moss','soil'].flatMap(k=>[k,k+'-n',k+'-r']);
  const [gate,lamp]=await Promise.all([
    glb.loadAsync(config.torii.model),glb.loadAsync(config.lanterns.model),
    ...[...packed,'humus','fern','grass','needles'].map(async key=>{
      const m=await loader.loadAsync('assets/'+key+'.webp');
      if(!key.includes('-'))m.colorSpace=T.SRGBColorSpace;
      m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=(key==="stone"||key==="wood")?2:1;
      maps[key]=m;
    })
  ]);
  // Contact shading is evaluated once, in world coordinates, independent of view.
  const n=2048, data=new Uint8Array(n*n).fill(255),ao=new T.DataTexture(data,n,n,T.RedFormat);
  ao.minFilter=ao.magFilter=T.LinearFilter;ao.needsUpdate=true;
  function imprint(x,z,r,strength=.67){
    const a=(x+136)*n/272,b=(z+100)*n/272,d=r*n/272;
    for(let j=Math.max(0,Math.floor(b-d));j<Math.min(b+d,n);j++)for(let i=Math.max(0,Math.floor(a-d));i<Math.min(a+d,n);i++){
      data[j*n+i]*=1-strength*(1-smooth(.12,1,Math.hypot(i-a,j-b)/d));
    }
  }
  function paint(kind,map,params={},normal=.78){
    const cheap=kind==='needles'||kind==='grass'||kind==='fern';
    const mat=cheap?new T.MeshBasicMaterial({map:maps[map],side:T.DoubleSide,alphaTest:params.alphaTest,vertexColors:true}):new T.MeshStandardMaterial({map:maps[map]||null,normalMap:maps[map+'-n']||null,normalScale:new T.Vector2(normal,normal),roughnessMap:maps[map+'-r']||null,roughness:.96,vertexColors:true,...params});
    const wind=['needles','grass','fern'].includes(kind);
    mat.customProgramCacheKey=()=>kind;
    mat.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{seconds:clock,mossTex:{value:maps.moss},aoTex:{value:ao},humusTex:{value:maps.humus}});
      shader.vertexShader='uniform float seconds; varying vec3 vPos;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        vec4 world=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          world=instanceMatrix*world;
        #endif
        vPos=(modelMatrix*world).xyz;
        ${wind?`float phase=dot(vPos.xz,vec2(.66,.38));
        float w=sin(phase+seconds*1.18)+.48*sin(seconds*2.2+phase*1.78+vPos.y);
        transformed.x+=w*${kind==='needles'?'.095 * clamp(position.y*.11,0.,1.)':'.044*max(position.y,0.)'};
        transformed.z+=.018*sin(seconds*1.37+vPos.x)*min(1.,max(position.y,0.));`:''}
        #include <project_vertex>`);
      const common=`
        varying vec3 vPos;
        uniform sampler2D mossTex,aoTex,humusTex;
      `;
      const layers={
        ground:`vec3 litter=texture2D(humusTex,vPos.xz*.38).rgb;
          float mask=smoothstep(.005,.15,texture2D(mossTex,vPos.xz*.119).g+.08*sin(vPos.x*1.32)*sin(vPos.z*1.75));
          float bank=smoothstep(.08,.9,vColor.g-vColor.b);
          diffuseColor.rgb=mix(diffuseColor.rgb*.86,litter*.87,mask*.79);
          diffuseColor.rgb=mix(diffuseColor.rgb,moss*vec3(.68,.87,.72),bank*(.44+.52*mask));
          diffuseColor.rgb*=ambientOcclusion;`,
        paving:`float margin=smoothstep(.01,.6,vColor.g-vColor.b);
          diffuseColor.rgb*=vec3(.84,.88,.89)*ambientOcclusion;
          diffuseColor.rgb=mix(diffuseColor.rgb,moss*.8,smoothstep(.048,.139,moss.g+margin*.078)*(.13+.85*margin));`,
        tree:`float base=smoothstep(.0,.52,vColor.g-vColor.r);
          diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.35,1.4,1.52),moss*.64,smoothstep(.068,.22,moss.g+base*.125)*.94);`,
        monument:`float facing=inverseTransformDirection(normal,viewMatrix).y;
          float cover=smoothstep(.062,.24,moss.g+.058*facing+.034*sin(vPos.y*2.+vPos.z));
          diffuseColor.rgb=mix(diffuseColor.rgb*1.22,moss*.83,cover*.79);`,
        rock:`float facing=inverseTransformDirection(normal,viewMatrix).y;
          diffuseColor.rgb=mix(diffuseColor.rgb*.53,moss*.91,smoothstep(.04,.18,moss.g+facing*.074));`,
        wood:`float age=texture2D(mossTex,vPos.xy*.6+vPos.zz*.44).g;
          float dirt=smoothstep(.028,.154,age);
          diffuseColor.rgb*=mix(vec3(1.32,1.04,.91),vec3(.64,.72,.78),dirt);
          diffuseColor.rgb*=.72+.28*smoothstep(.98,1.67,vPos.y);`,
        lamp:`float facing=inverseTransformDirection(normal,viewMatrix).y;
          float patina=moss.g+.074*facing+.055*float(vPos.y<.55);
          diffuseColor.rgb=mix(diffuseColor.rgb,moss*vec3(.69,.84,.56),smoothstep(.091,.215,patina)*.91);`
      };
      const code=layers[kind]||'';
      if(wind)shader.fragmentShader="varying vec3 vPos;\n"+shader.fragmentShader;
      if(code)shader.fragmentShader=common+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        vec3 moss=texture2D(mossTex,(vPos.xz+vPos.y*vec2(.44,.84))*.8).rgb;
        float ambientOcclusion=texture2D(aoTex,(vPos.xz+vec2(136.,100.))/272.).r;`+
        code.replaceAll('inverseTransformDirection(normal,viewMatrix)','inverseTransformDirection(normalize(vNormal),viewMatrix)'));
      if(wind)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        // Approximate transmission through the thin needle and fern cards.
        float sunlit=.58+.24*sin(vPos.z*1.7+vPos.x*2.)+.18*cos(vPos.x*1.31-vPos.z*1.5);
        outgoingLight=diffuseColor.rgb*mix(vec3(.56,.68,.58),vec3(1.53,1.31,.78),sunlit)*(${kind==='needles'?'.49':kind==='grass'?'1.65':'1.03'});
        #include <opaque_fragment>`);
    };
    return mat;
  }
  const mats={ground:paint('ground','soil'),paving:paint('paving','stone',{},.73),rock:paint('rock','rock'),
    monument:paint('monument','stone',{},.71),bark:paint('tree','cedar',{},1.1)};
  for(const k of ['needles','grass','fern'])mats[k]=paint(k,k,{side:T.DoubleSide,alphaTest:k==='needles'?.36:.34,roughness:1});
  for(const root of [gate.scene,lamp.scene])root.traverse(node=>{
    if(!node.isMesh)return;
    const original=node.material,key=original.name,opts={vertexColors:false};
    let m;
    if(['sugi','nuki','sumi'].includes(key)){
      m=paint('wood','wood',{...opts,color:key==='sumi'?0x615451:key==='sugi'?0xff6335:0xff6934},.71);m.emissive.copy(m.color).multiplyScalar(key==="sumi"?.006:.045);
    }else if(['ishi','sao','koke'].includes(key)){
      m=paint('lamp','rock',{...opts,color:key==='koke'?0xd2d2bc:0xe4dfd9},.67);
    }else if(key==='akari'){
      m=new T.MeshBasicMaterial({color:new T.Color(2.7,.70,.158)});
      flickering(m,clock);
    }else{
      m=original;m.side=T.FrontSide;
      if(key==='gilt'||key==='kin'){m.metalness=.38;m.emissive.copy(m.color).multiplyScalar(.34);}
      if(key==='washi'){m.side=T.DoubleSide;m.emissive.setRGB(.31,.28,.23);}
    }
    if(m!==original)original.dispose();
    m.name=key;node.material=m;node.castShadow=node.receiveShadow=true;
  });
  return {mats,gate:gate.scene,lamp:lamp.scene,clock,imprint,maps,ao};
}
