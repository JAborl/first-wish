// 61 · 雪落小屋折叠版. Original 41 paper art, each feature on an articulated printed panel.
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
function cabin(cx,x,y,s=1,part){
  cx.save();cx.translate(x,y);cx.scale(s,s);
  const front='M-192 -36 L142 -39L143 92 Q18 118 -192 92Z',side='M142 -39L194 -56L194 75L143 92Z';
  const roof='M-220 -41L-165 -129L101 -132L160 -42L139 -30L-211 -28Z',back='M101 -132L154 -159L218 -76L160 -42Z';
  if(part==='glow'){
  // Effects are printed coloured paper and small drawn glows, not a web filter.
  let halo=cx.createRadialGradient(-25,-11,32,-21,5,193);
  halo.addColorStop(0,'#ffd6923f');halo.addColorStop(.60,'#f8b9751f');halo.addColorStop(1,'#f8d59b00');
  cx.fillStyle=halo;cx.fillRect(-235,-192,479,408);
  }
  if(part==='foot'){
  fill(cx,'M-187 87L143 91L196 73L204 89L146 109L-196 107Z',grad(cx,-175,89,166,109,['#6b7b8a','#a4bac5','#626f80']));
    fill(cx,'M-52 94L20 95L22 105L-52 108Z','#b0bfc5');stroke(cx,'M-52 96L20 96','#f6eddf',2.1);
  fill(cx,'M-206 96Q-176 84 -151 91Q-123 83 -90 97L-68 104L-190 114Z','#e3e9e4');
  fill(cx,'M34 99Q75 79 116 89Q143 78 175 87Q192 73 208 83L193 102L120 113Z','#ecede4');
  }
  if(part==='front'){
  fill(cx,front,grad(cx,-180,-51,157,112,['#b28268','#987062','#73535b','#654952']));
  cx.save();cx.clip(Q(front));
  for(let i=0;i<11;i++){
    const y=-29+i*14;
    line(cx,-191,y,143,y+1,'#4633407b',2);
    line(cx,-190,y+2,142,y+3,'#c99a7c9f',1.6)
  }
  texture(cx,-204,-53,365,186,.70);
  cx.restore();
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
  }
  if(part==='side'){
  fill(cx,side,grad(cx,142,-36,194,90,['#7c5c62','#60545b','#514857']));
  for(let y=-32;y<85;y+=13){
    line(cx,143,y,194,y-15,'#463340ab',1.55);line(cx,143,y+2,194,y-13,'#b8846d7b',1)
  }
  fill(cx,'M157 -4L181 -11V26L157 34Z',grad(cx,150,-8,180,34,['#f8d897','#f4bd73','#b77760']));
  line(cx,169,-7,169,31,'#785763',2);line(cx,157,15,181,7,'#785763',2);
  }
  if(part==='back'){
  fill(cx,back,grad(cx,106,-148,194,-57,['#728ea3','#526a82','#43566f']));
  stroke(cx,'M101 -132L154 -159L218 -76L160 -42','#c4d9dd',2.1);
  }
  if(part==='roof'){
  fill(cx,roof,grad(cx,-186,-115,158,-35,['#f8f2dc','#e0ecea','#b2c8d1','#98adbc']));
  cx.save();cx.clip(Q(roof));texture(cx,-232,-139,408,114,.64);
  for(let i=0;i<5;i++){
    const y=-114+i*17;stroke(cx,'M-211 '+y+'Q-40 '+(y+2)+' 168 '+(y-3),'#7d9bae69',1.45);
  }cx.restore();
  fill(cx,'M-218 -40Q-203 -43 -195 -37Q-184 -44 -169 -36Q-147 -43 -132 -37Q-119 -43 -98 -37Q-85 -46 -68 -38Q-48 -45 -35 -38Q-14 -43 3 -37Q18 -44 31 -39Q53 -45 65 -40Q91 -45 106 -41Q124 -47 150 -44L147 -29L-214 -25Z','#f4f1df');
  stroke(cx,'M-216 -26L146 -30L171 -43','#8b8d9b',3.2);
  }
  if(part==='chim'){
  fill(cx,'M73 -118V-167L104 -174L112 -127Z',grad(cx,71,-167,105,-123,['#687789','#536479','#3e4b61']));
  for(const [x,u,y] of [[76,102,-153],[77,110,-141],[76,110,-132]])line(cx,x,y,u,y-4,'#9aa3a5b6',1.7);
  fill(cx,'M67 -169L101 -179L113 -170L77 -158L66 -163Z','#f8efe0');
  }
  if(part==='smoke'){
  stroke(cx,'M104 -182C97 -201 151 -197 127 -228C115 -242 153 -262 147 -270','#cbd7d277',3.4);
  }
  cx.restore()
}

