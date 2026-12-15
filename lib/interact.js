(()=>{
  if(new URLSearchParams(location.search).has('cover'))return;
  let sound=true,ctx;
  try{sound=localStorage.cardAudio!=='off'}catch{}
  const bar=document.createElement('aside');
  bar.style.cssText='position:fixed;z-index:2147483646;top:max(9px,env(safe-area-inset-top));right:9px;display:flex;gap:5px;pointer-events:auto';
  document.documentElement.append(bar);
  function button(label,fn){
    const b=document.createElement('button');b.textContent=label;b.onclick=fn;
    b.style.cssText='font:500 12px system-ui;color:#172744;background:#fffffff2;border:1px solid #21497520;border-radius:24px;padding:7px 11px;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 9px #17386014';
    bar.append(b);return b;
  }
  window.cardTone=(hz=520,delay=0,duration=.32)=>{
    try{
      if(localStorage.cardAudio==='off')return;
    }catch{if(!sound)return}
    try{
      ctx ||= new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==='suspended')ctx.resume();
      const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
      o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);
      g.gain.exponentialRampToValueAtTime(.085,t+.012);
      g.gain.exponentialRampToValueAtTime(.0001,t+duration);
      o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+duration+.02);
    }catch{}
  };
  const audio=button('',()=>{
    sound=!sound;try{localStorage.cardAudio=sound?'on':'off'}catch{}
    if(!sound){ctx?.close();ctx=null;}sync();if(sound)cardTone(784)
  });
  function sync(){audio.textContent=sound?'音效开':'音效关';audio.setAttribute('aria-pressed',sound)}
  sync();addEventListener('storage',e=>{if(e.key==='cardAudio'){sound=e.newValue!=='off';if(!sound){ctx?.close();ctx=null;}sync()}});
  window.stopCardAudio=()=>{const old=ctx;ctx=null;old?.close().catch(()=>{})};
  let last=0;
  addEventListener('pointerdown',e=>{
    if(!document.body.classList.contains("player")&&!bar.contains(e.target)&&performance.now()-last>120){
      last=performance.now();cardTone(440+Math.round(e.clientX/innerWidth*5)*55);cardTone(880,.075,.21)
    }
  },true);
  if(document.querySelector('.keepsake') || location.pathname.startsWith('/popup/')){button('回正',()=>window.resetCard?.());return}
  const layer=document.createElement('div');
  layer.style.cssText='position:fixed;inset:0;touch-action:none;cursor:grab;z-index:2147483645;display:none';
  document.documentElement.append(layer);
  const scene=document.querySelector('.keepsake')||document.body;
  let x=0,y=0,start;
  const mode=button('360°',()=>{
    const active=layer.style.display==='none';
    mode.textContent=active?'退出旋转':'360°';
    layer.style.display=active?'block':'none';reset();
  });
  function reset(){x=y=0;start=null;scene.style.transform='';scene.style.transformOrigin=''}
  button('回正',reset);
  layer.onpointerdown=e=>{start=[e.clientX,e.clientY,x,y];layer.setPointerCapture(e.pointerId)};
  layer.onpointermove=e=>{
    if(!start)return;
    x=start[2]-(e.clientY-start[1])*360/Math.min(innerHeight,400);
    y=start[3]+(e.clientX-start[0])*360/Math.min(innerWidth,400);
    scene.style.transformOrigin='50% '+(scene===document.body?innerHeight/2+'px':'50%');
    scene.style.transform='perspective(1200px) scale(.81) rotateX('+x+'deg) rotateY('+y+'deg)';
  };
  layer.onlostpointercapture=()=>start=null;
})();
