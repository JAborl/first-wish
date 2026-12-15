(()=>{
const $=id=>document.getElementById(id), stage=document.querySelector('main'), slider=$('angle');
const preview=location.search.includes('preview')&&parent!==window;
let mode=+document.body.dataset.mode,style=mode,angle=105,scene,photo='',token=0,timer,raf,tilt=0;
let data={},title='';
const sources=[22,23].map(id=>{
 const img=new Image();
 img.src='./assets/product-'+id+'-ferris-wheel-'+(id===22?'3d-angle':'front')+'.jpg';
 return img;
});
function vector(){
 const c=document.createElement('canvas');c.width=800;c.height=900;
 const g=c.getContext('2d');g.translate(400,400);g.strokeStyle='#b68c53';g.lineWidth=6;
 for(let r of [60,170,290,360,370]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
 for(let i=0;i<24;i++){
  g.rotate(Math.PI/12);g.beginPath();g.moveTo(0,0);g.lineTo(0,-366);g.stroke();
  g.beginPath();g.ellipse(0,-227,25,61,0,0,7);g.stroke();
  g.save();g.translate(0,-360);g.rotate(-(i+1)*Math.PI/12);g.strokeRect(-24,2,48,48);g.restore()
 }
 g.lineWidth=16;g.beginPath();g.moveTo(-205,470);g.lineTo(0,0);g.lineTo(205,470);g.closePath();g.stroke();return c
}
function cut(img){
 const c=document.createElement('canvas'),ratio=Math.min(1,2048/Math.max(img.width,img.height));
 const w=c.width=Math.round(img.width*ratio),h=c.height=Math.round(img.height*ratio),g=c.getContext('2d');
 g.drawImage(img,0,0,w,h);
 const pixels=g.getImageData(0,0,w,h),d=pixels.data;
 let l=w,r=0,t=h,b=0;
 for(let i=0;i<d.length;i+=4){
  const n=Math.min(d[i],d[i+1],d[i+2]);
  if(n>=249)d[i+3]=0;
  else if(n>243)d[i+3]*=(249-n)/6;
  if(d[i+3]>100&&n<225){const x=i/4%w,y=Math.floor(i/4/w);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 }
 if(l>=r||t>=b)throw Error();
 c.width=r-l+1;c.height=b-t+1;g.putImageData(pixels,-l,-t);return c
}
async function artwork(){
 const key=++token;
 let img=sources[style-22],c;
 if(photo){img=new Image();img.src=photo}
 try{await img.decode();if(key!==token)return;c=cut(img)}catch{c=vector()}
 if(key!==token)return;
 const split=photo?c.height:Math.round(c.height*(style===22?.878:.89));
 for(const id of ['art','step']){
  const el=$(id);el.width=c.width;el.height=c.height;
  const g=el.getContext('2d');g.drawImage(c,0,0);
  if(id==='step')g.clearRect(0,0,c.width,split);else g.clearRect(0,split,c.width,c.height)
 }
 $('style').value=photo?'0':String(style);
 scene?.art(c,style,!!photo);
}
function caption(){
 const name=data.name||'披萨';
 title=name+'，生日快乐';$('title').textContent=title;
 $('note').textContent=name+'，'+(data.blessing||'愿每一次抵达高处，都有新的风景。')+'  ·  '+(data.from||'汉堡包');
 scene?.title(title);draw()
}
// cubic-bezier(0.34, 1.56, 0.64, 1) sampled against hinge progress
function spring(x){
 let lo=0,hi=1;
 for(let i=0;i<14;i++){
  const t=(lo+hi)/2;
  if(3*(1-t)*t*(.34*(1-t)+.64*t)+t**3<x)lo=t;else hi=t
 }
 const t=(lo+hi)/2;
 return 3*(1-t)*t*(1.56*(1-t)+t)+t**3
}
function draw(){
 const p=Math.min(angle/105,1),s=Math.min(stage.clientWidth/565,stage.clientHeight/615,1.6);
 slider.value=Math.round(angle);document.querySelector('output').textContent=slider.value+'°';
 $('fold').textContent=angle>50?'合上贺卡':'打开贺卡';
 if(mode===23&&scene){scene.fold(angle);return}
 $('book').style.transform='scale3d('+[s,s,s]+') translateY('+(-116+176*p)+'px) rotateY('+tilt+'deg)';
 $('lid').style.transform='translateZ('+(3-6*p)+'px) rotateX('+(55+angle)+'deg)';
 $('shade').style.opacity=p;
 const rise=spring(Math.max(0,(p-.3)/.7));
 $('pop').style.transform='translateY('+(p*44)+'px) translateZ('+(p*159)+'px) rotateX('+(-90+90*rise)+'deg) scale('+(.15+.85*p)+')';
 $('pop').style.opacity=Math.min(1,Math.max(0,(p-.34)*4));
}
function reset(){tilt=0;scene?.reset(style);draw()}
function select(n){
 mode=n;
 if(mode===23&&!scene)try{scene=makeWheel($('gl'))}catch(e){console.warn(e);$('b').textContent='WebGL 不可用 · 纸雕预览'}
 $('css').hidden=mode===23&&!!scene;$('gl').hidden=!$('css').hidden;
 $('a').setAttribute('aria-pressed',mode===22);$('b').setAttribute('aria-pressed',mode===23);
 scene?.active(mode===23);caption();artwork();reset()
}
function change(n){
 if(n===mode)return;
 if(preview)return parent.postMessage({type:'wheel-mode',id:n===22?'paperfold':'paperwheel'},location.origin);
 style=n;select(n)
}
$('a').onclick=()=>change(22);$('b').onclick=()=>change(23);
function stop(){clearInterval(timer);timer=null;$('auto').setAttribute('aria-pressed',false);cancelAnimationFrame(raf)}
function flip(){
 cancelAnimationFrame(raf);
 const start=performance.now(),from=angle,to=angle>50?0:105;
 function tick(now){
  const t=Math.min(1,(now-start)/1250);
  angle=from+(to-from)*(t*t*(3-2*t));draw();
  if(t<1)raf=requestAnimationFrame(tick)
 }
 raf=requestAnimationFrame(tick)
}
$('fold').onclick=()=>{stop();flip()};
$('auto').onclick=()=>{if(timer)return stop();flip();timer=setInterval(flip,3700);$('auto').setAttribute('aria-pressed',true)};
slider.oninput=()=>{stop();angle=+slider.value;draw()};
$('reset').onclick=reset;
$('css').onpointermove=e=>{tilt=(e.clientX/innerWidth-.5)*15;draw()};
$('css').onpointerleave=()=>{tilt=0;draw()};
$('css').onclick=$('fold').onclick;
function update(){
 artwork();reset();
 if(preview)parent.postMessage({type:'wheel-art',style,photo},location.origin)
}
$('style').onchange=e=>{style=+e.target.value;photo='';update()};
$('upload').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
  const img=await createImageBitmap(file),c=document.createElement('canvas'),s=Math.min(1,1600/Math.max(img.width,img.height));
  c.width=img.width*s;c.height=img.height*s;const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);img.close();
  photo=c.toDataURL('image/jpeg',.94);update()
 }catch{alert('图片读取失败，请换一张图片')}finally{e.target.value=''}
};
new ResizeObserver(()=>{scene?.resize();draw()}).observe(stage);
select(mode);
CardHost.start(d=>{
 data=d;caption();
 const next=d.photos?.[0]||'',n=d.style===22||d.style===23?d.style:mode;
 if(next!==photo||n!==style){photo=next;style=n;update()}
});
})();