const backdrop=surface(W,H,cx=>{
  cx.save();cx.clip(mask);
  fill(cx,mask,grad(cx,296,54,623,652,['#142740','#233b54','#536980','#98acb5','#d2dddc']));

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
  cx.restore()
});
const forest=surface(W,H,cx=>{
  cx.save();cx.clip(mask);
  for(const [x,y,h,w,k,seed] of [[222,468,104,23,0,6],[253,459,145,34,1,8],[293,463,113,29,0,10],[326,451,133,32,2,7],[369,459,84,23,1,2],[414,456,89,29,2,11],[565,451,79,24,2,13],[602,449,111,29,2,19],[658,465,147,34,0,20],[711,473,167,39,3,61],[765,477,133,36,2,73]]){
    pine(cx,x,y,h,w,k,seed)
  }
  cx.restore()
});
const land=surface(W,H,cx=>{
  cx.save();cx.clip(mask);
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
  cx.restore()
});
const foregroundForest=surface(W,H,cx=>{
  cx.save();cx.clip(mask);
  for(const [x,y,h,w,p,seed] of [[213,582,221,52,3,14],[249,598,130,33,2,47],[282,570,168,38,1,29],[734,586,204,51,3,89],[773,587,157,38,0,87],[699,581,127,28,1,62]]){
    pine(cx,x,y,h,w,p,seed)
  }
  cx.restore()
});
const foreground=surface(W,H,cx=>{
  cx.save();cx.clip(mask);
  const r=rng(15961);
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
function flakes(g,time,power,dir){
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

const MD=642,HALF=509,Y0=720,OPEN_E=.437,S0=sin(OPEN_E),C0=cos(OPEN_E);
const smooth=t=>ease(clamp(t));
const sheet=(w,h,back=false,right=false)=>surface(w,h,cx=>{
  cx.fillStyle=grad(cx,0,0,w,h,back?['#344655','#192d46','#26384a','#182839']:right?['#24374d','#304358','#202f43']:['#2a3d53','#33485b','#203146']);
  cx.fillRect(0,0,w,h);texture(cx,0,0,w,h,back?.85:.96);
  const r=rng((right?2:3)+(back?22:0));
  for(let i=0;i<(back?140:165);i++){
    const x=12+r()*(w-24),y=12+r()*(h-24),q=.65+1.3*r();
    oval(cx,x,y,q,q*.70,i%7===0?'#dfb78561':'#d9e8e33a')
  }
  for(const [s,col,k] of [[13,'#a8b9b058',2],[30,'#beaf8f60',1.55],[35,'#a6b9b537',1]]){
    const path=rect(s,s,w-2*s,h-2*s,back?18:11);stroke(cx,path,col,k)
  }
  // Printed debossing follows the page, not the screen.
  for(const [x,y,se] of [[48,58,1],[w-48,58,-1],[48,h-58,1],[w-48,h-58,-1]]){
    cx.save();cx.translate(x,y);cx.scale(se, y>h/2?-1:1);
    stroke(cx,'M0 35Q7 5 34 0M7 24Q13 10 25 7M7 24Q-2 13 8 12Q13 15 7 24','#c0ae895c',2.2);
    star(cx,16,15,4.8,'#d5c09c86');cx.restore()
  }
  if(!back){
    const x=right?w-93:93;
    cx.save();cx.translate(x,h*.76);cx.rotate(right?-.48:.48);
    const p=new Path2D();p.arc(0,0,37,0,TAU);stroke(cx,p,'#b9c7c97b',1.6);
    const p2=new Path2D();p2.arc(0,0,29,0,TAU);stroke(cx,p2,'#cbb99963',1);
    for(let k=0;k<6;k++){const a=k*PI/3;line(cx,cos(a)*3,sin(a)*3,cos(a)*22,sin(a)*22,'#dac3a694',1.8)}
    cx.restore()
  }
});
const leftInk=sheet(HALF,MD*2),rightInk=sheet(HALF,MD*2,false,true),backInk=sheet(HALF,MD*2,true,true);
const cover=surface(HALF,MD*2,cx=>{
  cx.drawImage(sheet(HALF,MD*2,true),0,0);
  const mid=HALF/2;
  const fog=cx.createRadialGradient(mid,545,3,mid,560,329);
  fog.addColorStop(0,'#7884885e');fog.addColorStop(.63,'#657a8040');fog.addColorStop(1,'#35465800');
  cx.fillStyle=fog;cx.fillRect(30,192,HALF-60,766);
  const night='M83 627Q75 425 162 379Q257 309 354 379Q441 437 426 627Z';
  fill(cx,night,grad(cx,154,377,369,669,['#14253e','#36465d','#71828c']));
  const m=new Path2D();m.arc(327,459,37,0,TAU);fill(cx,m,'#dac99e');stroke(cx,m,'#eee1bd8a',1.6);
  const r=rng(19261);
  cx.save();cx.clip(Q(night));
  for(let i=0;i<80;i++)oval(cx,82+r()*347,376+r()*250,.7+r()*1.35,.8+r(),i%4===0?'#e5d4b99a':'#d8e1dd74');
  for(const [x,y,n] of [[160,446,9],[381,483,6],[212,403,6],[256,468,4],[181,492,4]])star(cx,x,y,n,'#e8dbb8',.06);
  fill(cx,'M72 622L115 532L156 559L193 510L260 571L311 526L358 558L401 528L438 570V644H68Z','#61758a');
  stroke(cx,'M107 549L115 532L156 559L193 510L260 571L311 526L358 558L401 528L420 549','#adbdb9b3',2.1);
  fill(cx,'M72 593Q135 562 199 597Q254 555 309 587Q372 566 427 594V637H70Z','#8a9fa6');
  for(const [x,y,h,w,p,s] of [[127,619,111,20,3,6],[160,618,81,14,2,7],[375,615,113,23,0,2],[404,629,132,26,3,9]]){
    cx.save();cx.globalAlpha=.78;pine(cx,x,y,h,w,p,s);cx.restore()
  }
  fill(cx,'M72 623Q118 598 190 623Q252 607 325 621Q379 610 435 618V643H64Z','#c1cecc');
  fill(cx,'M196 610V576L294 576V610Z','#594d5a');fill(cx,'M294 576L315 567V602L294 610Z','#4d4d59');
  fill(cx,'M188 576L211 548L278 548L304 576Z','#f4ecd4');fill(cx,'M278 548L293 541L320 566L304 576Z','#91a7b4');
  fill(cx,rect(208,585,22,16,1),'#ffd88d');fill(cx,rect(264,585,19,16,1),'#f5c47d');
  stroke(cx,'M218 585V601M208 593H230M273 585V601M264 593H283','#8b6057',1.5);
  fill(cx,'M239 609V593Q248 580 256 593V609Z','#ddad6e');
  cx.restore();
  stroke(cx,night,'#d4bd91',4.8);
  stroke(cx,'M67 638H442M95 656H414','#cbb38a8a',1.45);
  cx.textAlign='center';
  cx.fillStyle='#d7ba89';cx.font='24px Georgia,serif';cx.fillText('〈  B I R T H D A Y  C A R D  〉',mid,266);
  cx.fillStyle='#f1e0bc';cx.font='59px "Songti SC","SimSun",Georgia,serif';cx.fillText('雪 落 小 屋',mid,771,390);
  cx.fillStyle='#dbbf90';cx.font='italic 41px Georgia,serif';cx.fillText('A Little Winter Wish',mid,857);
  for(const [y,x] of [[918,113],[930,133]])line(cx,x,y,HALF-x,y,'#997c5a9c',1.55);
  star(cx,mid,1004,16,'#dec690');star(cx,mid-33,1004,5,'#dba876');star(cx,mid+33,1004,5,'#dba876')
});
function crop(img,x0,y0,x1,y1){
 const strips=[[-1,x0,min(GC+.45,x1)],[1,max(GC-.45,x0),x1]].filter(([,x,u])=>u>x);
 return strips.map(([s,x,u])=>s&&({s,x,y:y0,u,v:y1,img:surface(Math.ceil(u-x),y1-y0,c=>c.drawImage(img,x,y0,u-x,y1-y0,0,0,Math.ceil(u-x),y1-y0))}))
}
function layer(img,[x,y,u,v],bottom,zf){
 return {tiles:crop(img,x,y,u,v),box:[x,y,u,v],z:zf||(()=>((bottom-Y0)/S0)),bottom:bottom||v};
}
function cabArt(name){return surface(W,H,c=>cabin(c,493,446,.95,name))}
const ZF=(554-Y0)/S0,UX=493+.95*142;
const cabinRoofZ=(_,y)=>ZF+14+(y-(446-.95*41))*.51;
const cabinBackZ=(x,y)=>cabinRoofZ(x,y)-.88*(x-(493+.95*101)-(y-(446-.95*132))*(59/90));
const restSnow=surface(W,H,cx=>{
 cx.save();cx.clip(mask);
 stroke(cx,'M214 609Q260 593 286 596Q310 592 352 600M584 641Q623 619 672 618Q728 610 773 615M329 458Q462 453 608 448','#fff4e4d3',3.4);
 const r=rng(7213);
 for(let i=0;i<94;i++){
  const x=202+r()*576,y=576+r()*85,z=.41+r()*1.7;oval(cx,x,y,z,z*.85,i%5?'#fffbefcf':'#89a5b2b8')
 }
 cx.restore()
});
const rearCup=surface(W,H,cx=>{
 oval(cx,490,637,250,42,grad(cx,249,617,719,668,['#604f43','#c59d6b','#dec08a','#8b6c50','#625244']));
 oval(cx,490,634,236,34,'#352e34')
});
const glass=surface(W,H,glazing);
const parts=[
 layer(rearCup,[232,590,745,682],683),
 layer(backdrop,[165,19,815,665],667),
 layer(forest,[194,292,812,512],516),
 layer(land,[165,476,815,665],667),
 layer(cabArt('glow'),[245,309,734,627],633),
 layer(cabArt('foot'),[280,506,698,558],557,(_,y)=>(.78*ZF+.22*(y-Y0)/S0)),
 layer(cabArt('side'),[626,386,684,539],558,(x)=>ZF-(x-UX)*.78),
 layer(cabArt('front'),[303,401,630,548],556,()=>ZF),
 layer(cabArt('back'),[586,287,707,410],556,cabinBackZ),
 layer(cabArt('roof'),[282,316,657,429],556,cabinRoofZ),
 layer(cabArt('chim'),[554,272,603,338],556,(x,y)=>cabinRoofZ(x,331)-2.3),
 layer(cabArt('smoke'),[579,183,650,282],556,(x,y)=>cabinRoofZ(x,331)-2.3),
 layer(foregroundForest,[163,357,814,644],647),
 layer(foreground,[165,563,815,665],668)
];
const snowLayer=layer(restSnow,[200,446,798,666],671);
const glassLayer=layer(glass,[162,16,818,671],674);
const stand=layer(podium,[207,592,776,772],775);
let decal=null,lastDecal='';
function textLayer(){
 const t=globeText();
 if(t===lastDecal)return decal;
 lastDecal=t;
 decal=layer(surface(W,H,cx=>{
  cx.textAlign='center';cx.fillStyle='#473b37';cx.font='bold '+(Array.from(t).length>8?18:23)+'px Georgia,"Songti SC","SimSun","Microsoft YaHei",serif';cx.fillText(t,489,718,209);
 }),[356,685,624,727],775);
 return decal
}
let P=0,T=0,gap=0,C=1,S=0,EC=1,ES=0,RC=1,RS=0,tx=0,ty=0,fit=1,w=0,h=0,dpr=1,rise=0,fall=1;
function camera(t){
 P=t;T=(1-t)*PI*.5;gap=8*(1-t)**1.5;
 const a=smooth(t/.51),b=smooth((t-.5)/.5);
 const yaw=mix(mix(1.42,.08,a),0,b),e=mix(mix(.208,.52,a),OPEN_E,b),roll=(1-a)*PI/2;
 C=cos(yaw);S=sin(yaw);EC=cos(e);ES=sin(e);RC=cos(roll);RS=sin(roll);
 rise=sin(t*PI*.5);fall=cos(t*PI*.5)
}
function blade(x,y,z,s){
 const ct=cos(T),st=sin(T);
 return [x*ct-s*y*st+s*gap,s*x*st+y*ct,z]
}
function raw([x,y,z]){
 const d=z*C-x*S,u=x*C+z*S,v=-y*EC+d*ES;
 return [u*RC-v*RS,u*RS+v*RC,y*ES+d*EC]
}
const XY=q=>raw(q).slice(0,2);
function world(l,x,y,s){
 const z=l.z(x,y),hh=(Y0-y+z*S0)/C0;
 let a=blade(x-GC,0,z+hh*fall,s);
 a[1]+=hh*rise;
 return a
}
function graphic(g0,tile,l){
 const {x,y,u,v,img,s}=tile;
 const A=XY(world(l,x,y,s)),B=XY(world(l,u,y,s)),D=XY(world(l,x,v,s));
 g0.save();g0.transform((B[0]-A[0])/img.width,(B[1]-A[1])/img.width,(D[0]-A[0])/img.height,(D[1]-A[1])/img.height,A[0],A[1]);g0.drawImage(img,0,0);g0.restore()
}
function drawLayer(l){
 const first=S>0?-1:1;
 for(const s of [first,-first]){
  for(const q of l.tiles)if(q.s===s)graphic(g,q,l)
 }
}
function poly(v,col,edge,n){
 const a=v.map(XY),p=polygon(a);
 fill(g,p,col);if(edge)stroke(g,p,edge,n||1);
 return a
}
function polygon(a){const p=new Path2D();a.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p}
function paperArt(img,A,B,D){
 const a=XY(A),b=XY(B),d=XY(D);g.save();g.transform((b[0]-a[0])/img.width,(b[1]-a[1])/img.width,(d[0]-a[0])/img.height,(d[1]-a[1])/img.height,a[0],a[1]);g.drawImage(img,0,0);g.restore()
}
function leaves(){
 const all=[];
 for(const s of [-1,1]){
  const V=(x,y,z)=>blade(x,y,z,s);
  const quad=y=>[V(0,y,-MD),V(s*HALF,y,-MD),V(s*HALF,y,MD),V(0,y,MD)];
  const facing=s*S*EC*sin(T)+ES*cos(T)>.0;
  all.push({s,V,facing,inner:quad(-3),out:quad(-10),dep:raw(V(s*HALF*.53,-6,0))[2]})
 }
 return all.sort((a,b)=>a.dep-b.dep)
}
function renderLeaf(o){
 const {s,V,facing,inner,out}=o;
 for(let i=0;i<4;i++){
  const j=(i+1)%4;poly([inner[i],inner[j],out[j],out[i]],i%2?'#bdc5bf':'#8d9f9f',i%2?'#c1cbc3':'#a6b5b3',1.05)
 }
 if(facing){
  poly(inner,'#2d4257','#7c92a0',1.53);
  const x=s<0?-HALF+3:1,u=s<0?-1:HALF-3;
  paperArt(s<0?leftInk:rightInk,V(x,-2.75,-MD+3),V(u,-2.75,-MD+3),V(x,-2.75,MD-3));
  line(g,...XY(V(s*4,-2.7,-MD+5)),...XY(V(s*4,-2.7,MD-5)),s<0?'#13273dbd':'#8f9ba774',2.9)
 }else{
  poly(out,'#23344a','#567787',1.42);
  paperArt(s<0?cover:backInk,V(s,-10.3,-MD+3),V(s*(HALF-3),-10.3,-MD+3),V(s,-10.3,MD-3))
 }
}
function seam(){
 const A=(s,z)=>blade(0,-10,z,s);
 poly([A(-1,-MD+2),A(1,-MD+2),A(1,MD-2),A(-1,MD-2)],'#566776','#6f858f',1.1)
}
function convex(q){
 const a=q.slice().sort((v,u)=>v[0]-u[0]||v[1]-u[1]);
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function half(j){const p=[];for(const k of j){while(p.length>1&&cross(p[p.length-2],p[p.length-1],k)<=0)p.pop();p.push(k)}p.pop();return p}
 return [...half(a),...half(a.slice().reverse())]
}
function allBounds(p){
 camera(p);const ph=leaves(),a=ph.flatMap(o=>[...o.inner,...o.out].map(raw));
 if(p>.09){
  for(const l of [...parts,glassLayer,stand]){
   const [x,y,u,v]=l.box;
   for(const [i,j] of [[x,y],[u,y],[x,v],[u,v]])a.push(raw(world(l,i,j,i<GC?-1:1)))
  }
 }
 return [min(...a.map(v=>v[0])),max(...a.map(v=>v[0])),min(...a.map(v=>v[1])),max(...a.map(v=>v[1]))]
}
let frameKey='',fitted=1;
function adjustFit(){
 const key=w+':'+h;
 if(frameKey===key)return fitted;
 frameKey=key;let mx=0,my=0;
 for(let q=0;q<=38;q++){
  const a=allBounds(q/38);mx=max(mx,a[1]-a[0]);my=max(my,a[3]-a[2])
 }
 fitted=min((w-(w<450?13:26))/mx,(h-(h<240?9:14))/my);
 return fitted
}

let p=0,target=0,foldClock=null,drag=null,run=null,snowed=false,raf=0,shown=true,held=null;
const MS=1320;
let form='closed',polygons=[];
function announce(s){$('announce').textContent=s}
function ui(){
 form=foldClock?(target?'opening':'closing'):p===1?'open':'closed';
 const s=run?'snowing':drag?.kind==='snow'?'dragging':snowed?'settled':'ready';
 stage.dataset.state=form;stage.dataset.snow=s;main.dataset.snowed=String(snowed);
 can.setAttribute('aria-expanded',String(target===1));
 can.setAttribute('aria-label',target?'合上雪落小屋贺卡':'打开雪落小屋贺卡');
 $('guide').textContent=form==='closed'?'轻点封面，翻开冬夜里的小屋。':
   form==='opening'?'纸页正在展开，暖窗随之立起。':
   form==='closing'?'纸页正在合上。':
   s==='snowing'?'雪正落下 · 仍可点纸页合上':
   s==='dragging'?'松手，让雪落下。':
   '点窗前或轻拖落雪 · 点左右纸页合上';
 $('postmark').textContent=snowed?'冬夜邮戳 · 祝福已送暖':'冬夜邮戳';
}
function branches(fx){
 // Each tab stays on its owning leaf as the cross-spine scenery rises.
 const k=smooth(p/.22)*sin(p*PI);
 if(k<.012)return;
 for(const s of [-1,1]){
  for(const [a,b,z,u] of [[125,218,-456,-394],[193,278,-167,-96],[42,130,92,144]]){
   const V=(x,y,z)=>blade(s*x,y,z,s);
   g.save();g.globalAlpha=k*.62;
   poly([V(a,-.8,z),V(b,-.8,z),V(b,-.8,u),V(a,-.8,u)],s<0?'#66798c':'#889aa6','#afc3c393',1.6);
   line(g,...XY(V(a+2,-.64,z+4)),...XY(V(b-2,-.64,z+4)),'#b8c6c990',1.75);
   g.restore()
  }
 }
}
function paperScene(now){
 if(!w||!h)return;
 const fitAll=adjustFit(),[xl,xr,yt,yb]=allBounds(p);camera(p);
 // Camera opens toward the scene; the paper (including the layered roof)
 // remains full size in world units. Keep both closed edges fully in view.
 const endFraming=smooth((p-.32)/.68),room=min((w-(w<450?16:36))/(xr-xl),(h-(h<240?11:28))/(yb-yt));
 fit=min(room,mix(fitAll,room,endFraming*.96));
 tx=w/2-fit*(xl+xr)/2;ty=h/2-fit*(yt+yb)/2;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,can.width,can.height);
 g.setTransform(dpr,0,0,dpr,0,0);g.translate(tx,ty);g.scale(fit,fit);
 g.imageSmoothingQuality='high';g.lineJoin='round';g.lineCap='round';
 const all=leaves(),ordered=all.at(-1);
 const outline=convex(all.flatMap(q=>[...q.inner,...q.out]).map(XY));
 const tone=g.createRadialGradient((xl+xr)*.5,yb+11,14,(xl+xr)*.5,yb+11,max(60,(xr-xl)*.46));
 tone.addColorStop(0,'#0d162aaf');tone.addColorStop(.57,'#111d3081');tone.addColorStop(1,'#121f3000');
 g.save();g.translate((xl+xr)*.5,yb+12);g.scale(1,mix(.12,.055,smooth(p)));g.translate(-(xl+xr)*.5,-yb-12);oval(g,(xl+xr)*.5,yb+11,max(60,(xr-xl)*.46),max(60,(xr-xl)*.46),tone);g.restore();
 seam();for(const o of all)if(o!==ordered||o.facing)renderLeaf(o);
 let count=0,ti=0;
 if(p>.00001){
  g.save();if(p<.31)g.clip(polygon(outline));branches();
  for(const l of parts)drawLayer(l);
  if(p===1&&!foldClock){
   const age=run?max(0,(now-run.start)/1000):0;
   ti=drag?.tilt||(run?run.tilt*cos(8.8*age)*Math.exp(-4.1*age):0);
   if(snowed&&!run&&!drag)drawLayer(snowLayer);
   if(run||drag?.kind==='snow'&&abs(drag.tilt)>.02){
     g.save();g.translate(-GC,-Y0);
     count=run?flakes(g,age,run.p,run.dir):flakes(g,.18+abs(drag.tilt)*2.7,.46,Math.sign(drag.tilt));
     g.restore()
   }
  }
  drawLayer(glassLayer);drawLayer(stand);drawLayer(textLayer());
  g.restore()
 }
 if(!ordered.facing)renderLeaf(ordered);
 polygons=all.map(o=>(o.facing?o.inner:o.out).map(XY).map(([v,u])=>[tx+v*fit,ty+u*fit]));
 stage.dataset.fold=String(round(p*1000));stage.dataset.paperAngle=(p*180).toFixed(2);
 stage.dataset.flakes=String(count);stage.dataset.tilt=String(round(ti*1000)/1000)
}
function advance(now){
 if(foldClock){
  const f=foldClock,a=clamp((now-f.start)/f.ms);
  p=mix(f.from,f.to,a);
  if(a===1){p=f.to;foldClock=null;ui();announce(p===1?'卡已打开。点窗前或按 S 落雪。':'卡已合上。')}
 }
 if(run&&(now-run.start)/1000>=RUN){
  run=null;snowed=true;ui();announce('雪花落定，小屋的灯光还亮着。')
 }
}
function tick(now){
 raf=0;if(!shown||document.hidden)return;
 advance(now);paperScene(now);
 if(foldClock||run)draw()
}
function draw(){
 if(!shown||document.hidden||!w||!h)return;
 if(held!==null){
  const d=performance.now()-held;if(foldClock)foldClock.start+=d;if(run)run.start+=d;held=null
 }
 if(!raf)raf=requestAnimationFrame(tick)
}
function stop(){
 if(raf)cancelAnimationFrame(raf);raf=0;
 if(held===null&&(foldClock||run))held=performance.now()
}
function toggle(){
 const t=performance.now();if(foldClock)advance(t);
 target=1-target;run=null;snowed=false;drag=null;held=null;
 if(quiet.matches||abs(p-target)<1e-5){
  p=target;foldClock=null;announce(p?'卡已打开。点窗前或按 S 落雪。':'卡已合上。')
 }else foldClock={from:p,to:target,start:t,ms:max(1,abs(p-target)*MS)};
 ui();draw()
}
function release(tilt=.047,power=.83){
 if(run||foldClock||p!==1)return;
 if(quiet.matches){snowed=true;ui();draw();announce('雪已落定。');return}
 const dir=Math.sign(tilt||1);
 run={start:performance.now(),tilt:tilt||.047,p:power,dir};ui();draw();announce('小屋前开始下雪。')
}
function inside(poly,x,y){
 let v=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])v=!v
 }
 return v
}
function hit(e){
 const r=can.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(p===1&&!foldClock){
  const u=(x-tx)/fit+GC,v=(y-ty)/fit+Y0;
  if((u-GC)**2+((v-GY)*1.008)**2<(R+8)**2||u>232&&u<750&&v>=620&&v<=743)return 'snow'
 }
 if(polygons.some(a=>inside(a,x,y)))return 'paper';
 return null
}
can.addEventListener('pointerdown',e=>{
 if(drag||e.pointerType==='mouse'&&e.button!==0)return;
 const kind=hit(e);if(!kind||(kind==='snow'&&run))return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,kind,tilt:0};
 can.setPointerCapture(e.pointerId);if(kind==='snow'){ui();draw()}
});
can.addEventListener('pointermove',e=>{
 if(drag?.id!==e.pointerId){if(e.pointerType==='mouse')can.dataset.hit=hit(e)||'none';return}
 if(drag.kind==='snow'){
  drag.tilt=quiet.matches?0:clamp((e.clientX-drag.x)/(fit*1115),-.105,.105);
  draw()
 }
});
can.addEventListener('pointerup',e=>{
 if(drag?.id!==e.pointerId)return;
 const d=drag;drag=null;const dx=e.clientX-d.x,dy=e.clientY-d.y;
 if(d.kind==='paper'){
  if(hypot(dx,dy)<max(12,fit*29))toggle();
  return
 }
 if(abs(dy)>fit*35&&abs(dx)<abs(dy)*.56){ui();draw();return}
 release(d.tilt,clamp(.55+abs(dx)/(fit*180),.55,1))
});
for(const type of ['pointercancel','lostpointercapture'])can.addEventListener(type,e=>{
 if(drag?.id!==e.pointerId)return;drag=null;ui();draw()
});
can.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.key===' '||e.key==='Enter'||e.key==='Escape'&&target){e.preventDefault();toggle()}
 else if((e.key==='s'||e.key==='S')&&p===1&&!foldClock){e.preventDefault();release()}
});
quiet.addEventListener?.('change',()=>{
 if(quiet.matches){if(foldClock){p=target;foldClock=null}if(run){run=null;snowed=true}ui()}draw()
});
new IntersectionObserver(([e])=>{shown=e.isIntersecting;if(shown)draw();else stop()}).observe(can);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else draw()});
function resized(){
 w=can.clientWidth;h=can.clientHeight;if(!w||!h)return;
 dpr=min(2.5,max(1.7,devicePixelRatio||1),1930/max(w,h));
 const a=round(w*dpr),b=round(h*dpr);
 if(a!==can.width||b!==can.height){can.width=a;can.height=b}
 frameKey='';paperScene(performance.now());draw()
}
new ResizeObserver(resized).observe(can);
function apply(x={}){
 data=x||{};$('to').textContent=(data.name||'给今天的你')+'，生日快乐';
 $('note').textContent=data.blessing||'愿你每次回望，都看见小屋有灯，身边有人。';
 $('signature').textContent=data.from?'— '+data.from:'';draw()
}
ui();apply(location.hash?{}:{from:'汉堡包'});resized();window.CardHost.start(apply);
