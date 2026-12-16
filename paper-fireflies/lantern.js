// #33 萤火小径：原创 Canvas 2D 纸雕。背景、地景、灯笼与萤火可以独立调整。
const $=id=>document.getElementById(id);
const stage=$('stage'),garden=$('garden'),gather=$('gather'),insects=$('insects'),note=$('note'),count=$('counter');
const ctx=garden.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const W=1000,H=660,{PI,sin,cos,abs,min,max,round}=Math,TAU=2*PI;
let c=ctx;
const P=d=>new Path2D(d),clamp=(x,l=0,h=1)=>min(h,max(l,x));
function path(d,f,s,w=1){
 const p=typeof d==='string'?P(d):d;
 if(f){c.fillStyle=f;c.fill(p)}
 if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}
 return p
}
function oval(x,y,rx,ry,f,s,w=1,a=0){
 const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return path(p,f,s,w)
}
const dot=(x,y,r,f,s,w)=>oval(x,y,r,r,f,s,w);
const mix=(a,b,t)=>a+(b-a)*t;
function ramp(g,list){list.forEach((cl,i)=>Array.isArray(cl)?g.addColorStop(...cl):g.addColorStop(i/(list.length-1),cl));return g}
const lin=(x,y,u,v,...list)=>ramp(c.createLinearGradient(x,y,u,v),list);
const rad=(x,y,r,...list)=>ramp(c.createRadialGradient(x,y,0,x,y,r),list);
const foil=(x,y,u,v)=>lin(x,y,u,v,'#83582c','#d8aa54','#ffe2a0','#a2733e','#e1ba6b');
function shadow(b=0,x=0,y=0,color='#071d2899'){
 const m=c.getTransform(),scale=Math.hypot(m.a,m.b)||1;
 c.shadowBlur=b*scale;c.shadowOffsetX=x*scale;c.shadowOffsetY=y*scale;
 c.shadowColor=b||x||y?color:'transparent'
}
function at(x,y,ang,fn,sx=1,sy=sx){
 c.save();c.translate(x,y);c.rotate(ang);c.scale(sx,sy);fn();c.restore()
}
function tile(x,y,w,h,ratio,fn){
 const last=c,sprite=document.createElement('canvas');
 sprite.width=Math.ceil(w*ratio);sprite.height=Math.ceil(h*ratio);
 c=sprite.getContext('2d');c.setTransform(ratio,0,0,ratio,-x*ratio,-y*ratio);
 c.lineJoin='round';c.lineCap='round';fn();c=last;
 return()=>c.drawImage(sprite,x,y,w,h)
}
function rand(seed){return()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function grain(clip,x,y,w,h,number,seed,light=.11){
 const r=rand(seed);c.save();c.clip(clip);
 for(let i=0;i<number;i++){
   c.fillStyle=r()>.49?'rgba(237,223,175,'+light+')':'#09253027';
   c.fillRect(x+r()*w,y+r()*h,r()*1.55+.5,r()*.7+.3)
 }
 c.restore()
}
function sparkle(x,y,r,fill){
 at(x,y,0,()=>path('M0 -1Q.1 -.14 .65 0Q.11 .11 0 1Q-.11 .11 -.65 0Q-.1 -.14 0 -1Z',fill),r)
}
// A pale cut edge around a covelike theater. Silhouette layers share the same arch.
const arch=P('M42 537V146Q42 90 112 69Q500 -12 888 69Q958 90 958 146V537Q958 573 923 573H77Q42 573 42 537Z');
const trim=P('M51 534V147Q51 98 114 78Q500 -2 886 78Q949 98 949 147V534Q949 564 917 564H83Q51 564 51 534Z');
function cut(d,top,bottom,edge){
 c.save();shadow(9,1,7,'#0d2633c4');
 path(d,lin(0,234,20,620,top,bottom),edge,1.4);c.restore()
}
function leaves(x,y,len,ang,base,tip,edge,side=1){
 at(x,y,ang,()=>{
  path('M0 0Q-27 -27 -22 -58Q-19 -79 0 -100Q25 -70 19 -44Q11 -19 0 0',lin(-17,-32,20,-75,base,tip),edge,1.05);
  path('M0 0Q18 -30 16 -57Q14 -81 0 -100Q0 -53 0 0','#0b2a303d');
  path('M0 -5Q6 -54 0 -90M1 -49Q-7 -57 -14 -65M1 -40Q10 -48 14 -54',null,edge,.85)
 },len/100*side,len/100)
}
function stem(x,y,len,ang,bend,fill,seed,foliage=1){
 const veil=rand(seed);
 at(x,y,ang,()=>{
  path('M0 0Q'+(-bend*.8)+' -59 '+bend+' -114Q'+(-bend*.46)+' -59 4 0Z',fill);
  for(let i=0;i<(foliage?5:3);i++){
   const yy=-26-17*i,xx=bend*(i*i*.041-.17),side=i%2?1:-1;
   leaves(xx,yy,27+veil()*22,side*(.71+veil()*.65),fill,fill,i%2?'#75a19859':'#789f8866',side)
  }
  if(foliage){oval(bend,-112,4,8,fill,'#a2b0a879',.7);dot(bend*.95,-117,1.6,'#d5bf8680')}
 },len/110)
}
function hillside(){
 cut('M8 437Q72 322 154 287Q219 268 247 315Q291 318 358 337Q420 353 459 300Q531 225 595 268Q621 277 652 312Q691 321 709 335Q772 318 818 272Q882 226 999 345V619H0Z','#5f857d','#416762','#86a39a');
 cut('M0 439Q63 416 146 364Q199 330 289 355Q370 397 409 368Q477 335 532 371Q601 392 670 342Q762 291 808 329Q902 374 1000 384V630H0Z','#416f67','#2b5352','#6d9687');
 cut('M0 467Q66 423 144 399Q213 375 294 423Q360 450 432 422Q487 403 527 412Q624 457 663 414Q734 355 805 375Q890 404 995 403V630H0Z','#309184','#194f4a','#5c9c8b');
 cut('M0 522Q78 473 170 446Q276 423 351 465Q388 488 469 470Q556 446 634 470Q708 466 777 438Q872 404 998 447V622H0Z','#33796b','#17423f','#68977d');
 // Thin curls where landscape sheets turn into the base.
 path('M81 449Q181 405 229 419Q271 429 312 451M720 439Q799 398 877 410M100 506Q235 450 310 488',null,'#82b19959',1.3)
}
function darkTree(x,y,scale,flip,depth){
 const back=depth===0;
 const base=back?'#254b47':'#143d3b',shade=back?'#325e53':'#214e45',outline=back?'#709d8a65':'#58867c70';
 at(x,y,0,()=>{
  path('M-53 8Q-20 -39 -20 -118Q-11 -172 -37 -240L-22 -254Q5 -219 4 -163Q43 -183 57 -244L71 -237Q67 -185 17 -138Q14 -66 32 10Z',lin(-42,-199,27,7,shade,base),outline,1.8);
  const boughs=[[-19,-202,73,.36],[42,-194,56,1.14],[-40,-166,71,-.65],[29,-246,51,.71],[-29,-249,53,-.2]];
  for(let i=0;i<boughs.length;i++){
   const [a,b,s,t]=boughs[i];
   leaves(a,b,s,t,base,shade,outline,i%2?-1:1);
   leaves(a+6,b+9,s*.85,t+.4,base,shade,outline)
  }
  path('M-14 -7Q5 -60 -5 -119Q-4 -158 -10 -187M13 -142Q39 -159 48 -179',null,outline,1.1)
 },scale*flip,scale)
}
function moon(){
 c.save();shadow(32,0,0,'#dadcb56b');
 path('M258 103C229 123 211 156 216 186C222 222 248 241 280 245C232 260 185 230 177 187C169 150 207 105 258 103Z',lin(177,143,256,231,'#ffedb2','#e8ddaa','#abc2b9'),'#ffeac1',.9);
 c.restore();
 const stars=[[158,132,1.5],[255,154,2.2],[318,123,1.5],[353,143,1],[408,101,2.5],[502,116,2.1],[636,127,1.7],[699,117,1.8],[726,149,2.3],[823,176,3],[750,192,1.2],[577,151,1.45],[527,180,1.8],[195,268,1.1]];
 for(const [x,y,r] of stars){dot(x,y,r,'#faf0c393');if(r>2)sparkle(x,y,r*2,'#f1ddae75')}
}
const water=P('M-7 586Q90 536 181 499Q263 477 320 480Q426 496 456 486Q518 463 552 486Q561 493 531 500Q454 500 422 520Q399 534 448 541Q495 545 483 565Q466 585 337 606Q281 622 257 645H30Z');
function trail(){
 c.save();shadow(5,0,3,'#081d2398');
 path(water,lin(174,596,557,483,'#59766c','#6b8162','#82916a','#b7a878'),'#9ca181',1.2);c.restore();
 c.save();c.clip(water);
 path('M26 612Q114 559 246 529Q326 504 430 504Q346 518 358 541Q371 569 462 570Q408 601 334 609Q285 624 273 633H29Z',lin(53,603,472,547,'#72918b','#aec09b','#9ea880','#ad9c73'));
 path('M78 598Q174 538 305 528Q345 526 360 536M179 594Q249 559 301 556Q343 555 373 572M276 612Q357 583 410 585M389 522Q406 514 431 512M485 498Q514 490 540 491',null,'#e2cf8a81',1.5);
 const r=rand(665);
 for(let i=0;i<53;i++){
  const x=r()*600,y=483+r()*166,size=r()*8+.5;
  oval(x,y,size,size*(.29+r()*.34),i%2?'#294a4560':'#e5d5a270',null,1,-.2)
 }
 c.restore();grain(water,0,472,557,171,1200,40,.15)
}
function boxtop(){
 const edge=P('M46 495L956 500L982 587Q989 602 960 620Q953 626 938 628H61Q40 628 31 622Q9 609 18 587Z');
 c.save();shadow(18,0,14,'#020c1477');
 path(edge,lin(0,541,0,632,'#6d8065','#183e3d','#4c6755','#071f23'),'#55756b',1.5);c.restore();
 path('M23 605Q46 619 74 619H934Q954 619 977 603M36 614Q54 625 74 625H934Q952 625 964 616',null,'#84a29575',1.35);
}
function scene(){
 c.save();shadow(20,0,10,'#010d17c9');
 path(arch,'#132e36','#375859',3);c.restore();
 c.save();c.clip(arch);
 path(arch,lin(0,19,0,525,'#0c273a','#2b5460','#7a9f8b','#afad73'));
 const m=rad(228,171,235,'#dfe4b029','#d4db9f15','#d4db9f00');oval(228,171,251,251,m);
 grain(arch,46,34,908,483,12900,202,.15);
 at(70,-11,0,moon,1);
 hillside();
 darkTree(124,525,1.45,1,0);darkTree(179,476,.78,-1,0);
 darkTree(870,525,1.33,-1,0);darkTree(795,500,.67,-1,0);
 c.restore();
 path(trim,null,'#b9b68160',1.75);
 boxtop();
 const floor=P('M43 497Q268 486 500 499Q698 486 957 497L977 581Q980 601 942 606H58Q18 603 22 584Z');
 path(floor,lin(0,492,0,617,'#274e46','#345d4b','#477060'),'#809679',2.2);
 c.save();c.clip(floor);trail();c.restore();
 grain(floor,17,490,964,120,6700,63,.14);
 path('M47 588Q61 597 81 597H920Q948 598 963 587M90 609H909',null,'#a2b29387',1.15);
 path('M65 586H103m793 0h35',null,'#bdab7a',1.2);
 for(let i=0;i<3;i++){dot(105+i*8,586,1.4,'#b8a36c');dot(895-i*8,586,1.4,'#b8a36c')}
}

const LAMP={x:567,y:401};
const paneSpec=[
 {x:-55,y:-2,k:.52,skew:.19,shade:.56},
 {x:0,y:3,k:1,skew:0,shade:1},
 {x:55,y:-2,k:.52,skew:-.19,shade:.7}
];
const shutter=P('M-45 -96H45V91H-45Z'),glass=P('M-36 -85Q-36 -104 0 -120Q36 -104 36 -85V89H-36Z');
function windowPane(x,y,k,skew,shade,lit){
 at(x,y,0,()=>{
  c.transform(1,skew,0,1,0,0);
  path('M-48 -119H48V107H-48Z',lin(-47,-91,44,98,'#1d3b38','#252b29','#6a5939','#26383a'),foil(-46,-99,53,80),2.25);
  const warm=lit?['#a6651e','#f6bc66','#ffebbc','#efb968','#ad6127']:['#432e27','#826039','#c99d66','#98653d','#533e29'];
  c.save();c.globalAlpha=shade*.57+.43;
  path(glass,lin(-15,-119,1,101,...warm),foil(-33,-97,29,80),2.4);
  c.clip(glass);
  const gl=lit?'#fff8c7cf':'#da9e5f8f';
  if(k===1){
   oval(0,44,39,47,rad(0,44,61,gl,'#ffdf855c','#ffdf8500'));
   const flame=P('M1 51Q-21 50 -9 28Q3 16 0 1Q21 21 13 45Q10 50 1 51Z');
   path(flame,lin(0,1,0,55,lit?'#fff1b4':'#edbb69',lit?'#ffbc65':'#a56531'),'#a96829b0',1.05);
   path('M1 49Q-6 44 -1 36Q5 29 6 25Q11 40 7 48Z',lit?'#fff9cd':'#f7cb77');
   oval(0,73,15,6,'#b8793e90','#6b4c2f8a',1);
   path('M-11 51Q0 47 11 51V70Q1 77 -11 70Z',lin(-13,58,14,60,'#a45f3d','#f1ce90','#9d623e'),'#a464376f',.85)
  }else{
   path('M-60 -63Q0 -33 48 8M-56 -16Q25 15 44 43M-53 76Q3 96 41 89',null,lit?'#fff5b36b':'#ffd69c4a',2.4);
  }
  path('M-31 -96V88M-22 -104V88M-16 -110V88M16 -110V88M22 -104V88M31 -96V88',null,lit?'#fff9e35c':'#fbe1b944',.75);
  grain(glass,-36,-116,72,213,990,188+(k===1?0:(x<0?3:8)),.15);
  // Lattice ornament carved from the window surround, not painted over the light.
  const lattice=lin(-34,-103,19,83,'#775533','#b38243','#775d31','#583f2f');
  path('M0 -108V-42M-36 -78H36M-34 73H34M-34 78H34M-36 -13Q-17 -14 -16 1M36 -13Q17 -14 16 1',null,lattice,2.6);
  path('M0 -84Q-19 -90 -21 -69Q-18 -54 0 -63Q19 -53 21 -69Q19 -90 0 -84ZM0 -82Q8 -97 0 -102Q-8 -97 0 -82ZM0 -65Q-12 -54 0 -43Q12 -54 0 -65Z',null,lattice,1.7);
  for(let j=-1;j<=1;j++)dot(j*10,83,1.6,lattice);
  c.restore();
  for(const side of [-1,1]){
   path('M'+side*39+' -96V89',null,'#ceae6a',1.4);
   for(let q of [-100,91])dot(side*40,q,2.6,'#896438','#e4bd73',.7);
  }
 },k,1)
}
function lantern(lit){
 const h=foil(-114,-169,94,133);
 path('M-22 -154Q-29 -172 -20 -189Q-13 -202 -1 -202Q12 -202 20 -190Q28 -172 22 -154',null,'#342e26',11);
 path('M-22 -154Q-29 -172 -20 -189Q-13 -202 -1 -202Q12 -202 20 -190Q28 -172 22 -154',null,h,5.8);
 path('M-112 113L-73 93H72L113 113V137L84 155H-84L-112 137Z',lin(-21,110,13,155,'#8b683b','#334138','#2b3028'),'#aa8859',2.7);
 path('M-112 113L-75 101H74L113 113L82 134H-82Z',lin(-91,114,84,124,'#796645','#f1c77c','#936f47','#4b4a38'),'#d3b171',2.6);
 path('M-82 134H82V153H-82Z',lin(0,132,0,153,'#856c43','#493d2b'),h,1.5);
 path('M-67 144H67M-58 150H58',null,'#d8ac6396',1.3);
 for(const side of [-1,1]){
   path('M'+(side*79)+' 135L'+(side*71)+' 151M'+(side*106)+' 113L'+(side*83)+' 126',null,'#efdaa1bd',1.2);
 }
 paneSpec.forEach(({x,y,k,skew,shade})=>windowPane(x,y,k,skew,shade,lit));
 path('M-89 95L-46 105H46L89 95L86 111L47 124H-47L-87 111Z',lin(-42,104,48,124,'#614d33','#a58049','#514630'),h,2);
 path('M-89 -117L-46 -105H46L89 -117',null,'#5f603e',3.4);
 path('M-112 -117L-75 -163L-35 -176H35L75 -163L112 -117L55 -101H-55Z',lin(-94,-149,90,-120,'#32534b','#574d32','#8a6942','#2f4640'),h,3);
 path('M-112 -117L-56 -127H56L112 -117L56 -101H-56Z',lin(-114,-128,94,-109,'#46392a','#bd9152','#90693e','#423b2d'),h,1.6);
 path('M-36 -176L-56 -127M36 -176L56 -127M0 -176V-126M-75 -163L-86 -126M75 -163L85 -126',null,'#d5b879b2',1.55);
 path('M-72 -146Q-63 -153 -57 -145Q-51 -136 -61 -138M72 -146Q63 -153 57 -145Q51 -136 61 -138',null,'#ebc887a1',1.55);
 for(let q=-3;q<=3;q++){const x=q*10;dot(x,-115,1.8,'#f1c780')}
 path('M-22 -173Q-29 -177 -20 -184H20Q29 -177 22 -173Z',lin(-26,-180,23,-175,'#705132','#e8c17f','#674822'),h,1.1);
 for(const side of [-1,1]){
   path('M'+(side*46)+' -103V109',null,'#54452f',5);
   path('M'+(side*47)+' -102V109',null,'#f0c879',2.3);
 }
}
function reed(x,y,len,ang,flip,base,edge){
 at(x,y,ang,()=>{
  path('M0 0C-21 -35 -31 -72 -20 -109C-15 -70 -8 -43 6 -18Q11 -6 0 0',lin(-17,-100,7,-28,base,'#203c3b'),edge,.9);
  path('M-1 -6Q-14 -41 -19 -76',null,'#afbd9e4f',1.1);
 },len/100*flip,len/100)
}
function blossom(x,y,r,a,cx,base){
 at(x,y,a,()=>{
  for(let j=0;j<5;j++)at(0,0,j*TAU/5,()=>path('M0 0Q-.54 -.25 -.39 -.66Q-.29 -1 .07 -1Q.53 -.9 .36 -.51Q.16 -.1 0 0',lin(0,-1,0,0,cx,base),'#e9e2aa7a',.042));
  dot(0,0,.22,'#a1754c','#f5cc80',.065);
  dot(.03,-.04,.095,'#f7d1a0')
 },r)
}
function flowerCluster(x,y,scale,flip){
 const stemPath='M0 0Q2 -59 -28 -106M1 1Q-4 -50 13 -79M1 1Q16 -40 44 -57';
 at(x,y,0,()=>{
  path(stemPath,null,'#78927c',2.2);
  [[-8,-27,37,-.8],[-13,-60,23,-1.05],[4,-32,41,.84],[17,-45,29,.96],[-8,-40,22,.64]].forEach(([x,y,l,a],i)=>leaves(x,y,l,a,'#254c44',i%2?'#658065':'#768e6d','#aeae7c',1));
  blossom(-28,-106,12,-.3,'#ece1b3','#b39769');blossom(13,-79,9,-.6,'#bcd5c3','#799e88');blossom(44,-58,8,.3,'#ddbb82','#997155');
 },scale*flip,scale)
}
function foreground(){
 for(const side of [-1,1]){
  const base=side<0?165:841;
  at(base,552,0,()=>{
   c.save();shadow(8,1,4,'#091d24c4');
   const leaf='#294f49',edge='#699c89',bough='#153c3a';
   const terrace='M-73 36Q-38 27 -20 17Q21 -16 66 1Q103 0 141 32L101 39Q55 53 -16 50Z';
   path(terrace,lin(-63,23,113,42,'#183936','#3d5946','#193f3f'),edge,1.5);
   stem(-31,35,185,-.39,-12,leaf,13);
   stem(25,38,133,.28,23,bough,111);
   stem(-15,25,162,-.15,-18,'#36695b',10);
   reed(-63,27,139,-.23,1,'#315a51','#597f71');
   reed(-31,41,192,-.21,-1,'#3a6d61','#739889');
   reed(17,28,123,.58,-1,'#244a43','#5b8272');
   reed(75,43,99,.9,-1,'#3e6c61','#5b8272');
   reed(28,39,82,1.04,1,'#254b43','#829e83');
   leaves(29,33,73,.93,'#446d56','#749372','#a1aa71');
   leaves(57,31,61,.72,'#2e695c','#4c8973','#78a089');
   leaves(9,39,61,1.4,'#1c4f44','#427f66','#749b86');
   c.restore();
  },-side*.93,1);
 }
 flowerCluster(190,579,.85,1);
 flowerCluster(793,572,1.15,-1);
 flowerCluster(89,555,.65,1);
 for(const i of [[316,585,.44,1],[402,566,.36,-1],[650,565,.52,1],[887,575,.68,1]]){
  flowerCluster(...i)
 }
 const ends=[[-1,119,593],[1,881,593]];
 for(const [s,x,y] of ends)at(x,y,0,()=>{
  path('M0 0C14 0 20 -6 28 -6Q39 -6 39 -1Q39 3 33 3Q28 3 29 -1M8 -1Q13 -7 20 -7',null,'#bea66a9e',1.15)
 },s,1)
}
function firefly(x,y,a,s,strength=1,ring=false){
 at(x,y,a,()=>{
  oval(0,3,34,33,rad(0,3,34,'#ffe0a37a','#ffc77e24','#ffb35500'));
  if(ring){oval(0,1,20,19,null,'#eed7a966',.95);sparkle(22,-9,3.1,'#fbdfa7')}
  const wing=lin(-9,-11,0,7,'#fff3cd','#afcac2','#70aba2','#336d62');
  const light=lin(-4,2,7,8,'#e49d56','#ffe7a2','#fff2bc');
  const wingD='M1 3Q-8 2 -13 -6Q-15 -13 -11 -14Q-8 -16 -3 -11Q1 -8 1 3Z';
  for(const flip of [-1,1])at(0,-1,flip*.12,()=>{
   path(wingD,wing,'#f5e1ad',1.3);path('M0 2L-10 -12L-5 -4Z','#fff2c16e');
   path('M-11 -12L-4 -5L0 2',null,'#fef4cc',.75)
  },flip,1);
  oval(0,6,4.3,6.5,light,'#724a32',.7);oval(0,0,3,3,'#5b4c32','#dec689',.65);
  path('M-2 -1L-5 -6M2 -1L5 -6',null,'#ffe8b7',.8);
  if(strength>.99){dot(-1,5,1.45,'#fff8d3');sparkle(-20,8,2.5,'#ffd491')}
 },s)
}
let art,frameLayer,brightLayer;
function prepare(){
 art=tile(0,0,W,H,1.6,scene);
 frameLayer=tile(-127,-222,254,388,2.3,()=>lantern(false));
 brightLayer=tile(-127,-222,254,388,2.3,()=>lantern(true));
 const front=tile(0,355,W,305,1.5,foreground);
 return front
}
const glowPts=[[229,365],[386,224],[750,236],[795,417]];
const orbits=[[-110,-40],[-43,-94],[94,-77],[118,23]];
let front,view={w:0,h:0,r:1,s:1,x:0,y:0};
function draw(power,bugs,t){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,garden.width,garden.height);
 const {s,x,y,r}=view; if(!view.w||!view.h)return;
 c.setTransform(s*r,0,0,s*r,x*r,y*r);c.lineJoin='round';c.lineCap='round';
 art();
 const {x:lx,y:ly}=LAMP;
 c.save();c.translate(lx+6,ly+128);c.scale(1,.26);
 oval(0,0,172,175,rad(0,0,175,'#092729ae','#0b28285a','#09272900'));c.restore();
 c.save();c.translate(lx-32,ly+126);c.scale(1,.44);
 c.globalAlpha=.19+.76*power;
 oval(0,0,240,240,rad(0,0,240,'#f1b96f9b','#f6c0706a','#e7a65f1d','#f4c27200'));
 c.restore();
 c.globalAlpha=.20+.51*power;
 oval(lx,ly,229,219,rad(lx,ly,229,'#ffd3897f','#ffce735f','#ffc07221','#ffc77200'));
 c.globalAlpha=1;
 c.save();c.globalCompositeOperation='screen';c.globalAlpha=power*.41;
 oval(lx-33,ly+61,200,163,rad(lx-33,ly+61,195,'#f4b96162','#e8a64226','#e8a64200'));
 c.restore();
 at(lx,ly,0,()=>{frameLayer();c.globalAlpha=power;brightLayer()});
 front();
 for(const [i,b] of bugs.entries()){
   const jitter=b.spin;
   firefly(b.x,b.y,b.a,1.08+power*.17+jitter*.06,b.phase==='orbit'?1:.86,b.phase==='free');
   if(b.trace)for(let j=1;j<=4;j++){
    const sub=b.trace(j*.022);
    dot(sub[0],sub[1],max(.5,2.2-j*.36),'rgba(255,222,132,'+(0.51-j*.082)+')')
   }
   if(b.phase==='free')place(b);
 }
}

