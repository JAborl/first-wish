// 月台来信。Canvas 2D 手绘纸雕，背景、轨道、邮车车厢、机车和车轮是独立部件。
const $=id=>document.getElementById(id),stage=$('stage'),station=$('station'),travel=$('travel'),send=$('send');
const ctx=station.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const W=1000,H=684,{PI,cos,sin,abs,min,max,round,hypot}=Math,TAU=PI*2;
const P=d=>new Path2D(d),clamp=(q,l=0,h=1)=>min(h,max(l,q)),mix=(a,b,t)=>a+(b-a)*t;
let c=ctx;
function shape(d,f,s,w=1){const p=typeof d==='string'?P(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}return p}
function ob(x,y,rx,ry,f,s,w=1,a=0){const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return shape(p,f,s,w)}
const dot=(x,y,r,f,s,w)=>ob(x,y,r,r,f,s,w);
function cl(gradient,colors){colors.forEach((v,i)=>Array.isArray(v)?gradient.addColorStop(...v):gradient.addColorStop(i/(colors.length-1),v));return gradient}
const L=(x,y,u,v,...colors)=>cl(c.createLinearGradient(x,y,u,v),colors);
const R=(x,y,r,...colors)=>cl(c.createRadialGradient(x,y,0,x,y,r),colors);
const gold=(x,y,u,v)=>L(x,y,u,v,'#7e583a','#d6ad69','#ffdfa1','#926140','#eec787','#98724b');
function sh(b=0,x=0,y=0,col='#55382b68'){let t=c.getTransform(),k=hypot(t.a,t.b)||1;c.shadowBlur=b*k;c.shadowOffsetX=x*k;c.shadowOffsetY=y*k;c.shadowColor=b||x||y?col:'transparent'}
function at(x,y,a,fn,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);fn();c.restore()}
function tile(x,y,w,h,d,fn){const el=document.createElement('canvas');el.width=Math.ceil(w*d);el.height=Math.ceil(h*d);const b=c;c=el.getContext('2d');c.setTransform(d,0,0,d,-x*d,-y*d);c.lineCap='round';c.lineJoin='round';fn();c=b;return()=>c.drawImage(el,x,y,w,h)}
function seed(q){return()=>((q=Math.imul(1664525,q)+1013904223>>>0)/4294967296)}
function grain(p,x,y,w,h,n,j,k=.125){
 const r=seed(j);c.save();c.clip(p);
 for(let i=0;i<n;i++){c.fillStyle=r()>.52?'rgba(255,233,190,'+k+')':'rgba(73,45,39,'+(k*.77)+')';c.fillRect(x+r()*w,y+r()*h,r()*1.7+.4,r()*.9+.28)}
 c.restore()
}
function label(t,x,y,z,s='#faf0cf',font='600',gap=0,align='center'){
 c.save();c.fillStyle=s;c.textAlign=align;c.textBaseline='middle';c.font=font+' '+z+'px Georgia,serif';if(gap&&'letterSpacing'in c)c.letterSpacing=gap+'px';c.fillText(t,x,y);c.restore()
}
function rect(x,y,w,h,r,f,s,k=1){const p=new Path2D();p.roundRect(x,y,w,h,r);return shape(p,f,s,k)}
const stamp=P('M54 515V184Q54 102 126 78Q500 -13 874 78Q946 102 946 184V515Z');
function ridges(){
 const ranges=[
 ['M45 398Q91 259 145 234L211 279L262 214Q279 198 299 216L370 285L413 269L500 346L532 343L617 269Q642 243 661 252L731 311L759 267L803 295L868 234Q900 218 944 272L976 321V519H32Z','#a98284','#c9a18e','#f0bc95'],
 ['M36 415Q102 299 166 321Q220 319 265 350L308 312Q346 285 387 306Q462 322 480 350L552 328Q623 330 695 365Q742 324 797 313Q857 303 964 358V523H32Z','#8c7d89','#a3888b','#bb968d'],
 ['M41 422Q118 382 221 379Q296 349 367 375Q423 390 501 394Q612 401 693 366Q788 347 970 412V520H32Z','#627474','#73847a','#8a9080'],
 ['M37 464Q121 408 244 411Q340 386 477 427Q536 450 629 441Q718 426 766 391Q827 371 969 409V545H32Z','#557472','#527d72','#70887a']
 ];
 for(const [d,a,b,k] of ranges){c.save();sh(7,2,5,'#58494555');shape(d,L(0,235,0,528,a,b),k,1.5);c.restore()}
 shape('M77 421Q145 386 223 390Q273 368 344 382M724 410Q801 378 891 399',null,'#9fa48b8d',1.3)
}
function fir(x,y,h,a=0,green='#355f5a'){
 at(x,y,a,()=>{
  const p=P('M0 0V-169L-14 -142L-9 -140L-29 -113L-16 -115L-39 -88L-24 -90L-50 -57L-32 -62L-59 -34Q-23 -31 0 -50Q29 -32 58 -36L32 -62L47 -58L23 -87L38 -84L16 -114L29 -112L8 -139L17 -137L0 -173Z');
  c.save();sh(4,2,4,'#3a424860');
  shape(p,L(-28,-110,30,-85,green,'#48675d'),'#95a18869',1.35);c.restore();
  shape('M0 -167V-8M0 -42Q12 -48 32 -46M0 -74Q-20 -67 -37 -63M0 -95L25 -93',null,'#abb49776',1.3)
 },h/173)
}
function leftCabin(x,y,s){
 at(x,y,0,()=>{
  shape('M-56 -13H54V-85L1 -123L-56 -81Z',L(-54,-102,50,-12,'#a39675','#c4ab82'),'#6b675a',1.8);
  shape('M-63 -82L0 -133L62 -79L50 -75L0 -119L-54 -75Z',L(-21,-127,18,-76,'#754e4b','#a07561'),'#d6aa83',1.7);
  for(let z of [-35,16]){rect(z,-70,20,27,2,'#d7ae73','#766951',1.5);shape('M'+(z+10)+' -70v27',null,'#84714c',1)}
  rect(-9,-51,20,38,2,'#6a7164','#dcba89',1.8)
 },s)
}
function shingle(x,y,w,h,rise){
 for(let j=0;j<7;j++){
  const dy=j*h/7,shift=j*rise/7;
  shape('M'+(x+shift)+' '+(y+dy)+'h'+(w-shift*2),null,j%2?'#d2a47769':'#342d3770',1.1);
  const start=x+shift+(j%2?9:0);
  for(let u=start;u<x+w-shift-8;u+=21)shape('M'+u+' '+(y+dy)+'l-2 '+(h/7),null,'#4b42486b',1)
 }
}
function railWindow(x,y,w,h,opt=0){
 at(x,y,0,()=>{
  const pane=P('M0 '+h+'V'+(w*.45)+'Q'+(w*.08)+' 2 '+(w*.5)+' 0Q'+(w*.93)+' 2 '+w+' '+(w*.45)+'V'+h+'Z');
  c.save();sh(5,1,5,'#50362e6f');shape(pane,'#536557','#254a49',4);c.restore();
  shape(pane,opt?L(0,0,w,h,'#f0c28a','#a46348','#e8a969'):L(0,0,w,h,'#f0d5a3','#be8f63','#7c6655'),'#e9c88f',2.15);
  c.save();c.clip(pane);
  shape('M0 1H'+w+'L'+(w*.34)+' '+h+'H0Z','#ffefb638');
  shape('M'+w*.5+' 3V'+h+'M0 '+h*.53+'H'+w,null,'#41645d',3.8);
  shape('M'+w*.5+' '+h*.50+'L'+(w*.22)+' '+(h*.22)+'M'+w*.5+' '+h*.50+'L'+(w*.8)+' '+(h*.22),null,'#466963',1.32);
  c.restore();
  shape('M-3 '+h+'H'+(w+3)+'l3 7H-5Z',L(0,h,0,h+9,'#eed6a7','#9a8a67'),'#7f7c59',1.22)
 })
}
function clock(x,y,r){
 c.save();sh(5,2,4,'#332c2e77');
 dot(x,y,r+4,'#2d5958','#d2ae73',2);c.restore();
 dot(x,y,r,gold(x-r,y-r,x+r,y+r),'#e9c68c',1.8);
 dot(x,y,r-4.6,L(x,y-r,x,y+r,'#fff4cc','#ead9ab'),'#8c7953',1);
 for(let i=0;i<12;i++){
   let a=i*TAU/12,si=sin(a),co=cos(a);
   shape('M'+(x+si*(r-8))+' '+(y-co*(r-8))+'L'+(x+si*(r-10-(i%3===0?3:0)))+' '+(y-co*(r-10-(i%3===0?3:0))),null,'#53493e',i%3===0?1.6:.9)
 }
 shape('M'+(x-9)+' '+(y-6)+'L'+x+' '+y+'l14 -5',null,'#334d48',2);
 dot(x,y,2.7,'#a17343','#f0d399',.8)
}
function lamp(x,y,s,flip=1){
 at(x,y,0,()=>{
  shape('M-17 5Q-13 -32 7 -34Q24 -35 26 -20M-24 4H-7',null,'#2c504e',3.6);
  ob(24,-8,22,22,R(24,-8,23,'#ffdb9077','#ffb47825','#ffb47800'));
  shape('M15 -20H33L37 -13H12Z',gold(14,-20,35,-13),'#73563e',1.3);
  shape('M13 -13L17 8H32L36 -13Z',L(12,-11,33,7,'#ffe3a2','#f2bb75','#e19e68'),'#4e6555',1.25);
  shape('M17 8L24 13L32 8M24 -12V8',null,'#87653f',1.4);
 },flip*s,s)
}
function building(){
 const face=P('M387 411V211L425 176H741L800 239V419Z');
 const side=P('M741 176L800 236L843 253V420L799 425L800 239Z');
 c.save();sh(12,9,8,'#53423783');
 shape(face,L(382,196,803,416,'#f4daba','#e1bf92','#d5a679'),'#9b8965',2);
 shape(side,L(751,192,832,403,'#c9a778','#9a8d6c'),'#8b795e',2);c.restore();
 shape('M397 214H786M394 395H796M398 225V398M775 224V403',null,'#f4dec0',3);
 for(let i=0;i<9;i++)shape('M399 '+(229+i*17)+'H790',null,i%2?'#b0926e66':'#f3d6a16c',1);
 for(let y=257;y<418;y+=20)shape('M804 '+y+'l36 8',null,'#615f4b69',1.4);
 railWindow(429,263,56,95,1);railWindow(513,263,58,94,0);railWindow(708,266,56,96,1);
 rect(593,258,91,150,8,L(609,267,668,396,'#3c6b64','#2c5656'),'#eac999',3);
 railWindow(604,272,69,61,1);
 shape('M600 347H677V396H600ZM637 348v45',null,'#86a089a1',1.65);
 dot(649,374,3,'#ffdc98','#8a623e',1.1);
 const roof=P('M368 210L438 153H735L818 221L795 229L373 224Z');
 c.save();sh(7,2,7,'#4c3e3b89');
 shape(roof,L(396,160,780,229,'#385f59','#335552','#1f4e50','#536b5c'),'#5e7766',2.4);c.restore();
 c.save();c.clip(roof);shingle(371,161,461,65,-11);c.restore();
 shape('M371 224L797 229L822 221L817 234L798 242L370 236Z',L(370,224,795,240,'#2d5757','#456d64','#214f51'),'#b3a377',2);
 const tower=P('M526 219V135L574 96L625 138V220Z');
 shape(tower,L(530,131,625,211,'#ffdfaa','#d8ac7d'),'#af905e',2);
 shape('M515 138L574 84L636 140L624 147L574 100L523 146Z',L(524,120,613,132,'#526861','#335b53'),'#cbad7f',2.2);
 shape('M575 89V64M574 65l22 5-22 8',null,'#b1674e',2.2);
 clock(576,168,26.6);
 rect(544,202,171,29,3,L(544,200,714,230,'#22605d','#214644'),'#d7b279',2);
 label('M O O N L I G H T   P O S T',629,217,10.6,'#ffebba');
 lamp(407,311,.85,1);lamp(783,311,.85,-1);
}
function platform(){
 const ground=P('M54 442L383 400L843 410L946 443V597H54Z');
 shape(ground,L(76,433,875,555,'#b6a17f','#8e8d70','#6e7a6a'),'#a8a98a',1.5);
 const terrace=P('M98 468L397 399L859 407L927 481L201 481Z');
 c.save();sh(6,0,6,'#433e3473');shape(terrace,L(136,429,879,470,'#f4d7a5','#d2b888','#c0ab7c'),'#9f9069',2.3);c.restore();
 for(let i=0;i<11;i++)shape('M'+(184+i*60)+' 472l'+(99-i*15)+' -61',null,'#a38866a9',1.25);
 for(let i=0;i<3;i++)shape('M'+(124+i*22)+' '+(459+i*6)+'L'+(901+i*9)+' '+(459+i*6),null,'#fff5c786',1.25);
 shape('M201 481L927 481V504L209 501Z',L(180,468,861,505,'#6c8577','#527471','#687769'),'#557069',1.55);
 shape('M208 485H926M209 493H925',null,'#ffe3a876',1.6);
 grain(terrace,97,405,835,88,5200,770,.16)
}
const rail={x:103,dx:414,y:551,controlL:237,controlR:763,controlY:622};
function tracks(){
 const ties='#906b52';const ball=P('M71 524L926 514L957 576L50 577Z');
 shape(ball,L(40,519,954,577,'#754f42','#9c7b58','#8a7157'),'#bd9a73',1.55);
 const r=seed(139);
 c.save();c.clip(ball);
 for(let i=0;i<2600;i++){c.fillStyle=i%3===0?'#c9a97d44':'#5b493b44';c.fillRect(45+r()*911,513+r()*65,r()*3.9+.6,r()*2.4+.5)}
 c.restore();
 for(let i=61;i<937;i+=27){
   shape('M'+i+' 530l16 -2l8 38l-19 1Z',ties,'#ae8662',1.2);
   shape('M'+(i+6)+' 535l5 24',null,'#532f3580',1.2)
 }
 shape('M67 535H940M60 550H946',null,'#4a4b40',7.1);
 shape('M67 533H940M60 548H946',null,'#e1c393',2.65);
 shape('M67 536H940M60 551H946',null,'#6b6760',2.3);
 for(let i=75;i<938;i+=27){dot(i,549.4,1.6,'#4b493d','#f2daa8',.6);dot(i+1,534,1.2,'#5b584e')}
}

