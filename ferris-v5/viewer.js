const el=id=>document.getElementById(id);
const stage=el('stage'), poster=el('poster'),film=el('film');
const flip=el('flip'),spin=el('spin'),reset=el('reset'),status=el('status');
const segments={closed:0,open:54/24,spun:115/24,closedEnd:161/24};
let mode='loading', pose='closed', moving='', desired=null, activeSpin=false;
let t=0,last=0,renderer,scene,camera,orbit,mixer,action;
const announce=open=>{
  if(parent!==window)parent.postMessage({type:'card-state',open},location.origin);
};
function update(){
  const open=pose==='open'||moving==='opening';
  flip.textContent=open?'关闭折纸':'打开折纸';
  flip.disabled=mode==='loading';
  spin.disabled=pose!=='open'||!!moving;
  spin.textContent=activeSpin?'暂停转动':'转动摩天轮';
  reset.disabled=mode!=='3d';
}
function settle(state){
  pose=state; moving=''; announce(state==='open');update();
  if(desired!==null&&desired!==(state==='open'))start(desired);
}
function apply(data){
  el('for').textContent=data.name?data.name+'，生日快乐':'生日快乐';
  el('wish').textContent=data.blessing||'又陪你绕过一年，下一圈也一起吧。';
  el('from').hidden=!data.from;
  el('from').textContent=data.from?'来自 '+data.from:'';
  if(typeof data.open==='boolean')start(data.open);
}
function media(t0){
  if(film.readyState>0) film.currentTime=t0;
}
function start(open){
  desired=open;
  if(mode==='loading')return;
  if(moving){
    if(moving==='opening'&&open || moving==='closing'&&!open)return;
    // Let the current short motion finish before reversing.
    return;
  }
  if(open===(pose==='open'))return;
  activeSpin=false;
  moving=open?'opening':'closing';
  announce(open);update();
  if(mode==='3d'){
    if(open)t=0;
    else if(t<=segments.open+.025||t>=segments.spun-.025)t=segments.spun;
  }else{
    media(open?0:segments.spun);
    film.play().catch(()=>{media(open?segments.open:segments.closedEnd);settle(open?'open':'closed');});
  }
}
flip.onclick=()=>start(!(moving?moving==='opening':pose==='open'));
spin.onclick=()=>{
  activeSpin=!activeSpin;
  if(mode==='video'){
    if(activeSpin){if(film.currentTime>=segments.spun-.06)media(segments.open);film.play().catch(()=>{activeSpin=false;update()});}
    else film.pause();
  }
  update();
};
reset.onclick=()=>orbit?.reset();
function videoMode(){
  mode='video';stage.dataset.mode=mode;
  renderer?.domElement.remove();
  film.src='./motion.mp4';film.hidden=false;
  poster.hidden=true;
  film.addEventListener('loadedmetadata',()=>{media(pose==='open'?segments.open:0);if(desired!==null&&desired!==(pose==='open'))start(desired);},{once:true});
  film.addEventListener('error',()=>{poster.hidden=false;film.hidden=true;status.textContent='视频暂不可用，可刷新重试。';flip.disabled=true;spin.disabled=true;});
  status.textContent='当前浏览器使用动画预览；可开合和转动，不支持拖动视角。';
  update();
}
function tick(now){
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  if(mode==='3d'){
    if(moving==='opening'){
      t=Math.min(segments.open,t+dt);
      if(t>=segments.open)settle('open');
    }else if(moving==='closing'){
      t+=dt*(t<segments.spun?3:1);
      if(t>=segments.closedEnd){t=0;settle('closed');}
    }else if(activeSpin){
      t+=dt;
      if(t>=segments.spun)t=segments.open+(t-segments.spun);
    }
    action.time=t;mixer.update(0);orbit.update();renderer.render(scene,camera);
  }else if(mode==='video'&&!film.paused){
    if(moving==='opening'&&film.currentTime>=segments.open){
      film.pause();media(segments.open);settle('open');
    }else if(moving==='closing'&&film.currentTime>=segments.closedEnd-.04){
      film.pause();media(segments.closedEnd);settle('closed');
    }else if(activeSpin&&film.currentTime>=segments.spun-.04){
      media(segments.open);
    }
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
window.CardHost.start(apply);
function webglAvailable(){
  try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'));}catch{return false;}
}
async function init(){
  if(!webglAvailable()||!window.DecompressionStream)return videoMode();
  try{
    const [{default: T0},OT,GL]=await Promise.all([
      import('three').then(x=>({default:x})),
      import('three/addons/controls/OrbitControls.js'),
      import('three/addons/loaders/GLTFLoader.js')
    ]);
    if(mode!=='loading')return;
    const T=T0;
    renderer=new T.WebGLRenderer({antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
    renderer.domElement.setAttribute('aria-label','拖动旋转摩天轮视角');
    renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(mode==='3d')videoMode()});
    scene=new T.Scene();scene.background=new T.Color(0xeeebe4);
    camera=new T.PerspectiveCamera(35,1,.1,100);
    camera.position.set(8,10,19);
    orbit=new OT.OrbitControls(camera,renderer.domElement);
    orbit.target.set(0,1.4,.0);orbit.enablePan=false;orbit.enableDamping=true;
    orbit.minDistance=8;orbit.maxDistance=38;orbit.maxPolarAngle=Math.PI/2+.08;orbit.update();orbit.saveState();
    scene.add(new T.HemisphereLight(0xfff9ee,0x9d967f,2.3));
    for(const [x,y,z,intensity] of [[-5,10,5,2.3],[5,5,-4,.9]]){
      const l=new T.DirectionalLight(0xfff8e8,intensity);l.position.set(x,y,z);scene.add(l);
    }
    const response=await fetch('./model.glbpack');
    if(!response.ok||!response.body)throw Error('model unavailable');
    const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const gltf=await new GL.GLTFLoader().parseAsync(bytes,location.href);
    if(mode!=='loading')return;
    if(!gltf.animations.length)throw Error('animation unavailable');
    scene.add(gltf.scene);
    mixer=new T.AnimationMixer(gltf.scene);
    action=mixer.clipAction(gltf.animations[0]);action.play();action.time=0;
    mixer.update(0);
    const size=()=>{
      const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
      camera.aspect=w/h;
      camera.fov=w/h<1?Math.min(63,35/(w/h)):35;
      camera.updateProjectionMatrix();renderer.setSize(w,h,false);
    };
    stage.append(renderer.domElement);size();new ResizeObserver(size).observe(stage);
    poster.hidden=true;mode='3d';stage.dataset.mode=mode;
    status.textContent='拖动查看侧面，上下滑动或双指缩放。';
    update();if(desired!==null&&desired!==(pose==='open'))start(desired);
  }catch{if(mode==='loading')videoMode();}
}
init();
setTimeout(()=>{if(mode==='loading')videoMode()},11000);
