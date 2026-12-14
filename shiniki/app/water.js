import * as T from '../vendor/three.js';
import {grade} from './space.js';

export function streamWater(scene,lib){
  const river=new T.Reflector(new T.PlaneGeometry(100,10),{
    textureWidth:512,textureHeight:320,multisample:0,clipBias:.001
  });
  river.name='石橋の渓流';
  river.rotation.x=-Math.PI/2;
  river.position.set(-2.5,grade(84)-.64,84);
  const mat=river.material;
  mat.uniforms.seconds=lib.clock;
  mat.uniforms.ripples={value:lib.maps['rock-n']};
  mat.uniforms.bed={value:lib.maps.rock};
  mat.vertexShader='varying vec3 world;\n'+mat.vertexShader.replace('vUv =','world=(modelMatrix*vec4(position,1.)).xyz; vUv =');
  mat.fragmentShader=`
    varying vec3 world;
    varying vec4 vUv;
    uniform sampler2D ripples,bed,tDiffuse;
    uniform float seconds;
    void main(){
      vec2 p=world.xz;
      float t=seconds;
      vec2 a=texture2D(ripples,p*vec2(.21,.47)-vec2(t*.063,.02*t)).rg-.5;
      vec2 b=texture2D(ripples,p.yx*vec2(.77,.36)+vec2(.015*t,-.115*t)).gr-.5;
      vec2 slope=a*.215+b*.105+vec2(.012,.024)*sin(p.x*7.+p.y*12.-2.*t+2.*sin(p.y*3.+t));
      vec3 n=normalize(vec3(slope.x,1.,slope.y));
      vec3 eye=normalize(cameraPosition-world);
      float f=.055+.83*pow(1.-clamp(dot(n,eye),0.,1.),4.);
      vec2 uv=vUv.xy/vUv.w+slope*vec2(.095,.19);
      vec4 reflection=texture2D(tDiffuse,clamp(uv,.002,.998));
      vec3 sky=mix(vec3(.68,.8,.91),reflection.rgb,reflection.a);
      float bank=smoothstep(.73,2.7,abs(p.y-84.-smoothstep(3.,12.,abs(p.x+2.))*(.83*sin(.4*p.x)+.31*sin(1.4*p.x)))+.24*sin(p.x*2.1));
      vec3 gravel=texture2D(bed,p*.61+slope*.53).rgb;
      vec3 color=vec3(.009,.044,.041)+gravel*vec3(.33,.43,.29)*(.33+bank);
      float light=pow(max(0.,dot(reflect(-eye,n),normalize(vec3(1.,.5,.58)))),160.);
      gl_FragColor=vec4(mix(color,sky,f)+vec3(1.,.86,.64)*light*1.8,1.);
    }`;
  // Cache the projected scene when stationary. Surface flow stays continuous.
  const draw=river.onBeforeRender;
  let last=-1;
  const view=new T.Matrix4(),projection=new T.Matrix4();
  river.onBeforeRender=function(renderer,scene,camera){
    if(lib.clock.value-last<1/24)return;
    if(last>0&&camera.matrixWorld.equals(view)&&camera.projectionMatrix.equals(projection))return;
    view.copy(camera.matrixWorld);
    projection.copy(camera.projectionMatrix);
    last=lib.clock.value;
    draw.call(this,renderer,scene,camera);
  };
  scene.add(river);
  return river;
}
