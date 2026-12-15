(()=>{
const $=id=>document.getElementById(id),kind=document.body.className;
const [edition,title,action,hint,wish,tilt,turn,span]={
 instant:['17 · INSTANT','Time Machine','按下快门','轻点快门，等相纸显影','这一天的你，值得我珍藏好多年。',.15,-.23,5.5],
 butterfly:['18 · PAPILLON','Surprise!','拆开礼物','轻点礼盒，放飞蝴蝶','把一路的惊喜，悉数送给今天的你。',.39,-.42,5],
 ferris:['19 · PAPER ART','Grande Roue','打开折纸','轻点打开折纸，向下拖动可俯视','又陪你绕过一年，下一圈也一起吧。',.19,-.31,6.29],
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
let dirty=true,elapsed=0,time=0,phase=0,pick=0,playing=false,yaw=turn,pitch=tilt,drag,visible=true,prev=0,update=()=>{},start=()=>{},decorate=()=>{},hit=()=>null,move=()=>false,scale=span;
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
// Studio lighting, paper grain and rounded edges
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const key=scene.children.find(o=>o.isDirectionalLight);
key.castShadow=true;key.shadow.mapSize.set(1024,1024);
Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.1,far:19});
key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.017;key.shadow.bias=-.00035;
const fibers=tex((c,w,h)=>{
 c.fillStyle='#f5eee0';c.fillRect(0,0,w,h);
 let seed=9;const random=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<46000;i++){
  const x=random()*w,y=random()*h;
  c.strokeStyle=i%3?'#5a321410':'#ffffffad';c.beginPath();c.moveTo(x,y);c.lineTo(x+random()*6-3,y+random()*5-2);c.stroke()
 }
});
fibers.wrapS=fibers.wrapT=T.RepeatWrapping;
function stock(color){const m=mat(color,0,.93);m.map=fibers;m.bumpMap=fibers;m.bumpScale=.034;return m}
function bevel(p,m,w,h,d,r,x,y,z){
 const shape=new T.Shape(),a=w/2-r,b=h/2-r;
 shape.moveTo(-a,-b);shape.lineTo(a,-b);shape.lineTo(a,b);shape.lineTo(-a,b);shape.closePath();
 return mesh(p,new T.ExtrudeGeometry(shape,{depth:d-2*r,bevelSize:r,bevelThickness:r,bevelSegments:5}),m,x,y,z-d/2+r)
}
function wire(p,m,points,r=.012){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),24,r,6,false),m)
}
function folded(p,m,fn,n=12,k=8){
 const geo=new T.PlaneGeometry(1,1,n,k),v=geo.attributes.position;
 for(let i=0;i<v.count;i++)v.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/k));
 geo.computeVertexNormals();return mesh(p,geo,m)
}
const enamel=(c)=>new T.MeshPhysicalMaterial({color:c,roughness:.31,clearcoat:.85,clearcoatRoughness:.19,side:T.DoubleSide});
const glow=new T.MeshBasicMaterial({color:0xffefbb});
const gleam=tex((g,w)=>{
 const grad=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);
 grad.addColorStop(0,'#ffefb9');grad.addColorStop(.2,'#ffae4660');grad.addColorStop(1,'#ff9f1800');g.fillStyle=grad;g.fillRect(0,0,w,w)
},64);
const aura=new T.SpriteMaterial({map:gleam,blending:T.AdditiveBlending,transparent:true,depthWrite:false});
function bulb(p,x,y,z,r=.045){
 oval(p,glow,x,y,z,r);const s=place(p,new T.Sprite(aura),x,y,z);s.scale.setScalar(r*7)
}
function star(p,m,x,y,z,r){
 const a=new T.Shape();for(let i=0;i<10;i++){const v=i*pi/5,b=i%2?r*.46:r;a[i?'lineTo':'moveTo'](b*sin(v),b*cos(v))}a.closePath();
 return mesh(p,new T.ExtrudeGeometry(a,{depth:.023,bevelThickness:.009,bevelSize:.008,bevelSegments:2}),m,x,y,z)
}

