// 41 · 雪落小屋. Original paper miniature, no assets, audio or device sensors.
const $=id=>document.getElementById(id),main=document.querySelector('main'),stage=$('stage'),can=$('globe'),g=can.getContext('2d');
const {PI,sin,cos,min,max,abs,round,hypot,sqrt}=Math,TAU=2*PI,W=980,H=790,GC=490,GY=344,R=322;
const quiet=matchMedia('(prefers-reduced-motion: reduce)'),clamp=(x,a=0,b=1)=>max(a,min(x,b)),mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const Q=s=>typeof s==='string'?new Path2D(s):s;
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function surface(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d');cx.lineCap='round';cx.lineJoin='round';f(cx);return c}
function fill(cx,p,c){cx.fillStyle=c;cx.fill(Q(p))}
function stroke(cx,p,c,w=1){cx.strokeStyle=c;cx.lineWidth=w;cx.stroke(Q(p))}
function line(cx,x,y,u,v,c,w=1){cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()}
function oval(cx,x,y,r,s,c,a=0){cx.beginPath();cx.ellipse(x,y,r,s,a,0,TAU);cx.fillStyle=c;cx.fill()}
function grad(cx,x,y,u,v,colors){const r=cx.createLinearGradient(x,y,u,v);colors.forEach((c,i)=>r.addColorStop(i/(colors.length-1),c));return r}
function rect(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function star(cx,x,y,r,c,a=0){
  cx.save();cx.translate(x,y);cx.rotate(a);
  fill(cx,'M0 '+(-r)+'Q0 0 '+r+' 0Q0 0 0 '+r+'Q0 0 '+(-r)+' 0Q0 0 0 '+(-r)+'Z',c);cx.restore()
}
const dust=surface(155,155,cx=>{
  const r=rng(10419);
  for(let i=0;i<7000;i++){
    const x=r()*155,y=r()*155,a=.02+r()*.19,v=r()>.48;
    cx.fillStyle=v?'rgba(30,38,63,'+a+')':'rgba(247,245,231,'+(a*1.45)+')';
    cx.fillRect(x,y,.39+r()*1.32,.44+r()*.87)
  }
});
function texture(cx,x,y,w,h,k=.64){
  cx.save();cx.globalAlpha*=k;cx.fillStyle=cx.createPattern(dust,'repeat');cx.fillRect(x,y,w,h);cx.restore()
}
const mask=new Path2D();mask.ellipse(GC,GY,R,R*.992,0,0,TAU);
const bark=[
  ['#21344e','#324b65','#4e687d','#a8bbcb','#e4e9e7','#8fa9bb'],
  ['#263f57','#3e5870','#6890a3','#c9d3d6','#edf0e7','#91a8b4'],
  ['#29485c','#4e6a80','#6f90a3','#d3dde3','#f3efe2','#a3b8c5'],
  ['#1d3144','#344b61','#5c7285','#c5d5df','#f0eee5','#829fb5']
];
function pine(cx,x,y,h,w,p=0,seed=1){
  const r=rng(seed),col=bark[p];cx.save();cx.translate(x,y);
  line(cx,0,0,0,-h*.81,'#23374e',w*.085);line(cx,2,0,2,-h*.74,'#658293',w*.026);
  for(let i=7;i>=0;i--){
    const u=(i+1)/8,s=w*(.24+u*.74),z=-h+(i+.15)*h*.122,del=h*(.285-i*.01);
    const left=-s*(.88+r()*.23),right=s*(.85+r()*.25),d=r()*.087;
    const body='M0 '+z+'C'+(-s*.16)+' '+(z+del*.42)+' '+(left*.55)+' '+(z+del*.71)+' '+left+' '+(z+del*.93)+
      'Q'+(left*.68)+' '+(z+del*.98)+' '+(left*.38)+' '+(z+del*.88)+
      'L'+(left*.48)+' '+(z+del*1.02)+'Q0 '+(z+del*1.19)+' '+right+' '+(z+del*.94)+
      'Q'+(right*.44)+' '+(z+del*.65)+' 0 '+z+'Z';
    cx.save();cx.translate(2,4);fill(cx,body,'#0e263a42');cx.restore();
    fill(cx,body,grad(cx,left,z,right,z+del,[col[1],col[2],col[0],col[1]]));
    const snow='M0 '+(z-1)+'Q'+(-s*.19)+' '+(z+del*.53)+' '+(left*.90)+' '+(z+del*.86)+
      'Q'+(left*.7)+' '+(z+del*.94)+' '+(left*.46)+' '+(z+del*.80)+
      'Q'+(left*.16)+' '+(z+del*.94)+' '+(right*.37)+' '+(z+del*.78)+
      'L'+(right*.67)+' '+(z+del*(.88+d))+
      'Q'+(right*.58)+' '+(z+del*.66)+' 0 '+(z-1)+'Z';
    fill(cx,snow,grad(cx,left,z,right,z+del,[col[3],col[4],col[5]]));
    stroke(cx,'M0 '+(z+2)+'Q'+(left*.32)+' '+(z+del*.64)+' '+(left*.84)+' '+(z+del*.84),col[4],1.35);
    stroke(cx,'M0 '+(z+del*.24)+'Q'+(right*.27)+' '+(z+del*.65)+' '+(right*.67)+' '+(z+del*.88),col[4]+'82',1.1);
  }
  cx.restore()
}
function ridge(cx,shape,fill0,cap,tint='#f2efe0b0'){
  cx.save();cx.translate(0,10);fill(cx,shape,'#243b5659');cx.restore();
  fill(cx,shape,fill0);stroke(cx,cap,tint,2.8)
}
function cabin(cx,x,y,s=1){
  cx.save();cx.translate(x,y);cx.scale(s,s);
  // Effects are printed coloured paper and small drawn glows, not a web filter.
  let halo=cx.createRadialGradient(-25,-11,32,-21,5,193);
  halo.addColorStop(0,'#ffd6923f');halo.addColorStop(.60,'#f8b9751f');halo.addColorStop(1,'#f8d59b00');
  cx.fillStyle=halo;cx.fillRect(-235,-192,479,408);
  const front='M-192 -36 L142 -39L143 92 Q18 118 -192 92Z';
  const side='M142 -39L194 -56L194 75L143 92Z';
  fill(cx,'M-187 87L143 91L196 73L204 89L146 109L-196 107Z',grad(cx,-175,89,166,109,['#6b7b8a','#a4bac5','#626f80']));
  fill(cx,front,grad(cx,-180,-51,157,112,['#b28268','#987062','#73535b','#654952']));
  fill(cx,side,grad(cx,142,-36,194,90,['#7c5c62','#60545b','#514857']));
  cx.save();cx.clip(Q(front));
  for(let i=0;i<11;i++){
    const y=-29+i*14;
    line(cx,-191,y,143,y+1,'#4633407b',2);
    line(cx,-190,y+2,142,y+3,'#c99a7c9f',1.6)
  }
  texture(cx,-204,-53,365,186,.70);
  cx.restore();
  for(let y=-32;y<85;y+=13){
    line(cx,143,y,194,y-15,'#463340ab',1.55);line(cx,143,y+2,194,y-13,'#b8846d7b',1)
  }
  const door='M-47 93L-47 7Q-19 -41 16 7V96Z';
  fill(cx,door,grad(cx,-50,-18,21,98,['#77585c','#403b50','#57576a','#302c41']));
  stroke(cx,door,'#e2b387',3.4);
  fill(cx,'M-36 25V9Q-16 -18 5 9V25Z',grad(cx,-42,-5,10,26,['#ffe8b1','#fcc571','#c88266']));
  line(cx,-15,0,-15,25,'#925151',1.8);line(cx,-37,17,5,17,'#98605b',1.6);
  oval(cx,-1,66,2.8,2.8,'#deac77');
  stroke(cx,'M-36 39L-36 83L5 84L5 39Z','#9c7a7b',1.7);
  function window(x,y,w,h){
    const f=rect(x,y,w,h,2);fill(cx,rect(x-5,y-5,w+10,h+10,3),'#e3be96');
    let vv=cx.createRadialGradient(x+w*.39,y+h*.63,5,x+w*.47,y+h*.50,w*.67);
    vv.addColorStop(0,'#fff6be');vv.addColorStop(.48,'#ffd48b');vv.addColorStop(1,'#ce8765');fill(cx,f,vv);stroke(cx,f,'#744756',2.4);
    fill(cx,'M'+(x+3)+' '+(y+3)+'L'+(x+w*.28)+' '+(y+3)+'L'+(x+w*.16)+' '+(y+h*.66)+'L'+(x+4)+' '+(y+h*.73)+'Z','#f7e2a6aa');
    line(cx,x+w*.5,y,x+w*.5,y+h,'#80545d',3.2);line(cx,x,y+h*.45,x+w,y+h*.45,'#94615f',2.45);
    fill(cx,rect(x-7,y+h+2,w+14,7,2),'#b78d78');
    stroke(cx,'M'+(x-6)+' '+(y+h+2)+'Q'+(x+w*.6)+' '+(y+h)+' '+(x+w+6)+' '+(y+h+2),'#e4ebeb',2.5)
  }
  window(-168,1,87,52);window(43,5,77,48);
  fill(cx,'M157 -4L181 -11V26L157 34Z',grad(cx,150,-8,180,34,['#f8d897','#f4bd73','#b77760']));
  line(cx,169,-7,169,31,'#785763',2);line(cx,157,15,181,7,'#785763',2);
  const roof='M-220 -41L-165 -129L101 -132L160 -42L139 -30L-211 -28Z';
  const back='M101 -132L154 -159L218 -76L160 -42Z';
  fill(cx,back,grad(cx,106,-148,194,-57,['#728ea3','#526a82','#43566f']));
  stroke(cx,'M101 -132L154 -159L218 -76L160 -42','#c4d9dd',2.1);
  fill(cx,roof,grad(cx,-186,-115,158,-35,['#f8f2dc','#e0ecea','#b2c8d1','#98adbc']));
  cx.save();cx.clip(Q(roof));texture(cx,-232,-139,408,114,.64);
  for(let i=0;i<5;i++){
    const y=-114+i*17;stroke(cx,'M-211 '+y+'Q-40 '+(y+2)+' 168 '+(y-3),'#7d9bae69',1.45);
  }cx.restore();
  fill(cx,'M-218 -40Q-203 -43 -195 -37Q-184 -44 -169 -36Q-147 -43 -132 -37Q-119 -43 -98 -37Q-85 -46 -68 -38Q-48 -45 -35 -38Q-14 -43 3 -37Q18 -44 31 -39Q53 -45 65 -40Q91 -45 106 -41Q124 -47 150 -44L147 -29L-214 -25Z','#f4f1df');
  stroke(cx,'M-216 -26L146 -30L171 -43','#8b8d9b',3.2);
  fill(cx,'M73 -118V-167L104 -174L112 -127Z',grad(cx,71,-167,105,-123,['#687789','#536479','#3e4b61']));
  for(const [x,u,y] of [[76,102,-153],[77,110,-141],[76,110,-132]])line(cx,x,y,u,y-4,'#9aa3a5b6',1.7);
  fill(cx,'M67 -169L101 -179L113 -170L77 -158L66 -163Z','#f8efe0');
  stroke(cx,'M104 -182C97 -201 151 -197 127 -228C115 -242 153 -262 147 -270','#cbd7d277',3.4);
  fill(cx,'M-52 94L20 95L22 105L-52 108Z','#b0bfc5');stroke(cx,'M-52 96L20 96','#f6eddf',2.1);
  fill(cx,'M-206 96Q-176 84 -151 91Q-123 83 -90 97L-68 104L-190 114Z','#e3e9e4');
  fill(cx,'M34 99Q75 79 116 89Q143 78 175 87Q192 73 208 83L193 102L120 113Z','#ecede4');
  cx.restore()
}

const landscape=surface(W,H,cx=>{
  fill(cx,mask,grad(cx,296,54,623,652,['#142740','#233b54','#536980','#98acb5','#d2dddc']));
  cx.save();cx.clip(mask);
  const glow=cx.createRadialGradient(637,163,14,642,181,240);
  glow.addColorStop(0,'#eee4be86');glow.addColorStop(.36,'#d1d8cf47');glow.addColorStop(1,'#d5e1d700');
  cx.fillStyle=glow;cx.fillRect(155,22,670,650);texture(cx,155,22,670,650,.80);
  const r=rng(14213);
  for(let i=0;i<146;i++){
    const x=180+r()*630,y=62+r()*308;
    const q=.25+r()*1.7;oval(cx,x,y,q,q,i%6?'#dae2da88':'#f6e8b7a9')
  }
  oval(cx,645,156,33,33,grad(cx,619,133,663,178,['#fff4ce','#ebe6ca','#d7dbcc']));
  const mr=new Path2D();mr.arc(645,156,39,0,TAU);stroke(cx,mr,'#d6d9c567',1.45);
  star(cx,387,121,9,'#fff1d8d2');star(cx,707,113,6,'#fcf1d3b8');star(cx,307,181,5,'#e1ebe0c2');
  stroke(cx,'M264 195Q375 170 476 208Q574 238 686 191 M272 205Q392 184 486 219Q577 244 700 203','#b9c9c772',1.65);
  const m1='M124 376L253 312L333 250L429 316L532 231L654 324L706 275L838 352L882 444V686H118Z';
  ridge(cx,m1,grad(cx,322,237,524,597,['#5d7891','#7d91a1','#485f76']), 'M177 352L253 312L333 250L429 316L532 231L654 324L706 275L800 331','#bdccd0');
  fill(cx,'M256 312L333 250L398 294L371 288L343 279L329 289L311 278L302 296Z','#d7e0dbe0');
  fill(cx,'M443 308L532 231L613 299L575 287L549 271L534 283L515 272L483 292Z','#d7e3dedf');
  fill(cx,'M656 324L706 275L761 312L729 302L704 299L690 299Z','#d5dedadd');
  const far='M126 481Q205 437 303 437Q383 397 484 422Q583 374 680 427Q765 399 842 456V703H126Z';
  ridge(cx,far,grad(cx,326,394,668,676,['#96afb9','#bacdd1','#819eaa']), 'M125 479Q205 437 303 437Q383 397 484 422Q583 374 680 427Q765 399 842 456');
  for(const [x,y,h,w,k,seed] of [[222,468,104,23,0,6],[253,459,145,34,1,8],[293,463,113,29,0,10],[326,451,133,32,2,7],[369,459,84,23,1,2],[414,456,89,29,2,11],[565,451,79,24,2,13],[602,449,111,29,2,19],[658,465,147,34,0,20],[711,473,167,39,3,61],[765,477,133,36,2,73]]){
    pine(cx,x,y,h,w,k,seed)
  }
  const rise='M121 555Q253 486 342 513Q442 495 541 529Q668 472 827 528V711H121Z';
  ridge(cx,rise,grad(cx,266,490,645,723,['#e7ebe1','#c7d6d7','#809fae']), 'M121 555Q253 486 342 513Q442 495 541 529Q668 472 827 528');
  const tiny='M154 582Q243 542 316 556Q388 529 463 546Q537 541 595 568Q704 544 818 570V727H154Z';
  ridge(cx,tiny,grad(cx,331,534,596,694,['#edf0e4','#cddbd8','#a7bdc8']), 'M154 582Q243 542 316 556Q388 529 463 546Q537 541 595 568Q704 544 818 570');
  const lane='M465 525Q463 557 488 576Q526 605 516 628Q499 654 449 681L587 690Q616 647 605 626Q597 606 551 581Q505 556 507 526Z';
  fill(cx,lane,grad(cx,474,521,585,684,['#bed0ce','#ebede0','#d9dfd8','#c1d0d1']));
  stroke(cx,'M465 525Q463 557 488 576Q526 605 516 628Q499 654 449 681','#f5eee0a5',2.15);
  for(let j=0;j<12;j++){
    const b=j*.076;oval(cx,486+sin(b*2.6)*63+(j%2?4:-3),534+b*126,2.2+b*1.5,2.3,'#7895a580',-.18)
  }
  cabin(cx,493,446,.95);
  for(const [x,y,h,w,p,seed] of [[213,582,221,52,3,14],[249,598,130,33,2,47],[282,570,168,38,1,29],[734,586,204,51,3,89],[773,587,157,38,0,87],[699,581,127,28,1,62]]){
    pine(cx,x,y,h,w,p,seed)
  }
  const lip='M144 608Q256 572 365 599Q454 669 518 644Q647 582 810 606L832 717H122Z';
  ridge(cx,lip,grad(cx,256,579,665,722,['#eaf0e5','#c8d7d9','#adbfc9']), 'M144 608Q256 572 365 599Q454 669 518 644Q647 582 810 606');
  stroke(cx,'M237 626Q289 608 348 626 M576 633Q665 609 751 637','#ffffffa9',2.0);
  for(let i=0;i<140;i++){
    const x=196+r()*590,y=550+r()*107,z=.3+r()*1.8;
    oval(cx,x,y,z,z*.73,i%4?'#eef4e7e3':'#6f94a7a3')
  }
  cx.restore()
});
const podium=surface(W,H,cx=>{
  const neck='M236 620Q222 637 231 655Q258 687 492 699Q729 687 750 657Q759 636 743 620Q498 665 236 620Z';
  const foot='M241 647Q252 677 488 692Q735 681 742 647L727 714Q690 758 491 759Q289 758 252 716Z';
  oval(cx,493,727,274,40,'#0e14235f');oval(cx,490,742,231,25,'#0d14285c');
  fill(cx,foot,grad(cx,239,663,740,721,['#907551','#dbc69e','#fff0c9','#e2c7a2','#a58362','#765d48']));
  cx.save();cx.clip(Q(foot));texture(cx,229,645,518,121,.73);cx.restore();
  for(let i=0;i<13;i++){
    const x=264+i*36,sk=sin((i-6)/6)*15;
    line(cx,x,671+abs(i-6)*-1.4,x-sk,744-abs(i-6)*4.5,'#93715769',2);
    line(cx,x+2,670+abs(i-6)*-1.4,x-sk+2,746-abs(i-6)*4.5,'#fff2ca9f',1.45);
  }
  stroke(cx,'M255 715Q282 755 491 759Q698 756 725 715','#927257',2.6);
  stroke(cx,'M256 709Q282 741 489 744Q696 741 726 708','#f9ddb0',3.7);
  stroke(cx,'M260 725Q312 758 491 760Q673 758 718 726','#695841',1.85);
  fill(cx,neck,grad(cx,217,647,756,660,['#6d5647','#c4a371','#f5d9a0','#bc9262','#d9b37f','#765b44']));
  stroke(cx,'M233 647Q280 690 490 696Q695 688 749 647','#f4d6a2',2.8);
  stroke(cx,'M243 669Q306 705 491 706Q683 702 737 669','#7d644b',1.7);
  const plaque=rect(350,682,280,56,11);
  fill(cx,plaque,grad(cx,350,691,630,721,['#7b644c','#ad895c','#edc994','#9e7b58','#7e634c']));
  stroke(cx,plaque,'#655441',2);stroke(cx,rect(356,687,268,46,8),'#f5d7a4ae',1.4);
  oval(cx,371,710,3,3,'#664638');oval(cx,607,710,3,3,'#664638')
});
let data={};
function globeText(){
  const n=typeof data.name==='string'?data.name.trim():'';
  return n?Array.from(n).slice(0,12).join(''):'WINTER WISH'
}
function glazing(cx){
  cx.save();cx.clip(mask);
  const pearl=cx.createRadialGradient(399,237,205,452,313,376);
  pearl.addColorStop(0,'#eaf3e01b');pearl.addColorStop(.55,'#a9cbd31b');pearl.addColorStop(.83,'#5b789c4d');pearl.addColorStop(1,'#e8d8b868');
  cx.fillStyle=pearl;cx.fillRect(147,14,693,668);cx.restore();
  const rim1=new Path2D();rim1.ellipse(GC,GY,R+.8,R*.992+.8,0,0,TAU);
  stroke(cx,rim1,grad(cx,213,58,752,614,['#ddd7b5','#aabbc5','#f4eed1','#879eb0','#87a2b2']),4.4);
  const rim2=new Path2D();rim2.ellipse(GC,GY,R-8,R*.992-8,0,0,TAU);
  stroke(cx,rim2,'#c5d6d08a',1.9);
  stroke(cx,'M223 193C271 111 356 66 437 55 M223 194Q208 217 203 245','#fff3cfb8',4.8);
  stroke(cx,'M237 195C285 117 348 84 421 71','#f8efd79c',2.1);
  stroke(cx,'M784 454Q758 546 671 607','#c2d9dac0',2.6);
  stroke(cx,'M759 464Q742 508 720 534','#d8e4dd76',1.25)
}

const cloud=Array.from({length:135},(_,i)=>{
  const r=rng(9917+i*1611);
  return {x:GC+(r()-.5)*533,delay:r()*.61,time:2.24+r()*1.51,lift:113+r()*453,s:r()*.29+r()*3.35+.98,a:.32+r()*.57,v:-25+r()*82,phase:r()*TAU,star:i%8===0}
});
const RUN=4.48;
let w=0,h=0,dpr=1,fit=1,ox=0,oy=0;
let raf=0,dirty=true,phase='ready',drag=null,run=null,snowed=false;
function flakes(time,power,dir){
  let count=0;
  g.save();g.clip(mask);
  for(const f of cloud){
    const age=clamp((time-f.delay)/f.time);
    if(age<=0||age>=1)continue;
    const rise=sin(PI*age**.65), drift=age*(1-age)*(32+power*51)*dir+sin(f.phase+age*18)*14*rise;
    const x=f.x+f.v*age*.52+drift;
    const depth=sqrt(max(0,(R-7)**2-(x-GC)**2));
    const capTop=GY-depth;
    const floor=min(643,GY+depth)-9;
    const lift=min(f.lift*(.79+power*.31),floor-capTop-5);
    const y=floor-lift*rise;
    if(y<capTop+4)continue;
    const fIn=clamp(age*23),fOut=clamp((1-age)*12),opacity=f.a*fIn*fOut;
    g.globalAlpha=opacity;
    if(f.star)star(g,x,y,f.s*1.57,'#f7f5e9',age*PI+f.phase);
    else oval(g,x,y,f.s,f.s*.86,'#fff9ee');
    count++
  }
  g.restore();return count
}
function redraw(age=0){
  if(!w||!h)return;
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  fit=min((w-1)/W,(h-1)/H);ox=(w-W*fit)/2;oy=(h-H*fit)/2;
  g.translate(ox,oy);g.scale(fit,fit);g.lineJoin='round';g.lineCap='round';g.imageSmoothingQuality='high';
  const amb=g.createRadialGradient(GC,390,60,GC,416,470);
  amb.addColorStop(0,'#c4d1d532');amb.addColorStop(.58,'#739bbb15');amb.addColorStop(1,'#9daebe00');
  g.fillStyle=amb;g.fillRect(0,0,W,H);
  for(let j=8;j>=1;j--)oval(g,GC,748+j*.80,204+j*14,8+j*3,'#07142611');
  line(g,81,746,165,746,'#8ba8b25c');line(g,815,746,899,746,'#8ba8b25c');
  star(g,142,252,8,'#d5ba8e9b');star(g,844,389,7,'#d5ba8e9b');
  const tilt=drag?.tilt||(run?run.tilt*cos(8.8*age)*Math.exp(-4.1*age):0);
  g.save();g.translate(GC,721);g.rotate(tilt);g.translate(-GC,-721);
  // The globe sits in this raised rear cup; its front edge is overpainted by the brass podium.
  oval(g,490,637,250,42,grad(g,249,617,719,668,['#604f43','#c59d6b','#dec08a','#8b6c50','#625244']));
  oval(g,490,634,236,34,'#352e34');
  g.drawImage(landscape,0,0);
  let visible=0;
  if(run)visible=flakes(age,run.p,run.dir);
  else if(drag&&abs(drag.tilt)>.02)visible=flakes(.18+abs(drag.tilt)*2.7,.46,Math.sign(drag.tilt));
  if(snowed&&!run&&!drag){
    g.save();g.clip(mask);
    stroke(g,'M214 609Q260 593 286 596 Q310 592 352 600 M584 641Q623 619 672 618Q728 610 773 615 M329 458Q462 453 608 448','#fff4e4d3',3.4);
    const rng0=rng(7213);
    for(let i=0;i<94;i++){
      const x=202+rng0()*576,y=576+rng0()*85,z=.41+rng0()*1.7;
      oval(g,x,y,z,z*.85,i%5?'#fffbefcf':'#89a5b2b8')
    }
    g.restore()
  }
  glazing(g);g.drawImage(podium,0,0);
  g.textAlign='center';g.fillStyle='#473b37';g.font='bold '+(Array.from(globeText()).length>8?18:23)+'px Georgia,"Songti SC","SimSun","Microsoft YaHei",serif';
  g.fillText(globeText(),489,718,209);
  g.restore();stage.dataset.flakes=visible;stage.dataset.tilt=String(Math.round(tilt*1000)/1000)
}
function ui(){
  const busy=phase==='dragging'||phase==='snowing';
  stage.dataset.state=phase;main.dataset.snowed=String(snowed);
  $('snow').setAttribute('aria-disabled',String(busy));
  $('cta').textContent=phase==='snowing'?'雪正在落…':phase==='settled'?'再落一场雪':'落一场雪';
  $('guide').textContent=phase==='settled'?'雪已经落定，小屋还亮着灯。'
    :phase==='snowing'?'雪花慢慢落下。'
    :phase==='dragging'?'松手，看看雪怎么落。':'轻轻左右拨动雪景球，松手看雪落。';
  $('postmark').textContent=snowed?'冬夜来信 · 屋里有暖光':'冬夜来信';
}
function draw(){dirty=true;if(!raf)raf=requestAnimationFrame(tick)}
function settle(){
  drag=null;run=null;snowed=true;phase='settled';ui();dirty=true;
  $('announce').textContent='雪花已落定，小屋的灯还亮着。';
}
function release(tilt=0,power=.85){
  if(run)return;
  drag=null;
  if(quiet.matches){settle();draw();return}
  const dir=Math.sign(tilt||1);
  run={start:performance.now(),tilt:tilt||.047,p:power,dir};phase='snowing';ui();
  $('announce').textContent='雪花开始落下。';draw()
}
function tick(t){
  raf=0;let age=0;
  if(run){
    age=(t-run.start)/1000;
    if(age>=RUN||quiet.matches)settle();dirty=true
  }
  if(dirty&&w&&h){redraw(age);dirty=false}
  if(run)draw()
}
function resized(){
  w=can.clientWidth;h=can.clientHeight;
  if(!w||!h)return;
  dpr=min(2.5,max(1.7,devicePixelRatio||1),1930/max(w,h));
  const a=round(w*dpr),b=round(h*dpr);
  if(a!==can.width||b!==can.height){can.width=a;can.height=b}
  draw()
}
function hit(e){
  const b=can.getBoundingClientRect(),x=(e.clientX-b.left-ox)/fit,y=(e.clientY-b.top-oy)/fit;
  return (x-GC)**2+(y-GY)**2<(R+8)**2 || x>222&&x<754&&y>=620&&y<=758;
}
can.addEventListener('pointerdown',e=>{
  if(drag||run||e.pointerType==='mouse'&&e.button!==0||!hit(e))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,tilt:0,prior:phase};
  can.setPointerCapture(e.pointerId);phase='dragging';ui();draw()
});
can.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  drag.tilt=quiet.matches?0:clamp((e.clientX-drag.x)/(fit*1115),-.105,.105);
  draw()
});
can.addEventListener('pointerup',e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(abs(dy)>fit*35&&abs(dx)<abs(dy)*.56){cancel(e);return}
  release(drag.tilt,clamp(.55+abs(dx)/(fit*180),.55,1))
});
function cancel(e){
  if(drag?.id!==e.pointerId)return;
  phase=drag.prior;drag=null;ui();draw()
}
can.addEventListener('pointercancel',cancel);can.addEventListener('lostpointercapture',cancel);
$('snow').onclick=()=>{if(!run&&!drag)release()};
quiet.addEventListener?.('change',()=>{if(run&&quiet.matches){settle();draw()}});
new ResizeObserver(resized).observe(can);
function apply(x={}){
  data=x||{};$('to').textContent=(data.name||'给今天的你')+'，生日快乐';
  $('note').textContent=data.blessing||'愿你每次回望，都看见小屋有灯，身边有人。';
  $('signature').textContent=data.from?'— '+data.from:'';draw()
}
ui();apply(location.hash?{}:{from:'汉堡包'});resized();window.CardHost.start(apply);
