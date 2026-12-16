// 35 · 花笺拓印。所有纸、布、铜夹、压花和描图印迹在本页绘制。
const $=id=>document.getElementById(id);
const stage=$('stage'),folio=$('folio'),tracing=$('tracing'),rub=$('rub'),note=$('note'),counter=$('counter');
const ctx=folio.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const W=1000,H=680,{PI,cos,sin,abs,min,max,round,hypot}=Math,TAU=PI*2;
const P=d=>new Path2D(d),clamp=(q,l=0,h=1)=>min(h,max(l,q)),mix=(a,b,t)=>a+(b-a)*t;
let c=ctx;
function sh(b=0,x=0,y=0,col='#49372466'){let v=c.getTransform(),k=hypot(v.a,v.b)||1;c.shadowBlur=b*k;c.shadowOffsetX=x*k;c.shadowOffsetY=y*k;c.shadowColor=b||x||y?col:'transparent'}
function paint(d,f,s,w=1){const p=typeof d==='string'?P(d):d;
 if(f){c.fillStyle=f;c.fill(p)}
 if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
 return p
}
function ob(x,y,rx,ry,f,s,w=1,a=0){const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return paint(p,f,s,w)}
const dot=(x,y,r,f,s,w)=>ob(x,y,r,r,f,s,w);
function g(grad,colors){colors.forEach((z,i)=>Array.isArray(z)?grad.addColorStop(...z):grad.addColorStop(i/(colors.length-1),z));return grad}
const ln=(x,y,u,v,...colors)=>g(c.createLinearGradient(x,y,u,v),colors);
const rg=(x,y,r,...colors)=>g(c.createRadialGradient(x,y,0,x,y,r),colors);
const brass=(a,b,u,v)=>ln(a,b,u,v,'#775432','#c8994e','#f4d48a','#9b6a3b','#d8b170','#80542d');
function at(x,y,angle,fn,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(angle);c.scale(sx,sy);fn();c.restore()}
function seeded(n){return()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)}
function dots(d,x,y,w,h,n,seed,intensity=.11){
 const r=seeded(seed);c.save();c.clip(d);
 for(let i=0;i<n;i++){c.fillStyle=r()>.56?'rgba(255,253,227,'+intensity+')':'rgba(111,77,43,'+(intensity*.79)+')';c.fillRect(x+r()*w,y+r()*h,r()*1.7+.32,r()*1.1+.24)}
 c.restore()
}
function tile(x,y,w,h,d,fn){
 const t=document.createElement('canvas');t.width=Math.ceil(w*d);t.height=Math.ceil(h*d);
 const base=c;c=t.getContext('2d');c.setTransform(d,0,0,d,-x*d,-y*d);
 c.lineCap='round';c.lineJoin='round';fn();c=base;
 return()=>c.drawImage(t,x,y,w,h)
}
function txt(t,x,y,n=11,color='#86654f',kind='italic',align='left',tracking=0){
 c.save();c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.font=kind+' '+n+'px Georgia,serif';
 if(tracking&&'letterSpacing' in c)c.letterSpacing=tracking+'px';
 c.fillText(t,x,y);c.restore()
}
function leaf(x,y,L,angle,index=0,printed=false){
 const p=P('M0 0C-24 -30 -26 -62 0 -100C13 -81 27 -56 20 -39Q13 -15 0 0Z');
 at(x,y,angle,()=>{
  const greens=[
   ['#30604a','#82a071','#a7aa77','#43634d'],
   ['#4b6240','#a2a977','#b8b486','#5e754a'],
   ['#405945','#809574','#9ea682','#4a6c55']
  ];
  const [a,b,d,e]=greens[index%3];
  const fill=printed?ln(-14,-38,18,-63,'#66816a','#a3a986','#71876c'):ln(-20,-45,19,-65,a,b,d,e);
  if(!printed){c.save();sh(4,2,5,'#45563e65');paint(p,fill,'#4b684e',.85);c.restore()}
  else paint(p,fill,'#6e7e62',.65);
  c.save();c.clip(p);
  paint('M0 0Q26 -45 0 -100Q-7 -53 0 0','#304b3e30');
  paint('M0 -2Q6 -53 0 -97M0 -33Q12 -42 15 -50M1 -48Q12 -53 15 -64M0 -44Q-11 -48 -17 -59M2 -66Q-6 -70 -12 -80',null,printed?'#ece1b59e':'#eee5b69d',1.3);
  c.restore();
  dots(p,-26,-100,52,100,280,921+index,.17)
 },L/100)
}
function stem(d,printing=false,w=6.2){
 if(!printing){c.save();sh(4,2,4,'#45473274');paint(d,null,'#455b43',w+1.2);c.restore()}
 paint(d,null,ln(-6,-215,45,1,printing?'#7b8d69':'#637d51',printing?'#a4a380':'#a4a979',printing?'#657653':'#475a42'),w);
 paint(d,null,printing?'#52674d50':'#eae1a47a',w*.30)
}
function petal(n,a,r,sx,printing=false){
 const petals=[
 'M0 0C-28 -10 -48 -29 -51 -55Q-57 -91 -29 -91Q-15 -100 -3 -94Q23 -108 46 -83Q64 -61 43 -30Q23 -9 0 0Z',
 'M0 0C-23 -9 -55 -26 -52 -60Q-54 -81 -31 -91Q-15 -96 0 -88Q21 -99 42 -81Q66 -55 43 -31Q25 -9 0 0Z',
 'M0 0C-31 -5 -48 -32 -52 -56Q-49 -78 -31 -91Q-9 -101 3 -95Q27 -103 49 -83Q67 -63 41 -26Q15 -7 0 0Z'
 ];
 const p=P(petals[n%3]);
 at(0,0,a,()=>{
  const fill=printing?ln(3,4,-7,-96,'#a65f68','#ce8589','#e2acaa','#f0cbc0'):ln(3,5,-11,-96,'#9c5862','#d68182','#eeaa9e','#ffd6b4','#eb9c99');
  c.save();if(!printing)sh(5.4,2,4,'#63394669');
  paint(p,fill,printing?'#b86e735e':'#b76c70',1.26);c.restore();
  c.save();c.clip(p);
  const rng=seeded(n+97);
  paint('M0 0Q-31 -55 -19 -88Q-5 -95 3 -94Q16 -89 10 -64Q0 -37 0 0','#ffd7b34a');
  for(let j=-12;j<=12;j++){
   const xx=j*4.35;const yy=-92+rng()*15;
   const d='M'+j*.27+' -4Q'+xx*.31+' -35 '+xx*.72+' -62Q'+xx*.90+' -82 '+xx+' '+yy;
   paint(d,null,j%3?'#fff0cb52':'#a8565c53',j%3?.7:1.04)
  }
  c.restore();dots(p,-54,-101,110,104,720,17+n,.16)
 },r*sx,r)
}
function poppy(printing=false){
 stem('M6 6Q-19 -74 -5 -134Q-1 -170 -4 -207',printing,6.2);
 stem('M-6 -75Q-41 -109 -61 -133',printing,3.4);
 leaf(-6,-77,69,.96,0,printing);leaf(-11,-103,69,-.86,1,printing);
 leaf(-50,-120,41,-.55,1,printing);leaf(-9,-57,84,1.39,0,printing);
 at(-4,-210,-.1,()=>{
  const rr=[.92,.87,.96,.8,.92,.84];
  [0,1,2,3,4,5].forEach((n)=>petal(n,n*TAU/6+.07*(n%3),rr[n],1.08,printing));
  [0,1,2,3,4,5,6].forEach(n=>petal(n+7,n*TAU/7+.28,.52+.08*(n%3),.97,printing));
  c.save();if(!printing)sh(5,1,4,'#6f403873');
  ob(0,0,24,22,rg(-5,-6,25,'#f2d187','#cba769','#946851','#6f4950'),'#765045af',1.3);c.restore();
  ob(0,0,12,12,ln(-11,-10,11,10,'#f0cd9a','#af9968','#768a67'),'#edca93',1.2);
  for(let i=0;i<29;i++){
   const theta=i*2.39996,q=9.5+((i*443)%13);
   const x=q*cos(theta),y=q*sin(theta);
   paint('M'+(.68*x)+' '+(.65*y)+'L'+x+' '+y,null,'#aa725f',1.5);
   dot(x,y,i%2?1.8:1.3,i%2?'#6c473d':'#ffe5a7')
  }
  for(let i=0;i<9;i++){const theta=i*TAU/9;paint('M0 0L'+cos(theta)*9+' '+sin(theta)*9,null,'#706a4a99',.9)}
 });
}
function violetPetal(a,r,w,variant,printing){
 const p=P('M0 0Q-20 -9 -31 -32Q-38 -57 -22 -65Q-5 -75 12 -68Q39 -63 32 -38Q24 -17 0 0Z');
 at(0,0,a,()=>{
  const fill=variant?ln(0,7,-4,-67,'#845870','#ad81a1','#c8a8bd','#edced2'):ln(0,4,-5,-66,'#58436b','#866b98','#a78ab0','#dac2d6');
  c.save();if(!printing)sh(4,1,3,'#3d294875');
  paint(p,fill,printing?'#a381a04d':'#9a7d9e',1.1);c.restore();
  c.save();c.clip(p);
  for(let i=-5;i<=5;i++){
   paint('M0 -1Q'+i*3+' -21 '+i*4.1+' -62',null,i%2?'#fdf0ed75':'#67477645',.93)
  }
  paint('M0 0Q-18 -11 -14 -23Q-11 -33 0 -25Q13 -33 15 -24Q18 -11 0 0','#f8e6dd7a');
  c.restore();dots(p,-33,-72,68,75,280,25+variant,.17)
 },r*w,r)
}
function viola(printing=false){
 stem('M9 4Q-13 -45 -17 -111Q-20 -158 -44 -169M5 -19Q17 -82 44 -123',printing,5.1);
 stem('M-9 -54Q-30 -70 -52 -77M9 -32Q37 -57 59 -71',printing,2.5);
 leaf(-16,-54,77,-1.05,2,printing);leaf(9,-40,96,1.04,2,printing);leaf(25,-75,64,1.06,0,printing);
 const blossoms=[[-44,-169,.93,-.17],[44,-123,.70,.30],[4,-162,.42,.8]];
 for(const [x,y,k,a] of blossoms)at(x,y,a,()=>{
  [0,.91,2.12,3.31,4.65].forEach((an,i)=>violetPetal(an,i===3?.87:1,i>=2?1.05:.78,i>=2,printing));
  for(let i=-3;i<=3;i++)paint('M0 0Q'+i*3+' 7 '+i*6+' 19',null,'#684e77b5',1.6);
  ob(0,0,8,5,'#f2d29b','#ad7d53',1.05);dot(0,-.7,2.4,'#a67a49')
 },k)
}
function fernBlade(x,y,l,a,printing,variant=0){
 at(x,y,a,()=>{
  const p=P('M0 0Q-18 -16 -19 -37Q-12 -73 0 -100Q8 -83 12 -67Q23 -32 0 0Z');
  const shade=variant?['#87a17c','#a5ae83','#5f7c5d']:['#5b8266','#83a37b','#51755d'];
  paint(p,ln(-18,-41,13,-55,...shade),printing?'#70816573':'#658569',1.02);
  paint('M0 -3Q4 -46 0 -93M2 -38Q-7 -46 -11 -58M3 -49Q11 -58 11 -66',null,'#e3deb29c',1.1);
 },l/100)
}
function frond(L,a,s,printing,variant){
 at(0,0,a,()=>{
  const curve=P('M0 0Q-17 '+(-L*.46)+' 21 '+(-L*.98));
  stem(curve,printing,4.4);
  for(let j=0;j<17;j++){
   const t=(j+2)/20,y=-t*L,x=(2*(1-t)*t*(-17)+t*t*21);
   const length=(sin(PI*t)**.72)*(1-.23*t)*L*.26;
   for(const side of [-1,1])fernBlade(x,y+(side<0?3:0),length*(side<0?1:.88),side*(1.03-t*.52),printing,(j+variant)%3===0)
  }
 },s)
}
function fern(printing=false){
 frond(234,.07,1,printing,0);frond(234,-.46,.72,printing,1);frond(234,printing?.32:.56,printing?.69:.80,printing,2);
}

