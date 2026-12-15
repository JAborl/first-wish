import { createMotionMusic } from '/lib/motion-music.js?v=1';
import { readFerrisGLB, makeOrbit } from './model.js?v=lace8';

const el=id=>document.getElementById(id);
const stage=el('stage'), poster=el('poster'),film=el('film'),loop=el('loop'),status=el('status');
const from=6/24, to=54/24, closeFrom=115/24, closeTo=161/24;
const period=20;
const music=createMotionMusic(stage,el('music-toggle'));
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let mode='loading', phase='closed', wantOpen=false, clipTime=from, angle=0,last=0;
let renderer,scene,camera,orbit,mixer,action,rotors=[],turn;
function view(state){
  phase=state;stage.dataset.state=state;
  stage.setAttribute('aria-expanded',String(wantOpen));
  stage.setAttribute('aria-label',wantOpen?'点击合上贺卡':'点击打开贺卡');
  const drag=mode==='3d'?' · 拖动换角度':'';
  status.textContent=(wantOpen?'点一下合上':'点一下打开')+drag;
}
function requestOpen(open){
  wantOpen=open;
  view(phase);
  if(parent!==window)parent.postMessage({type:'card-state',open},location.origin);
  if(mode==='video')beginVideo();
}
function apply(data){
  el('for').textContent=data.name?data.name+'，生日快乐':'生日快乐';
  el('wish').textContent=data.blessing||'又陪你绕过一年，下一圈也一起吧。';
  el('from').hidden=!data.from;
  el('from').textContent=data.from?'来自 '+data.from:'';
  if(typeof data.open==='boolean'&&data.open!==wantOpen)requestOpen(data.open);
}
window.CardHost.start(apply);
const pointers=new Map();let moved=false;
stage.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  if(!pointers.size)moved=false;else moved=true;
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
  if(e.target!==renderer?.domElement)stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
  const start=pointers.get(e.pointerId);
  if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>8)moved=true;
});
stage.addEventListener('pointerup',e=>{
  const start=pointers.get(e.pointerId);if(!start)return;
  const tap=!moved&&pointers.size===1&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<=8;
  pointers.delete(e.pointerId);if(tap){music.arm();requestOpen(!wantOpen);}
});
for(const event of ['pointercancel','lostpointercapture'])stage.addEventListener(event,e=>{
  if(pointers.delete(e.pointerId))moved=true;
});
stage.addEventListener('keydown',e=>{
  if(e.repeat||!['Enter',' '].includes(e.key))return;
  e.preventDefault();music.arm();requestOpen(!wantOpen);
});
stage.addEventListener('click',e=>{
  if(e.detail===0&&!e.pointerType){music.arm();requestOpen(!wantOpen);}
});
function showFilm(node){
  poster.hidden=true;film.hidden=node!==film;loop.hidden=node!==loop;
}
function safePlay(node,failed){
  try{Promise.resolve(node.play()).catch(failed);}catch{failed();}
}
function finishVideo(open){
  film.pause();
  if(open){
    if(film.readyState)film.currentTime=to;
    view('open');
    if(!reduce.matches){
      if(!loop.getAttribute('src'))loop.src='./spin-loop.mp4?v=lace8';
      safePlay(loop,()=>{});
    }
  }else{
    if(film.readyState)film.currentTime=closeTo;
    loop.pause();showFilm(film);view('closed');
  }
  if(open!==wantOpen)beginVideo();
}
loop.addEventListener('playing',()=>{if(mode==='video'&&phase==='open'&&wantOpen)showFilm(loop);});
function beginVideo(){
  if(!film.readyState||phase==='opening'||phase==='closing'||wantOpen===(phase==='open'))return;
  loop.pause();
  view(wantOpen?'opening':'closing');
  const opening=wantOpen;
  film.currentTime=opening?from:closeFrom;showFilm(film);
  safePlay(film,()=>finishVideo(opening));
}
function videoMode(){
  if(mode==='video')return;
  mode='video';stage.dataset.mode='video';stage.removeAttribute('aria-busy');
  renderer?.domElement.remove();
  film.src='./motion.mp4?v=lace8';
  if(phase!=='closed')view('closed');
  film.addEventListener('loadeddata',()=>{
    if(phase==='closed'&&!wantOpen){poster.hidden=false;return;}
    beginVideo();
  },{once:true});
  film.addEventListener('error',()=>{
    poster.hidden=false;film.hidden=true;loop.hidden=true;status.textContent='动画暂时没载入，刷新试试。';
  });
  view('closed');beginVideo();
}
function setPose(time){
  action.time=time;mixer.update(0);
  for(const r of rotors)r.node.quaternion.copy(r.zero).multiply(turn.setFromAxisAngle(r.axis,angle));
}
function tick(now){
  const dt=Math.min(.12,(now-(last||now))/1000);last=now;
  if(mode==='3d'){
    const target=wantOpen?to:from;
    if(Math.abs(clipTime-target)>1e-5){
      clipTime=wantOpen?Math.min(target,clipTime+dt*1.18):Math.max(target,clipTime-dt*1.35);
      const next=clipTime===to?'open':clipTime===from?'closed':wantOpen?'opening':'closing';
      if(phase!==next)view(next);
    }else if(phase==='open'&&wantOpen&&!reduce.matches){
      angle=(angle+dt*2*Math.PI/period)%(2*Math.PI);
    }
    setPose(clipTime);orbit.update();renderer.render(scene,camera);
  }else if(mode==='video'&&!film.paused){
    if(phase==='opening'&&film.currentTime>=to)finishVideo(true);
    if(phase==='closing'&&film.currentTime>=closeTo-.025)finishVideo(false);
  }
  const moving=mode==='3d' ? phase==='opening'||phase==='closing'||(phase==='open'&&wantOpen&&!reduce.matches) : mode==='video'&&(!film.paused||!loop.paused);
  music.setMotion(moving);
  requestAnimationFrame(tick);
}
function webglAvailable(){
  try{const c=document.createElement('canvas'),gl=c.getContext('webgl2')||c.getContext('webgl');if(!gl)return false;gl.getExtension('WEBGL_lose_context')?.loseContext();return true;}
  catch{return false;}
}
async function init(){
  if(!webglAvailable()||!window.DecompressionStream)return videoMode();
  try{
    const T=window.THREE;
    if(!T)throw Error('Three.js unavailable');
    renderer=new T.WebGLRenderer({antialias:true,alpha:false});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
    renderer.domElement.setAttribute('aria-hidden','true');
    renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(mode==='3d')videoMode()});
    scene=new T.Scene();scene.background=new T.Color(0xeeebe4);
    camera=new T.PerspectiveCamera(35,1,.1,100);
    camera.position.set(13.0,9.6,11.5);
    orbit=makeOrbit(T,camera,renderer.domElement,new T.Vector3(0,1.78,1.85));
    scene.add(new T.HemisphereLight(0xfff9ee,0x9d967f,1.9));
    for(const [x,y,z,intensity] of [[-5,10,5,1.95],[5,5,-4,.8]]){
      const l=new T.DirectionalLight(0xfff8e8,intensity);l.position.set(x,y,z);scene.add(l);
    }
    const response=await fetch('./model.glbpack?v=lace8');
    if(!response.ok||!response.body)throw Error('model unavailable');
    const bytes=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const gltf=readFerrisGLB(T,bytes);
    if(mode!=='loading')return;
    if(!gltf.animations.length)throw Error('animation unavailable');
    scene.add(gltf.scene);
    mixer=new T.AnimationMixer(gltf.scene);
    action=mixer.clipAction(gltf.animations[0]);action.play();
    turn=new T.Quaternion();
    action.time=to;mixer.update(0);
    gltf.scene.traverse(node=>{
      if(/^(Wheel_Pivot|Gondola_\d\d_Hinge)$/.test(node.userData.name||'')){
        rotors.push({node,zero:node.quaternion.clone(),axis:new T.Vector3()});
      }
    });
    if(rotors.length!==9)throw Error('missing rotor joints');
    action.time=to+.85;mixer.update(0);
    for(const r of rotors){
      const q=r.zero.clone().invert().multiply(r.node.quaternion);
      const sign=q.w<0?-1:1;
      r.axis.set(sign*q.x,sign*q.y,sign*q.z).normalize();
      if(r.axis.lengthSq()<.9)throw Error('invalid rotor axis');
    }
    setPose(from);
    const size=()=>{
      const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
      camera.aspect=w/h;
      camera.fov=w/h<1?Math.min(64,35/(w/h)):35;
      camera.updateProjectionMatrix();renderer.setSize(w,h,false);
    };
    stage.append(renderer.domElement);size();new ResizeObserver(size).observe(stage);
    poster.hidden=true;mode='3d';stage.dataset.mode=mode;stage.removeAttribute('aria-busy');
    view('closed');
  }catch{if(mode==='loading')videoMode();}
}
view('closed');requestAnimationFrame(tick);init();
setTimeout(()=>{if(mode==='loading')videoMode()},11000);
