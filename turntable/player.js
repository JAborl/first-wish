(()=>{
const T=window.THREE,$=id=>document.getElementById(id);
let renderer;
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{import('/lib/postcard.js');return}
document.body.classList.add('player');
document.querySelector('main').innerHTML=`<header>STEREO　/　33⅓</header><h1>Birthday Records</h1><div id="who"></div>
<div id="stage"></div><section><div id="note"></div><div id="by"></div></section>
<footer><button id="play">打开并播放</button></footer>`;
const reset=document.querySelector('aside button:last-child');
if(reset){reset.removeAttribute('style');reset.id='reset';document.querySelector('footer').append(reset)}
const stage=$('stage');stage.append(renderer.domElement);
const pi=Math.PI,scene=new T.Scene(),cam=new T.OrthographicCamera(-3,3,3,-3,.1,50);cam.position.z=12;
function add(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...a)=>add(p,new T.Group(),...a);
const root=group(scene),deck=group(root);
const mat=(color,metalness=.08,roughness=.47)=>new T.MeshStandardMaterial({color,metalness,roughness});
const green=mat(0x147b4e),forest=mat(0x08482f),cream=mat(0xffefc4),gold=mat(0xffb742,.32,.31),blue=mat(0x164588,.25,.33),black=mat(0x11121b,.23,.24),rubber=mat(0x171c20);
function mesh(p,g,m,...a){return add(p,new T.Mesh(g,m),...a)}
const box=(p,m,w,h,d,...a)=>mesh(p,new T.BoxGeometry(w,h,d),m,...a);
const cylinder=(p,m,r,h,...a)=>mesh(p,new T.CylinderGeometry(r,r,h,80),m,...a);
function disc(p,m,r,h,...a){const d=cylinder(p,m,r,h,...a);d.rotation.x=pi/2;return d}
function texture(draw,w=512,h=w){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
function print(p,w,h,x,y,z,map){
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z)
}
scene.add(new T.HemisphereLight(0xfff9ee,0xd4ae93,1.85));
add(scene,new T.DirectionalLight(0xfff7df,2.1),-4,7,4);
add(scene,new T.DirectionalLight(0xe2fafa,1.25),4,3,-3);
const shadow=texture((g,w)=>{
 const a=g.createRadialGradient(256,256,0,256,256,255);a.addColorStop(0,'#27190bbb');a.addColorStop(.57,'#27190b66');a.addColorStop(1,'#27190b00');g.fillStyle=a;g.fillRect(0,0,w,w)
});
print(deck,6.7,5.1,.14,-.94,.1,shadow).rotation.x=-pi/2;
// Cabinet and recessed cream deck
box(deck,green,4.64,.77,3.52,0,-.385,0);
box(deck,forest,4.64,.08,3.52,0,-.79,0);
box(deck,cream,4.44,.034,3.32,0,.007,0);
for(const x of [-1,1]){
 for(const z of [-1,1]){
  cylinder(deck,rubber,.16,.12,x*1.97,-.87,z*1.46);
  cylinder(deck,gold,.044,.012,x*2.13,.031,z*1.57)
 }
 for(const z of [-1.59,1.59]){
  box(deck,gold,.018,.65,.055,x*2.321,-.385,z);
 }
 box(deck,forest,.018,.035,3.52,x*2.321,-.019,0);
 box(deck,blue,1.32,.47,.05,x*1.42,-.39,1.78);
}
const weave=texture((g,w,h)=>{
 g.fillStyle='#144377';g.fillRect(0,0,w,h);
 for(let i=-h;i<w+h;i+=11){g.strokeStyle='#6acabc';g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke();g.strokeStyle='#ffe9b4';g.beginPath();g.moveTo(i,0);g.lineTo(i-h,h);g.stroke()}
},480,152);
for(const x of [-1.42,1.42])print(deck,1.25,.4,x,-.39,1.809,weave);
const controls=[];
for(const x of [-.39,0,.39]){
 disc(deck,forest,.166,.04,x,-.39,1.79);const knob=disc(deck,gold,.139,.14,x,-.39,1.88);
 box(knob,forest,.016,.01,.084,0,.075,-.07);controls.push(knob)
}
const lamp=mat(0xffc461);disc(deck,lamp,.04,.04,0,-.127,1.77);
// A hinged lid with a cavity for the platter and raised arm
const hinge=group(deck,0,.003,-1.76);
box(hinge,green,4.64,3.52,.135,0,1.76,-.599);
box(hinge,cream,4.4,3.28,.035,0,1.76,-.514);
for(const side of [-1,1]){
 box(hinge,green,.115,3.52,.53,side*2.2625,1.76,-.265);
 box(hinge,green,4.41,.112,.53,0,1.76+side*1.704,-.265);
 cylinder(deck,gold,.086,.57,side*1.47,.03,-1.76).rotation.z=pi/2
}
box(hinge,gold,.74,.085,.27,0,3.55,-.24);
const outside=print(hinge,4.3,3.14,0,1.76,-.67,null);outside.rotation.x=pi;
function dedication(d){
 const name=(d.name||'披萨').trim()||'披萨';
 const line=Array.from((d.blessing||'').trim().replace(/\s+/g,' '));
 const short=line.length&&line.length<=20?line.join(''):'愿新一岁的你，日日有欢喜';
 const map=texture((g,w,h)=>{
  const foil=g.createLinearGradient(0,0,w,h);
  foil.addColorStop(0,'#efbe68');foil.addColorStop(.43,'#fff3b6');foil.addColorStop(1,'#ffd07a');
  g.fillStyle=g.strokeStyle=foil;g.textAlign='center';g.textBaseline='middle';
  g.lineWidth=6;g.strokeRect(22,22,w-44,h-44);
  g.lineWidth=3;g.strokeRect(36,36,w-72,h-72);
  function fit(text,size,y,font){
   g.font=font(size);
   const scale=Math.min(1,(w-144)/g.measureText(text).width);
   g.font=font(size*scale);g.fillText(text,w/2,y);
  }
  fit('To  '+name,102,184,s=>'600 '+s+'px Georgia,serif');
  fit('生日快乐',163,393,s=>'bold '+s+'px "Songti SC","SimSun",serif');
  fit('✦   ─────    ♫    ─────   ✦',39,552,s=>s+'px Georgia,serif');
  fit(short,71,680,s=>'600 '+s+'px serif');
 },1120,818);
 outside.material.map?.dispose();outside.material.map=map;outside.material.needsUpdate=true;
}
const panel=print(hinge,4.31,3.19,0,1.76,-.493,null);
function artwork(data,img){
 const map=texture((g,w,h)=>{
  g.fillStyle='#fcf1c9';g.fillRect(0,0,w,h);g.strokeStyle='#5e9cab';g.lineWidth=2;
  for(let i=0;i<74;i++){g.beginPath();g.moveTo(34+i*13,122);g.lineTo(104+i*13,635);g.stroke();g.beginPath();g.moveTo(34+i*13,635);g.lineTo(104+i*13,122);g.stroke()}
  g.save();g.translate(305,177);g.rotate(.115);g.fillStyle='#e97826';g.fillRect(-204,-98,408,196);g.strokeStyle='#ffdf96';g.strokeRect(-191,-85,382,170);
  g.fillStyle='#fff0be';g.textAlign='center';g.font='bold 40px Georgia';g.fillText('ADMIT ONE',0,-22);g.font='italic 61px Georgia';g.fillText('Birthday',0,48);g.restore();
  g.save();g.translate(280,475);g.rotate(-.15);g.fillStyle='#144a5d';g.fillRect(-202,-130,418,297);g.fillStyle='#ffdf82';g.fillRect(-210,-140,418,297);
  g.textAlign='center';g.fillStyle='#164f42';g.font='bold 51px serif';g.fillText(data.name||'披萨',0,-40,363);
  g.font='35px serif';const note=Array.from(data.blessing||'生日快乐，今天为你点歌。');for(let i=0;i<3;i++)g.fillText(note.slice(i*10,i*10+10).join(''),0,18+i*48,370);g.restore();
  g.save();g.translate(737,370);g.rotate(.127);g.fillStyle='#cec19c';g.fillRect(-174,-245,385,534);g.fillStyle='#fffefa';g.fillRect(-188,-258,385,534);
  if(img)g.drawImage(img,-170,-241,349,436);
  else{
   g.fillStyle='#ace1cf';g.fillRect(-170,-241,349,436);g.strokeStyle='#164b6f';g.lineWidth=7;
   for(const s of [-1,1]){g.beginPath();g.moveTo(0,-190);g.quadraticCurveTo(s*8,25,s*117,141);g.lineTo(s*65,141);g.quadraticCurveTo(s*15,56,0,-190);g.stroke()}
   for(const [y,r] of [[-60,37],[35,69],[84,80]])g.strokeRect(-r,y,r*2,8);
   g.beginPath();g.arc(0,142,64,pi,2*pi);g.stroke()
  }
  g.fillStyle='#175442';g.textAlign='center';g.font='italic 34px Georgia';g.fillText(data.from?'From '+data.from:'For you',0,250,340);g.restore()
 },1024,758);
 panel.material.map?.dispose();panel.material.map=map;panel.material.needsUpdate=true;dirty=true
}
// Record, grooves, spindle and pickup
const record=group(deck,-.39,.035,0);
cylinder(record,black,1.5,.115,0,.058,0);
cylinder(record,gold,1.49,.024,0,.07,0);
cylinder(record,rubber,1.45,.045,0,.138,0);
const vinyl=texture((g,w)=>{
 g.translate(w/2,w/2);g.fillStyle='#151421';g.beginPath();g.arc(0,0,508,0,2*pi);g.fill();
 for(let i=164;i<500;i+=4){g.strokeStyle=i%44?'#403d4c':'#0c0c10';g.lineWidth=1.4;g.beginPath();g.arc(0,0,i,0,pi*2);g.stroke()}
 for(let j=0;j<2;j++){g.rotate(pi);g.fillStyle='#b3d8ef28';g.beginPath();g.moveTo(0,0);g.arc(0,0,504,.88,1.15);g.fill()}
 g.fillStyle='#ffe4a0';g.beginPath();g.arc(0,0,165,0,2*pi);g.fill();
 g.textAlign='center';g.fillStyle='#174a79';g.font='bold 40px Georgia';g.fillText('SIDE A',0,-68);g.font='70px Georgia';g.fillText('♥',0,114)
},1024);
print(record,2.9,2.9,0,.163,0,vinyl).rotation.x=-pi/2;
cylinder(record,gold,.047,.11,0,.21,0);
cylinder(deck,blue,.235,.245,1.67,.15,-1.16);
cylinder(deck,gold,.19,.062,1.67,.296,-1.16);
const arm=group(deck,1.67,.347,-1.16);
box(arm,blue,.115,.086,1.94,0,0,.82);
box(arm,gold,.138,.096,.205,0,0,-.18);
box(arm,blue,.22,.14,.4,0,0,1.82);
cylinder(arm,gold,.023,.1,0,-.098,1.88);
cylinder(arm,blue,.17,.104,0,.043,0);
for(let i=0;i<3;i++)cylinder(deck,i===0?blue:gold,.072,.04,1.45+i*.24,.05,1.36);
let open=false,playing=false,lift=0,spin=0,theta=0,reach=0,dt=0,prev=0,dirty=true,visible=true;
let pitch=.49,yaw=0,drag=null,noteAt=0,index=0;
const tune=[0,0,2,0,5,4,null,0,0,2,0,7,5,null,0,0,12,9,5,4,2,null,10,10,9,5,7,5,null,null];
function setOpen(next){
 open=playing=next;index=0;noteAt=0;dirty=true;
 if(open)cardTone(523,0,.16);
 else window.stopCardAudio?.();
 $('play').textContent=open?'合上并停止':'打开并播放';
 $('play').classList.toggle('active',open);
}
function toggle(){setOpen(!open)}
$('play').onclick=toggle;
document.addEventListener('visibilitychange',()=>{if(document.hidden)setOpen(false)});
const ease=(v,target,rate)=>v+Math.sign(target-v)*Math.min(Math.abs(target-v),dt*rate);
function frame(now){
 requestAnimationFrame(frame);
 if(!visible||document.hidden||(!dirty&&!playing&&spin===0&&reach===0&&lift===+open))return;
 dt=Math.min(.1,(now-prev)/1000);prev=now;
 lift=ease(lift,open||reach>0?1:0,1.25);
 const eased=lift*lift*(3-2*lift);
 hinge.rotation.x=pi/2-eased*1.72;
 deck.position.y= .13-eased*1.54;
 root.rotation.set(pitch+.28*(1-eased),yaw,0);
 reach=ease(reach,playing&&lift>.96?1:0,1.68);
 arm.rotation.y=-.57*Math.min(1,reach*1.25);
 arm.rotation.x=-.052*Math.sin(pi*reach);
 spin=ease(spin,playing&&lift>.96?1:0,2.5);
 theta+=3.49*dt*spin;record.rotation.y=-theta;
 lamp.emissive.setHex(playing?0xff6822:0x201100);
 controls[1].rotation.z=spin*1.5;
 if(playing&&reach===1&&now>=noteAt){
  const n=tune[index++];if(n!==null){cardTone(330*2**(n/12),0,.48);cardTone(165*2**(n/12),.03,.36)}
  noteAt=now+245;
  if(index===tune.length)index=0;
 }
 stage.dataset.angle=[pitch,yaw].join(',');stage.dataset.lid=lift;stage.dataset.needle=reach;
 renderer.render(scene,cam);dirty=false
}
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const scale=Math.min(w/7.05,h/7.3);
 Object.assign(cam,{left:-w/scale/2,right:w/scale/2,top:h/scale/2,bottom:-h/scale/2});cam.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false);dirty=true
}
new ResizeObserver(resize).observe(stage);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible&&open)setOpen(false);dirty=true}).observe(stage);
window.resetCard=()=>{pitch=.49;yaw=0;dirty=true};
stage.onpointerdown=e=>{if(!e.isPrimary||e.button)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,pitch,yaw};stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(x,y)<6)return;
 drag.moved=true;yaw=drag.yaw+x*2*pi/(stage.clientWidth*.83);pitch=drag.pitch+y*2*pi/(stage.clientHeight*.83);dirty=true
};
stage.onpointerup=e=>{if(drag&&drag.id===e.pointerId&&!drag.moved){toggle()}drag=null};
stage.onlostpointercapture=stage.onpointercancel=()=>drag=null;
let version=0;
function apply(d){
 const v=++version;dedication(d);
 $('who').textContent=(d.name||'披萨')+'，生日快乐';
 $('note').textContent=d.blessing||'今天的第一首歌，只放给你听。';
 $('by').textContent=d.from?'— '+d.from:'';
 artwork(d);stage.dataset.photo='0';
 if(/^data:image\/(jpeg|png|webp);base64,/.test(d.photo||'')){
  const img=new Image();img.onload=()=>{if(v===version){artwork(d,img);stage.dataset.photo='1'}};img.src=d.photo
 }
}
apply({from:'汉堡包'});resize();CardHost.start(apply);requestAnimationFrame(frame)
})();
document.getElementById('reset')?.addEventListener('pointerdown',()=>window.resetCard());
