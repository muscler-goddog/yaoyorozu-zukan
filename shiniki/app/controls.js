const $=s=>document.querySelector(s);
const preferences={
  get(key,def){try{return localStorage.getItem('shiniki:'+key)??def;}catch{return def;}},
  set(key,value){try{localStorage.setItem('shiniki:'+key,value);}catch{/* Private browsing */}}
};
export function controls({player,light,canvas,renderer,cfg}){
  const panel=$('#panel'),level=$('#quality'),sense=$('#sense'),meter=$('#meter'),stats=$('#stats'),hint=$('.hint');
  $('h1').textContent=cfg.title;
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
    player.stop();active=dragging=dragMode=false;delete document.body.dataset.walking;
    clearTimeout(timer);hint.hidden=true;$('#message').hidden=true;
    $('#enter span').textContent='クリックで探索を再開';
  }
  function start(){
    if(active||panel.open||!load)return;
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
    if(e.code==='Space'){
      e.preventDefault();
      if(!e.repeat&&player.grounded)player.queued=true;
    }else if(/^Key[WASD]$/.test(e.code))player.keys.add(e.code);
  });
  window.addEventListener('keyup',e=>player.keys.delete(e.code));
  function show(help){
    $('#heading').textContent=help?'操作方法':'環境設定';
    $('#help').hidden=!help;$('#options').hidden=help;panel.showModal();
  }
  $('#guide').onclick=()=>show(true);$('#settings').onclick=()=>show(false);
  $('#done').onclick=$('#close').onclick=()=>panel.close();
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
  function update(now){
    if(!load){
      load=performance.now();prev=load;
      document.body.dataset.ready='yes';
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
  return {walking:()=>active,update};
}
