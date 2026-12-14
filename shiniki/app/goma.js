import * as T from '../vendor/three.js';
import {Workshop} from './joinery.js';

export function ceremony(root,m){
  const fire=new T.PointLight(0xff862f,5,4,2);
  fire.position.set(0,2.33,-3.65);
  const lamp=new T.PointLight(0xffda94,42,8,2);
  lamp.position.set(-1.3,8.35,-8);
  root.add(fire,lamp);
  const logs=new Workshop(root,'護摩木');
  for(let i=-2;i<=2;i++){
    logs.box(m.wood,i*.12,1.97,-3.65,.09,.074,.62);
    logs.box(m.wood,0,2.04,-3.65+i*.12,.62,.074,.09);
  }
  logs.finish();
  const tongues=[];
  for(let i=0;i<7;i++){
    const a=i*Math.PI/3,r=i===6?0:.173;
    const b=new Workshop(root,'護摩火',r*Math.cos(a),2.055,-3.65+r*Math.sin(a));
    const flame=new T.MeshBasicMaterial({color:i%2?0xff922c:0xffcc61,transparent:true,opacity:.83,depthWrite:false,side:T.DoubleSide});
    b.lathe(flame,0,0,0,[[.063,0],[.094,.08],[.082,.17],[.046,.29],[0,.465]],12);
    tongues.push(b.finish());
  }
  const smoke=new T.Mesh(new T.PlaneGeometry(1.54,3.2),new T.ShaderMaterial({
    uniforms:{clock:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,
    vertexShader:`varying vec2 coord;
      void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 coord;uniform float clock;
      void main(){
        float h=coord.y;
        float phase=12.*h-clock*.94;
        float x=coord.x-.5-h*(.12*sin(phase)+.065*sin(phase*2.1));
        float width=.029+.14*h;
        float veil=exp(-x*x/(width*width))*smoothstep(0.,.13,h)*(1.-smoothstep(.15,1.,h));
        gl_FragColor=vec4(.67,.62,.54,veil*(.047+.015*cos(phase*3.)));
      }`
  }));
  smoke.position.set(0,3.93,-3.65);root.add(smoke);
  return (p,t)=>{
    tongues.forEach((o,i)=>{
      o.scale.y=.75+.17*Math.sin(8*t+i*3)+.12*Math.cos(13*t+i)+(i===6?.32:0);
      o.rotation.z=.15*Math.sin(5*t+i);
    });
    fire.intensity=5+.6*Math.sin(t*8)+.32*Math.cos(t*14.8);
    smoke.material.uniforms.clock.value=t;
    smoke.rotation.y=Math.atan2(p.x-root.position.x,p.z-root.position.z+3.65);
  };
}