const targets=[],slots=[];
function panel(p,w,h,x,y,z,index,round=false){
 const f=group(p,x,y,z);
 if(round)disc(f,w/2+.04,.055,gold,0,0,0);else box(f,ivory,w+.09,h+.09,.052,0,0,0);
 const face=mesh(f,round?new T.CircleGeometry(w/2,48):new T.PlaneGeometry(w,h),new T.MeshBasicMaterial(),0,0,.029);
 face.userData.index=index;targets.push(face);slots.push(face);return f
}
function paint(){dirty=true;
 for(const f of slots){
  const i=f.userData.index,im=images[i%pics.length],text=(data.name||'披萨');
  if(f.last===im&&f.lastText===text&&f.material.map)continue;
  f.last=im;f.lastText=text;f.material.map?.dispose();
  f.material.map=tex((g,w,h)=>{
   if(im){g.drawImage(im,0,0,w,h);return}
   // Illustrated souvenir prints for cards without uploaded photos.
   const hues=[['#ed8365','#f9ce94','#99424d'],['#3a8c94','#f7e1a0','#235872'],['#624479','#f39c95','#402a57'],['#345497','#dbbbc2','#173959'],['#739e89','#f6d7a5','#325f55'],['#d57a42','#ffe5ac','#9c4144']][i%6];
   const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,hues[0]);sky.addColorStop(.76,hues[1]);g.fillStyle=sky;g.fillRect(0,0,w,h);
   g.fillStyle='#fff1c2';g.beginPath();g.arc(256,202,117,0,tau);g.fill();
   if(kind==='butterfly'){
    g.save();g.translate(256,235);
    for(let j=0;j<10;j++){g.rotate(tau/10);g.fillStyle=j%2?'#fff2d5':hues[2];g.beginPath();g.ellipse(0,-86,41,96,.21,0,tau);g.fill()}
    g.fillStyle='#ffad44';g.beginPath();g.arc(0,0,57,0,tau);g.fill();g.restore()
   }else{
    for(let j=0;j<3;j++){
     g.fillStyle=hues[2];g.globalAlpha=.4+j*.3;g.beginPath();g.moveTo(0,512);
     for(let x=0;x<=512;x+=8)g.lineTo(x,260+j*68+sin(x*.012+j*2+i)*46+cos(x*.027+i+j)*19);
     g.lineTo(512,512);g.fill()
    }
    g.globalAlpha=1;g.fillStyle=hues[2];g.font='116px Georgia';g.textAlign='center';g.fillText(['♡','✦','♫','☾','✿','☆'][i%6],256,229)
   }
   g.textAlign='center';g.fillStyle='#fff6e7';g.font='bold 54px serif';g.fillText(text,256,475,420);
   g.globalAlpha=.12;g.globalCompositeOperation='multiply';g.drawImage(fibers.image,0,0,w,h)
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
 const cam=group(model,0,-.94,0);scale=6.18;
 bevel(cam,mat(0xffe8bc,.05,.39),3.64,2.17,1.39,.13,0,.19,0);bevel(cam,dark,3.71,.59,1.5,.076,0,-1,0);
 bevel(cam,coral,3.69,.11,1.47,.033,0,-.72,0);box(cam,dark,2.34,.13,.45,0,1.275,0);
 box(cam,dark,.8,.48,.16,-1.18,.813,.71);box(cam,mint,.63,.33,.17,-1.18,.813,.73);
 const flash=mat(0xffecad);box(cam,flash,.78,.4,.12,1.15,.86,.74);
 for(let i=0;i<6;i++)box(cam,brass,.012,.39,.03,.87+i*.11,.86,.81);
 for(let i=0;i<5;i++)box(cam,[coral,gold,mint,teal,violet][i],.13,1.33,.026,.89+i*.13,-.03,.7);
 for(const [r,z,m] of [[.88,.77,dark],[.74,.94,gold],[.7,1.03,dark],[.5,1.14,teal],[.43,1.23,dark]])disc(cam,r,.21,m,0,.03,z);
 const lens=tex((g,w)=>{
  const a=g.createRadialGradient(295,305,13,256,256,245);
  for(const [i,c] of [[0,'#050914'],[.46,'#11324a'],[.6,'#34415a'],[.72,'#0a2336'],[.94,'#284c57'],[1,'#090c16']])a.addColorStop(i,c);
  g.fillStyle=a;g.fillRect(0,0,w,w);g.fillStyle='#d7ffff75';g.beginPath();g.ellipse(157,148,83,40,-.65,0,tau);g.fill()
 });
 mesh(cam,new T.CircleGeometry(.4,56),new T.MeshBasicMaterial({map:lens}),0,.03,1.339);
 for(const r of [.45,.58,.66])ring(cam,r,.011,brass,0,.03,1.151);
 for(let i=0;i<64;i++){const u=i*tau/64;box(cam,brass,.011,.042,.019,.81*cos(u),.03+.81*sin(u),.881).rotation.z=u-pi/2}
 for(const x of [-1.36,1.36])for(let j=0;j<7;j++)box(cam,brass,.022,.24,.014,x+j*.044-.13,-1,.756);
 ring(cam,.227,.022,gold,-1.3,-.07,.84);
 oval(cam,ivory,-.08,.095,1.349,.031);disc(cam,.21,.19,coral,-1.3,-.07,.76);
 cardText(cam,'INSTANT     /     35',1.8,.34,0,-1,.76);
 const paper=panel(cam,1.76,1.76,0,.17,0,0);box(paper,ivory,1.85,.3,.05,0,-1.04,0);
 const face=slots[0];face.material.transparent=true;
 start=()=>{if(phase&&elapsed<1.9)return;pick=phase?(pick+1)%Math.max(pics.length,5*(pics.length===0)):0;phase=1;elapsed=0;face.userData.index=pick;face.lastText=null;paint();notes([14,2]);cardTone(125,.04,.1);$('action').textContent='再拍一张';label()};
 update=()=>{const k=phase?smooth(elapsed/1.2):0;paper.position.y=.23+k*2.24;paper.visible=!!phase;face.material.opacity=smooth((elapsed-.71)/1.3);flash.emissive.setScalar(phase&&elapsed<.17?3:0)}
}
if(kind==='butterfly'){
 const walls=[],wings=[],lid=group(model),gather=[];
 const berry=stock(0x9c2449),petal=stock(0xe9a4ab),inside=stock(0xffe7cf),edge=stock(0xc87878);
 const ribbon=mat(0xe0aa5f,.52,.32);
 const damask=tex((g,w,h)=>{
  g.drawImage(fibers.image,0,0,w,h);
  for(let row=0;row<8;row++)for(let j=-1;j<8;j++){
   g.save();g.translate(64*j+32*(row%2),64*row+32);
   g.strokeStyle='#af7149a6';g.lineWidth=1.5;
   for(let k=0;k<6;k++){g.rotate(pi/3);g.beginPath();g.ellipse(0,-12,6,13,0,0,tau);g.stroke()}
   g.restore()
  }
  g.lineWidth=4;g.strokeStyle='#9c613c';g.strokeRect(9,9,w-18,h-18);g.strokeRect(17,17,w-34,h-34)
 });
 const wrap=stock(0xffb5ad);wrap.map=damask;
 box(model,inside,2.31,.07,2.31,0,-1,0);
 for(let i=0;i<4;i++){
  const corner=group(model);corner.rotation.y=i*pi/2;
  const wall=group(corner,0,-.957,1.155);walls.push(wall);
  box(wall,inside,2.3,2.15,.035,0,1.075,0);
  mesh(wall,new T.PlaneGeometry(2.29,2.14),wrap,0,1.075,.019);
  box(wall,berry,.4,2.15,.012,0,1.075,.027);
  for(const side of [-1,1]){
   box(wall,ribbon,.012,2.15,.008,side*.16,1.075,.035);
   box(wall,gold,.022,2.1,.012,side*1.1,1.075,-.021);
   box(wall,edge,.024,2.14,.028,side*1.136,1.075,.005)
  }
  const photo=panel(wall,1.72,1.72,0,1.07,-.067,i);photo.rotation.y=pi;
  for(const s of [-1,1])for(const t of [-1,1])box(wall,ribbon,.34,.071,.009,s*.82,1.07+t*.82,-.109).rotation.z=-s*t*pi/4;
  // Two triangular gussets per corner, hinged along the diagonal crease.
  const fold=group(corner,1.15,-.948,1.15);gather.push(fold);
  for(const side of [-1,1]){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(9),3));
   mesh(fold,g,side<0?petal:edge).frustumCulled=false
  }
 }
 box(lid,wrap,2.48,.12,2.48,0,1.32,0);
 for(let i=0;i<4;i++){
  const g=group(lid);g.rotation.y=i*pi/2;
  box(g,berry,2.49,.29,.048,0,1.21,1.22);box(g,ribbon,2.49,.026,.052,0,1.095,1.22);
  if(i<2)box(g,berry,.4,.025,2.49,0,1.4,0)
 }
 for(const s of [-1,1]){
  const bow=(u,v)=>[s*(.04+1.02*sin(u*pi)),1.56+.32*sin(2*pi*u)+.21*sin(u*pi)+.07*Math.abs(v-.5),.4*(v-.5)+.16*cos(u*pi)];
  folded(lid,berry,bow,26,6);
  for(const v of [.05,.95])wire(lid,ribbon,Array.from({length:17},(_,i)=>bow(i/16,v)),.013);
  folded(lid,berry,(u,v)=>[s*(u*.78+.32*(v-.5)),1.56-.13*u+.055*sin(u*8),u*1.22-.13*Math.abs(2*v-1)],14,6)
 }
 bevel(lid,ribbon,.38,.37,.49,.07,0,1.65,.04);
 disc(lid,.38,.048,gold,0,.69,1.21);disc(lid,.32,.053,berry,0,.69,1.24);star(lid,ribbon,0,.69,1.28,.204);
 const cake=group(model,0,-.92,0);
 for(let i=0;i<2;i++){
  const r=.91-i*.28;cyl(cake,r,.57,i?petal:inside,0,.3+i*.57,0);halo(cake,r,.16+i*.57);lights(cake,17,r,.53+i*.57)
 }
 cyl(cake,.06,.5,berry,0,1.4,0);oval(cake,gold,0,1.76,0,.092,.17,.092);
 const tones=[stock(0xd64266),stock(0xe9953a),stock(0x43958f),stock(0xab70b6)];
 for(let i=0;i<8;i++){
  const b=group(model),parts=[];oval(b,brass,0,0,0,.025,.2,.026);
  for(const side of [-1,1]){
   const w=group(b);parts.push(w);
   wire(b,brass,[[0,.16,0],[side*.04,.25,.02],[side*.11,.31,.03]],.006);
   for(const upper of [true,false]){
    const pt=(u,v)=>{
     const a=upper?-.12+1.26*v:-1.16+1.12*v;
     const r=u*(upper?.51:.35)*(.5+.5*sin(pi*v)**.45)*(1+.04*cos(v*8*pi));
     return [side*r*cos(a),r*sin(a),r*(.16+.16*(Math.round(v*12)%2))]
    };
    folded(w,tones[i%4],pt,4,12);
    for(let k=1;k<12;k+=2)wire(w,gold,[pt(.09,k/12),pt(.5,k/12),pt(.96,k/12)],.004);
    wire(w,ribbon,Array.from({length:13},(_,k)=>pt(1,k/12)),.009)
   }
  }wings.push({b,parts})
 }
 let a=0;
 start=()=>{phase=1-phase;elapsed=0;dirty=true;notes(phase?[0,4,7,11,14]:[7,0]);$('action').textContent=phase?'收好礼物':action;label(phase?'':hint)};
 update=dt=>{
  a+=Math.sign(phase-a)*Math.min(dt*.59,Math.abs(phase-a));
  const k=smooth((a-.17)/.8),angle=k*pi*.48;scale=5.84+3.41*k;model.rotation.x=.52*k;
  lid.position.y=5*smooth(a/.65);lid.rotation.z=.47*a;lid.scale.setScalar(1-smooth((a-.27)/.43));
  walls.forEach(w=>w.rotation.x=angle);
  gather.forEach(f=>f.children.forEach((o,j)=>{
   const r=1.36,x=r*sin(angle),y=r*cos(angle),v=o.geometry.attributes.position;
   v.setXYZ(0,0,0,0);v.setXYZ(1,j?x:0,y,j?0:x);
   const mid=x*.5-.54*cos(angle)*sin(angle);v.setXYZ(2,mid,y+.19*sin(2*angle),mid);
   v.needsUpdate=true;o.geometry.computeVertexNormals()
  }));
  wings.forEach(({b,parts},i)=>{const v=smooth((a-.14-i*.026)/.55),u=i*tau/8+time*.26;
   b.scale.setScalar(v*(1.1+.24*cos(i)));b.position.set(3.05*v*cos(u),v*(1.85+.76*sin(time+i)),v*2.27*sin(u));b.rotation.z=.5*cos(u);b.rotation.x=-.46;parts.forEach((w,j)=>w.rotation.y=(j?1:-1)*(.61+.52*sin(time*9+i)))
  })
 }
}
if(kind==='ferris'){
 const hinge=group(model,0,-2.27,0),paper=group(hinge,0,2.27,0);
 const rotor=group(paper,0,.48,0),seats=[],frames=[];
 scene.children.filter(o=>o.isLight).forEach(o=>{o.color.setHex(0xfffefa);if(o.isHemisphereLight)o.groundColor.setHex(0xbcbcc1)});
 gold.color.setHex(0xdab564);gold.metalness=.39;
 
 let white='#fffef8',foil='#be933e';
 const recolor=[];
 function printMap(draw,w=512,h=w){
  const map=tex(draw,w,h);
  recolor.push(()=>{const canvas=map.image;canvas.width=w;draw(canvas.getContext('2d'),w,h);map.needsUpdate=true});
  return map
 }
 function cut(p,map,w,h,x,y,z){
  const m=new T.MeshStandardMaterial({map,alphaTest:.36,side:T.DoubleSide,roughness:.89,envMapIntensity:.33});
  const face=mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);
  face.customDepthMaterial=new T.MeshDepthMaterial({map,alphaTest:.44,depthPacking:T.RGBADepthPacking});
  return face
 }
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
 const page=cut(model,card,7.6,4.31,0,-2.28,0);page.rotation.x=-pi/2;page.material.color.setHex(0xccc8c0);
 const stockWhite=mat(0xfffdf6,0,.93);
 box(model,stockWhite,7.6,.04,4.31,0,-2.307,0);
 box(paper,stockWhite,2.04,.14,1.53,0,-2.19,0);
 for(const side of [-1,1]){
  cut(rotor,lace,4.32,4.32,0,0,side*.37);
  cut(paper,support,2.05,3.28,0,-.73,side*.65);
  disc(paper,.104,.09,gold,0,.48,side*.69);
  for(const x of [-.73,.73])bar(paper,stockWhite,[x,-2.14,side*.615],[0,.48,side*.615],.035)
 }
 disc(paper,.1,1.39,gold,0,.48,0);
 for(let i=0;i<12;i++){
  const u=i*pi/6,x=2.09*cos(u),y=2.09*sin(u),s=group(rotor,x,y,0);seats.push(s);
  disc(s,.045,.85,gold,0,0,0);
  for(const side of [-1,1]){
   const b=cut(s,basket,.52,.71,0,-.29,side*.255);targets.push(b);b.userData.index=Math.floor(i/2);
   for(const x of [-.19,.19])box(s,gold,.025,.31,.51,x,-.36,0)
  }
  box(s,gold,.46,.05,.5,0,-.59,0);
  if(i%2===0)frames.push(panel(s,.32,.32,0,-.314,.43,i/2,true))
 }
 decorate=()=>{dirty=true;paint();frames.forEach(f=>f.visible=!!pics.length)};
 const lid=group(model,0,-2.21,-2.155);
 box(lid,stockWhite,7.6,.045,4.31,0,0,2.155);
 let design={title:"Grande Roue",closed:54,elevation:11,azimuth:-18,duration:1.45,period:36,opening:134,depth:100,height:0,size:100,sound:true};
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
 cut(lid,cover,7.6,4.31,0,.026,2.155).rotation.x=-pi/2;
 cut(lid,card,7.6,4.31,0,-.026,2.155).rotation.x=pi/2;
 const spin=document.createElement('button');spin.id='spin';spin.hidden=true;
 spin.textContent='旋转摩天轮';$('action').before(spin);
 const nav=spin.parentElement;nav.style.gap='6px';
 for(const btn of nav.children)btn.style.cssText='padding:9px clamp(5px,2.3vw,16px);letter-spacing:0;white-space:nowrap';
 let angle=0,progress=0,fromPitch=.94,fromProgress=0;
 pitch=.94;
 function pause(){playing=false;spin.textContent='旋转摩天轮'}
 spin.onclick=()=>{
  if(!phase||progress<1)return;
  if(playing)pause();else{playing=true;spin.textContent='暂停旋转';if(design.sound)notes([4,7])}
 };
 start=()=>{
  fromPitch=pitch;fromProgress=smooth(progress);phase=1-phase;pause();spin.hidden=!phase;spin.disabled=true;
  $('action').textContent=phase?'关闭折纸':action;
  label(phase?'':hint);if(design.sound)notes(phase?[0,4,7,12]:[7,0]);dirty=true
 };
 update=dt=>{
  const before=progress;
  progress=Math.max(0,Math.min(1,progress+(phase?1:-1)*dt/design.duration));
  const p=smooth(progress);
  if(before!==progress){
   if(!drag)pitch=fromPitch+(((phase?design.elevation:design.closed)*pi/180)-fromPitch)*(p-fromProgress)/((phase?1:0)-fromProgress||1);
   if(!progress)pitch=design.closed*pi/180;
   dirty=true
  }
  if(progress===1&&before<1&&design.rotate){playing=true;spin.textContent='暂停旋转'}
  spin.disabled=progress<1;
  lid.rotation.x=-p*design.opening*pi/180;
  model.position.y=2.24*(1-p)+design.height/20;
  scale=9.25-1.47*p+1.25*Math.sin(p*pi)+p*2.55*Math.sin(pitch)**2;
  scale*=100/design.size;
  const rise=smooth(Math.max(0,(p-.16)/.84));
  hinge.visible=p>.015;
  hinge.position.z=-1.82*(1-rise);
  hinge.rotation.x=(1-rise)*pi/2;
  hinge.scale.set(.78+.22*rise,.75+.25*rise,.006+.994*rise*design.depth/100);
  if(playing){angle+=dt*tau/design.period;if(angle>=tau){angle-=tau;burst(25,27);burst(72,33)}}
  rotor.rotation.z=angle;seats.forEach(s=>s.rotation.z=-angle)
 }
 let touched=false;
 const reset=()=>{pitch=(phase?design.elevation:design.closed)*pi/180;yaw=design.azimuth*pi/180;dirty=true};
 stage.addEventListener('pointerdown',()=>touched=true);
 nav.addEventListener('click',()=>touched=true);
 function configure(next,initial){
  const old=design;design={...next};
  if(white!==next.paper||foil!==next.foil||old.title!==next.title){
   white=next.paper;foil=next.foil;recolor.forEach(fn=>fn());stockWhite.color.set(white);gold.color.set(foil)
  }
  if(studio&&innerHeight<460)main.querySelector('.display').style.marginTop='23px';
  const style=document.body.style;
  style.setProperty('--deep',next.background);style.setProperty('--ink',next.ink);
  const heading=main.querySelector('.display');heading.textContent=next.title;
  heading.style.fontSize='min('+next.font/10+'vw,'+next.font*.055+'dvh,'+next.font*.48+'px)';
  key.intensity=next.brightness;key.position.x=next.lightX;
  if(initial||next.opened!==old.opened){
   phase=progress=+next.opened;pause();spin.hidden=!phase;spin.disabled=!phase;
   $('action').textContent=phase?'关闭折纸':action;label(phase?'':hint);
  }
  if(initial||next.rotate!==old.rotate||next.opened!==old.opened){
   if(phase&&next.rotate){playing=true;spin.textContent='暂停旋转'}else pause()
  }
  if(initial||old.azimuth!==next.azimuth||old.elevation!==next.elevation||old.closed!==next.closed||old.opened!==next.opened)reset();
  dirty=true
 }
 const studio=parent!==window&&new URLSearchParams(location.search).has('studio');
 if(studio){
  window.preview19=(settings,initial=false)=>configure(settings,initial);
  window.view19=()=>({azimuth:Math.round(Math.atan2(sin(yaw),cos(yaw))*180/pi),[phase?'elevation':'closed']:Math.round(pitch*180/pi)});
 }else fetch('/api/studio19').then(r=>r.json()).then(d=>{if(d.settings&&!touched)configure(d.settings,true)}).catch(()=>{});
 window.resetCard=reset
}
if(kind==='capsule'){
 const red=enamel(0xb51e2c);
 cyl(model,1.22,1.62,red,0,-1.16,0,1.5);halo(model,1.5,-1.94);halo(model,1.24,-.36);
 const glass=new T.MeshPhysicalMaterial({color:0xe1fbff,roughness:.14,metalness:.35,transparent:true,opacity:.19,depthWrite:false,clearcoat:1});
 const arc=(a,b,c)=>Array.from({length:14},(_,i)=>{
  const theta=a+(b-a)*i/13;return [1.63*sin(theta)*sin(c),.91+1.63*cos(theta),1.63*sin(theta)*cos(c)]
 });
 wire(model,ivory,arc(.54,1.04,-.68),.037);wire(model,ivory,arc(.78,1.41,1.17),.016);
 halo(model,1.12,-.24);halo(model,1.48,-1.8);lights(model,24,1.45,-1.89);
 oval(model,glass,0,.91,0,1.62);
 cyl(model,.52,.22,red,0,2.39,0,.81);oval(model,gold,0,2.61,0,.16);
 const balls=[];
 for(let j=0;j<4;j++)for(let i=0;i<9;i++){
  const u=i*tau/9+j*.48,r=[.77,1.06,1.13,.82][j],p=group(model,r*cos(u),-.02+j*.48,r*sin(u));
  oval(p,palette[(i+j)%6],0,0,0,.284);ring(p,.284,.014,cream).rotation.x=1.57+i*.46;oval(p,ivory,-.075,.125,.239,.038);balls.push(p)
 }
 const dial=group(model,0,-.91,1.39);disc(dial,.42,.15,gold,0,0,0);box(dial,teal,.63,.145,.18,0,0,.12);targets.push(dial.children[0],dial.children[1]);
 bevel(model,gold,1.04,.54,.21,.06,0,-1.61,1.42);bevel(model,dark,.92,.42,.12,.045,0,-1.61,1.51);
 ring(dial,.39,.026,brass,0,0,.08);star(model,gold,-.86,-.94,1.01,.16);
 box(model,gold,.27,.44,.08,.81,-.9,1.08).rotation.y=.6;
 box(model,dark,.042,.28,.058,.85,-.9,1.118);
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
 const jewel=new T.MeshPhysicalMaterial({color:0xbcefe9,metalness:.38,roughness:.085,clearcoat:1,flatShading:true});
 for(let j=0;j<16;j++){
  const a=tau*j/16;
  const trim=group(rotor);trim.rotation.y=a;
  wire(trim,gold,[[0,2.59,.09],[0,2.14,1.09],[0,1.56,2.19]],.022);
  bulb(trim,0,1.56,2.19);
  const gem=mesh(trim,new T.OctahedronGeometry(.106),jewel,0,1.02,2);gem.scale.y=1.72;
  wire(trim,gold,[[0,1.17,2.03],[.37,.99,1.98],[.76,1.17,1.88]],.015);
  star(trim,gold,0,-2.06,2.03,.094)
 }
 for(const h of horses){
  for(const side of [-1,1]){
   wire(h,brass,[[.52,.38,side*.122],[.29,.15,side*.154],[.015,.22,side*.186]],.014);
   oval(h,gold,0,.093,side*.178,.068,.085,.019)
  }
  for(let j=0;j<5;j++)oval(h,gold,.29-j*.034,.492-j*.07,0,.088,.082,.13);
 }
 let next=0,i=0;
 start=()=>{playing=!playing;phase=1;label();$('action').textContent=playing?'暂停音乐':'继续旋转';if(playing)cardTone(988);else window.stopCardAudio?.()};
 update=dt=>{if(!playing)return;rotor.rotation.y+=dt*.73;horses.forEach((h,j)=>h.position.y=-.31+.33*sin(time*2.7+j*pi));if(time>=next){next=time+.276;const n=tune[i++%tune.length];if(n!==null)cardTone(523.25*2**(n/12),0,.63)}}
}

