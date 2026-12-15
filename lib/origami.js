(()=>{
const $=id=>document.getElementById(id),kind=document.body.className,stage=$('stage');
const [title,wish,base,foil,ink,vase]={
 daisy:['DAISY','愿你迎着光，长成自己喜欢的模样。',0x286758,0xd7ad52,0x305446,0xfff8df],
 rose:['ROSE','花开有时，爱你这件事却没有花期。',0x6b3551,0xf4bd67,0x71374b,0xa9d9dc],
 poppy:['POPPY','愿你有风一样的自由，也有盛放的勇气。',0xa94532,0xffc274,0x7b3d25,0xffc69f]
}[kind];
const T=window.THREE,pi=Math.PI,tau=2*pi,{sin,cos}=Math;
let data={},progress=0,goal=0,drag,auto,dirty=true,last=0,visible=true;
function label(){
 $('name').textContent=(data.name||'披萨')+'，生日快乐';
 $('message').textContent=progress>.73?data.blessing||wish:'轻点开合 · 拖动旋转 · 滑动看折痕';
 $('from').textContent=data.from?'— '+data.from:'';
 $('fold').textContent=goal>.5?'合上':'展开';
}
let renderer;
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}
catch{
 stage.innerHTML='<img src="/'+kind+'/still.png" alt="折纸花"><img id="snapshot" hidden alt="生日照片" style="position:absolute;bottom:8%;right:17%;max-height:23%;border:4px solid white;transform:rotate(10deg)">';progress=1;
 $('message').parentElement.nextElementSibling.hidden=true;label();
 CardHost.start(d=>{data=d;label();if(/^data:image\/(jpeg|webp|png);base64,/.test(d.photo||'')){$('snapshot').src=d.photo;$('snapshot').hidden=false}});return
}
stage.append(renderer.domElement);
const scene=new T.Scene(),cam=new T.OrthographicCamera(-3,3,3,-3,.1,80);cam.position.z=14;
function put(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
const group=(p,...a)=>put(p,new T.Group(),...a),root=group(scene),book=group(root),garden=group(book);
const material=(color,m=0)=>new T.MeshStandardMaterial({color,metalness:m,roughness:m?.32:.79,side:T.DoubleSide,flatShading:true});
const gold=material(foil,.36),paper=material(0xfff3dc),green=material(0x356551),leaf=material(0x61935e);
const mesh=(p,g,m,...a)=>put(p,new T.Mesh(g,m),...a);
const sphere=new T.SphereGeometry(1,12,9);
function bead(p,m,x,y,z,r){const o=mesh(p,sphere,m,x,y,z);o.scale.setScalar(r);return o}
function line(p,m,pts,r=.01){
 return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),Math.max(4,pts.length*2),r,5,false),m)
}
function sheet(p,m,fn,n=6,k=6){
 const g=new T.PlaneGeometry(1,1,n,k),pos=g.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setXYZ(i,...fn(i%(n+1)/n,Math.floor(i/(n+1))/k));
 g.computeVertexNormals();return mesh(p,g,m)
}
scene.add(new T.HemisphereLight(0xfff8ef,0xffddc2,1.48));
put(scene,new T.DirectionalLight(0xfff6ed,2.08),-4,7,4);
put(scene,new T.DirectionalLight(0xffdfd6,1.1),4,1,-3);
function texture(draw,w=640,h=880){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
}
const hex=n=>'#'+n.toString(16).padStart(6,'0');
const cover=texture((g,w,h)=>{
 g.fillStyle=hex(base);g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=hex(foil);g.textAlign='center';
 for(const i of [21,30])g.strokeRect(i,i,w-i*2,h-i*2);
 g.font='25px Georgia';g.fillText('P A P E R   •   B L O O M',320,116);
 g.font='italic 67px Georgia';g.fillText('Happy Birthday',320,722);
 g.font='22px Georgia';g.fillText(title.split('').join('  '),320,799);
 g.translate(320,389);g.lineWidth=2;
 const n=kind==='rose'?19:kind==='daisy'?16:8;
 for(let i=0;i<n;i++){g.rotate(tau/n);g.beginPath();g.ellipse(0,-93,kind==='daisy'?37:76,127,.23,0,tau);g.stroke()}
 g.beginPath();g.arc(0,0,40,0,tau);g.fill()
});
const inner=texture((g,w,h)=>{
 g.fillStyle='#fff4e0';g.fillRect(0,0,w,h);g.strokeStyle='#c18b43';g.lineWidth=3;g.strokeRect(14,14,w-28,h-28);
 g.lineWidth=1;g.strokeRect(23,23,w-46,h-46);
 for(let i=0;i<4;i++){g.save();g.translate(i%2?w-72:72,i<2?72:h-72);for(let j=0;j<8;j++){g.rotate(pi/4);g.beginPath();g.ellipse(0,-17,7,19,0,0,tau);g.stroke()}g.restore()}
});
const wings=[];
for(const side of [-1,1]){
 const f=group(book);wings.push(f);
 mesh(f,new T.BoxGeometry(2.44,.055,3.36),material(base),side*1.23,0,0);
 const page=mesh(f,new T.PlaneGeometry(2.4,3.32),new T.MeshBasicMaterial({map:inner}),side*1.23,.03,0);page.rotation.x=-pi/2;
 const outside=mesh(f,new T.PlaneGeometry(2.44,3.36),new T.MeshBasicMaterial({map:cover}),side*1.23,-.03,0);
 outside.rotation.order='YXZ';outside.rotation.x=pi/2;outside.rotation.y=pi;
}
const shadow=texture((g,w,h)=>{const grad=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);grad.addColorStop(0,'#4c231891');grad.addColorStop(.64,'#49200947');grad.addColorStop(1,'#44200300');g.fillStyle=grad;g.fillRect(0,0,w,h)},256,256);
const shade=mesh(garden,new T.PlaneGeometry(2.96,2.56),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}),.13,.042,0);shade.rotation.x=-pi/2;
const pot=group(garden,0,.04,0),N=kind==='rose'?8:kind==='poppy'?36:12;
const profile=kind==='rose'?[[0,.85],[.54,.92],[1.06,.56],[1.18,.62]]:kind==='daisy'?[[0,.69],[.46,.96],[1.12,.8]]:[[0,.62],[.23,.83],[.7,.95],[1.14,.62]];
const skins=[material(vase),material(new T.Color(vase).multiplyScalar(.8))];
function point(i,j){const a=tau*i/N+.18,[y,r]=profile[j],b=r*(kind==='poppy'&&i%2?.88:1);return [b*cos(a),y,b*sin(a)]}
for(let i=0;i<N;i++){
 for(let j=0;j<profile.length-1;j++){
  const corners=[point(i,j),point(i+1,j),point(i,j+1),point(i+1,j+1)];
  sheet(pot,skins[i%2],(u,v)=>corners[u+2*v],1,1);
  if(kind!=='poppy'){
   line(pot,gold,[corners[0],corners[3]],.009);
   if(!j||kind==='daisy')line(pot,gold,[corners[1],corners[2]],.009)
  }
 }
 line(pot,gold,profile.map((_,j)=>point(i,j)),.009)
}
for(const j of [0,profile.length-1])line(pot,gold,Array.from({length:N+1},(_,i)=>point(i,j)),.019);
const stem=group(garden,0,1.06,0);
line(stem,green,[[0,0,0],[-.1,.63,.03],[.06,1.22,.02],[0,1.83,0]],.046);
const leaves=[];
for(let i=0;i<9;i++){
 const p=group(stem,0,.07+i*.081,0);p.rotation.y=i*2.4;
 const b=group(p);leaves.push(b);
 sheet(b,i%2?leaf:green,(u,v)=>[(u-.5)*.62*sin(v*pi)*(1+.09*cos(v*9*pi)),v*1.18,.17*sin(v*pi)*(1-Math.abs(2*u-1))-.22*v*v],2,12);
 line(b,green,[[0,0,0],[0,.58,.115],[0,1.18,-.22]],.01)
}
const head=group(stem,0,1.83,0),petals=[];
const colors=(kind==='rose'?[0xffa4b2,0xf77291,0xe95379,0xcc3459,0xb22043]:kind==='daisy'?[0xfffdf4,0xfff6f0]:[0xff8354,0xffcc55,0xffe8a1,0xfd6777,0xe94a32,0xffa2a6]).map(n=>material(n));
function layer(count,r,w,z,tilt,index){
 for(let i=0;i<count;i++){
  const pivot=group(head,0,0,z);pivot.rotation.z=tau*i/count+index*2.37;
  const f=group(pivot,0,kind==='daisy'?.21:.04,0);petals.push({f,tilt:tilt+.07*sin(i*13),delay:index*.064+.038*(i%3)});
  const rose=kind==='rose',daisy=kind==='daisy';
  function shape(u,v){
   const k=2*u-1,wide=Math.pow(Math.max(0,sin(pi*v)),daisy?.53:.39);
   return [k*w*wide*(.62+.5*v)+(rose?.25*v*v:0),r*v+(daisy?0:.04*sin(9*u)*v),(.12*Math.abs(k)+.04*cos(u*pi*6))*wide+(rose?.41:.16)*sin(v*pi)-.11*Math.pow(v,5)]
  }
  sheet(f,colors[rose?index:(i+index)%colors.length],shape,daisy?4:10,10);
  if(rose)line(f,gold,Array.from({length:10},(_,j)=>shape(j/9,.84+.14*sin(j*pi/9))),.008)
 }
}
if(kind==='rose')for(let i=0;i<5;i++)layer(7-i,1.24-.17*i,.66-.085*i,i*.092,.1+i*.22,i);
else if(kind==='daisy'){layer(16,1.04,.165,0,-.05,0);layer(13,.92,.17,.07,.14,1)}
else{layer(6,1.25,.77,0,.11,0);layer(5,1.08,.72,.12,.34,1)}
if(kind!=='rose'){
 const y=kind==='daisy',core=bead(head,y?gold:green,0,0,.21,.31);core.scale.z=.16;
 const dark=material(0x4f382d);
 for(let i=0;i<80;i++){const a=i*2.4,r=.32*Math.sqrt(i/80);bead(head,y?gold:i%2?dark:gold,r*cos(a),r*sin(a),.38-r*.3,.034)}
}
const tag=group(garden,.74,1.08,.72);
line(tag,gold,[[-.31,.12,-.3],[0,.09,0],[.04,-.14,0]],.012);
const stamp=texture((g,w,h)=>{g.fillStyle='#fff4de';g.fillRect(0,0,w,h);g.strokeStyle=g.fillStyle=hex(ink);g.strokeRect(12,12,w-24,h-24);g.font='italic 74px Georgia';g.textAlign='center';g.fillText('For',160,166);g.fillText('You',160,248)},320,400);
const tagMat=new T.MeshBasicMaterial({map:stamp,side:T.DoubleSide});
mesh(tag,new T.BoxGeometry(.71,.88,.04),paper,0,-.47,0);
mesh(tag,new T.PlaneGeometry(.65,.81),tagMat,0,-.47,.023);
bead(tag,gold,0,-.054,.045,.04);
let src;
function apply(d){
 data=d;label();if(src===d.photo)return;src=d.photo;
 if(tagMat.map!==stamp)tagMat.map.dispose();tagMat.map=stamp;dirty=true;
 if(/^data:image\/(jpeg|png|webp);base64,/.test(src||'')){
  const im=new Image();im.onload=()=>{if(src!==d.photo)return;const tex=new T.Texture(im);tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;tagMat.map=tex;dirty=true;stage.dataset.photo='1'};im.src=src
 }
}
function smooth(x){const v=Math.min(1,Math.max(0,x));return v*v*(3-2*v)}
let yaw=0,pitch=0;
function pose(t){
 const open=smooth(t/.61),rise=smooth((t-.12)/.56);
 wings[0].rotation.z=-(1-open)*pi/2;wings[1].rotation.z=(1-open)*pi/2;
 root.rotation.set(pitch+.26*open,yaw-pi/2+open*(pi/2-.17),pi/2*(1-smooth(t/.4)),'ZXY');
 root.scale.setScalar(.95+.5*(1-smooth(t/.32)));
 book.position.y=-1.225-.79*rise;
 garden.position.y=.67*sin(pi*open);garden.visible=t>.14;shade.visible=open>.998;
 garden.scale.set(.004+.996*rise,.45+.55*rise,.62+.38*rise);
 stem.rotation.x=(1-rise)*.43;
 leaves.forEach((b,i)=>b.rotation.z=-(.59+.14*(i%5))*rise);
 head.rotation.x=-.45*rise;head.rotation.y=.18*rise;
 const bloom=smooth((t-.45)/.55);
 head.scale.setScalar(.55+.45*smooth((t-.32)/.55));
 for(const {f,delay,tilt} of petals){
  const k=smooth((t-.42-delay)/(.56-delay));
  f.rotation.x=1.2*(1-k)+tilt*k;f.rotation.y=(1-k)*.65;
  f.scale.x=.65+.35*k;
 }
 tag.rotation.z=.24+.18*sin(t*14)*(1-bloom);tag.rotation.y=-.12;
 stage.dataset.fold=t.toFixed(3);stage.dataset.angles=[pitch,yaw].join(',');
 renderer.render(scene,cam)
}
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 const scale=Math.min(w/5.75,h/5.67);
 Object.assign(cam,{left:-w/scale/2,right:w/scale/2,top:h/scale/2,bottom:-h/scale/2});cam.updateProjectionMatrix();
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(w,h,false);dirty=true
}
new ResizeObserver(resize).observe(stage);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;dirty=true}).observe(stage);
function frame(now){
 requestAnimationFrame(frame);const dt=Math.min(.12,(now-last)/1000);last=now;
 if(!visible||document.hidden||(!dirty&&progress===goal))return;
 if(progress!==goal){
  const step=dt/(goal===1?2.7:1.8);
  progress+=Math.sign(goal-progress)*Math.min(step,Math.abs(goal-progress));
  $('progress').value=progress*1000;label()
 }
 pose(progress);dirty=false
}
function reset(){yaw=pitch=0;dirty=true}
window.resetCard=reset;
function run(end,sound=true){
 clearTimeout(auto);goal=end;reset();label();
 if(sound)(end?[0,4,7,12,16]:[7,0]).forEach((n,i)=>cardTone(329.63*2**(n/12),i*.39,.56))
}
$('fold').onclick=()=>run(goal>.5?0:1);
$('replay').onclick=()=>{progress=0;run(1)};
$('progress').oninput=e=>{clearTimeout(auto);progress=goal=+e.target.value/1000;dirty=true;label()};
stage.onpointerdown=e=>{if(!e.isPrimary||e.button)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch};stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const x=e.clientX-drag.x,y=e.clientY-drag.y;
 if(!drag.moved&&Math.hypot(x,y)<6)return;
 drag.moved=true;yaw=drag.yaw+tau*x/(stage.clientWidth*.83);pitch=drag.pitch+tau*y/(stage.clientHeight*.83);dirty=true
};
stage.onpointerup=e=>{if(drag&&drag.id===e.pointerId&&!drag.moved)run(goal>.5?0:1);drag=null};
stage.onpointercancel=stage.onlostpointercapture=()=>drag=null;
resize();apply({from:'汉堡包'});CardHost.start(apply);requestAnimationFrame(frame);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)auto=setTimeout(()=>run(1,false),850)
})();