function gardenEdge(x,y,side,k=.9){
 at(x,y,0,()=>{
  const grass='#526c5d',sage='#7e8e6d',edge='#c3aa77';
  for(let i=0;i<7;i++)at(i*8,i*i*.1-3,-1.28+i*.23,()=>{
    const h=38+(i%3)*13;
    shape('M0 0Q-15 '+(-h*.53)+' 0 '+(-h)+'Q12 '+(-h*.54)+' 0 0Z',i%2?sage:grass,edge,.85);
    shape('M0 -1V'+(-h+5),null,'#ead39e80',.7)
  });
  for(let n=0;n<4;n++){
   const x=6+n*10,y=-18-(n%3)*10;
   for(let j=0;j<5;j++)at(x,y,j*TAU/5,()=>ob(0,-4,2.7,4,n%2?'#d69882':'#ddc18c','#f4deb3',.65));
   dot(x,y,1.8,'#8f654b')
  }
 },side*k,k)
}
function background(){
 c.save();sh(16,1,13,'#613f314e');
 shape('M48 532L953 530L973 594V609Q962 650 909 653H90Q43 650 28 614V594Z',L(50,538,943,651,'#9d7a57','#7e6454','#b7986e','#7a604c'),'#816a55',2.1);c.restore();
 shape('M29 607Q39 642 92 644H911Q955 644 969 607M60 635Q69 648 92 649H910Q936 649 948 635',null,'#edd09b7d',1.4);
 c.save();sh(13,0,9,'#5037335b');shape(stamp,L(47,88,950,516,'#e8b793','#e0bf99','#c69770'),'#bd8e67',4);c.restore();
 c.save();c.clip(stamp);
 shape(stamp,L(0,69,0,506,'#b46b65','#ca846f','#eeb48d','#f2ca9e'));
 ob(175,178,128,128,R(175,178,126,'#ffe6adab','#ffda9c57','#ffcc9139','#fed3a900'));
 dot(176,179,54,L(127,133,200,217,'#fff4ca','#ffe3b8','#ffe1ab'),'#ffecc4',1.4);
 const cloud=P('M105 193Q145 188 192 193M82 216Q135 208 207 216M247 127Q303 121 369 127M684 153Q746 145 816 153M799 212Q862 205 915 213');
 shape(cloud,null,'#ffdfae84',2.1);
 grain(stamp,54,61,892,448,19000,160,.17);
 ridges();
 leftCabin(297,400,.72);leftCabin(347,425,.44);
 for(const [x,y,h,a] of [[67,454,141,.04],[118,448,164,-.10],[194,457,115,.06],[237,443,101,.02],[942,460,156,.07],[889,442,120,.01],[854,426,96,-.1]])fir(x,y,h,a);
 building();platform();c.restore();
 shape('M64 457V185Q64 110 130 87Q501 -2 870 87Q936 111 936 185V457',null,'#f8d3a386',1.65);
 tracks();
 const kick=P('M50 574H949L974 594Q968 630 912 635H90Q37 632 27 599Z');
 shape(kick,L(38,573,924,644,'#537366','#365954','#557464','#193e40'),'#e3b981',2.2);
 grain(kick,28,574,948,73,4100,13,.17);
 shape('M72 623Q89 629 99 629H906Q922 629 929 624',null,'#9da185',1.2);
 rect(139,598,722,36,16,L(142,603,858,633,'#293e39','#32524a','#233f3f'),'#7b886d',1.6);
 for(const q of [164,836])dot(q,615,4.2,gold(q-3,610,q+3,619),'#7b5b3b',1);
 label('DEPARTURE',188,616,8.6,'#ffdeac','600',.6);
 label('ARRIVAL',808,616,8.6,'#ffdeac','600',.6);
 label('DRAG  •  TO  DELIVER',500,598,9.8,'#ffebc1','600',1.28);
 gardenEdge(72,560,1,1.16);gardenEdge(925,562,-1,1.08);
}
function pane(x,y,w,h,dim=false){
 rect(x,y,w,h,3,L(x,y,x+w,y+h,'#fff0b6','#d49b6c',dim?'#927459':'#cc9e6f'),'#665745',1.65);
 shape('M'+(x+1)+' '+(y+1)+'H'+(x+w-1)+'L'+(x+w*.36)+' '+(y+h-1)+'H'+(x+1)+'Z','#fff4ce56');
 shape('M'+(x+w*.5)+' '+(y+.4)+'v'+(h-1)+'M'+(x+.5)+' '+(y+h*.5)+'h'+(w-1),null,'#77674d',1.3);
}
function coach(){
 shape('M3 -35V-83Q5 -103 16 -105H153Q165 -103 169 -85V-36Z',L(4,-98,163,-39,'#356960','#4e8075','#254e50'),'#385954',2);
 shape('M12 -94H163V-65H10Z',L(17,-96,162,-65,'#f5e9c4','#ffebbd','#dcbf8b'),'#b39c6b',1.7);
 shape('M-2 -87Q4 -103 19 -111H152Q165 -110 173 -88L162 -85H6Z',L(0,-110,170,-87,'#365952','#5f8470','#255253'),'#b49c6e',2.6);
 shape('M5 -88H166M13 -96H159',null,'#e7c88c94',1.5);
 pane(15,-84,28,21);
 pane(124,-84,28,21,true);
 rect(50,-88,67,47,4,L(51,-82,116,-44,'#e5c791','#f4e5ba','#ab9669'),'#7f7d65',1.6);
 rect(57,-81,53,31,3,L(54,-80,110,-49,'#3b6a60','#1b484c'),'#d5bd81',1.6);
 shape('M70 -72H97V-58H70ZM71 -71L84 -63L96 -71',null,'#fae5a8',1.22);
 dot(106,-46,2,'#7c6144','#bd9d65',.9);
 for(let x=10;x<=154;x+=8)shape('M'+x+' -48v8',null,'#86a087b0',1.02);
 shape('M2 -38H170V-26H1Z',L(0,-40,157,-25,'#8e604c','#b27957','#574c42'),'#ce9c6b',1.6);
 shape('M6 -26H168v6H5Z','#354b44','#9b7756',1.33);
 label('POST',29,-53,9.3,'#f9e4ad','600',.56);
 label('37',139,-52,9.1,'#f8ddac','600',.65);
}
function engine(){
 const body=P('M177 -31V-101H233L242 -94H336Q362 -94 365 -70V-36Z');
 shape(body,L(180,-99,358,-44,'#345f57','#5f8671','#284f51','#40786d'),'#456755',2.3);
 const boiler=P('M232 -106H334Q361 -106 362 -82V-62Q359 -54 349 -53H232Z');
 shape(boiler,L(241,-106,249,-53,'#406e67','#678e76','#275953','#244f50'),'#345f54',1.9);
 for(const x of [248,275,313,339]){
  const strip=P('M'+x+' -107h4v54h-4Z');
  shape(strip,gold(x,-107,x+5,-57),'#9c7b52',.7)
 }
 shape('M245 -98Q286 -104 328 -98',null,'#eaddad89',1.35);
 shape('M195 -112V-132Q198 -139 205 -139H235Q243 -137 244 -130V-112Z',L(196,-136,241,-112,'#415e56','#729178','#305450'),'#c9ac75',1.45);
 shape('M182 -35V-116H244V-35Z',L(181,-116,245,-38,'#e5cc9a','#ffe6b2','#c6a371'),'#8b7a59',1.8);
 shape('M174 -113L179 -128Q186 -137 211 -136Q239 -136 246 -128L251 -112Z',L(176,-124,251,-112,'#335651','#587e6d','#234d4f'),'#a88b60',2);
 pane(192,-107,23,31);pane(220,-107,17,31,true);
 rect(187,-67,53,24,2,L(187,-66,241,-44,'#4c7669','#285552'),'#998757',1.25);
 label('NO. 37',213,-54,9.1,'#f9e4b0','600',.6);
 shape('M318 -106L322 -132L319 -137V-145H341V-137L339 -132L342 -106Z',L(315,-140,344,-107,'#23494b','#537565','#2a504c'),'#a38455',1.54);
 shape('M317 -143Q330 -147 343 -143L343 -138H317Z',gold(321,-146,340,-138),'#80623e',1.55);
 shape('M274 -106V-113Q275 -125 289 -125Q302 -125 304 -110V-106Z',L(276,-122,303,-107,'#6e7054','#aa9061','#476655'),'#927c50',1.48);
 shape('M178 -43H364L370 -35L361 -25H176Z',L(179,-39,369,-25,'#985a45','#a96d53','#744d42'),'#c38e60',1.8);
 shape('M178 -25H365V-19H177Z','#274b49','#233c3e',1.32);
 shape('M355 -67L372 -63V-41L356 -37Z',L(356,-66,373,-45,'#ab9067','#675b4b'),'#d9b984',1.4);
 const l=R(371,-69,16,'#ffe8ab6e','#ffdd943c','#ffce7d00');
 ob(369,-68,16,15,l);rect(360,-77,17,14,3,gold(360,-77,378,-62),'#826049',1.25);
 dot(373,-70,4.2,'#ffe9ad','#916a45',1.2);
 // Mechanical drawbar between the two car bodies and the lead coupler.
 shape('M165 -28H177M369 -30h15v5h-13',null,'#553e33',4);
 shape('M164 -29h14M368 -31h17',null,'#e5bb7f',1.55);
}
function wheel(x,y,r,a){
 dot(x,y,r+1.4,'#2e413a','#94774f',1.15);
 dot(x,y,r-2.1,L(x-r,y-r,x+r,y+r,'#906b51','#ab8e62','#4a5d53'),'#e1c18b',1.22);
 at(x,y,a,()=>{
  dot(0,0,r-5.5,'#375852','#263e3d',1.28);
  for(let i=0;i<9;i++)at(0,0,i*TAU/9,()=>shape('M-1.3 0L-2.2 '+(-r+4)+'H1.9L1.45 0Z',gold(-2,-r,3,0),'#806747',.5));
  dot(0,0,r*.29,'#c49a62','#f1d5a0',1.2)
 });
}
function signal(p,arrived){
 const x=906,y=503;
 shape('M895 520H917V524H895ZM904 516V451H908V516Z','#385956','#ac9365',1.15);
 rect(x-9,y-63,18,23,6,L(898,443,913,462,'#4a665e','#304d49'),'#947953',1.65);
 const color=arrived?'#ddecac':p>0?'#f4d093':'#e7a57b';
 const shade=arrived?'#c9f09c':'#ffac76';
 dot(x,y-53,13,R(x,y-53,13,shade+'6e',shade+'00'));
 dot(x,y-53,5.3,color,'#c39b65',1.2);
}
function letter(p){
 if(!p)return;
 const k=p,y=-102-42*k;
 // A paper envelope rises from a real slot on the coach roof, not from empty space.
 rect(45,-115,76,7,2.6,gold(46,-116,119,-106),'#6e634c',1);
 c.save();c.beginPath();c.rect(34,-214,114,104);c.clip();
 at(83,y,-.13*k,()=>{
  c.globalAlpha=.44+.56*k;
  const env=P('M-39 -19H39Q43 -19 43 -15V30Q43 33 39 33H-39Q-43 33 -43 30V-15Q-43 -19 -39 -19Z');
  c.save();sh(6,1,4,'#4a483b81');shape(env,L(-39,-16,41,28,'#fff2cf','#f4dfad'),'#bb9164',1.9);c.restore();
  shape('M-41 -17L0 8L42 -17M-41 30L-13 -3M41 30L14 -3',null,'#aa8866',1.29);
  rect(28,-14,10,11,1.3,'#ab6854','#fbdbad',.7);
  dot(1,8,7.8,L(-6,0,5,13,'#bd7760','#8d4e45'),'#ddb07a',1.15);
  shape('M-2 7L1 10L5 5',null,'#f9d7a0',.95);
 });c.restore();
 shape('M48 -111H118L115 -108H51Z',gold(49,-113,116,-108),'#796c50',.72);
}
let scene,trainTile;
function prepare(){scene=tile(0,0,W,H,1.63,background);trainTile=tile(-9,-165,405,168,2.1,()=>{coach();engine()})}

