// Convert the downloaded 1k CC0 maps to WebP and build a clustered needle atlas.
// node authoring/textures.cjs /path/to/materials
const { execFileSync }=require('node:child_process'), fs=require('node:fs'), path=require('node:path');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const dir=process.argv[2], out=path.resolve(__dirname,'../assets');
const input=(n,k)=>path.join(dir,n+'_'+k+'.jpg');
const save=(key,...args)=>execFileSync('convert',[...args,'-define','webp:method=5','-quality','86',path.join(out,key+'.webp')]);
const surfaces={
 wood:['rough_wood',1024], cedar:['japanese_cedar_bark',1024],
 stone:['rock_pitted_mossy',1024], rock:['mossy_rock',1024], moss:['concrete_moss',768],
 soil:['forest_ground_04',1024], humus:['forest_leaves_03',768],
};
for(const [key,[name,size]] of Object.entries(surfaces)){
 const args=['-resize',size+'x'+size+'!'];
 const tint=key==='stone'?['-colorspace','Gray','-colorspace','sRGB','-level','30%,100%,0.72']:[];
 save(key,input(name,'Diffuse'),...args,...tint);
 if(key!=='humus'){
   save(key+'-n',input(name,'nor_gl'), ...args);
   save(key+'-r',input(name,'Rough'),'-resize','512x512!');
 }
}
for(const [key,name] of [['fern','fern_02'],['grass','grass_medium_01']])
 save(key,input(name,'Diffuse'),input(name,'Alpha'),'-alpha','off','-compose','copy_opacity','-composite');
async function bough(){
 const tex=await loadImage(execFileSync('convert',[input('fir_tree_01','twig_diff'),input('fir_tree_01','twig_alpha'),'-alpha','off','-compose','copy_opacity','-composite','png:-'],{maxBuffer:12e6}));
 const c=createCanvas(1024,1024),g=c.getContext('2d');
 let s=242;const r=()=>(s=s*16807%2147483647)/2147483647;
 // two different sprays with a central hanging stem and clusters of staggered shoots
 for(let j=0;j<2;j++){
  g.save();g.translate(256+j*512,1017);
  function branch(x,y,a,len,w,depth){
   g.save();g.translate(x,y);g.rotate(a);
   g.beginPath();g.moveTo(-w,0);g.lineTo(0,-len);g.lineTo(w,0);g.fillStyle='#49392b';g.fill();
   for(let k=0;k<(depth?19:9);k++){
    const t=.08+k/(depth?21:11), side=k%2?-1:1,angle=side*(.41+r()*.87-t*.20);
    const h=(1-t*.66)*(.71+r()*.48)*len;
    if(depth)branch(0,-len*t,angle,h*(j?.23:.21),3,0);
    else{
     g.save();g.translate(0,-len*t);g.rotate(angle*.78);
     const size=65+h*.57;
     g.drawImage(tex,708,69,264,326,-size*.45,-size,size*.85,size);g.restore();
    }
   }
   if(depth)g.drawImage(tex,365,540,272,253,-98,-len-94,192,178);
   g.restore();
  }
  branch(0,0,0,900,8,1);g.restore();
 }
 fs.writeFileSync(path.join(out,'needles.webp'),c.toBuffer('image/webp',92));
}
bough();