const cloth=P('M52 38Q67 34 702 38L929 44Q953 47 959 68L964 575Q960 621 924 627L204 642L60 630Q38 628 33 605L30 69Q31 44 52 38Z');
const leftPaper=P('M58 65Q182 43 332 85L347 583Q220 575 62 606Q49 604 48 596L48 84Q49 72 58 65Z');
const rightPaper=P('M339 85Q606 54 924 70Q940 72 940 86L944 581Q666 587 346 590Z');
const vellum=P('M354 121Q631 98 911 119L915 535L886 571Q647 573 361 568Z');
const pressArea={x:359,y:129,w:552,h:427};
const items=[
 {id:'poppy',num:'01',tag:'PAPAVER',fn:poppy,x:494,y:494,a:-.12,z:.98,cx:467,cy:298,rx:106,ry:145,tx:455,ty:150},
 {id:'violet',num:'02',tag:'VIOLA',fn:viola,x:759,y:402,a:.24,z:.98,cx:802,cy:254,rx:112,ry:107,tx:756,ty:150},
 {id:'fern',num:'03',tag:'FILIX',fn:fern,x:674,y:513,a:1.12,z:.96,cx:805,cy:451,rx:113,ry:96,tx:762,ty:553}
];
function cornerFlower(x,y,sc,a){
 at(x,y,a,()=>{
   paint('M0 0Q3 -26 19 -31Q34 -36 44 -59M4 -10Q-9 -26 -14 -29Q-34 -41 -34 -61M22 -33Q55 -21 65 -51',null,'#a68553',1.7);
   for(const [rx,ry,t] of [[19,-26,.9],[-18,-26,-.42],[36,-38,1.2],[52,-39,1.78]])at(rx,ry,t,()=>paint('M0 0Q-11 -12 0 -28Q11 -20 0 0Z',null,'#b39565',1.15));
   for(let j=0;j<5;j++)at(46,-63,j*TAU/5,()=>paint('M0 0Q-7 -3 -5 -10Q-1 -16 4 -10Q6 -5 0 0',null,'#a2804f',1.25));
   dot(46,-63,2.5,'#b08e56');dot(-4,5,2.5,'#b08e56');
 },sc)
}
function tag(){
 at(182,532,.16,()=>{
  const p=P('M-60 -11L-38 -42H59Q62 -42 62 -39V28Q62 34 57 34H-39L-60 14Z');
  c.save();sh(6,2,8,'#5b3d2974');
  paint(p,ln(-20,-37,26,38,'#eee0b6','#e7d5a8','#d8c096'),'#b69e70',1.5);c.restore();
  dots(p,-60,-42,122,76,920,1244,.22);
  dot(-42,2,4.6,'#a99167','#b39b73',1.9);
  txt('Hand pressed',7,-10,12,'#7c6245','italic','center');
  txt('WITH LOVE',8,11,8.8,'#7d6144','600','center',1.3);
  paint('M-39 1Q-12 -22 7 -61Q18 -79 33 -68Q55 -45 22 -43Q-2 -50 4 -62Q13 -83 32 -63',null,'#7e694f',2.4);
  paint('M-39 2Q-12 -21 8 -60Q18 -78 33 -67Q54 -45 22 -43Q-2 -49 4 -61Q13 -82 32 -62',null,'#be9d71',1.1)
 })
}
function brassClip(){
 at(645,115,-.035,()=>{
  const plate=P('M-53 -7H53Q67 -7 70 -2L77 15Q80 23 69 24H-69Q-80 23 -77 15L-70 -2Q-66 -7 -53 -7Z');
  c.save();sh(12,1,10,'#65442383');
  paint(plate,brass(-67,-8,62,25),'#8b632f',2);c.restore();
  paint('M-64 -4H64L70 9H-71Z',ln(0,-6,0,11,'#b28849','#edcd82','#b27d40'),'#a7763a',1.2);
  paint('M-69 17Q0 22 69 17M-63 13H63',null,'#f4d98daa',1.3);
  c.save();sh(5,1,3,'#6d441e99');
  paint('M-39 -7L-42 -53Q-42 -64 -28 -64H30Q42 -64 42 -52L39 -7Z',brass(-37,-59,39,-20),'#986738',1.7);c.restore();
  paint('M-27 -54H28Q31 -54 31 -50L27 -16H-27L-31 -49Q-31 -54 -27 -54Z',ln(0,-48,0,-16,'#8e6335','#aa7d45','#e4c285'),'#8f653e',1.5);
  for(const side of [-1,1]){
   dot(side*59,13,4.2,brass(side*59-4,10,side*59+3,16),'#8a5e33',.85);
   paint('M'+(side*59-2)+' 13h4',null,'#674929',1)
  }
  txt('No. 35',0,-29,11,'#fff1c0','italic','center',.5)
 })
}
function page(){
 c.save();sh(18,1,17,'#5d4b3454');
 paint(cloth,ln(27,81,811,637,'#9d8062','#806a50','#92775a','#9c8062'),'#70583f',2.5);c.restore();
 c.save();c.clip(cloth);
 const r=seeded(81987);
 for(let i=0;i<22500;i++){
  const x=30+r()*938,y=41+r()*604;
  c.fillStyle=i%2?'#f2dcb760':'#503a2e43';c.fillRect(x,y,i%4===0?3.8:1.2,i%4===0?.44:2.2)
 }
 c.restore();
 c.save();sh(6,2,8,'#55412e62');
 paint(leftPaper,'#ab936c','#927b58',1.88);
 paint(rightPaper,'#b8a073','#9a825e',1.85);c.restore();
 paint('M51 591Q184 569 338 579L938 574L939 596Q648 604 348 599Q201 592 54 615Z',ln(0,586,9,614,'#d8c5a0','#e8d9b6','#b1976a'),'#ae9568',1.6);
 for(let i=0;i<4;i++)paint('M60 '+(603+i*2.03)+'Q195 '+(579+i*2)+' 346 '+(587+i*2)+'Q612 '+(590+i*2)+' 931 '+(580+i*2),null,'#af956979',.9);
 paint(leftPaper,ln(52,133,336,436,'#f9f2dd','#eee6cb','#e8dab8','#f9f2df'),'#d1bd90',1.66);
 paint(rightPaper,ln(339,311,940,320,'#bfae83','#f6efda','#fff6df','#f7ecd0'),'#d2be92',1.38);
 dots(leftPaper,48,54,295,548,11170,671,.17);
 dots(rightPaper,333,69,611,521,16150,44,.18);
 paint('M335 87Q341 340 347 583',null,'#8d714f92',2.3);
 paint('M339 87Q343 344 351 585',null,'#fff6d8d7',2);
 const lrule=P('M75 91Q180 77 309 100L321 553Q191 550 77 575Z');
 paint(lrule,null,'#b99d659e',1.45);
 paint('M82 99Q177 87 304 108L315 547Q202 544 84 566Z',null,'#b1946480',.95);
 cornerFlower(85,559,.61,.13);
 cornerFlower(301,119,.57,PI);
 c.save();sh(8,3,8,'#5d4b3459');
 paint(vellum,ln(358,232,904,393,'#f9f1d6','#fffbf0','#fff9e8','#f2e7cb'),'#caba91',1.22);c.restore();
 dots(vellum,355,112,560,460,10800,7614,.18);
 paint('M909 533L887 569Q884 548 892 540Z',ln(895,539,904,562,'#d4ba8a','#f7e8c6','#fdf6df'),'#c6b1849c',1.45);
 paint('M372 540Q596 546 863 539M388 177H883',null,'#c0a9799c',1.14);
 for(const k of items){
  txt(k.num,k.tx,k.ty,10,'#9b7f53','600','center');
  txt(k.tag,k.tx+37,k.ty,9.5,'#6e6040','600','center',1.12);
 }
 txt('Herbarium',177,128,31,'#654a37','italic','center');
 txt('THE PRESSED GARDEN',178,158,9.7,'#8b6b44','600','center',1.62);
 const stamp=['Specimens transferred', 'on warm ivory vellum'];
 stamp.forEach((line,i)=>txt(line,408,552+i*10,7.9,'#977d54','italic','center',.12));
 txt('FIELD  •  35',191,566,9.3,'#8c6d48','600','center',1.45);
 // The physical specimens on the left remain visible while the right sheet picks up their colors.
 at(193,508,-.39,()=>fern(false),.96);
 at(172,479,-.02,()=>poppy(false),.84);
 at(235,484,.24,()=>viola(false),.82);
 tag();brassClip()
}
function pressRings(h){
 c.save();
 const {cx,cy,rx,ry}=h;
 c.setLineDash([2.2,8]);
 ob(cx,cy,rx*.83,ry*.72,null,'#b39a6f6c',1.2);
 c.setLineDash([]);
 for(const a of [-.65,2.56]){
  const x=cx+rx*.83*cos(a),y=cy+ry*.72*sin(a);
  paint('M'+(x-4)+' '+y+'h8m-4 -4v8',null,'#b1996c9f',1.2)
 }
 c.restore()
}
let backdrop,prints=[];
function prepare(){
 backdrop=tile(0,0,W,H,1.67,page);
 prints=items.map(k=>tile(353,126,570,448,1.55,()=>at(k.x,k.y,k.a,()=>k.fn(true),k.z)));
}

