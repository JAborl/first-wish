(()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),paper=$('paper'),kind=document.body.className;
 const copy={bouquet:'愿每个平凡的日子，都有一束为你盛开的花。',turntable:'今天的第一首歌，只放给你听。生日快乐！',gatsby:'三十岁，愿你尽兴，也愿你从容。'};
 function apply(d){
  $('name').textContent=(d.name||'披萨')+'，生日快乐';
  $('from').textContent=d.from?'— '+d.from:'';
  $('words').textContent=d.blessing||copy[kind];
  const img=$('photo');
  img.hidden=!/^data:image\/(jpeg|png|webp);base64,/.test(d.photo||'');
  if(!img.hidden&&img.getAttribute('src')!==d.photo)img.src=d.photo;
 }
 let x=0,y=0,drag=null;
 function back(){return Math.cos(x*Math.PI/180)*Math.cos(y*Math.PI/180)<0}
 function draw(){
  paper.style.transform='rotateX('+x+'deg) rotateY('+y+'deg)';
  $('flip').textContent=back()?'返回封面':'翻看祝福';
 }
 function align(rear){
  paper.style.transition='';
  x=360*Math.round(x/360);
  const target=rear?180:0;
  y=target+360*Math.round((y-target)/360);
  draw();
 }
 window.resetCard=()=>align(false);
 function flip(){
  const reveal=!back();align(reveal);
  const notes=!reveal?[7,0]:kind==='turntable'?[0,0,2,0,5,4,null,0,0,2,0,7,5,null,0,0,12,9,5,4,2,null,10,10,9,5,7,5]:kind==='bouquet'?[0,4,7,12]:[7,11,14,19];
  notes.forEach((n,i)=>{if(n!=null)cardTone(330*2**(n/12),i*.21,.44)});
 }
 $('flip').onclick=flip;
 stage.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  drag={id:e.pointerId,x,y,s:e.clientX,t:e.clientY};stage.setPointerCapture(e.pointerId)
 };
 stage.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.s,dy=e.clientY-drag.t;
  if(!drag.moved&&Math.hypot(dx,dy)<6)return;
  drag.moved=true;paper.style.transition='none';
  x=drag.x-dy*360/Math.min(380,.85*stage.clientHeight);
  y=drag.y+dx*360/Math.min(380,.85*stage.clientWidth);draw()
 };
 stage.onpointerup=e=>{if(drag&&drag.id===e.pointerId){const tap=!drag.moved;drag=null;if(tap)flip()}};
 stage.onlostpointercapture=stage.onpointercancel=()=>drag=null;
 apply({from:'汉堡包'});CardHost.start(apply);
})();
