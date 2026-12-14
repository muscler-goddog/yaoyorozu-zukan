// Offline editing copies from the live model. No server, network or WebGL context required.
const {chromium}=require('playwright');
const {build}=require('esbuild');
const fs=require('node:fs/promises');
const path=require('node:path');
const base=path.resolve(__dirname,'..');
(async()=>{
  const {outputFiles}=await build({stdin:{
    contents:"export {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'",
    resolveDir:base},format:'esm',bundle:true,write:false});
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
  try{
    const page=await browser.newPage();
    const files=new Map();
    await page.exposeFunction('chunk',(name,encoded)=>{
      if(!files.has(name))files.set(name,[]);
      files.get(name).push(Buffer.from(encoded,'base64'));
    });
    await page.route('**/*',route=>{
      const {pathname:f}=new URL(route.request().url());
      if(f==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><title>GLB</title>'});
      if(f==='/export.js')return route.fulfill({contentType:'text/javascript',body:outputFiles[0].text});
      if(!/^\/(world\.json|(app|assets|vendor)\/[\w.-]+)$/.test(f))return route.abort();
      return route.fulfill({path:path.join(base,f)});
    });
    await page.goto('http://localhost/');
    const report=await page.evaluate(async()=>{
      const T=await import('./vendor/three.js');
      const {GLTFExporter}=await import('./export.js');
      const {library}=await import('./app/materials.js');
      const {shrine}=await import('./app/shrine.js');
      const cfg=await fetch('world.json').then(r=>r.json()),lib=await library(cfg);
      const {root}=shrine(new T.Scene(),lib,cfg,[]);
      root.position.set(0,0,0);
      const altar=root.getObjectByName('Kagami');
      const disc=altar.getObjectByName('Shinkyo_Surface');
      disc.material=new T.MeshStandardMaterial({name:'silver',color:0xe6e4da,metalness:1,roughness:.061});
      root.traverse(o=>{
        if(o.name==='LanternLight'||o.name==='LightDust'||o.isLight)o.visible=false;
        if(o.material?.normalMap)o.material.normalScale.y=Math.abs(o.material.normalScale.y);
      });
      const stats=[];
      async function write(name,object){
        const buffer=await new GLTFExporter().parseAsync(object,{binary:true,maxTextureSize:1024});
        const glb=await new T.GLTFLoader().parseAsync(buffer,'');
        if(glb.scene.getObjectByName('Shinkyo').userData.aperture.radius!==.59||
          !glb.scene.getObjectByName('Shinkyo_Surface'))throw Error('Mirror hierarchy');
        let meshes=0,axes=0;
        glb.scene.traverse(o=>{if(o.isMesh)meshes++;if(o.userData.axis)axes++;});
        stats.push({name,bytes:buffer.byteLength,meshes,axes});
        for(let i=0;i<buffer.byteLength;i+=49152){
          await window.chunk(name,btoa(String.fromCharCode(...new Uint8Array(buffer.slice(i,i+49152)))));
        }
      }
      await write('gongenzukuri',root);
      altar.position.set(0,0,0);
      await write('shinkyo',altar);
      return stats;
    });
    for(const {name} of report)await fs.writeFile(path.join(base,'assets',name+'.glb'),Buffer.concat(files.get(name)));
    console.log(report);
  }finally{await browser.close();}
})();
