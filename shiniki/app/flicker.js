// Smooth value noise with equal amplitude per octave (approximately pink noise).
// Evaluate per vertex so the flame and its billboard use the same sample.
const flicker=`
uniform float lampTime;
varying float lampPower;
float candle(float seed){
  float t=lampTime*.085, sum=0.;
  for(int i=0;i<7;i++){
    float k=floor(t)+seed+float(i)*83.7;
    vec2 h=fract(sin(vec2(k,k+1.))*4375.16);
    sum+=mix(h.x,h.y,smoothstep(0.,1.,fract(t)))-.5;
    t*=2.;
  }
  return clamp(1.+.155*sum,.63,1.34);
}
`;
export function flickering(mat,clock,halo=false){
  mat.onBeforeCompile=s=>{
    s.uniforms.lampTime=clock;
    s.vertexShader=flicker+s.vertexShader.replace(/void main\s*\(\s*\)\s*\{/, `void main(){
      lampPower=candle(dot(${halo?'modelMatrix':'instanceMatrix'}[3].xz,vec2(3.17,9.23)));`);
    s.fragmentShader='varying float lampPower;\n'+(halo?
      s.fragmentShader.replace('.31*a*a*a','.31*lampPower*a*a*a'):
      s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight*=lampPower;\n#include <opaque_fragment>'));
  };
  mat.customProgramCacheKey=()=>halo?'toro-halo':'toro-light-'+mat.type;
}
