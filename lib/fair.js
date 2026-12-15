(()=>{
const $=id=>document.getElementById(id),kind=document.body.className;
const [edition,title,action,hint,wish,tilt,turn,span]={
 instant:['17 · INSTANT','Time Machine','按下快门','轻点快门，等相纸显影','这一天的你，值得我珍藏好多年。',.15,-.23,5.5],
 butterfly:['18 · PAPILLON','Surprise!','拆开礼物','轻点礼盒，放飞蝴蝶','把一路的惊喜，悉数送给今天的你。',.39,-.42,5],
 ferris:['19 · SKYLINE','Midnight Ride','转一圈','拨动座舱，轻点放大回忆','又陪你绕过一年，下一圈也一起吧。',.035,-.16,6.32],
 capsule:['20 · LUCKY','Lucky Day','投币扭蛋','拖动旋钮或轻点投币','今天的好运全部归你。',.09,-.17,5.9],
 carousel:['21 · CAROUSEL','Music Box','启动八音盒','轻点木马，听一首生日曲','愿你长大一岁，依然把童心留在身边。',.12,-.22,6]
}[kind];
const main=document.querySelector('main');document.body.classList.add('atelier');
main.innerHTML='<div class="folio">'+edition+'</div><div class="display">'+title+'</div><h1 id="to"></h1><div id="stage"></div><div class="caption"><div id="note" aria-live="polite"></div><div id="signature"></div></div><nav><button id="extra">看照片</button><button id="action">'+action+'</button></nav><button id="zoom" hidden><img alt="回忆照片"><span>轻点收起</span></button>';
const stage=$('stage'),T=window.THREE,pi=Math.PI,tau=pi*2,{sin,cos}=Math;
let renderer,data={},pics=[],images=[],epoch=0;
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{}
if(renderer){stage.append(renderer.domElement);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))}
const scene=renderer?new T.Scene():null,camera=renderer?new T.PerspectiveCamera(32,1,.1,70):null;
let elapsed=0,time=0,phase=0,pick=0,playing=false,yaw=turn,pitch=tilt,drag,visible=true,prev=0,update=()=>{},start=()=>{},decorate=()=>{},hit=()=>null,move=()=>false,scale=span;
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function label(s){$('note').textContent=s||data.blessing||wish}
function show(i=pick){if(!pics.length)return;$('zoom').querySelector('img').src=pics[i%pics.length];$('zoom').querySelector('span').textContent=(data.memories||'').split('\n')[i%pics.length]||'轻点收起';$('zoom').hidden=false}
$('zoom').onclick=()=>$('zoom').hidden=true;
$('extra').onclick=()=>show();
function apply(d){
 data=d;$('to').textContent=(d.name||'披萨')+'，生日快乐';$('signature').textContent=d.from?'— '+d.from:'';
 const list=(Array.isArray(d.photos)?d.photos:[]).filter(x=>/^data:image\/(jpeg|png|webp);base64,/.test(x)).slice(0,6);
 if(list.length!==pics.length||list.some((x,i)=>pics[i]!==x)){
  pics=list;const token=++epoch;images=[];pick=0;
  pics.forEach((src,i)=>{const im=new Image;im.onload=()=>{if(token===epoch){images[i]=im;decorate()}};im.src=src})
 }
 $('extra').hidden=!pics.length;
 if(!phase)label(hint);else if(kind!=='capsule')label();
 decorate()
}
function notes(ns){ns.forEach((v,i)=>cardTone(329.63*2**(v/12),i*.115,.38))}
function burst(x=50,y=40){
 for(let i=0;i<28;i++){
 const dot=document.createElement('i');dot.className='spark';dot.style.cssText='top:'+y+'%;left:'+x+'%;color:'+['#ffbc41','#fffbe0','#ff7691','#75ded5'][i%4];dot.textContent=i%3?'✦':'●';main.append(dot);
 const a=i*2.4,r=14+i%7*3;
 dot.animate([{transform:'scale(.2)'},{transform:'translate('+cos(a)*r+'vmin,'+sin(a)*r+'vmin) rotate(200deg)',opacity:0}],{duration:1100+i*18,easing:'ease-out'}).onfinish=()=>dot.remove()
 }
}
function prizes(){const options=(data.prizes||'一顿大餐\n一次电影约会\n一个拥抱').split('\n').map(x=>x.trim()).filter(Boolean);return options[Math.floor(Math.random()*options.length)]||'一个拥抱'}
if(!renderer){
 stage.innerHTML='<img src="/'+kind+'/still.png" alt="生日贺卡">';
 start=()=>{phase++;burst();notes([0,4,7,12]);label(kind==='capsule'?prizes():null);if(pics.length)stage.querySelector('img').src=pics[pick++%pics.length]};
 $('action').onclick=stage.onclick=start;apply({from:'汉堡包'});CardHost.start(apply);return
}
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

