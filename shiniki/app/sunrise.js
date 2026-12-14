import {hallEnabled} from './daido-plan.js';
import * as T from '../vendor/three.js';

const vertexShader=`
  varying vec2 coord;
  void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
`;
// Reconstruct view distances, then integrate sunlight along the visible segment
// against the same static light-space map used on the architecture and canopy.
const fogShader=`
  #include <packing>
  varying vec2 coord;
  uniform sampler2D picture,depth,shadows;
  uniform mat4 invProjection,viewToWorld,lightMatrix;
  uniform vec3 sun;
  uniform int steps;
  float noise(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  vec3 film(vec3 c){
    // Gentle shoulder and a lifted black point for dark trunks.
    c=max(vec3(0.),c);
    return (c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  }
  void main(){
    vec3 color=texture2D(picture,coord).rgb;
    float d=texture2D(depth,coord).r;
    vec4 eye=invProjection*vec4(coord*2.-1.,d*2.-1.,1.);
    vec3 vector=mat3(viewToWorld)*eye.xyz/eye.w;
    float range=length(vector);
    vec3 dir=normalize(vector);
    vec3 pos=viewToWorld[3].xyz;
    float toward=max(0.,dot(dir,sun));
    float scatter=pow(toward,6.);
    float len=min(54.,range);
    vec3 start=(lightMatrix*vec4(pos,1.)).xyz;
    vec3 finish=(lightMatrix*vec4(pos+dir*len,1.)).xyz;
    vec3 delta=(finish-start)/float(steps);
    vec3 samplePos=start+delta*noise(gl_FragCoord.xy);
    float lit=0.;
    for(int i=0;i<56;i++){
      if(i>=steps)break;
      if(all(greaterThan(samplePos,vec3(.0)))&&all(lessThan(samplePos,vec3(1.)))){
        float z=unpackRGBAToDepth(texture2D(shadows,samplePos.xy));
        lit+=step(samplePos.z,z)*(1.-.63*float(i)/float(steps));
      }
      samplePos+=delta;
    }
    float shaft=lit/float(steps)*len*.032;
    gl_FragColor=vec4(shaft,1./(1.+range*.04),0.,1.);
  }
`;
const fragmentShader=`
  #include <packing>
  varying vec2 coord;
  uniform sampler2D haze;
  uniform sampler2D picture,depth,shadows;
  uniform mat4 invProjection,viewToWorld,lightMatrix;
  uniform vec3 sun;
  uniform int steps;
  float noise(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
  vec3 film(vec3 c){
    // Gentle shoulder and a lifted black point for dark trunks.
    c=max(vec3(0.),c);
    return (c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  }
  void main(){
    vec3 color=texture2D(picture,coord).rgb;
    float d=texture2D(depth,coord).r;
    vec4 eye=invProjection*vec4(coord*2.-1.,d*2.-1.,1.);
    vec3 vector=mat3(viewToWorld)*eye.xyz/eye.w;
    float range=length(vector);
    vec3 dir=normalize(vector);
    vec3 pos=viewToWorld[3].xyz;
    float toward=max(0.,dot(dir,sun));
    float scatter=pow(toward,6.);
    // Four bilateral samples soften the half-resolution fog while preserving post edges.
    vec2 px=1./vec2(textureSize(haze,0));
    float shaft=0.,weights=0.;
    for(int i=0;i<4;i++){
      vec2 offs=(vec2(float(i%2),float(i/2))-.5)*px;
      vec2 f=texture2D(haze,coord+offs).rg;
      float w=1./(.06+abs(1./(1.+range*.04)-f.g));
      weights+=w;shaft+=w*f.r;
    }
    shaft/=weights;
    // Short-range ambient occlusion, excluding depth jumps into the sky.
    float ao=0.;
    vec2 stepUV=vec2(.005,.008)*clamp(4./range,.21,1.);
    for(int i=0;i<4;i++){
      float a=.785398*float(i);
      vec2 dv=vec2(cos(a),sin(a))*stepUV;
      vec2 pair=vec2(texture2D(depth,coord+dv).r, texture2D(depth,coord-dv).r);
      vec2 offset=(d-pair)*range*20.;
      ao+=max(0.,clamp(offset.x*24.,-.5,.5)+clamp(offset.y*24.,-.5,.5))*(1.-smoothstep(.05,.38,length(offset)));
    }
    color*=1.-ao*.133;
    float high=smoothstep(3.,20.,pos.y+.41*vector.y);
    float air=(1.-exp(-.0106*max(0.,range-2.)))*(1.-.51*high);
    vec3 mist=mix(vec3(.165,.278,.354),vec3(.67,.63,.52),toward*.6+scatter*.4);
    if(d>.999999){
      color=mix(vec3(1.52,1.37,1.02),vec3(.24,.49,.73),smoothstep(.02,.68,dir.y));
      color+=vec3(1.,.82,.55)*(2.8*pow(toward,33.)+12.*smoothstep(.99972,.99989,toward));
      air=.09;
    }else if(range>62.){
      air=min(air,.74-(.16*smoothstep(64.,138.,range)));
    }
    float inside=${hallEnabled?"1.":"0."}*smoothstep(42.8,43.8,-pos.z)*(1.-smoothstep(72.,73.1,-pos.z))*
      (1.-smoothstep(11.5,12.1,abs(pos.x+2.56)))*(1.-smoothstep(14.3,15.5,pos.y));
    float upper=smoothstep(13.,24.,pos.y);
    float hall=${hallEnabled?"1.":"0."}*(1.-smoothstep(16.,19.,abs(pos.x+2.56)))*
      (1.-smoothstep(22.,25.,abs(pos.z+58.)))*smoothstep(4.,6.,pos.y);
    float threshold=smoothstep(10.,19.,-pos.z)*(1.-hall);
    air*=1.-.24*threshold;
    mist=mix(mist,vec3(.48,.49,.45),.32*threshold);
    shaft*=1.+.17*threshold;
    air*=max(.06,1.-.85*inside-.72*upper)*(1.-.61*hall);
    shaft*=max(.04,1.-.93*inside-.9*upper)*(1.-.68*hall);
    color=mix(color,mist,air)+vec3(1.,.78,.43)*(shaft*(.32+scatter*1.88));
    color+=vec3(.115,.061,.025)*pow(toward,24.)*(1.-inside);
    color=film(color*.93);
    color=mix(vec3(dot(color,vec3(.26,.62,.12))),color,.965);
    color=color*vec3(1.01,.998,.95)+vec3(.003,.006,.009);
    color*=1.-.38*pow(length(coord-.5),1.89);
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
  }
`;
const tiers={
 low:[.66,1024,19,0],medium:[1,2048,42,0],high:[1,3072,44,2],ultra:[1.32,4096,52,4]
};
export function sunrise(renderer,scene,camera,cfg){
  const hemi=new T.HemisphereLight(0xdfedff,0x867459,1.38);
  const sun=new T.DirectionalLight(cfg.sun.color,cfg.sun.intensity);
  const direction=new T.Vector3(...cfg.sun.direction).normalize();
  sun.target.position.set(0,7,-33);
  sun.position.copy(sun.target.position).addScaledVector(direction,86);
  Object.assign(sun.shadow.camera,{near:2,far:167,left:-56,right:56,top:38,bottom:-38});
  sun.shadow.camera.updateProjectionMatrix();
  sun.castShadow=true;sun.shadow.bias=-.00014;sun.shadow.normalBias=.037;sun.shadow.radius=1.14;
  const bounce=new T.DirectionalLight(0xffe4bd,1.2);
  bounce.position.set(6,4,3);
  scene.add(sun,sun.target,hemi,bounce);
  for(const lamp of [hemi,bounce,sun])lamp.layers.enable(1);
  renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.info.autoReset=false;
  // Early depth rejection: render opaque near geometry before alpha-tested sprays.
  renderer.setOpaqueSort((a,b)=>a.renderOrder-b.renderOrder||a.z-b.z||a.material.id-b.material.id);
  scene.traverse(m=>{if(m.material?.alphaTest>0)m.renderOrder=2;});
  const uniforms={haze:{value:null},picture:{value:null},depth:{value:null},shadows:{value:null},
    invProjection:{value:camera.projectionMatrixInverse},viewToWorld:{value:camera.matrixWorld},
    lightMatrix:{value:sun.shadow.matrix},sun:{value:direction},steps:{value:24}};
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,depthWrite:false,depthTest:false}));
  const post=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  post.add(quad);
  const scatter=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader:fogShader,depthWrite:false,depthTest:false});
  const combine=quad.material;let haze;
  let target,scale=1,aa=0,quality='auto';
  const gl=renderer.getContext(),gpu=gl.getExtension('WEBGL_debug_renderer_info');
  const software=gpu&&/swiftshader|llvmpipe/i.test(gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL));
  function resize(){
    const aspect=innerWidth/innerHeight;
    camera.aspect=aspect;camera.fov=Math.max(49,Math.min(84,T.MathUtils.radToDeg(2*Math.atan(.54/aspect))));camera.updateProjectionMatrix();
    const ratio=Math.min(devicePixelRatio,1.35)*scale;
    renderer.setSize(Math.ceil(innerWidth*ratio),Math.ceil(innerHeight*ratio),false);
    const {width:w,height:h}=renderer.domElement;
    target?.dispose();haze?.dispose();
    haze=new T.WebGLRenderTarget(Math.ceil(w*.5),Math.ceil(h*.5),{depthBuffer:false});
    uniforms.haze.value=haze.texture;
    target=new T.WebGLRenderTarget(w,h,{type:gl.getExtension('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType,
      depthTexture:new T.DepthTexture(w,h),samples:aa});
    uniforms.picture.value=target.texture;uniforms.depth.value=target.depthTexture;
  }
  function configure(setting){
    quality=setting;
    const tier=setting==='auto'?(software?'low':'medium'):setting;
    let shadow,steps;
    [scale,shadow,steps,aa]=tiers[tier];
    if(software&&quality==='auto')scale=.51;
    shadow=Math.min(shadow,renderer.capabilities.maxTextureSize);
    if(sun.shadow.mapSize.x!==shadow){
      sun.shadow.map?.dispose();sun.shadow.map=null;
      sun.shadow.mapSize.set(shadow,shadow);renderer.shadowMap.needsUpdate=true;
    }
    uniforms.steps.value=steps;resize();
  }
  function render(){
    const focus=Math.max(-33,Math.round(camera.position.z/18)*18-9);
    if(sun.target.position.z!==focus){
      sun.target.position.z=focus;
      sun.position.copy(sun.target.position).addScaledVector(direction,86);
      renderer.shadowMap.needsUpdate=true;
    }
    renderer.info.reset();
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    uniforms.shadows.value=sun.shadow.map.texture;
    quad.material=scatter;
    renderer.setRenderTarget(haze);renderer.render(post,ortho);
    quad.material=combine;
    renderer.setRenderTarget(null);renderer.render(post,ortho);
  }
  function estimate(){
    // Colour/depth buffers, shadow target, mipmapped assets and unique vertex/index buffers.
    const geo=new Set(),textures=new Set(),attrs=new Set();
    scene.traverse(o=>{
      if(!o.geometry)return;
      geo.add(o.geometry);if(o.instanceMatrix)attrs.add(o.instanceMatrix);
      if(o.instanceColor)attrs.add(o.instanceColor);
      for(const t of Object.values(o.material))if(t?.isTexture)textures.add(t);
    });
    let total=1024**2+haze.width*haze.height*4+target.width*target.height*(12*(aa+1)+4)+sun.shadow.mapSize.x**2*8;
    for(const g of geo)for(const a of [...Object.values(g.attributes),g.index])if(a)attrs.add(a);
    for(const a of attrs)total+=a.array.byteLength;
    for(const t of textures)total+=t.image.width*t.image.height*4*4/3;
    return Math.round(total/1048576);
  }
  return {render,configure,resize,estimate,dispose(){target.dispose();haze.dispose();scatter.dispose();sun.shadow.dispose();quad.material.dispose();quad.geometry.dispose();}};
}
