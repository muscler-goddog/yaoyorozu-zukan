import {center} from './space.js';
import {soundscape} from './sound.js';
import {placeName as locationName,X,Z} from './daido-plan.js';
const $=s=>document.querySelector(s);
const preferences={
  get(key,def){try{return localStorage.getItem('shiniki:'+key)??def;}catch{return def;}},
  set(key,value){try{localStorage.setItem('shiniki:'+key,value);}catch{/* Private browsing */}}
};
export function controls({player,light,canvas,renderer,cfg,temple}){
  const panel=$('#panel'),level=$('#quality'),sense=$('#sense'),meter=$('#meter'),stats=$('#stats'),hint=$('.hint');
  $('h1').textContent=cfg.title;
  const pace=$('#pace'),audio=$('#sound'),acoustics=soundscape(),door=$('#door');
  audio.checked=preferences.get('audio','on')==='on';
  audio.onchange=()=>preferences.set('audio',audio.checked?'on':'off');
  pace.value=preferences.get('pace',cfg.speed);
  function setPace(){
    cfg.speed=Number(pace.value);
    $('#paceValue').value=cfg.speed.toFixed(1)+' m/s';
  }
  setPace();
  pace.oninput=()=>{setPace();preferences.set('pace',pace.value);};
  const saved=preferences.get('quality','auto');
  if([...level.options].some(o=>o.value===saved))level.value=saved;
  let sensitivity=1,active=false,dragging=false,dragMode=false,first=true;
  let count=0,prev=0,fps=0,load=0,memory=0,timer,noteTimer;
  function setSense(){
    sensitivity=Number(sense.value);
    $('#senseValue').value=sensitivity.toFixed(1)+' 倍';
  }
  function message(text){
    $('#message').textContent=text;$('#message').hidden=false;
    clearTimeout(noteTimer);noteTimer=setTimeout(()=>$('#message').hidden=true,4000);
  }
  sense.value=preferences.get('sensitivity','1');setSense();
  sense.oninput=()=>{setSense();preferences.set('sensitivity',sense.value);};
  function configure(){light.configure(level.value);memory=light.estimate();}
  configure();
  level.onchange=()=>{configure();preferences.set('quality',level.value);};
  meter.onchange=()=>stats.hidden=!meter.checked;
  function activate(locked){
    active=true;dragMode=!locked;canvas.focus();document.body.dataset.walking='yes';
    if(first){
      first=false;hint.hidden=false;
      timer=setTimeout(()=>hint.hidden=true,4900);
    }
    if(dragMode){hint.hidden=true;message('ドラッグで見回せます。Esc で操作を解除します。');}
  }
  function stop(){
    acoustics.activate(false);door.hidden=true;player.stop();active=dragging=dragMode=false;delete document.body.dataset.walking;
    clearTimeout(timer);hint.hidden=true;$('#message').hidden=true;
    $('#enter span').textContent='クリックで探索を再開';
  }
  function start(){
    if(active||panel.open||!load)return;
    acoustics.activate(audio.checked);
    if(!canvas.requestPointerLock){activate(false);return;}
    try{
      canvas.requestPointerLock()?.catch(()=>{if(!active)activate(false);});
    }catch{activate(false);}
  }
  document.addEventListener('pointerlockchange',()=>document.pointerLockElement===canvas?activate(true):stop());
  document.addEventListener('pointerlockerror',()=>{if(!active&&!panel.open)activate(false);});
  $('#enter').onclick=start;
  canvas.onclick=start;
  canvas.onpointerdown=e=>{if(dragMode){canvas.setPointerCapture(e.pointerId);dragging=true;}};
  canvas.onlostpointercapture=()=>dragging=false;
  document.addEventListener('mousemove',e=>{if(active&&(!dragMode||dragging))player.look(e.movementX,e.movementY,sensitivity);});
  function escape(){
    if(document.pointerLockElement===canvas)document.exitPointerLock();else if(active)stop();
  }
  window.addEventListener('blur',()=>{player.stop();escape();});
  window.addEventListener('keydown',e=>{
    if(e.code==='F3'){e.preventDefault();meter.checked=!meter.checked;meter.onchange();return;}
    if(e.code==='Escape'){escape();return;}
    if(!active||e.ctrlKey||e.metaKey)return;
    if(e.code==='KeyE'&&!e.repeat)temple?.door.toggle(player);
    if(e.code==='Space'){
      e.preventDefault();
      if(!e.repeat&&player.grounded)player.queued=true;
    }else if(/^(Key[WASD]|ShiftLeft|ShiftRight)$/.test(e.code))player.keys.add(e.code);
  });
  window.addEventListener('keyup',e=>player.keys.delete(e.code));
  function show(help){
    $('#heading').textContent=help?'操作方法':'環境設定';
    $('#help').hidden=!help;$('#options').hidden=help;panel.showModal();
  }
  $('#guide').onclick=()=>show(true);$('#settings').onclick=()=>show(false);
  $('#done').onclick=$('#close').onclick=()=>panel.close();
  $('#bridge').onclick=()=>{player.place(center(84),84,-Math.PI/2,-.24);panel.close();};
  $('#chumon').onclick=()=>{player.place(center(-14),2.6,0,.34);panel.close();};
  $('#visit').onclick=()=>{player.place(X,Z+33,0,0);panel.close();};
  $('#reset').onclick=()=>{player.reset();panel.close();message('鳥居の正面に戻りました');};
  $('#full').onclick=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
    catch{message('このブラウザでは全画面表示を利用できません。');}
  };
  document.addEventListener('fullscreenchange',()=>{
    const on=!!document.fullscreenElement;
    $('#full').ariaLabel=$('#full').title=on?'全画面表示を終了':'全画面表示';
    $('#full path').setAttribute('d',on?'M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5':'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5');
  });
  let resize;
  window.addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{light.resize();memory=light.estimate();},130);});
  let current='';
  function update(now){
    const place=locationName(player);
    if(place!==current){
      current=place;$('h1').textContent=place;
      const tag=$('#place');tag.textContent=place;
      if(active)tag.animate([{opacity:0},{opacity:1,offset:.24},{opacity:1,offset:.68},{opacity:0}],3100);
    }
    if(!load){
      load=performance.now();prev=load;
      document.body.dataset.ready='yes';
    }
    if(active){
      if(audio.checked)acoustics.update(player);
      const prompt=temple?.door.prompt(player)??"";
      if(door.textContent!==prompt)door.textContent=prompt;
      door.hidden=!prompt;
      if(prompt)hint.hidden=true;
    }
    if(++count>1&&now-prev>650){fps=1000*count/(now-prev);prev=now;count=0;}
    if(!stats.hidden){
      const {render,memory:gpu}=renderer.info;
      stats.textContent=[
        (fps?fps.toFixed(1):'…')+' FPS    '+canvas.width+' × '+canvas.height,
        '描画呼び出し '+render.calls+'　 三角形 '+render.triangles.toLocaleString('ja-JP'),
        'テクスチャ '+gpu.textures+'　 GPU推定 '+memory+' MiB',
        '初回描画送信 '+(load/1000).toFixed(2)+' 秒',
      ].join('\n');
    }
  }
  return {dispose:acoustics.dispose,walking:()=>active,update};
}