const box=(p,m,w,h,d,...a)=>mesh(p,new T.BoxGeometry(w,h,d),m,...a);
const coral=mat(0xe75242),teal=mat(0x167e82),mint=mat(0x8edacd),ivory=mat(0xfffafa),pink=mat(0xec72a1),violet=mat(0x79548b);
const palette=[coral,teal,gold,pink,mint,violet];
const targets=[],slots=[];
function panel(p,w,h,x,y,z,index,round=false){
 const f=group(p,x,y,z);
 if(round)disc(f,w/2+.04,.055,gold,0,0,0);else box(f,ivory,w+.09,h+.09,.052,0,0,0);
 const face=mesh(f,round?new T.CircleGeometry(w/2,48):new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(),0,0,.029);
 face.userData.index=index;targets.push(face);slots.push(face);return f
}
function paint(){
 for(const f of slots){
  const i=f.userData.index,im=images[i%pics.length],text=(data.name||'披萨');
  if(f.last===im&&f.lastText===text&&f.material.map)continue;
  f.last=im;f.lastText=text;f.material.map?.dispose();
  f.material.map=tex((g,w,h)=>{
   if(im){g.drawImage(im,0,0,w,h);return}
   g.fillStyle=['#f5ac77','#579aa1','#d97488','#796397','#67916b','#e7b851'][i%6];g.fillRect(0,0,w,h);
   g.fillStyle='#fff3ce';g.beginPath();g.arc(256,213,132,0,tau);g.fill();
   g.fillStyle='#284453';g.textAlign='center';g.font='italic 112px Georgia';g.fillText(['♡','✦','♫','☾','✿','☆'][i%6],256,250);
   g.font='bold 62px serif';g.fillText(text,256,437,449)
  });f.material.needsUpdate=true
 }
 stage.dataset.photos=images.filter(Boolean).length
}
decorate=paint;
const ray=new T.Raycaster();
hit=e=>{const b=stage.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},camera);return ray.intersectObjects(targets,false)[0]?.object};
function halo(p,r,y,m=gold){const o=ring(p,r,.038,m,0,y,0);o.rotation.x=pi/2;return o}
function lights(p,n,r,y){for(let i=0;i<n;i++)oval(p,i%2?gold:ivory,r*cos(i*tau/n),y,r*sin(i*tau/n),.052)}
function cardText(p,text,w,h,x,y,z){
 const map=tex((g,W,H)=>{g.fillStyle='#ffdc84';g.textAlign='center';g.font='bold 72px Georgia';g.fillText(text,W/2,90,W-15)},640,128);
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z)
}
if(kind==='instant'){
 const cam=group(model,0,-.32,0);
 box(cam,cream,3.64,2.17,1.39,0,.19,0);box(cam,dark,3.71,.59,1.5,0,-1,0);
 box(cam,coral,3.69,.11,1.47,0,-.72,0);box(cam,dark,2.34,.13,.45,0,1.275,0);
 box(cam,dark,.8,.48,.16,-1.18,.813,.71);box(cam,mint,.63,.33,.17,-1.18,.813,.73);
 const flash=mat(0xffecad);box(cam,flash,.78,.4,.12,1.15,.86,.74);
 for(let i=0;i<6;i++)box(cam,brass,.012,.39,.03,.87+i*.11,.86,.81);
 for(let i=0;i<5;i++)box(cam,[coral,gold,mint,teal,violet][i],.13,1.33,.026,.89+i*.13,-.03,.7);
 for(const [r,z,m] of [[.88,.77,dark],[.74,.94,gold],[.7,1.03,dark],[.5,1.14,teal],[.43,1.23,dark]])disc(cam,r,.21,m,0,.03,z);
 oval(cam,mint,-.13,.19,1.34,.091);disc(cam,.21,.19,coral,-1.3,-.07,.76);
 cardText(cam,'INSTANT     /     35',1.8,.34,0,-1,.76);
 const paper=panel(cam,1.76,1.76,0,.17,0,0);box(paper,ivory,1.85,.3,.05,0,-1.04,0);
 const face=slots[0];face.material.transparent=true;
 start=()=>{if(phase&&elapsed<1.5)return;pick=phase?(pick+1)%Math.max(pics.length,5*(pics.length===0)):0;phase=1;elapsed=0;face.userData.index=pick;face.lastText=null;paint();notes([14,2]);cardTone(125,.04,.1);$('action').textContent='再拍一张';label()};
 update=()=>{const k=phase?smooth(elapsed/1.2):0;paper.position.y=.23+k*2.24;paper.visible=!!phase;face.material.opacity=smooth((elapsed-.71)/1.3);cam.position.y=-.96*k;scale=5.45+.87*k;flash.emissive.setScalar(phase&&elapsed<.17?3:0)}
}
if(kind==='butterfly'){
 const walls=[],wings=[],lid=group(model);
 box(model,rose,2.35,.12,2.35,0,-1,0);
 for(let i=0;i<4;i++){
  const corner=group(model);corner.rotation.y=i*pi/2;
  const wall=group(corner,0,-.95,1.15);walls.push(wall);
  box(wall,pink,2.3,2.15,.08,0,1.075,0);box(wall,gold,.32,2.15,.03,0,1.075,.05);
  const photo=panel(wall,1.84,1.84,0,1.07,-.08,i);photo.rotation.y=pi;
 }
 box(lid,rose,2.51,.37,2.51,0,1.31,0);
 for(let i=0;i<2;i++){const g=group(lid);g.rotation.y=i*pi/2;box(g,gold,.34,.39,2.53,0,1.32,0)}
 for(const side of [-1,1]){const loop=ring(lid,.45,.09,gold,.43*side,1.79,0);loop.scale.y=.55;loop.rotation.z=side*.43}
 oval(lid,coral,0,1.68,0,.2);
 const cake=group(model,0,-.92,0);
 for(let i=0;i<2;i++){const r=.91-i*.28;cyl(cake,r,.57,i?rose:cream,0,.3+i*.57,0);halo(cake,r,.16+i*.57);lights(cake,17,r,.53+i*.57)}
 cyl(cake,.06,.5,teal,0,1.4,0);oval(cake,gold,0,1.76,0,.092,.17,.092);
 for(let i=0;i<9;i++){
  const b=group(model),parts=[];oval(b,brass,0,0,0,.027,.19,.03);
  for(const side of [-1,1]){
   const w=group(b);parts.push(w);
   for(const [x,y,r] of [[.17,.115,.181],[.126,-.11,.119]]){
    const pet=oval(w,palette[i%6],side*x,y,0,r,r*1.22,.024);pet.rotation.z=-side*.7;
    oval(w,cream,side*x*1.32,y,.021,r*.35,r*.45,.01)
   }
  }wings.push({b,parts})
 }
 let a=0;
 start=()=>{phase=1-phase;elapsed=0;notes(phase?[0,4,7,11,14]:[7,0]);if(phase)burst();$('action').textContent=phase?'收好礼物':action;label(phase?'':hint)};
 update=dt=>{
  a+=Math.sign(phase-a)*Math.min(dt*.78,Math.abs(phase-a));
  const k=smooth((a-.18)/.79);scale=5.5+3*k;model.rotation.x=.52*k;
  lid.position.y=4*smooth(a/.57);lid.rotation.z=.56*a;lid.scale.setScalar(1-smooth((a-.21)/.33));
  walls.forEach((w,i)=>w.rotation.x=k*pi*.485);
  wings.forEach(({b,parts},i)=>{const v=smooth((a-.14-i*.026)/.55),u=i*2.4+time*.35;
   b.scale.setScalar(v*1.32);b.position.set(3*v*cos(u),v*(2.3+.84*sin(time+i)),v*2.45*sin(u));b.rotation.z=.5*cos(u);parts.forEach((w,j)=>w.rotation.y=(j?1:-1)*(.72+.62*sin(time*12+i)))
  })
 }
}
if(kind==='ferris'){
 const rotor=group(model,0,.23,0),seats=[];
 for(const z of [-.35,.35]){
  for(const x of [-1.41,1.41])bar(model,gold,[x,-2.17,z],[0,.23,z],.071);
  for(const r of [1.84,2.03])ring(rotor,r,.035,gold,0,0,z);
  for(let i=0;i<12;i++)bar(rotor,i%2?cream:gold,[0,0,z],[2*cos(i*pi/6),2*sin(i*pi/6),z],.018)
 }
 box(model,teal,3.86,.21,1.4,0,-2.28,0);box(model,gold,4,.08,1.54,0,-2.41,0);
 for(let i=0;i<48;i++)oval(rotor,i%2?ivory:gold,2*cos(i*pi/24),2*sin(i*pi/24),.4,.057);
 disc(model,.35,.3,gold,0,.23,.52);disc(model,.25,.32,coral,0,.23,.54);
 for(let i=0;i<6;i++){
  const u=i*pi/3+pi/6,s=group(rotor,1.92*cos(u),1.92*sin(u),.49);seats.push(s);
  panel(s,.84,.84,0,-.14,.13,i);box(s,palette[i],1,.14,.49,0,-.63,0);
  cyl(s,.66,.32,palette[i],0,.44,0,.08).rotation.z=pi;
  oval(s,gold,0,.66,0,.074)
 }
 let angle=0,velocity=0,travel=0,miles=0;
 start=()=>{phase=1;elapsed=0;travel=0;velocity=0;notes([0,4,7,12]);label();$('action').textContent='重新转一圈'};
 move=(e,d,dx,dy)=>{if(!d.object)return false;const next=(d.x-e.clientX)*.019;velocity=(next-(d.prev||0))*24;angle+=next-(d.prev||0);miles+=Math.abs(next-(d.prev||0));d.prev=next;phase=0;return true};
 update=dt=>{
  if(phase===1){const next=tau*smooth(elapsed/6);angle+=next-travel;travel=next;if(elapsed>=6){phase=2;burst(25,27);burst(72,33);notes([12,16,19])}}
  else{angle+=velocity*dt;miles+=Math.abs(velocity*dt);velocity*=Math.exp(-dt*2.5);if(miles>=tau){miles=0;burst();notes([12,16,19]);label()}}
  rotor.rotation.z=angle;seats.forEach(s=>s.rotation.z=-angle+.055*sin(time*2+angle))
 }
}
if(kind==='capsule'){
 const red=mat(0xe73334,.25,.29);
 cyl(model,1.22,1.62,red,0,-1.16,0,1.5);halo(model,1.5,-1.94);halo(model,1.24,-.36);
 const glass=mat(0xb7edff,.2,.13);glass.transparent=true;glass.opacity=.18;glass.depthWrite=false;
 oval(model,glass,0,.91,0,1.62);
 cyl(model,.52,.22,red,0,2.39,0,.81);oval(model,gold,0,2.61,0,.16);
 const balls=[];
 for(let j=0;j<4;j++)for(let i=0;i<9;i++){
  const u=i*tau/9+j*.48,r=[.77,1.06,1.13,.82][j],p=group(model,r*cos(u),-.02+j*.48,r*sin(u));
  oval(p,palette[(i+j)%6],0,0,0,.304);halo(p,.301,0,cream);balls.push(p)
 }
 const dial=group(model,0,-.91,1.39);disc(dial,.42,.15,gold,0,0,0);box(dial,teal,.63,.145,.18,0,0,.12);targets.push(dial.children[0],dial.children[1]);
 box(model,dark,.91,.49,.12,0,-1.61,1.45);
 const ball=group(model);const top=mesh(ball,new T.SphereGeometry(.47,32,16,0,tau,0,pi/2),coral);
 mesh(ball,new T.SphereGeometry(.47,32,16,0,tau,pi/2,pi/2),cream);halo(ball,.47,0);
 const coin=disc(model,.27,.062,gold,.78,.12,1.65);
 const medal=panel(model,.79,.79,0,-.9,1.68,0,true);
 let spun=false;
 start=()=>{
 if(phase===1&&!spun)return;
 phase=phase===1?2:1;elapsed=0;spun=false;notes(phase===2?[4,7,12,16]:[3,8]);
 $('action').textContent=[action,'出蛋中…','再抽一次'][phase];$('action').disabled=phase===1;
 label(phase===2?'恭喜抽到「'+prizes()+'」 '+(data.blessing||wish):phase?'扭蛋正在滚出来…':hint);
 if(phase===2)burst()
 };
 move=(e,d,x,y)=>{if(!d.object)return false;dial.rotation.z=x*.04;if(!d.turned&&Math.abs(x)>40){d.turned=true;start()}return true};
 update=()=>{
 const k=phase===1?smooth((elapsed-.7)/.76):phase===2?1:0;
 coin.position.y=.27-.96*smooth(elapsed/.42);coin.visible=phase===1&&elapsed<.42;
 if(!drag)dial.rotation.z=phase===1?-tau*smooth(elapsed/.92):0;
 balls.forEach((b,i)=>b.position.y=-.02+Math.floor(i/9)*.48+(phase===1?.32*Math.abs(sin(elapsed*12+i))*(1-k):0));
 ball.visible=k>0;ball.scale.setScalar(k);ball.position.set(0,-1.6+.18*sin(k*pi),1.41+.98*k);
 top.position.y=phase===2?1.34*smooth(elapsed/.55):0;medal.visible=phase===2&&elapsed>.2;medal.position.z=2.44;
 if(k===1&&phase===1&&!spun){spun=true;$('action').disabled=false;$('action').textContent='打开扭蛋';label('轻点扭蛋，看看你的好运');notes([12])}
 }
}
if(kind==='carousel'){
 const rotor=group(model),horses=[];
 cyl(model,1.93,.34,teal,0,-2.07,0,2.08);halo(model,2.06,-2.21);halo(model,1.97,-1.94);
 cyl(rotor,1.96,.16,cream,0,-1.81,0);lights(rotor,30,1.97,-1.81);
 cyl(rotor,.26,3.46,gold,0,-.16,0);
 cyl(rotor,2.04,.37,mint,0,1.38,0);halo(rotor,2.06,1.19);halo(rotor,2.06,1.56);
 for(let i=0;i<16;i++){
  const u=i*tau/16;
  mesh(rotor,new T.CylinderGeometry(.09,2.19,1,6,1,false,u,tau/16),i%2?cream:teal,0,2.06,0);
  oval(rotor,gold,2.05*sin(u),1.38,2.05*cos(u),.11,.16,.11)
 }
 oval(rotor,gold,0,2.62,0,.17);lights(rotor,36,2.13,1.55);
 panel(rotor,.85,.85,0,.34,.34,0,true);
 for(let i=0;i<6;i++){
  const a=group(rotor);a.rotation.y=i*pi/3;
  cyl(a,.035,2.98,gold,0,-.27,1.43);
  const h=group(a,0,-.39,1.43);horses.push(h);
  const coat=i%2?ivory:cream;
  oval(h,coat,0,0,0,.47,.216,.17);
  oval(h,i%2?coral:teal,0,.145,0,.23,.112,.195);
  oval(h,coat,.32,.187,0,.16,.33,.133).rotation.z=.34;
  oval(h,coat,.506,.413,0,.233,.124,.134).rotation.z=-.36;
  oval(h,gold,.21,.313,0,.105,.257,.14).rotation.z=-.55;
  oval(h,coat,.371,.56,0,.052,.121,.054);
  for(const side of [-1,1]){
   oval(h,dark,.48,.46,.121*side,.024);
   for(const dir of [-1,1]){
    const x=dir*.27,z=side*.091,dx=side*.11+dir*.095;
    bar(h,coat,[x,0,z],[x+dx,-.245,z],.068);bar(h,coat,[x+dx,-.245,z],[x+dx-.078,-.45,z],.046);
    oval(h,gold,x+dx-.071,-.45,z,.068,.062,.063)
   }
  }
  oval(h,gold,-.49,-.04,0,.087,.258,.096).rotation.z=-.67
 }
 const plaque=group(model,0,1.18,2.12);box(plaque,gold,1.84,.45,.078,0,0,0);box(plaque,teal,1.78,.39,.086,0,0,0);let sign;decorate=()=>{paint();if(sign){sign.material.map.dispose();sign.material.dispose();sign.geometry.dispose();plaque.remove(sign)}sign=cardText(plaque,data.name||'披萨',1.65,.34,0,0,.05)};
 const tune=[0,0,2,0,5,4,null,0,0,2,0,7,5,null,0,0,12,9,5,4,2,null,10,10,9,5,7,5,null,null];
 let next=0,i=0;
 start=()=>{playing=!playing;phase=1;label();$('action').textContent=playing?'暂停音乐':'继续旋转';if(playing)cardTone(988);else window.stopCardAudio?.()};
 update=dt=>{if(!playing)return;rotor.rotation.y+=dt*.73;horses.forEach((h,j)=>h.position.y=-.31+.33*sin(time*2.7+j*pi));if(time>=next){next=time+.276;const n=tune[i++%tune.length];if(n!==null)cardTone(523.25*2**(n/12),0,.63)}}
}