function place(b){
 const {x,y,s}=view;
 b.el.style.left=(x+s*b.x).toFixed(2)+'px';b.el.style.top=(y+s*b.y).toFixed(2)+'px';
}
let bugs=[],greeting={},power=.12,joined=0,selected=0,completed=false,firstIdle=0,visible=true,seq=0,lastPaint=-Infinity,raf=0,changed=true;
const ease=x=>x*x*(3-2*x);
const cubic=(p,a,b,c,d)=>{let q=1-p;return q*q*q*a+3*q*q*p*b+3*q*p*p*c+p*p*p*d};
const names=['林间的萤火','月下的萤火','树梢的萤火','路旁的萤火'];
for(let i=0;i<glowPts.length;i++){
 const el=document.createElement('button');el.type='button';el.className='glowbug';el.dataset.bug=String(i+1);
 el.setAttribute('aria-label','点亮'+names[i]);el.setAttribute('aria-controls','note');
 el.onclick=()=>collect(i);insects.append(el);
 bugs.push({el,i})
}
function wording(){
 const name=String(greeting.name??'').trim(),from=String(greeting.from??'').trim();
 $('to').textContent=name?name+'，生日快乐':'生日快乐';
 $('signature').textContent=from?'— '+from:'';
 note.textContent=completed?(String(greeting.blessing??'').trim()||'愿你走在喜欢的小路上，总有温柔的光相伴。'):'点亮四只萤火，看看灯下的祝福。';
 gather.querySelector('span').textContent=completed?'再借一次':selected===bugs.length?'萤光正在汇聚':'借一点光';
 gather.setAttribute('aria-disabled',selected===bugs.length&&!completed?'true':'false')
}
function status(moving=false){
 const state=completed?'complete':selected?'gathering':'ready',motion=moving?'moving':'still';
 if(stage.dataset.state!==state)stage.dataset.state=state;
 if(stage.dataset.motion!==motion)stage.dataset.motion=motion;
 if(count.getAttribute('aria-valuenow')===String(joined))return;
 stage.dataset.lights=String(joined);
 count.setAttribute('aria-valuenow',String(joined));
 count.setAttribute('aria-valuetext','点亮 '+joined+' / '+bugs.length);
 for(const [i,el] of Array.from(count.children).entries())el.classList.toggle('lit',i<joined)
}
function request(){
 changed=true;
 if(visible&&!document.hidden&&!raf&&view.w&&view.h)raf=requestAnimationFrame(tick)
}
function pause(){if(raf)cancelAnimationFrame(raf);raf=0}
function reset(){
 joined=selected=0;completed=false;power=.12;firstIdle=performance.now();
 for(const [i,b] of bugs.entries()){
  [b.x,b.y]=glowPts[i];b.a=[-.52,.35,-.58,.54][i];b.spin=0;b.phase='free';if(view.w)place(b);b.el.hidden=false;b.trace=null;b.action=null
 }
 wording();status();request()
}
function angle(x,y){return Math.atan2(y,x)+PI*.5}
function extend(i,b,now){
 const endX=LAMP.x+orbits[i][0],endY=LAMP.y+orbits[i][1];
 const home=[b.x,b.y];
 const [hx,hy]=home;
 const dx=endX-hx,dy=endY-hy,L=Math.hypot(dx,dy);
 const arc=max(25,min(118,L*.49));
 const cX=hx+dx*.30,cY=hy+dy*.22-arc;
 const uX=hx+dx*.78,uY=hy+dy*.74+arc*.27;
 b.action={time:now,period:970+min(370,L*.84),endX,endY,
  along:p=>[cubic(p,hx,cX,uX,endX),cubic(p,hy,cY,uY,endY)]};
 b.phase='flight'
}
function known(b){
 const i=b.i;
 if(b.phase==='orbit')return;
 b.phase='orbit';b.x=LAMP.x+orbits[i][0];b.y=LAMP.y+orbits[i][1];b.a=[-.4,.24,.57,.76][i];b.spin=0;b.trace=null;b.action=null;
 joined++;
 if(joined===bugs.length&&!completed){completed=true;wording()}
}
function collect(i){
 const b=bugs[i];if(!b||b.phase!=='free')return;
 const focus=document.activeElement===b.el;
 b.el.hidden=true;selected++;
 if(focus){
  const next=bugs.find(n=>n.phase==='free'&&n!==b);
  (next?.el||gather).focus({preventScroll:true})
 }
 if(reduced.matches){known(b);power=.12+.22*joined}
 else extend(i,b,performance.now());
 wording();status(!reduced.matches);request()
}
gather.onclick=()=>{
 if(completed){reset();return}
 const b=bugs.find(v=>v.phase==='free');
 if(b)collect(b.i)
}
function tick(t){
 raf=0;
 if(!visible||document.hidden||!view.w||!view.h)return;
 // Only a brief breath of movement on idle; the garden rests until touched.
 const blink=!reduced.matches&&t-firstIdle<5700,step=view.w<570?26.7:15.5;
 if(!changed&&t-lastPaint<step){raf=requestAnimationFrame(tick);return}
 lastPaint=t;
 let moving=false;
 for(const b of bugs){
  if(b.phase==='free'&&blink){
   const [sx,sy]=glowPts[b.i],p=(t-firstIdle)/5700;
   const envelope=sin(PI*clamp(p));const u=t*.002+b.i*1.18;
   b.x=sx+sin(u*.72)*8*envelope;b.y=sy+cos(u)*6*envelope;
   b.spin=sin(u*1.34)*envelope*.77;moving=true
  }
  if(b.phase==='free'&&!blink){
   [b.x,b.y]=glowPts[b.i];b.spin=0
  }
  if(b.phase==='flight'){
   const a=b.action,raw=clamp((t-a.time)/a.period),p=ease(raw);
   if(raw>=1)known(b);
   else{
    const before=a.along(max(0,p-.022)),here=a.along(p);
    [b.x,b.y]=here;b.a=angle(here[0]-before[0],here[1]-before[1]);
    b.trace=d=>a.along(max(0,p-d));b.spin=sin(t*.024);
    moving=true
   }
  }
 }
 const goal=.12+.22*joined;
 if(reduced.matches||abs(power-goal)<.0013)power=goal;
 else{power=mix(power,goal,.17);moving=true}
 draw(clamp(power),bugs,t);status(moving);
 changed=false;if(moving)raf=requestAnimationFrame(tick);
}
function resize(){
 let w=garden.clientWidth,h=garden.clientHeight;
 if(!w||!h){view.w=0;pause();return}
 const s=min(w/W,h/H),r=min(2.65,max(1.6,devicePixelRatio||1),1880/max(w,h));
 view={w,h,r,s,x:(w-W*s)*.5,y:(h-H*s)*.5};
 const rw=round(w*r),rh=round(h*r);
 if(garden.width!==rw||garden.height!==rh){garden.width=rw;garden.height=rh}
 request()
}
new ResizeObserver(resize).observe(garden);
new IntersectionObserver(([v])=>{visible=v.isIntersecting;if(visible)request();else pause()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else request()});
addEventListener('pagehide',pause);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{if(reduced.matches){bugs.filter(b=>b.phase==='flight').forEach(known);power=.12+.22*joined}request()});
function apply(data){greeting=data??{};wording();request()}
front=prepare();reset();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();window.CardHost.start(apply);
