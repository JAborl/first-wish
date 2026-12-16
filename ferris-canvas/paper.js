import { createMotionMusic } from '/lib/motion-music.js?v=silent1';

const $=id=>document.getElementById(id), {PI:pi,sin,cos}=Math,tau=pi*2;
const canvas=$('paper'),stage=$('stage'),ctx=canvas.getContext('2d',{alpha:true});
const music=createMotionMusic(stage,$('music'));
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const design={title:'Grande Roue'},white='#fffef8',foil='#be933e';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), smooth=x=>(x=clamp(x),x*x*(3-2*x));
const printMap=(fn,w=512,h=w)=>{
 const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);return c;
};
 function ink(g){
  g.lineCap='round';g.lineJoin='round';
  return (d,w=4,c=white,fill=false)=>{
   const path=new Path2D(d);g.strokeStyle=g.fillStyle=c;g.lineWidth=w;
   if(fill)g.fill(path);else g.stroke(path)
  }
 }
 function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
 const lace=printMap(g=>{
  g.scale(1.5,1.5);g.translate(512,512);const pen=ink(g);
  for(let i=0;i<12;i++){
   g.rotate(pi/6);
   pen('M0 -48 L0 -475 M-121 -451 Q0 -423 121 -451',11);
   for(const s of [-1,1]){
    g.save();g.scale(s,1);
    pen('M0 -481 Q55 -401 118 -448 L0 -48',10);
    pen('M0 -240 C112 -318 45 -409 0 -443 C-7 -388 87 -365 39 -320 C12 -300 6 -343 27 -344 C45 -343 40 -320 30 -329',7);
    pen('M0 -355 C72 -375 66 -445 85 -420 C107 -390 57 -381 71 -406 M0 -277 Q15 -343 0 -385 M0 -420 Q17 -430 0 -454',6);
    pen('M0 -158 C87 -254 30 -301 8 -256 C-5 -223 38 -223 30 -247 Q25 -258 20 -246',7);
    pen('M14 -82 C9 -264 74 -314 61 -198 Q52 -130 14 -82',5,foil,true);
    pen('M14 -82 C9 -264 74 -314 61 -198 Q52 -130 14 -82',10);
    for(let j=0;j<5;j++){
     const x=j*24,y=-478+39*sin(pi*x/125);
     dot(g,x,y,23,white);dot(g,x,y,7,foil)
    }
    g.restore()
   }
   dot(g,0,-475,19,white);dot(g,0,-475,8,foil)
  }
  dot(g,0,0,108,white);
  for(let i=0;i<24;i++){g.rotate(pi/12);dot(g,0,-103,14,white);dot(g,0,-103,6,foil)}
  dot(g,0,0,79,foil);dot(g,0,0,69,white)
 },1536);
 const support=printMap(g=>{
  g.scale(2,2);g.translate(200,84);const pen=ink(g);
  for(const s of [-1,1]){
   g.save();g.scale(s,1);
   const rail='M28 0 L145 512 M0 0 L42 514 M0 510 H162';
   pen(rail,27);pen(rail,2,foil);
   for(let j=1;j<=4;j++){
    g.save();g.translate(0,122*j);g.scale(.55+.15*j,.86);
    const curl='M0 0 C19 -33 43 40 74 -3 S135 -49 132 -14 Q121 11 108 -2 Q99 -17 117 -20 M0 0 C45 -38 9 -64 0 -67 M0 0 Q29 20 0 38';
    pen(curl,15);pen(curl,3,foil);g.restore()
   }
   g.restore()
  }
  dot(g,0,0,56,white);dot(g,0,0,43,foil);dot(g,0,0,34,white)
 },800,1280);
 const basket=printMap(g=>{
  const pen=ink(g);
  pen('M22 150 Q26 30 128 15 Q230 30 234 150 Z M128 16 Q32 118 128 150 Q224 118 128 16 M39 146 V302 H216 V146 M128 148 V309',14,foil);
  pen('M13 240 H243 V295 Q245 340 198 340 H58 Q13 340 13 295 Z',1,foil,true);
  for(let i=0;i<3;i++){g.save();g.translate(51+i*77,288);pen('M0 30 C-66 -19 0 -60 0 -10 C0 -60 66 -19 0 30',5,white);g.restore()}
 },256,352);
 const card=printMap((g,w,h)=>{
  g.fillStyle='#fffdf7';g.fillRect(0,0,w,h);g.translate(w/2,h/2);const pen=ink(g);
  pen('M0 -340V340',2,'#ded6c6');
  for(let i=0;i<12;i++){g.rotate(pi/6);pen('M0 -116 C-85 -139 9 -279 18 -192 Q24 -155 -8 -169 Q-19 -184 2 -183 M0 -116 Q-48 -76 0 -53 Q48 -76 0 -116',3,foil)}
 },1200,680);
 const cover=printMap((g,w,h)=>{
  g.fillStyle=white;g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=foil;g.lineWidth=3;
  for(const p of [24,36])g.strokeRect(p,p,w-2*p,h-2*p);
  g.translate(w/2,252);
  for(const r of [28,138,148]){g.beginPath();g.arc(0,0,r,0,tau);g.stroke()}
  for(let n=0;n<16;n++){
   g.rotate(pi/8);g.beginPath();g.moveTo(0,28);g.lineTo(0,148);g.stroke();
   g.beginPath();g.ellipse(0,85,15,48,0,0,tau);g.stroke()
  }
  g.textAlign='center';g.font='italic 80px Georgia';g.fillText(design.title,0,264,1020);
  g.font='26px Georgia';g.fillText('H A P P Y     B I R T H D A Y',0,332)
 },1200,680);