function draw(now){
 requestAnimationFrame(draw);
 if(!visible||document.hidden||now-prev<30)return;
 const dt=Math.min((now-prev)/1000,.24);prev=now;time+=dt;elapsed+=dt;update(dt);
 root.rotation.set(pitch,yaw,0);
 camera.position.z=scale/Math.min(1,camera.aspect)/(2*Math.tan(16*pi/180));
 stage.dataset.phase=phase;stage.dataset.angle=[pitch,yaw].join(',');
 renderer.render(scene,camera)
}
new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;if(w&&h){camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}}).observe(stage);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;prev=performance.now();if(!visible&&playing)start()}).observe(stage);
window.resetCard=()=>{pitch=tilt;yaw=turn};
stage.onpointerdown=e=>{if(!e.isPrimary||e.button)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,pitch,yaw,object:hit(e)};stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(x,y)<6)return;drag.moved=true;
 if(move(e,drag,x,y))return;
 pitch=drag.pitch+y*tau/(stage.clientHeight*.83);yaw=drag.yaw+x*tau/(stage.clientWidth*.83)
};
stage.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag;drag=null;if(d.moved)return;
 if(pics.length&&d.object&&((kind==='butterfly'&&phase)||kind==='ferris'||(kind==='instant'&&phase&&elapsed>1.8)))show(d.object.userData.index);
 else start()
};
stage.onlostpointercapture=stage.onpointercancel=()=>drag=null;
$('action').onclick=()=>start();
apply({from:'汉堡包'});CardHost.start(apply);requestAnimationFrame(draw)
})();
