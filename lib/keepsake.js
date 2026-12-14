(async()=>{
const $=id=>document.getElementById(id),kind=document.body.className;
let renderer;
try{
 if(!window.THREE)await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='/vendor/three.min.js';s.onload=ok;s.onerror=fail;document.head.append(s)});
 renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
}catch{await import('/lib/paper-backup.js');return}
const T=THREE,pi=Math.PI,tau=2*pi, sin=Math.sin,cos=Math.cos;
const [edition,title,cta,wish,tilt,turn,span]={
 bloom:['01   /   BOTANIQUE','Pour toi','让花绽放','愿你按自己的花期开，不必赶上谁的春天。',.07,-.11,5.4],
 orbit:['02   /   OBSERVATORY','Clair de lune','启动星轨','和你一起绕太阳又转了一圈。下一圈，还想在你身边。',.12,-.21,5.65],
 vinyl:['03   /   STEREO   33⅓','Birthday LP','放下唱针','你喜欢的那一段，我想再听一遍。生日快乐。',.15,-.22,5.9],
 cake:['04   /   PÂTISSERIE','Bon anniversaire','吹灭蜡烛','一愿你健康，二愿你自在，三愿明年还能陪你吹蜡烛。',.24,-.16,5.78],
 shell:['05   /   NACRE','La perle','唤醒珍珠','海浪把漫长的岁月，磨成了一颗只属于你的珍珠。',.3,-.18,5.7]
}[kind];
const main=document.querySelector('main');
document.body.classList.add('atelier');
main.innerHTML='<div class="folio">'+edition+'</div><div class="display">'+title+'</div><h1 id="to"></h1><div id="stage"></div><div class="caption"><div id="note" aria-live="polite"></div><div id="signature"></div></div><nav><button id="fold">收起</button><button id="action"></button></nav>';
const stage=$('stage');stage.append(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,70);camera.position.z=10;
function place(parent,o,x=0,y=0,z=0){parent.add(o);o.position.set(x,y,z);return o}
const group=(p,...xyz)=>place(p,new T.Group(),...xyz);
const root=group(scene),model=group(root);
const mat=(color,metalness=.14,roughness=.5)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide});
const gold=mat(0xeeb969,.71,.25),cream=mat(0xffedcf),green=mat(0x345d43),rose=mat(0xed9897),dark=mat(0x181324),brass=mat(0xb16a36,.52,.3);
const mesh=(p,g,m,...xyz)=>place(p,new T.Mesh(g,m),...xyz);
const sphereGeo=new T.SphereGeometry(1,28,18);
function oval(p,m,x,y,z,a,b=a,c=a){const o=mesh(p,sphereGeo,m,x,y,z);o.scale.set(a,b,c);return o}
const ring=(p,r,t,m,x=0,y=0,z=0)=>mesh(p,new T.TorusGeometry(r,t,10,88),m,x,y,z);
const cyl=(p,r,h,m,x,y,z,base=r)=>mesh(p,new T.CylinderGeometry(r,base,h,64),m,x,y,z);
function disc(p,r,h,m,x,y,z){const d=cyl(p,r,h,m,x,y,z);d.rotation.x=pi/2;return d}
function bar(p,m,a,b,r){const v=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(v),o=cyl(p,r,d.length(),m,...v.lerp(w,.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function tex(draw,w=512,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
const env=tex((c,w,h)=>{
 c.fillStyle='#574b53';c.fillRect(0,0,w,h);
 for(const [x,y,a,b,color] of [[0,0,w,h*.39,'#fdf1da'],[40,70,95,220,'white'],[310,86,46,130,'#fff7e6'],[175,90,70,90,'#20151d'],[0,195,512,10,'#d99661']]){
 c.fillStyle=color;c.fillRect(x,y,a,b)}
},512,256);
env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
scene.add(new T.HemisphereLight(0xfff9f1,0xb899a2,1.12));
place(scene,new T.DirectionalLight(0xfff5e2,1.75),-4,6,5);
place(scene,new T.DirectionalLight(0xffdbce,2),3,2,-4);
const photo=new T.MeshBasicMaterial({side:T.FrontSide});
function frame(p,w,h,x,y,z,round=false){
 const f=group(p,x,y,z);
 if(round){disc(f,w/2+.042,.06,gold,0,0,0);ring(f,w/2,.026,cream,0,0,.05)}
 else mesh(f,new T.BoxGeometry(w+.1,h+.1,.07),cream);
 mesh(f,round?new T.CircleGeometry(w/2,72):new T.PlaneGeometry(w,h),photo,0,0,.041);
 return f
}
let data={},source,version=0;
function personalize(d){
 data=d;const name=d.name||'披萨';
 $('to').textContent=name+'，生日快乐';$('signature').textContent=d.from?'—  '+d.from:'';
 const key=d.photo||name;if(source===key){labels();return}
 source=key;const v=++version;
 function draw(img){
  if(v!==version)return;
  const map=tex((c,w,h)=>{
   if(img){const s=Math.max(w/img.width,h/img.height);c.drawImage(img,(w-img.width*s)/2,(h-img.height*s)/2,img.width*s,img.height*s);return}
   const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,({bloom:'#a01c40',vinyl:'#dd542e',cake:'#b5384d',orbit:'#203368',shell:'#378687'})[kind]);grad.addColorStop(1,'#24172a');
   c.fillStyle=grad;c.fillRect(0,0,w,h);c.translate(w/2,h/2);c.strokeStyle='#ecbd73';c.lineWidth=2;
   for(let i=0;i<36;i++){c.rotate(pi/18);c.beginPath();c.ellipse(0,0,w*.435,h*.33,0,0,tau);c.stroke()}
   c.fillStyle='#ffedc5';c.textAlign='center';c.textBaseline='middle';c.font='italic 114px Georgia,serif';c.fillText(name.slice(0,2),0,0,w*.58)
  },512,['bloom','cake','vinyl'].includes(kind)?640:512);
  renderer.domElement.dataset.image=img?String(img.width):"default";photo.map?.dispose();photo.map=map;photo.needsUpdate=true;dirty=true;
 }
 if(/^data:image\/(jpeg|png|webp);base64,/.test(d.photo||'')){const im=new Image;im.onload=()=>draw(im);im.onerror=()=>draw();im.src=d.photo}else draw();
 labels()
}
const tickers=[];
function star(p,x,y,z,r,m=gold){
 const shape=new T.Shape();
 for(let i=0;i<8;i++){const a=i*pi/4,b=i%2?r*.22:r;shape[i?'lineTo':'moveTo'](cos(a)*b,sin(a)*b*1.32)}
 shape.closePath();return mesh(p,new T.ExtrudeGeometry(shape,{depth:.025,bevelThickness:.012,bevelSize:.009,bevelSegments:2}),m,x,y,z)
}
function surface(p,m,fn,n=26,k=18){
 const g=new T.PlaneGeometry(1,1,n,k),pos=g.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/k));
 g.computeVertexNormals();return mesh(p,g,m)
}
if(kind==='bloom'){
 // Pleated wrapper, individually curved petals and a hand-tied silk bow.
 const blush=mat(0xf2c4a9),wine=mat(0x921333,.15,.34),red=mat(0xcf2854),leaf=mat(0x729568);
 const blooms=[];
 surface(model,blush,(u,v)=>{
  const a=u*tau,r=.47+v*.82+.045*cos(22*a);
  return [r*cos(a),-2.02+v*(1.89+.19*cos(5*a)),r*.68*sin(a)]
 },110,7);
 const palette=[cream,rose,wine,red,mat(0xffad84)];
 for(let i=0;i<16;i++){
  const a=i*2.4,x=1.66*cos(a),y=.73+sin(a)*1.12,z=-.35+sin(i*7)*.38;
  const l=group(model,x,y,z);l.rotation.z=-x*.52;
  surface(l,i%2?green:leaf,(u,v)=>[(u-.5)*.52*sin(pi*v),v*1.19-.48,.14*sin(v*pi)-.1*Math.abs(2*u-1)],6,9);
 }
 const petalGeo=surface(model,cream,(u,v)=>[(u-.5)*.53*Math.pow(sin(pi*v),.56),v*.60,.22*sin(v*pi)+.11*Math.abs(2*u-1)],8,10);
 model.remove(petalGeo);
 const coords=[[-.08,1.45,.03,.97,4],[.95,1.54,-.43,.86,0],[-1.25,1.15,-.13,.91,2],[-1.31,.69,.23,1.04,3],[-.59,1.53,-.16,1.15,1],[.34,1.21,-.42,1.02,2],[1.23,1.06,.07,1.03,4],[1.54,.36,.3,.79,0],[.72,.4,.72,1.17,3],[-.37,.67,.58,1.07,0],[-1.03,.03,.76,.86,1],[.12,-.05,.94,.79,2]];
 for(const [x,y,z,s,k] of coords){
  const f=group(model,x,y,z);f.rotation.set(-.19*y,.26*x,x);blooms.push([f,s,x]);
  bar(model,green,[0,-1.45,0],[x,y,z],.026);
  for(let j=0;j<18;j++){
   const a=j*2.4,r=1-j*.034;
   const pet=mesh(f,petalGeo.geometry,palette[k],0,0,j*.014);
   pet.rotation.order='ZXY';pet.rotation.z=a;pet.rotation.x=j*.041;pet.scale.setScalar(r)
  }
  oval(f,gold,0,0,.44,.075);
 }
 const pic=frame(model,1.08,1.35,.42,-.86,1.14);pic.rotation.z=-.14;
 for(const side of [-1,1]){
  surface(model,wine,(u,v)=>[-.54+side*(.17+.43*u),-1.19-u*.92,.84+.15*sin(u*7)+.13*v].map((n,i)=>i===0?n+(v-.5)*.27:n));
  surface(model,wine,(u,v)=>[-.54+side*.67*sin(pi*u),-1.15+.19*sin(tau*u)+.36*(v-.5),1.05+.24*cos(tau*u)])
 }
 oval(model,wine,-.54,-1.16,1.22,.19,.17,.17);
 tickers.push((t,a,c)=>{for(const [f,s,x] of blooms){f.scale.setScalar(s*(.95+.26*a)*(1-.79*c));f.position.x=x*(1-.63*c);f.rotation.y=.26*x+.08*sin(t*1.4+x)}pic.position.y=-.86+a*.32;pic.position.z=1.14+a*.64})
}
if(kind==='orbit'){
 const blue=mat(0x14233d,.45,.3);
 const moon=group(model);const marble=mat(0xf2d695,.26,.59);
 oval(moon,marble,0,0,0,1.28);
 for(let i=0;i<66;i++){
  const y=1-2*(i+.5)/66,a=i*2.4,r=Math.sqrt(1-y*y);
  const spot=oval(moon,brass,1.27*r*cos(a),1.27*y,1.27*r*sin(a),.055+.08*(i%5)/5,.11,.017);spot.lookAt(0,0,0)
 }
 const medal=frame(moon,1.95,1.95,0,0,1.29,true);
 ring(medal,1.067,.038,gold,0,0,.02);
 const hoops=[];
 for(let j=0;j<3;j++){
  const f=group(model,0,0,-.6);hoops.push(f);
  ring(f,1.7+j*.32,j===2?.038:.015,gold);
  for(let i=0;i<12;i++){
   const a=i*pi/6,r=1.7+j*.32;
   oval(f,i%4===0?cream:gold,r*cos(a),r*sin(a),0,i%4===0?.072:.023)
  }
  if(j===1)oval(f,blue,2.02,0,0,.22);
  if(j===2)star(f,0,2.34,0,.22)
 }
 for(let i=0;i<28;i++){const a=i*2.4,r=1.65+.82*(i%7)/7;star(model,r*cos(a),r*sin(a),sin(i*3)*.92,.028+i%4*.019)}
 const glow=place(model,new T.PointLight(0xffc14e,0,6),1.3,1.4,1.9);
 tickers.push((t,a,c)=>{hoops.forEach((h,i)=>{h.rotation.set((1-c)*[.56,-.32,.1][i],(1-c)*[.3,.63,.08][i],t*.09*(i%2?1:-1)+a*pi*(i+1))});glow.intensity=a*6;moon.rotation.y=pi*c;medal.position.z=1.29+.08*a})
}
if(kind==='vinyl'){
 const cover=group(model,-.82,0,.28),record=group(model,.85,0,-.06);
 const coral=mat(0xee573b),black=mat(0x17161c,.34,.25);
 mesh(cover,new T.BoxGeometry(3.02,3.36,.18),coral);
 const sleeve=tex((c,w,h)=>{
  c.fillStyle='#f6e2bb';c.fillRect(0,0,w,h);c.fillStyle='#201a27';c.font='bold 98px Georgia';c.fillText('SIDE A',24,108);
  c.font='21px monospace';c.fillText('STEREO   /   33 RPM',29,152);
  c.fillStyle='#cc3821';c.fillRect(0,185,w,h);
  for(let i=0;i<17;i++){c.strokeStyle='#ffdca2';c.lineWidth=2;c.beginPath();c.arc(w/2,410,140+i*9,0,tau);c.stroke()}
 },512,570);
 mesh(cover,new T.PlaneGeometry(2.96,3.3),new T.MeshBasicMaterial({map:sleeve}),0,0,.095);
 const pic=frame(cover,1.61,2.01,.02,-.47,.16);pic.rotation.z=.065;
 disc(record,1.57,.13,black,0,0,0);
 const grooves=mat(0x34313b,.73,.24);
 for(let i=0;i<35;i++)ring(record,.54+i*.029,.008,grooves,0,0,.07);
 disc(record,.51,.02,coral,0,0,.08);ring(record,.44,.016,gold,0,0,.1);disc(record,.08,.04,cream,0,0,.1);
 star(record,0,.26,.1,.072,cream);
 const arm=group(model,2.12,1.62,.21);
 oval(arm,gold,0,0,0,.14);bar(arm,gold,[0,0,0],[.24,-1.55,0],.044);bar(arm,gold,[.24,-1.55,0],[.04,-1.86,0],.044);
 mesh(arm,new T.BoxGeometry(.16,.38,.14),black,.02,-1.88,0).rotation.z=-.5;
 let angle=0;
 tickers.push((t,a,c,dt)=>{angle+=dt*2.42*a;record.rotation.z=-angle;record.position.x=.78+.45*a-1.25*c;cover.position.x=-.82-.33*a+.82*c;arm.rotation.z=-a*.43;arm.position.x=2.12-1.34*c;arm.position.z=.21-.53*c})
}
if(kind==='cake'){
 const mint=mat(0x8ac9ae),berry=mat(0xb80f3e,.12,.25),icing=mat(0xfff5df,.04,.68);
 const tiers=[];
 for(let i=0;i<2;i++){
  const r=1.69-i*.52,y=-1.28+i*1.09;
  const f=group(model,0,y,0);tiers.push(f);
  cyl(f,r,1.08,i?cream:mint,0,0,0);
  for(let j=0;j<3;j++){ring(f,r+.015,.023,gold,0,-.48+j*.067,0).rotation.x=pi/2}
  cyl(f,r+.026,.13,icing,0,.51,0);
  for(let j=0;j<32;j++){
   const a=j*pi/16;
   oval(f,icing,r*cos(a),.45,r*sin(a),.155,.13+.11*(.5+.5*sin(a*11)),.11);
   if(j%2===0)oval(f,i?berry:rose,r*.89*cos(a),.645,r*.89*sin(a),.14,.15,.14);
   else oval(f,gold,r*.91*cos(a),.6,r*.91*sin(a),.063)
  }
 }
 cyl(model,2.01,.1,gold,0,-1.89,0);cyl(model,1.93,.08,cream,0,-1.82,0);
 for(let j=0;j<20;j++){
  const a=tau*j/20,x=1.7*cos(a),z=1.7*sin(a);
  const pin=group(tiers[0],x,-.07,z);pin.rotation.y=pi/2-a;
  if(j%2===0)star(pin,0,0,0,.105);else oval(pin,gold,0,0,0,.037);
 }
 const pic=frame(tiers[1],1.16,1.45,.15,1.44,-.43);pic.rotation.z=-.06;
 const flames=[];
 for(let i=0;i<3;i++){
  const x=[-.98,-.62,.89][i],h=[.88,.48,.75][i],p=group(tiers[1],x,.58,i===1?.61:.14);
  cyl(p,.065,h,rose,0,h/2,0);
  for(let j=0;j<5;j++)ring(p,.067,.013,gold,0,h*(j+.5)/5,0).rotation.x=1.33;
  cyl(p,.012,.13,dark,0,h+.04,0);
  const f=group(p,0,h+.19,0);flames.push(f);
  oval(f,new T.MeshBasicMaterial({color:0xffc433}),0,0,0,.086,.18,.086);
  oval(f,new T.MeshBasicMaterial({color:0xfffee3}),0,-.043,.049,.058,.104,.05);
  place(f,new T.PointLight(0xff9933,.58,1.8),0,.03,.18)
 }
 tickers.push((t,a,c)=>{tiers[1].position.y=-.19+.29*a-.91*c;pic.position.y=1.44+.22*a-.84*c;flames.forEach((f,i)=>{f.visible=i>=step;f.rotation.z=.13*sin(6*t+i)})})
}
if(kind==='shell'){
 const nacre=mat(0xe7b9ba,.27,.24),lip=mat(0xffe2cd,.4,.24);
 const lid=group(model,0,-.66,-1.37),bowl=group(model,0,-.66,-1.37);
 function lobe(p,top){
  const polar=(u,v)=>{
   const a=(u-.5)*2.85,r=v*(1+.052*cos(38*a));
   return [2.09*sin(a)*r,(top?-1:1)*(-.72*sin(v*pi)+.076*cos(38*a)*v),3.4*cos(a)*r]
  };
  surface(p,top?nacre:lip,polar,180,26);
  for(let i=0;i<17;i++){
   const u=.5+(i-8)*tau/38/2.85,pts=[];
   for(let j=0;j<=24;j++)pts.push(new T.Vector3(...polar(u,j/24)));
   mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,.018,6,false),i%2?cream:gold)
  }
  for(let i=0;i<77;i++)oval(p,i%2?cream:gold,...polar(i/76,1),.044)
 }
 lobe(lid,true);lobe(bowl,false);
 const pendant=group(lid,0,.44,1.86);pendant.rotation.x=pi/2;
 frame(pendant,1.61,1.61,0,0,.04,true);
 ring(pendant,.89,.042,gold);
 const pearl=mat(0xffdcee,.58,.19),jewel=group(model,0,-.54,.97);
 oval(jewel,pearl,0,0,0,.58);
 ring(jewel,.65,.021,gold).rotation.x=1.2;
 for(let i=0;i<10;i++)oval(model,pearl,1.12*cos(i*.68),-.72,.5+sin(i*.68),.12);
 for(let i=0;i<9;i++)star(model,1.74*cos(i*2.4),.8+.94*sin(i*2.4),.7,.05+.05*(i%3));
 tickers.push((t,a,c)=>{lid.rotation.x=-(1-c)*(1.26+.36*a);jewel.position.y=-.5+.29*a+.045*sin(2*t)-.21*c;jewel.scale.setScalar(1-.54*c);jewel.rotation.y=t*.6})
}
let step=0,a=0,c=1,closed=false,pitch=tilt,yaw=turn,drag=null,dirty=true,active=true,prev=0,time=0;
const count=kind==='cake'?3:1,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function labels(){
 const done=step===count;
 document.body.classList.toggle('open',done);
 $('action').textContent=done?'再玩一次':cta+(count===3?' · '+(3-step):'');
 $('action').hidden=closed;
 $('fold').textContent=closed?'展开':({orbit:'看月背',shell:'合上',vinyl:'收唱片',cake:'收起',bloom:'收拢'})[kind];
 $('note').textContent=done?(data.blessing||wish):'拖动旋转  ·  轻触'+({bloom:'花束',orbit:'星球',vinyl:'唱片',cake:'蛋糕',shell:'贝壳'}[kind])+'互动';
 dirty=true
}
function fold(){closed=!closed;step=0;labels();cardTone(closed?330:660)}
function play(){
 if(closed)return fold();
 if(step===count){step=0;labels();return}
 step++;labels();
 const notes=({bloom:[0,4,7,11,12],orbit:[0,7,14,19],cake:[step*3,step*3+7],shell:[12,9,7,4,12],vinyl:[0,0,2,0,5,4,null,0,0,2,0,7,5,null,0,0,12,9,5,4,2,null,10,10,9,5,7,5]})[kind];
 notes.forEach((n,i)=>{if(n!==null)cardTone(329.63*2**(n/12),i*(kind==='vinyl'?.23:.125),.54)});
 if(step===count&&!reduce)for(let i=0;i<22;i++){
 const dot=document.createElement('i');dot.className='spark';dot.textContent=i%2?'✦':'·';main.append(dot);
 dot.animate([{transform:'scale(.2)'},{transform:'translate('+cos(i)*45+'vw,'+sin(i)*38+'vh) rotate(145deg)',opacity:0}],{duration:1100+i*25,easing:'ease-out'}).onfinish=()=>dot.remove()
 }
}
$('fold').onclick=fold;$('action').onclick=play;
window.resetCard=()=>{pitch=tilt;yaw=turn;dirty=true};
stage.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;drag={x:e.clientX,y:e.clientY,pitch,yaw,id:e.pointerId};stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<6)return;
 drag.moved=true;yaw=drag.yaw+dx*tau/Math.min(375,stage.clientWidth*.84);pitch=drag.pitch+dy*tau/Math.min(375,stage.clientHeight*.84);dirty=true
};
stage.onpointerup=e=>{if(drag&&drag.id===e.pointerId){const tap=!drag.moved;drag=null;if(tap)play()}};
stage.onlostpointercapture=stage.onpointercancel=()=>drag=null;
function size(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(w,h,false);
 camera.aspect=w/h;camera.position.z=span/Math.min(camera.aspect,1)/(2*Math.tan(16*pi/180));camera.updateProjectionMatrix();dirty=true
}
new ResizeObserver(size).observe(stage);
new IntersectionObserver(([entry])=>{active=entry.isIntersecting;dirty=true}).observe(stage);
size();personalize({from:'汉堡包'});CardHost.start(personalize);
function render(now){
 requestAnimationFrame(render);
 if(!active||document.hidden||(!dirty&&now-prev<(reduce?85:32)))return;
 const dt=Math.min(.12,(now-prev)/1000);prev=now;time+=dt;
 const mix=reduce?1:1-Math.exp(-(time<1.3?3.7:5.3)*dt);
 a+=((step===count?1:0)-a)*mix;c+=((closed?1:0)-c)*mix;
 root.rotation.set(pitch,yaw,0);model.position.y=reduce?0:.038*sin(time*1.4);
 model.rotation.y=reduce?0:.052*sin(time*.86);
 for(const tick of tickers)tick(reduce?0:time,a,c,dt);
 if(dirty)stage.dataset.angles=[pitch,yaw].join(",");renderer.render(scene,camera);dirty=false
}
requestAnimationFrame(render);
})();