function toned(im,color,amount){
 const c=document.createElement('canvas');c.width=im.width;c.height=im.height;
 const g=c.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-atop';
 g.globalAlpha=amount;g.fillStyle=color;g.fillRect(0,0,c.width,c.height);return c;
}
const laceBack=toned(lace,'#81704b',.28),laceEdge=toned(lace,'#83795e',.48),supportBack=toned(support,'#82745c',.25);
const basketBack=toned(basket,'#7a5a29',.24),pageBack=toned(card,'#beb29b',.21);
const tiny=new Map();
const hint='轻点打开折纸，拖动可俯视',wish='又陪你绕过一年，下一圈也一起吧。';
let opened=false,spinning=false,progress=0,wheel=0,yaw=-.31,pitch=.94,drag=null,cameraFrom=.94,pStart=0;
let width=0,height=0,dpr=1,now=0,dirty=true,visible=true,data={},pics=[],activePhoto=0,hit=[];
let phase='closed';
function sync(){
 const moving=Math.abs(progress-(opened?1:0))>.00001;
 const next=moving?(opened?'opening':'closing'):(opened?'open':'closed');
 if(next!==phase)phase=next;
 stage.dataset.state=phase;
 stage.dataset.renderer='canvas2d';
 $('action').textContent=opened?'关闭折纸':'打开折纸';
 canvas.setAttribute('aria-expanded',String(opened));
 $('spin').hidden=!opened;
 $('spin').disabled=progress<1;
 $('spin').textContent=spinning?'暂停旋转':'旋转摩天轮';
 $('note').textContent=opened?(data.blessing||wish):hint;
 document.body.classList.toggle('open',opened);
}
function toggle(){
 music.arm();cameraFrom=pitch;pStart=smooth(progress);opened=!opened;spinning=false;dirty=true;sync();
}
function spin(){
 if(!opened||progress<1)return;
 music.arm();spinning=!spinning;dirty=true;sync();
}
function reset(){
 pitch=opened?.19:.94;yaw=-.31;dirty=true;
}
function apply(d){
 data=d||{};
 $('to').textContent=(data.name||'披萨')+'，生日快乐';
 $('signature').textContent=data.from?'— '+data.from:'';
 const list=(Array.isArray(data.photos)?data.photos:[]).filter(s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(s)).slice(0,6);
 if(list.length!==pics.length||list.some((x,i)=>x!==pics[i])){
  pics=list;activePhoto=0;tiny.clear();
  for(const p of list){
   const img=new Image();img.onload=()=>{
    if(!pics.includes(p))return;
    const thumb=printMap((g,w,h)=>{
     g.fillStyle='#fffaf1';g.fillRect(0,0,w,h);g.save();g.beginPath();g.rect(9,8,w-18,h-23);g.clip();
     const a=Math.max((w-18)/img.width,(h-23)/img.height);
     g.drawImage(img,(w-img.width*a)/2,(h-7-img.height*a)/2,img.width*a,img.height*a);
     g.restore();
    },128,128);
    tiny.set(p,thumb);dirty=true;
   };img.src=p;
  }
 }
 $('extra').hidden=!pics.length;sync();dirty=true;
}
function photo(i){
 if(!pics.length)return;
 activePhoto=i%pics.length;const z=$('zoom');
 z.querySelector('img').src=pics[activePhoto];
 z.querySelector('span').textContent=(data.memories||'').split('\n')[activePhoto]||'轻点收起';
 z.hidden=false;z.focus();
}
$('zoom').onclick=()=>{$('zoom').hidden=true;canvas.focus()};
$('extra').onclick=()=>photo(activePhoto);$('action').onclick=toggle;$('spin').onclick=spin;$('reset').onclick=reset;
function rx(p,a){return [p[0],p[1]*cos(a)-p[2]*sin(a),p[1]*sin(a)+p[2]*cos(a)]}
function rz(p,a){return [p[0]*cos(a)-p[1]*sin(a),p[0]*sin(a)+p[1]*cos(a),p[2]]}
function rend(){
 if(!width||!height)return;
 const p=smooth(progress), rise=smooth(Math.max(0,(p-.12)/.88)), lift=2.22*(1-p);
 const sf=Math.min(width/(9.15-.12*p),height/(6.52+.10*sin(pitch)**2));
 const ox=width*.5,oy=height*(.515-.018*p);
 const v=vec=>{
  const a=[vec[0]*cos(yaw)+vec[2]*sin(yaw),vec[1]+lift,-vec[0]*sin(yaw)+vec[2]*cos(yaw)];
  const b=rx(a,pitch), k=10/(10-b[2]);
  return [ox+b[0]*sf*k,oy-b[1]*sf*k,b[2]];
 };
 const prop=(x,y,z)=>{
  const q=rx([x*(.78+.22*rise),(y+2.27)*(.75+.25*rise),z*(.006+.994*rise)],(1-rise)*pi*.5);
  return [q[0],q[1]-2.27,q[2]-1.67*(1-rise)];
 };
 const moveLid=(u,vv,side=0)=>{
  const q=rx([u,side,vv],-p*134*pi/180);
  return [q[0],q[1]-2.21,q[2]-2.155];
 };
 const draw=[];
 function tile(im,coords,u0,v0,du,dv){
  const [a,b,c,d]=coords, zz=(a[2]+b[2]+c[2]+d[2])/4;
  draw.push([zz,()=>{
   if(du===1&&dv===1){
    ctx.save();ctx.transform(b[0]-a[0],b[1]-a[1],c[0]-a[0],c[1]-a[1],a[0],a[1]);
    ctx.drawImage(im,0,0,1,1);ctx.restore();return;
   }
   const triangle=(A,B,C,origin,x,y)=>{
    const mx=(A[0]+B[0]+C[0])/3,my=(A[1]+B[1]+C[1])/3;
    ctx.save();ctx.beginPath();
    [A,B,C].forEach((q,i)=>{
     const dx=q[0]-mx,dy=q[1]-my,n=Math.max(1,Math.hypot(dx,dy));
     ctx[i?'lineTo':'moveTo'](q[0]+dx*.75/n,q[1]+dy*.75/n);
    });
    ctx.closePath();ctx.clip();
    ctx.transform(x[0],x[1],y[0],y[1],origin[0],origin[1]);
    ctx.drawImage(im,-u0/du,-v0/dv,1/du,1/dv);ctx.restore();
   };
   triangle(a,b,c,a,[b[0]-a[0],b[1]-a[1]],[c[0]-a[0],c[1]-a[1]]);
   triangle(b,d,c,[b[0]+c[0]-d[0],b[1]+c[1]-d[1]],[d[0]-c[0],d[1]-c[1]],[d[0]-b[0],d[1]-b[1]]);
  }]);
 }
 function plane(im,map,nx=1,ny=1){
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
   const u=x/nx, vv=y/ny,du=1/nx,dv=1/ny;
   tile(im,[v(map(u,vv)),v(map(u+du,vv)),v(map(u,vv+dv)),v(map(u+du,vv+dv))],u,vv,du,dv);
  }
 }
 function flat(im,cx,cy,z,w,h,angle=0,counter=false){
  plane(im,(u,vv)=>{
   const a=rz([(u-.5)*w,(.5-vv)*h,0],counter?0:angle);
   const b=counter?[cx,cy,z]:rz([cx,cy,z],angle);
   return prop(a[0]+b[0],a[1]+b[1],a[2]+b[2]);
  });
 }
 function strut(A,B,color,w,transform=prop){
  const a=v(transform(...A)),b=v(transform(...B));
  draw.push([(a[2]+b[2])*.5,()=>{
   ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineWidth=Math.max(.65,w*sf);ctx.strokeStyle=color;ctx.lineCap='round';ctx.stroke();
  }]);
 }
 const floor=(u,vv,l=0)=>[(u-.5)*7.6,-2.28+l,(-.5+vv)*4.31];
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
 ctx.save();ctx.scale(1,.43);
 const shade=ctx.createRadialGradient(width*.52,height*1.84,1,width*.52,height*1.84,Math.min(width,height)*.55);
 shade.addColorStop(0,'#6d59442e');shade.addColorStop(1,'#6d594400');ctx.fillStyle=shade;
 ctx.fillRect(0,0,width,height/.43);ctx.restore();
 plane(pageBack,(u,vv)=>floor(u,vv,-.055),5,4);
 plane(card,(u,vv)=>floor(u,vv),5,4);
 // The underlying sheet always sits behind the model; do not interleave its tiles with the lid.
 for(const [,fn] of draw)fn();
 draw.length=0;
 // Choose the facing side of the cover. Keeping only one surface avoids texture z-fighting.
 const A=v(moveLid(-3.8,0)),B=v(moveLid(3.8,0)),C=v(moveLid(-3.8,4.31));
 const outward=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])>0;
 plane(outward?cover:pageBack,(u,vv)=>moveLid((u-.5)*7.6,vv*4.31,outward?.025:-.026),6,4);
 hit=[];
 if(p>.025){
  for(const side of [-1,1]){
   const z=side*.37, face=(side*(sin(yaw))<0?lace:side>0?lace:laceBack);
   plane(laceEdge,(u,vv)=>{const q=rz([(u-.5)*4.32,(.5-vv)*4.32,0],wheel);return prop(q[0]+.012,q[1]+.468,z-.017)});
   plane(face,(u,vv)=>{const q=rz([(u-.5)*4.32,(.5-vv)*4.32,0],wheel);return prop(q[0],q[1]+.48,z)});
   plane(side>0?support:supportBack,(u,vv)=>prop((u-.5)*2.05,-.73+(.5-vv)*3.28,side*.65));
   for(const x of [-.74,.74])strut([x,-2.17,side*.62],[0,.47,side*.62],'#ede4cc',.036);
   strut([-1.0,-2.20,side*.67],[1.0,-2.20,side*.67],'#eee3cb',.071);
  }
  strut([0,.48,-.71],[0,.48,.71],'#b08b45',.17);
  for(let j=0;j<12;j++){
   const a=j*pi/6+wheel,x=2.09*cos(a),y=.48+2.09*sin(a);
   flat(basketBack,x,y-.29,-.255,.52,.71,0,true);
   flat(basket,x,y-.29,.255,.52,.71,0,true);
   for(const dx of [-.19,.19])strut([x+dx,y-.38,-.25],[x+dx,y-.38,.25],'#b68c42',.035);
   const i=Math.floor(j/2)%Math.max(1,pics.length);
   const t=tiny.get(pics[i]);if(j%2===0&&t)flat(t,x,y-.30,.42,.30,.30,0,true);
   if(pics.length){
    const n=v(prop(x,y-.30,.45));
    hit.push([n[0],n[1],n[2],i]);
   }
  }
 }
 draw.sort((a,b)=>a[0]-b[0]);for(const [,fn] of draw)fn();
}
function resize(){
 width=canvas.clientWidth;height=canvas.clientHeight;dpr=Math.min(devicePixelRatio||1,1.7);
 if(width&&height){canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr)}
 dirty=true;
}
function frame(t){
 const dt=Math.min(.05,(t-(now||t))/1000);now=t;
 if(visible&&width&&height){
  const before=progress,target=opened?1:0;
  progress=reduced.matches?target:clamp(progress+(opened?1:-1)*dt/1.45);
  if(progress!==before){
   const pp=smooth(progress);if(!drag)pitch=progress===target?(opened?.19:.94):cameraFrom+((opened?.19:.94)-cameraFrom)*(pp-pStart)/((opened?1:0)-pStart||1);
   dirty=true;sync();
  }
  if(spinning){wheel=(wheel+dt*tau/36)%tau;dirty=true}
  if(dirty){rend();dirty=false}
 }
 music.setMotion(visible&&(phase==='opening'||phase==='closing'||spinning));
 requestAnimationFrame(frame);
}
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;now=0;dirty=true;if(!visible)music.setMotion(false)}).observe(stage);
canvas.addEventListener('pointerdown',e=>{
 if(drag||e.pointerType==='mouse'&&e.button!==0&&e.button!==1)return;
 if(e.button===1)e.preventDefault();canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,ax:yaw,ay:pitch,moved:false};
});
canvas.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(Math.hypot(dx,dy)>8)drag.moved=true;
 if(drag.moved){yaw=drag.ax+dx*tau/Math.max(1,width*.95);pitch=clamp(drag.ay+dy*pi/Math.max(1,height),.08,pi/2);dirty=true}
});
canvas.addEventListener('pointerup',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const mover=drag.moved;drag=null;if(mover||e.button===1)return;
 const r=canvas.getBoundingClientRect(),x=e.clientX-r.x,y=e.clientY-r.y;
 const item=opened&&pics.length&&hit.filter(a=>Math.hypot(a[0]-x,a[1]-y)<Math.max(9,width*.024)).sort((a,b)=>b[2]-a[2])[0];
 if(item)photo(item[3]);else toggle();
});
for(const ev of ['pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>{drag=null});
canvas.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)toggle()});
canvas.addEventListener('keydown',e=>{if(!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toggle()}});
apply({from:'汉堡包'});resize();requestAnimationFrame(frame);
window.CardHost.start(apply);