model.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}});
function draw(now){
 requestAnimationFrame(draw);
 if(!visible||document.hidden||now-prev<30)return;
 const dt=Math.min((now-prev)/1000,.24);prev=now;time+=dt;elapsed+=dt;update(dt);
 root.rotation.set(pitch,yaw,0);
 camera.position.z=scale/Math.min(1,camera.aspect)/(2*Math.tan(16*pi/180));
 const active=kind==='ferris'&&elapsed<.3||playing||kind==='butterfly'&&(phase||elapsed<2.1)||kind==='instant'&&elapsed<2.2||kind==='capsule'&&elapsed<1.8;
 if(!active&&!dirty&&!drag)return;
 dirty=false;
 stage.dataset.phase=phase;stage.dataset.angle=[pitch,yaw].join(',');
 renderer.render(scene,camera)
}
new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;if(w&&h){dirty=true;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)}}).observe(stage);
new IntersectionObserver(([e])=>{dirty=true;visible=e.isIntersecting;prev=performance.now();if(!visible&&playing&&kind!=='ferris')start()}).observe(stage);
if(kind!=='ferris')window.resetCard=()=>{dirty=true;pitch=kind==='ferris'&&!phase ? .94 : tilt;yaw=turn};
stage.onpointerdown=e=>{if(!e.isPrimary||e.button)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,pitch,yaw,object:hit(e)};stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(x,y)<6)return;dirty=true;drag.moved=true;
 if(move(e,drag,x,y))return;
 pitch=kind==='ferris'?Math.max(.08,Math.min(pi/2,drag.pitch+y*pi/stage.clientHeight)):drag.pitch+y*tau/(stage.clientHeight*.83);yaw=drag.yaw+x*tau/(stage.clientWidth*.83)
};
stage.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag;drag=null;if(d.moved)return;
 if(pics.length&&d.object&&((kind==='butterfly'&&phase)||(kind==='ferris'&&phase)||(kind==='instant'&&phase&&elapsed>1.8)))show(d.object.userData.index);
 else start()
};
stage.onlostpointercapture=stage.onpointercancel=()=>drag=null;
$('action').onclick=()=>start();
apply({from:'汉堡包'});CardHost.start(apply);requestAnimationFrame(draw)
})();


