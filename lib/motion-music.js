// Original music-box loop. Animation state, not canvas camera movement, drives sound.
export function createMotionMusic(stage,toggle){
  const tune=[
    76,79,81,79,74,76,79,null,72,76,79,81,83,81,79,null,
    76,79,84,83,81,79,76,null,74,77,81,79,76,74,72,null
  ],bass=[48,55,45,53,48,52,50,43];
  let ctx,master,worker=0,step=0,next=0,suspendTimer=0,moving=false,active=false,muted=false;
  try{muted=localStorage.getItem('card-motion-muted')==='1';}catch{}
  const refresh=()=>{
    stage.dataset.music=muted?'muted':active&&ctx?.state==='running'?'playing':'paused';
    toggle.setAttribute('aria-pressed',String(muted));toggle.textContent=muted?'开启音乐':'静音';
  };
  const note=(midi,when,amp)=>{
    if(midi===null)return;
    const f=440*2**((midi-69)/12),out=ctx.createGain();
    out.gain.setValueAtTime(.0001,when);out.gain.exponentialRampToValueAtTime(amp,when+.012);
    out.gain.exponentialRampToValueAtTime(.0001,when+.95);out.connect(master);
    for(const [ratio,level] of [[1,.82],[2,.17],[3.007,.06]]){
      const o=ctx.createOscillator(), g=ctx.createGain();
      o.type='sine';o.frequency.value=f*ratio;g.gain.value=level;o.connect(g);g.connect(out);
      o.start(when);o.stop(when+1);
    }
  };
  function schedule(){
    if(!active||ctx?.state!=='running')return;
    const now=ctx.currentTime;
    if(next<now)next=now+.018;
    while(next<now+.11){
      note(tune[step%tune.length],next,.31);
      if(step%4===0)note(bass[Math.floor(step/4)%bass.length],next,.18);
      step++;next+=.42;
    }
  }
  function synchronize(){
    const should=!!ctx&&moving&&!muted&&!document.hidden&&stage.getClientRects().length>0&&stage.clientWidth>0;
    if(should===active){refresh();return;}
    active=should;
    clearTimeout(suspendTimer);
    const now=ctx.currentTime;
    master.gain.cancelScheduledValues(now);master.gain.setTargetAtTime(should ? .19 : .0001,now,.02);
    if(should){
      next=now+.025;ctx.resume().then(()=>{refresh();schedule();}).catch(refresh);
      worker||=setInterval(schedule,44);schedule();
    }else{
      clearInterval(worker);worker=0;
      suspendTimer=setTimeout(()=>{if(!active)ctx.suspend().catch(()=>{});},130);
    }
    refresh();
  }
  function arm(){
    const C=window.AudioContext||window.webkitAudioContext;
    if(!C)return;
    if(!ctx){
      try{
        ctx=new C();master=ctx.createGain();master.gain.value=.0001;master.connect(ctx.destination);
        ctx.addEventListener('statechange',refresh);
      }catch{return;}
    }
    if(!muted)ctx.resume().then(synchronize).catch(refresh);
  }
  toggle.onclick=()=>{
    muted=!muted;
    try{localStorage.setItem('card-motion-muted',muted?'1':'0');}catch{}
    if(!muted)arm();
    synchronize();
  };
  document.addEventListener('visibilitychange',synchronize);
  window.addEventListener('pagehide',()=>{moving=false;synchronize();});
  new ResizeObserver(synchronize).observe(stage);
  refresh();
  return {arm,setMotion(isMoving){if(moving!==isMoving){moving=isMoving;synchronize();}}};
}