const ink=items.map(k=>({k,v:0,marks:[]}));
let view={w:0,h:0,r:1,S:1,x:0,y:0},pointer=null,animation=null,raf=0,visible=true,done=false,d={},finished=0;
const rate=288,rubMark=34;
function addInk(i,amount,x,y){
 const p=ink[i];
 if(!p||p.v>=1)return;
 p.v=clamp(p.v+amount);if(p.v>.988)p.v=1;
 if(p.v===1){p.marks=[];return}
 const last=p.marks[p.marks.length-1];
 if(!last||hypot(last[0]-x,last[1]-y)>12){
  p.marks.push([x,y]);if(p.marks.length>72)p.marks.shift()
 }
}
function draw(){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,folio.width,folio.height);
 const {S,r,x,y}=view;if(!view.w||!view.h)return;
 c.setTransform(S*r,0,0,S*r,x*r,y*r);c.lineJoin='round';c.lineCap='round';
 backdrop();
 c.save();c.clip(vellum);
 for(let i=0;i<ink.length;i++){
  const {k,v,marks}=ink[i];
  if(v<1)pressRings(k);
  c.globalAlpha=.205+v*.795;prints[i]();c.globalAlpha=1;
  if(marks.length&&v<1){
   const mask=new Path2D();
   for(const [mx,my] of marks){mask.moveTo(mx+rubMark,my);mask.arc(mx,my,rubMark,0,TAU)}
   c.save();c.clip(mask);c.globalAlpha=.18+v*.14;prints[i]();c.restore();
  }
  if(animation?.i===i&&!reduced.matches){
   const yy=mix(k.cy+k.ry*.52,k.cy-k.ry*.63,v);
   c.save();c.translate(k.cx,yy);c.scale(1,.27);
   ob(0,0,k.rx*.89,k.rx*.65,rg(0,0,k.rx,'#fffdf0a1','#fff2d24a','#f8d99e00'));c.restore();
  }
 }
 if(pointer&&pointer.hit!==-1){
  const {x,y}=pointer;const k=ink[pointer.hit]?.k;
  ob(x,y,30,30,rg(x,y,32,'#fff3ce31','#fff4d517','#d6a35400'),'#a78956ad',1.5);
  ob(x,y,4,4,null,'#95784480',1);
  if(k){const r=28+ink[pointer.hit].v*6;
    const p=new Path2D();p.arc(x,y,r,-PI/2,TAU*ink[pointer.hit].v-PI/2);
    paint(p,null,'#94683ba3',2.5)
  }
 }
 c.restore()
}
function words(){
 const who=String(d.name??'').trim(),by=String(d.from??'').trim();
 $('to').textContent=who?who+'，生日快乐':'生日快乐';
 $('signature').textContent=by?'— '+by:'';
 note.textContent=done?(String(d.blessing??'').trim()||'愿你把喜欢的日子，夹进岁月最柔软的一页。'):'轻擦右侧的三枚花影，留下花的颜色。';
 rub.querySelector('span').textContent=done?'再印一次':animation?'正在拓印':'拓印一朵';
 rub.setAttribute('aria-disabled',animation?'true':'false')
}
function status(){
 const filled=ink.filter(p=>p.v===1).length;
 const ready=filled===ink.length;
 if(ready!==done||filled!==finished){done=ready;finished=filled;words()}
 const pr=String(filled),state=done?'complete':(pointer?'rubbing':animation?'printing':ink.some(p=>p.v>0)?'partial':'ready');
 const motion=animation||pointer?.moved?'moving':'still';
 if(stage.dataset.state!==state)stage.dataset.state=state;
 if(stage.dataset.motion!==motion)stage.dataset.motion=motion;
 if(stage.dataset.prints!==pr){
  stage.dataset.prints=pr;counter.setAttribute('aria-valuenow',pr);
  counter.setAttribute('aria-valuetext','已拓印 '+pr+' / '+ink.length);
  for(const [i,k] of Array.from(counter.children).entries())k.classList.toggle('lit',i<filled)
 }
 const values=ink.map(p=>round(p.v*100)).join(',');
 if(tracing.dataset.progress!==values)tracing.dataset.progress=values
}
function request(){if(visible&&!document.hidden&&!raf&&view.w&&view.h)raf=requestAnimationFrame(tick)}
function pause(){if(raf)cancelAnimationFrame(raf);raf=0}
function tick(t){
 raf=0;if(!visible||document.hidden)return;
 if(animation){
  const a=animation;
  const f=clamp((t-a.start)/a.duration),p=f*f*(3-2*f);ink[a.i].v=mix(a.from,1,p);
  if(f===1){ink[a.i].v=1;ink[a.i].marks=[];animation=null;words()}else request()
 }
 status();draw()
}
function resize(){
 const w=folio.clientWidth,h=folio.clientHeight;
 if(!w||!h){view.w=0;pause();return}
 const r=min(2.65,max(1.6,devicePixelRatio||1),1880/max(w,h)),S=min(w/W,h/H);
 view={w,h,r,S,x:(w-W*S)*.5,y:(h-H*S)*.5};
 const bw=round(w*r),bh=round(h*r);
 if(folio.width!==bw||folio.height!==bh){folio.width=bw;folio.height=bh}
 tracing.style.left=(view.x+pressArea.x*S)+'px';tracing.style.top=(view.y+pressArea.y*S)+'px';
 tracing.style.width=(pressArea.w*S)+'px';tracing.style.height=(pressArea.h*S)+'px';
 request()
}
function xy(e){const b=folio.getBoundingClientRect(),{x,y,S}=view;return [(e.clientX-b.left-x)/S,(e.clientY-b.top-y)/S]}
function target(x,y){
 if(x<pressArea.x||x>pressArea.x+pressArea.w||y<pressArea.y||y>pressArea.y+pressArea.h)return -1;
 let best=-1,distance=Infinity;
 for(let i=0;i<items.length;i++){
  let k=items[i],z=hypot((x-k.cx)/k.rx,(y-k.cy)/k.ry);
  if(z<distance&&z<=1){best=i;distance=z}
 }
 return best
}
tracing.addEventListener('pointerdown',e=>{
 if(pointer||done||e.button!==0)return;
 animation=null;words();tracing.setPointerCapture(e.pointerId);
 const [x,y]=xy(e),i=target(x,y);
 pointer={id:e.pointerId,x,y,hit:i,moved:false};
 if(i!==-1)addInk(i,.035,x,y);
 tracing.classList.add('active');status();request()
});
tracing.addEventListener('pointermove',e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const [x,y]=xy(e),dx=x-pointer.x,dy=y-pointer.y,distance=hypot(dx,dy);
 const n=max(1,Math.ceil(distance/13));
 for(let step=1;step<=n;step++){
  const p=step/n,px=pointer.x+dx*p,py=pointer.y+dy*p,i=target(px,py);
  if(i!==-1)addInk(i,distance/(n*rate),px,py)
 }
 const i=target(x,y);
 Object.assign(pointer,{x,y,hit:i,moved:pointer.moved||distance>1});
 status();request()
});
function finish(e){
 if(pointer?.id!==e.pointerId)return;
 pointer=null;tracing.classList.remove('active');status();request()
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])tracing.addEventListener(ev,finish);
rub.onclick=()=>{
 if(pointer||animation)return;
 if(done){
  for(const p of ink){p.v=0;p.marks=[]}
  status();words();request();return
 }
 let i=ink.findIndex(p=>p.v>0&&p.v<1);if(i<0)i=ink.findIndex(p=>p.v<1);if(i<0)return;
 if(reduced.matches){ink[i].v=1;ink[i].marks=[];status();words();request();return}
 animation={i,from:ink[i].v,start:performance.now(),duration:max(440,850*(1-ink[i].v))};words();status();request()
};
new ResizeObserver(resize).observe(folio);
new IntersectionObserver(([item])=>{visible=item.isIntersecting;if(visible)request();else pause()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else request()});
addEventListener('pagehide',pause);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{
 if(reduced.matches&&animation){const i=animation.i;animation=null;ink[i].v=1;ink[i].marks=[];status();words();request()}
});
function apply(values){d=values??{};words();request()}
prepare();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();window.CardHost.start(apply);