let view={w:0,h:0,x:0,y:0,S:1,r:1},prog=0,envelope=0,raf=0,visible=true,automatic=null,pressed=false,last=0,arrived=false,values={};
const ease=t=>t*t*(3-2*t),goLabel=send.querySelector('span');
function paintFrame(motion){
 const {S,r,x,y}=view;
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,station.width,station.height);
 if(!view.w||!view.h)return;
 c.setTransform(S*r,0,0,S*r,x*r,y*r);c.lineJoin='round';c.lineCap='round';
 scene();signal(prog,arrived);
 const x0=rail.x+rail.dx*prog,a=rail.dx*prog;
 at(x0,rail.y,0,()=>{
   c.save();c.translate(183,-1);c.scale(1,.10);
   ob(0,0,211,161,R(0,0,211,'#332b2588','#342b2440','#342b2400'));
   c.restore();
   const wheels=[[26,-16,16],[139,-16,16],[209,-17,17],[269,-20,20],[334,-18,18]];
   for(const [wx,wy,rr] of wheels)wheel(wx,wy,rr,a/rr);
   const r1=a/20;
   shape('M'+(209+5*cos(r1))+' '+(-17+5*sin(r1))+'L'+(269+5*cos(r1))+' '+(-20+5*sin(r1))+'L'+(334+5*cos(r1))+' '+(-18+5*sin(r1)),null,'#987e5f',4.3);
   trainTile();letter(envelope);
   if(motion&&!reduced.matches&&prog>.015&&prog<.993){
    const wave=(prog*6.6)%1;
    for(let i=0;i<4;i++){
     const t=(wave+i/4)%1;
     c.globalAlpha=(1-t)*.55;
     ob(330-t*92,-149-t*45,4.3+t*11,3.5+t*4.8,'#ffedcaa6','#fff1d077',.55,.28+t);
    }
    c.globalAlpha=1;
   }
 });
}
function words(){
 const n=String(values.name??'').trim(),from=String(values.from??'').trim();
 $('to').textContent=n?n+'，生日快乐':'生日快乐';
 $('signature').textContent=from?'— '+from:'';
 $('note').textContent=arrived?(String(values.blessing??'').trim()||'愿所有写给你的温柔，都准时抵达。'):'向右拖动月台上的铜色滑钮，让邮车捎来祝福。';
 $('postmark').textContent=arrived?'ARRIVED FOR YOU':'SPECIAL DELIVERY';
 goLabel.textContent=automatic?(automatic.to===1?'邮车进站中':'邮车返回中'):arrived?'再发一趟':'让信进站';
 send.setAttribute('aria-disabled',automatic?'true':'false');
}
function status(moving){
 const q=round(prog*100),v=String(q),prior=stage.dataset.progress;
 const mode=arrived?'arrived':automatic?'rolling':pressed?'dragging':prog>0?'stopped':'ready';
 if(stage.dataset.state!==mode)stage.dataset.state=mode;
 const state=moving?'moving':'still';if(stage.dataset.motion!==state)stage.dataset.motion=state;
 if(prior!==v){stage.dataset.progress=v;
  travel.setAttribute('aria-valuetext',q===100?'已经到站':q===0?'尚未出发':'行程 '+q+'%')
 }
}
function check(){
 const now=prog>.9995&&!automatic;
 if(now!==arrived){arrived=now;words()}
}
function request(){if(visible&&!document.hidden&&!raf&&view.w&&view.h)raf=requestAnimationFrame(tick)}
function pause(){if(raf)cancelAnimationFrame(raf);raf=0}
function tick(t){
 raf=0;let moving=pressed;
 let ms=min(50,max(0,t-(last||t-16.7)));last=t;
 if(automatic){
   const {start,from,to,duration}=automatic,f=clamp((t-start)/duration);
   prog=mix(from,to,ease(f));travel.value=String(round(prog*100));
   if(f===1){prog=to;automatic=null;travel.value=String(round(to*100));words()}
   else moving=true;
 }
 check();
 const want=arrived?1:0;
 if(reduced.matches)envelope=want;
 else if(abs(want-envelope)<.008)envelope=want;
 else{envelope=mix(envelope,want,min(.51,ms*.016));moving=true}
 status(moving);paintFrame(moving);
 if(automatic||envelope!==want)request();
}
function glide(to){
 if(automatic||pressed)return;
 if(reduced.matches){prog=to;travel.value=String(round(to*100));check();envelope=arrived?1:0;words();status(false);request();return}
 automatic={to,from:prog,start:performance.now(),duration:max(560,1630*abs(to-prog))};
 words();status(true);request()
}
send.onclick=()=>glide(arrived?0:1);
travel.addEventListener('pointerdown',()=>{pressed=true;automatic=null;words();status(true);request()});
function release(){if(pressed){pressed=false;status(false);request()}}
for(const type of ['pointerup','pointercancel','blur'])travel.addEventListener(type,release);
for(const type of ['pointerup','pointercancel'])window.addEventListener(type,release);
travel.addEventListener('input',()=>{
 const auto=!!automatic;automatic=null;prog=Number(travel.value)/100;
 if(auto)words();check();status(pressed);request()
});
function resize(){
 const w=station.clientWidth,h=station.clientHeight;
 if(!w||!h){view.w=0;pause();return}
 const r=min(2.65,max(1.6,devicePixelRatio||1),1900/max(w,h)),S=min(w/W,h/H);
 view={w,h,r,S,x:(w-W*S)*.5,y:(h-H*S)*.5};
 const rw=round(w*r),rh=round(h*r);
 if(station.width!==rw||station.height!==rh){station.width=rw;station.height=rh}
 travel.style.left=(view.x+rail.controlL*S)+'px';travel.style.top=(view.y+615*S)+'px';
 travel.style.width=((rail.controlR-rail.controlL)*S)+'px';
 request()
}
new ResizeObserver(resize).observe(station);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();else pause()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else request()});
addEventListener('pagehide',pause);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{
 if(reduced.matches&&automatic){prog=automatic.to;automatic=null;travel.value=String(round(prog*100));check();words()}
 request()
});
function apply(data){values=data??{};words();request()}
prepare();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();window.CardHost.start(apply);
