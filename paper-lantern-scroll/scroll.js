// 灯市长卷。纸上是连续风景，卷轴位置固定；只移动轴间的画面。
const $=id=>document.getElementById(id),stage=$('stage'),alley=$('alley'),ribbon=$('ribbon'),unroll=$('unroll');
const ctx=alley.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const W=1000,H=638,SX=91,SY=73,SW=818,SH=474,ART=1710;
const {PI,cos,sin,min,max,abs,round,hypot}=Math,TAU=PI*2;
const P=d=>new Path2D(d),clamp=(v,l=0,h=1)=>min(h,max(l,v)),mix=(x,y,t)=>x+(y-x)*t;
let c=ctx;
function pt(d,f,s,w=1){const p=typeof d==='string'?P(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}return p}
function ob(x,y,rx,ry,f,s,w=1,a=0){const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return pt(p,f,s,w)}
const dot=(x,y,r,f,s,w)=>ob(x,y,r,r,f,s,w);
function ramp(g,cs){cs.forEach((z,i)=>Array.isArray(z)?g.addColorStop(...z):g.addColorStop(i/(cs.length-1),z));return g}
const ln=(a,b,x,y,...cs)=>ramp(c.createLinearGradient(a,b,x,y),cs);
const ro=(x,y,r,...cs)=>ramp(c.createRadialGradient(x,y,0,x,y,r),cs);
const gold=(a,b,x,y)=>ln(a,b,x,y,'#776046','#c19b61','#efd39b','#a87b4a','#ddb378','#8f6544');
function sh(b=0,x=0,y=0,col='#40291f7b'){let n=c.getTransform(),k=hypot(n.a,n.b)||1;c.shadowBlur=b*k;c.shadowOffsetX=x*k;c.shadowOffsetY=y*k;c.shadowColor=b||x||y?col:'transparent'}
function at(x,y,a,fn,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);fn();c.restore()}
function box(x,y,w,h,r,f,s,n=1){const p=new Path2D();p.roundRect(x,y,w,h,r);return pt(p,f,s,n)}
function tile(x,y,w,h,d,fn){const el=document.createElement('canvas');el.width=Math.ceil(w*d);el.height=Math.ceil(h*d);const old=c;c=el.getContext('2d');c.setTransform(d,0,0,d,-x*d,-y*d);c.lineCap='round';c.lineJoin='round';fn();c=old;return()=>c.drawImage(el,x,y,w,h)}
function seed(q){return()=>((q=Math.imul(1664525,q)+1013904223>>>0)/4294967296)}
function fiber(clip,x,y,w,h,n,j,light=.13){
 const rng=seed(j);c.save();c.clip(clip);
 for(let i=0;i<n;i++){c.fillStyle=rng()>.51?'rgba(253,225,177,'+light+')':'rgba(39,28,36,'+(light*.93)+')';c.fillRect(x+rng()*w,y+rng()*h,rng()*2.3+.47,rng()*.7+.24)}
 c.restore()
}
function words(t,x,y,k=12,col='#fff1cf',type='600',gap=0,serif='Georgia'){
 c.save();c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font=type+' '+k+'px '+serif+', serif';if(gap&&'letterSpacing'in c)c.letterSpacing=gap+'px';c.fillText(t,x,y);c.restore()
}
function lantern(x,y,r,a=0,mode=0){
 at(x,y,a,()=>{
  const outer=P(mode===1?'M-19 -32Q-39 -23 -39 0Q-40 25 -18 34H18Q40 25 39 0Q39 -24 19 -32Z':'M-17 -29Q-34 -23 -37 0Q-35 25 -18 30H18Q37 24 37 0Q33 -22 17 -29Z');
  c.save();sh(7,0,6,'#50302a8c');ob(0,0,68,62,ro(0,0,66,'#ffbb6a70','#fca86136','#f99c5c00'));c.restore();
  pt('M0 -47V-33',null,'#d7b07b',2.3);ob(0,-33,11.7,4.4,gold(-9,-36,13,-30),'#764a3d',1);
  pt(outer,mode===2?ln(-40,-5,35,21,'#a25043','#dc8c55','#e6ae6b','#9b5c43'):ln(-37,-4,41,8,'#9b443b','#cf684b','#ee9865','#d57553','#973d36'),'#e1a567',1.75);
  c.save();c.clip(outer);
  pt('M-23 -41Q-35 -1 -25 36M-14 -37Q-26 2 -13 36M-7 -32Q-12 4 -5 34M5 -32Q11 3 6 34M14 -34Q26 1 14 36M22 -36Q36 -1 24 36',null,'#ffd29d82',1.2);
  pt('M-30 -23Q-19 -38 14 -34Q-2 -20 -19 -4Z','#ffe1a634');
  fiber(outer,-40,-33,81,68,695,45+mode,.13);c.restore();
  box(-18,27,36,5,1,gold(-16,26,18,34),'#7d523d',.9);
  pt('M0 32V46M-3 45Q0 42 3 45L4 63Q0 65 -4 62Z','#a44e41','#d5a36d',.96);
  pt('M-1 49V61M1 49V60',null,'#ecb276',.7);
 },r)
}
function littlePerson(x,y,k,coat='#293e44',trim='#c19061',angle=0){
 at(x,y,angle,()=>{
    ob(0,4,16,3.8,'#24313971');
    pt('M-6 -31Q-14 -26 -15 -17L-11 -1Q-2 3 11 0L14 -19Q12 -28 6 -31Z',coat,'#826b6294',1.15);
    pt('M-5 -1L-7 5M5 -1L8 4',null,'#352d35',2.6);
    dot(0,-38,7,'#bd926d','#5f4340',.8);
    pt('M-13 -39Q-11 -45 1 -47Q11 -45 13 -39Z','#3b3336','#967056',1);
    pt('M-8 -23Q-3 -18 12 -17M4 -29L7 -4',null,trim,1.28);
 },k)
}
function brickPath(){
 const trail=P('M-24 504L365 287Q401 266 442 284Q557 298 596 337Q716 345 862 323L1089 351L1028 478Z');
 c.save();sh(5,1,4,'#3e333b8b');
 pt(trail,ln(63,485,840,316,'#8d7367','#a9856b','#c19b78','#7a7569'),'#af936e',1.35);c.restore();
 c.save();c.clip(trail);
 for(let row=0;row<21;row++){
  const j=row/20,y=278+j*j*215,dy=6+8*j;
  const skew=26*j;pt('M0 '+y+'Q537 '+(y-4-skew)+' 1050 '+(y+15-skew),null,row%2?'#645a568f':'#e4bb847c',1.12);
  for(let n=0;n<28;n++){
   const x=(n*36+(row%2)*21)*(.65+j*.35)+180*(1-j);
   pt('M'+x+' '+y+'l'+((x-444)*.014)+' '+dy,null,'#694c4790',.95)
  }
 }
 ob(418,385,312,99,ro(421,384,312,'#f0a46659','#e7a26637','#eca36800'));
 c.restore();fiber(trail,0,276,1089,225,9500,172,.145)
}
function roof(x,w,y,h,shallow=false,teal=false){
 const d=P('M'+(x-15)+' '+(y+h)+'Q'+x+' '+(y+h-5)+' '+(x+11)+' '+(y+h-20)+'L'+(x+31)+' '+y+'Q'+(x+w*.5)+' '+(y+6)+' '+(x+w-33)+' '+(y-1)+'L'+(x+w-10)+' '+(y+h-16)+'Q'+(x+w+1)+' '+(y+h-5)+' '+(x+w+17)+' '+(y+h)+'Q'+(x+w*.56)+' '+(y+h+14)+' '+(x-15)+' '+(y+h)+'Z');
 c.save();sh(8,2,7,'#342a38ab');
 pt(d,teal?ln(x,y,x+w,y+h,'#394b4f','#4a5c5b','#203c4a'):ln(x,y,x+w,y+h,'#533d43','#614b4f','#45363d','#553c3d'),'#a68669',2);c.restore();
 c.save();c.clip(d);
 for(let i=0;i<6;i++){const j=i/5,u=y+j*h;pt('M'+x+' '+u+'Q'+(x+w*.5)+' '+(u+8)+' '+(x+w)+' '+u,null,i%2?'#ab87687b':'#262c3c81',1.2);
 for(let z=12;z<w;z+=19.5)pt('M'+(x+z+(i%2?6:0))+' '+u+'l-3 '+(h/5),null,'#25293681',1)
 }
 c.restore();
 pt('M'+(x-12)+' '+(y+h)+'Q'+(x+w*.54)+' '+(y+h+15)+' '+(x+w+12)+' '+(y+h),null,'#d0a37b',2.2)
}
function storeHouse(x,y,s,flip,style=0){
 at(x,y,0,()=>{
  const wall=P('M-94 0V-146H94V1Z');
  c.save();sh(8,3,5,'#292333aa');pt(wall,ln(-90,-136,91,-2,'#aa8c67','#8d735e','#6e564f'),'#b98f66',2.1);c.restore();
  for(let i=0;i<9;i++)pt('M-91 '+(-135+i*14)+'H91',null,i%2?'#d0a27459':'#4d3e4296',1.3);
  fiber(wall,-92,-147,184,149,1410,93+style,.16);
  if(style!==1){
    box(-80,-128,67,111,3,ln(-82,-128,-21,-18,'#f6c987','#da9366','#966750'),'#594d49',3.2);
    box(9,-127,69,111,3,ln(15,-121,62,-20,'#ffe1a0','#ca8a5c','#996650'),'#61534a',3.2);
    for(let j=0;j<2;j++) at(j===0?-47:44,-72,0,()=>{
      pt('M-34 19H34M-34 -5H34M-34 -27H34M0 -56V55M-18 -55V56M19 -56V56',null,'#64584c',2.4);
      if(j===0)pt('M-33 -52H33L-3 33H-33Z','#ffe7ad40');
    });
  }else{
   box(-82,-124,164,100,3,ln(-68,-107,82,-36,'#bd8762','#ecb77e','#7f6050'),'#ac9a70',1.8);
   pt('M-82 -43H82L90 -28H-90Z','#503f41','#af8c6c',2.2);
   for(let i=0;i<5;i++){const x=-63+i*30;ob(x,-49,9,3,'#746853');pt('M'+(x-8)+' -50q-5 -9 -2 -15q10 -6 20 0q2 8 -3 15z',i%2?'#8e574b':'#aa765d','#f1be8c',.8)}
  }
  pt('M-91 -135V-6M86 -136V-6M-93 -12H89',null,'#d4ad80',2);
  roof(-101,205,-178,30,false,style===2);
  box(-29,-154,58,12,2,'#674b47','#c09268',1.3);
  if(flip>0){const t=['TEA', 'FRUIT','MARKET'][style];words(t,0,-148,6,'#f4d4a4','600',2)}
  pt('M-102 0H101L105 10H-106Z',ln(-104,2,101,9,'#8f7763','#bc9a68','#625958'),'#a78867',1.4)
 },s*flip,s)
}

function backgroundSky(){
 const sky=P('M0 0H1710V474H0Z');
 pt(sky,ln(0,0,1200,440,'#2b3448','#4e4852','#714c53','#254451','#2f5660'));
 ob(322,275,541,314,ro(322,239,521,'#d18d684f','#c2796347','#9f695900'));
 ob(1434,159,400,251,ro(1404,111,356,'#d6b58451','#c2a78632','#8f8d7800'));
 fiber(sky,0,0,1710,474,29250,776,.15);
 dot(1388,95,49,ln(1342,57,1418,133,'#fff1c5','#e7d1a0','#d7b589'),'#ffe6bda6',1.45);
 ob(1388,95,94,77,ro(1388,95,94,'#ffeac600','#ffe6ae14','#ffe6ae00'));
 const rand=seed(202);
 for(let i=0;i<155;i++){const x=41+rand()*1620,y=14+rand()*212;
  if((x-1388)**2+(y-95)**2>56**2)dot(x,y,.35+rand()*1.16,i%2?'#fce2ae75':'#f5cfa95a')
 }
 for(const [d,colored,out] of [
  ['M0 268Q98 178 152 199Q214 204 261 259Q314 214 342 207Q373 211 400 222Q449 175 484 197Q570 213 630 267Q711 230 745 240Q835 184 902 193Q980 184 1035 237Q1110 262 1164 214Q1208 171 1250 193Q1334 223 1384 221Q1454 216 1524 183Q1597 190 1712 276V474H0Z','#776475','#c1978d'],
  ['M0 306Q104 253 161 252Q263 227 318 267Q388 291 438 254Q514 224 588 265Q653 299 749 266Q860 223 922 250Q1010 290 1098 263Q1184 233 1234 254Q1323 281 1411 232Q1506 216 1711 266V474H0Z','#556778','#899298'],
  ['M0 346Q80 310 220 306Q313 292 409 329Q487 331 587 299Q673 290 775 321Q843 326 964 311Q1031 302 1110 318Q1228 308 1308 297Q1479 272 1710 333V474H0Z','#405865','#7e9093']
 ]){c.save();sh(7,2,7,'#282d3d6c');pt(d,colored,out,1.25);c.restore()}
 pt('M1192 156Q1305 145 1447 153M1299 111Q1389 100 1508 111M74 148Q153 140 257 149M813 168Q904 161 1039 171',null,'#f3cfa07a',2.2)
}
function tallPavilion(x,y,k){
 at(x,y,0,()=>{
  const upright=P('M-48 5V-137H48V5Z');
  pt(upright,ln(-48,-118,43,2,'#6e665a','#a27e61','#615257'),'#b78d6e',1.46);
  roof(-47,95,-184,20,false,true);roof(-52,106,-151,21,false,true);
  pt('M-47 -128H47M-48 -94H48M-48 -55H48M-43 -122V0M43 -122V0',null,'#c89d71a2',1.2);
  for(let j=0;j<3;j++){
    let yy=-119+j*35;
    for(let n=-1;n<=1;n++)box(n*24-6,yy,12,17,2,LanternGlass(), '#987b60',.75)
  }
  function LanternGlass(){return ln(-5,-133,4,-80,'#e5a966','#c98354','#b18155')}
  pt('M0 -181V-210M-6 -192H6m-4 -7h4',null,'#c9aa7d',1.35)
 },k)
}
function weaveRiver(){
 const water=P('M746 360Q843 325 974 321Q1058 312 1242 333Q1456 296 1710 337V476H738Z');
 pt(water,ln(804,322,1548,471,'#466373','#365666','#5e6b72','#344e5d'),'#9a9c8e',1.3);
 c.save();c.clip(water);
 const rng=seed(9345);
 for(let i=0;i<255;i++){
  const y=320+rng()*164,x=752+rng()*963,w=4+rng()*100;
  const warmth=abs(x-1447)<185||abs(x-1100)<97;
  pt('M'+x+' '+y+'q'+w*.6+' '+(rng()*3-1.5)+' '+w+' 0',null,warmth&&i%3?'#e0b7885b':'#b0bab172',rng()*.9+.55)
 }
 for(const [x,y,h] of [[1048,417,43],[1275,417,43],[1463,390,72],[1539,420,31],[1606,421,47]])at(x,y,0,()=>{
   c.scale(1,.32);ob(0,0,h*1.7,h*1.45,ro(0,0,h*1.64,'#f9b97595','#dc9e6663','#f4b47b00'));
 });
 c.restore();
}
function landing(){
 const left=P('M917 390L966 364L1004 356L1025 372V408H916Z');
 const right=P('M1501 362L1532 364L1586 400V415H1501Z');
 for(const p of [left,right])pt(p,ln(922,358,1544,412,'#a19478','#697a76','#8e816e'),'#ac9a7a',1.4);
 for(let j=0;j<5;j++){
  const yy=366+j*6.4,x=966-j*9;
  pt('M'+x+' '+yy+'h'+(1023-x),null,j%2?'#65766f':'#c8aa7b',1.55);
  pt('M1506 '+(370+j*7)+'h'+(35+j*9),null,j%2?'#655f5c':'#c1a17a',1.42)
 }
}
function stoneBridge(){
 const shape=P('M991 367Q1073 339 1137 294Q1221 239 1284 248Q1376 261 1437 324Q1475 350 1528 365L1540 407H989Z M1155 407Q1201 324 1284 324Q1378 322 1424 406Z');
 // Draw the edge once, then cut the large arch through the river layer.
 c.save();sh(9,1,7,'#2837468c');
 c.fillStyle=ln(1025,282,1479,416,'#788681','#536269','#7f7c74','#354e59');
 c.fill(shape,'evenodd');c.restore();c.strokeStyle='#b19d7b';c.lineWidth=2;c.stroke(shape);
 c.save();c.clip(shape,'evenodd');
 for(let y=255;y<420;y+=12)pt('M998 '+y+'Q1251 '+(y-19)+' 1531 '+y,null,'#ad9c8068',1.3);
 for(let i=0;i<21;i++){
  const x=995+i*26;pt('M'+x+' 281v132',null,(i%2?'#24364438':'#88978e42'),1.15)
 }
 c.restore();
 pt('M995 362Q1068 334 1133 285Q1220 228 1280 239Q1380 252 1441 317Q1481 349 1533 360',null,'#e4bf8b',3.2);
 pt('M996 351Q1080 315 1125 280Q1211 218 1282 229Q1377 241 1446 307Q1488 336 1534 348',null,'#553d3f',4.3);
 pt('M999 349Q1080 313 1125 278Q1211 216 1282 227Q1377 239 1446 305Q1488 334 1534 346',null,'#c6a174',1.3);
 const posts=[[1018,342],[1061,323],[1104,295],[1144,267],[1185,244],[1230,228],[1277,225],[1320,235],[1362,251],[1402,273],[1442,302],[1485,328],[1521,341]];
 for(const [x,y] of posts){
  pt('M'+x+' '+(y-3)+'v16',null,'#544342',3.2);dot(x,y-4,2.55,'#d1ae82','#6e584a',.8)
 }
 const arc=P('M1155 407Q1201 324 1284 324Q1378 322 1424 406');
 pt(arc,null,'#445662',6);pt(arc,null,'#dbac7b',1.5);
 littlePerson(1152,275,.49,'#433a47','#c19b74',-.14);
 littlePerson(1170,264,.49,'#723f46','#e0a976',-.1);
 littlePerson(1280,235,.52,'#473947','#ddab77',.1);
 littlePerson(1417,304,.53,'#3b4453','#dcae83',.05);
}
function sampan(x,y,k){
 at(x,y,-.035,()=>{
  ob(1,3,66,6.5,'#26364488','#9a9a86a3',.7);
  pt('M-60 -10H66Q47 15 -35 8Z',ln(-64,-8,52,9,'#614e47','#6c6a58','#2e4a54'),'#b79567',1.35);
  pt('M-29 -10Q-20 -49 4 -48Q28 -46 31 -10Z',ln(-20,-35,24,-12,'#977d60','#c59865','#876951'),'#d1ad76',1.6);
  pt('M-28 -12H29M-18 -30Q-10 -44 3 -46M18 -38Q13 -43 4 -46',null,'#5c5a4b',1.5);
  shapeOar();function shapeOar(){pt('M-42 -14l-31 18M-71 4l-14 2',null,'#a68161',2.5)}
  lantern(27,-23,.22,.19,2)
 },k)
}
function colophon(){
 at(1611,214,-.016,()=>{
  const p=P('M-47 -70Q-25 -74 47 -69V77Q10 80 -46 75Z');
  c.save();sh(8,2,4,'#29353a9c');pt(p,ln(-45,-71,45,77,'#f7e8bd','#f0d7a2','#e4c998'),'#c3a573',2);c.restore();
  fiber(p,-47,-73,96,152,2300,868,.18);
  box(-39,-64,78,134,4,null,'#ab8a55',.99);
  for(const [t,y] of [['灯',-45],['火',-23],['长',0],['明',22]])words(t,9,y,19,'#51483b','600',0,'"Songti SC","SimSun"');
  pt('M-18 -43V46',null,'#bb9661',.9);
  box(-28,35,23,25,2,'#a35843','#b06b51',.8);
  words('贺',-16.3,47,14,'#fae4b1','600',0,'"Songti SC","SimSun"');
  pt('M-34 -52l5 2h4m-8 9h7m-5 10h5m-8 10h8m-4 11h4m-9 10h9',null,'#a88e63',.83)
 });
}
function panorama(){
 backgroundSky();
 tallPavilion(478,302,.52);tallPavilion(801,338,.56);tallPavilion(1172,341,.66);tallPavilion(1491,353,.54);
 weaveRiver();brickPath();
 const far=[[414,318,.42,1,2],[467,329,.48,-1,1],[319,334,.68,1,2],[546,342,.67,-1,0],[262,351,.87,1,1],[642,368,.90,-1,1],[89,383,1.22,1,0],[758,397,1.11,-1,2],[864,386,.55,1,1],[944,372,.60,-1,2]];
 for(const args of far)storeHouse(...args);
 for(const a of [[171,395,.89,'#443c48','#dd9e72',-.16],[220,413,1.07,'#91594d','#daab77',.06],[379,396,.81,'#304e57','#bd936e',.1],[401,408,.87,'#55434b','#d1a979',.08],[483,370,.69,'#364851','#bd9872',.13],[597,425,1.09,'#514252','#d5ab76',-.16],[564,416,.83,'#8b5547','#cba16e',.05],[743,430,1.22,'#354b52','#c69d6f',.07],[884,409,.72,'#6f4e4e','#cb966c',-.12]])littlePerson(...a);
 landing();stoneBridge();sampan(1443,438,.88);sampan(1009,462,.68);
 for(const [x,y,k,flip,j] of [[1522,403,.63,-1,1],[1674,433,.8,1,2]])storeHouse(x,y,k,flip,j);
 const cords=['M5 33Q263 129 587 40Q692 11 857 66','M30 103Q239 226 548 116Q724 68 935 122','M972 45Q1155 111 1327 41','M1455 34Q1591 79 1709 32'];
 for(const d of cords){pt(d,null,'#342d3f',3);pt(d,null,'#bb947392',1)}
 const hanging=[[95,83,1.18,-.07,0],[224,105,.86,.08,1],[375,112,1.0,.06,0],[536,85,.97,-.10,1],[720,79,.94,.10,2],[147,184,.72,-.16,2],[304,190,.76,.11,0],[473,175,.69,-.07,2],[615,146,.86,.1,0],[842,161,.68,-.10,1],[1053,102,.65,-.08,1],[1241,95,.76,.10,2],[1549,93,.82,-.09,0],[1679,75,.75,.04,1],[1107,244,.53,.06,2],[1478,274,.65,-.04,0]];
 for(const a of hanging)lantern(...a);
 colophon();
}

function suspension(){
 const outer=P('M97 54H904L927 79V544L903 564H100L75 545V77Z');
 c.save();sh(24,0,15,'#51342866');
 pt(outer,ln(78,61,836,549,'#a9875d','#b0966e','#856649'),'#8f6d49',2.6);c.restore();
 fiber(outer,74,51,855,516,13600,954,.15);
 c.save();sh(5,1,4,'#52383085');
 box(86,63,828,495,10,ln(92,68,910,550,'#dfbd83','#bc905a','#ddbc86'),'#9a6e48',2);
 c.restore();
 pt('M100 69H901M100 555H901',null,'#edcc91',2.1)
}
function spiral(x,y,d,a,s){
 at(x,y,a,()=>{
  const cc=gold(-d,-d,d,d);
  c.save();sh(5,0,5,'#4f3a2e93');ob(0,0,d,d*.63,ln(-d,-d,d,d,'#563431','#784e43','#9a644b'),'#573f35',2);c.restore();
  ob(0,0,d-2.5,(d-2.5)*.63,null,cc,1.4);
  ob(0,0,(d-4.5), (d-4.5)*.63,null,'#bb935f',1.05);
  pt('M-8 -2Q-10 6 -2 6Q5 6 6 0Q6 -6 0 -7Q-7 -7 -6 -1Q-4 3 1 1Q3 0 1 -3',null,cc,1.2);
  for(let j=0;j<4;j++){let p=j*TAU/4;dot((d-6)*cos(p),(d-6)*.6*sin(p),1.1,'#ecd29e')}
 },s,1)
}
function roller(x,p,side){
 const wood=ln(x-22,119,x+22,140,'#432d30','#6e4940','#8d5b49','#5d3e38','#392a31');
 const core=P('M'+(x-19)+' 70Q'+x+' 61 '+(x+20)+' 70L'+(x+20)+' 547Q'+x+' 555 '+(x-19)+' 547Z');
 c.save();sh(9,side*2,7,'#402723b2');pt(core,wood,'#523a34',1.9);c.restore();
 const rr=seed(side>0?91:32);
 for(let i=0;i<9;i++){
  const u=x-17+i*4.2,yy=77+rr()*6;
  pt('M'+u+' '+yy+'q'+(rr()*7-3)+' 218 '+(rr()*6-3)+' 461',null,i%3?'#ba816363':'#472c3273',.87);
 }
 const foil=gold(x-19,66,x+18,90);
 for(const yy of [74,85,529,541]){box(x-20,yy,41,4.5,2,foil,'#864f3b',.9);pt('M'+(x-16)+' '+(yy+1.2)+'h32',null,'#eed0a479',.6)}
 for(const y of [58,556]){
  const cap=P('M'+(x-13)+' '+(y-12)+'H'+(x+14)+'L'+(x+24)+' '+(y-2)+'V'+(y+10)+'H'+(x-24)+'V'+(y-2)+'Z');
  pt(cap,ln(x-24,y-12,x+21,y+10,'#6d473e','#ad704e','#744c41','#3c2c30'),'#604033',1.7);
  spiral(x,y-10,23,p*TAU*side,1.04);
  pt('M'+(x-22)+' '+(y+8)+'h44',null,foil,2)
 }
}
let picture,frame;
function prepare(){picture=tile(0,0,ART,SH,1.43,panorama);frame=tile(0,0,W,H,1.63,suspension)}
let view={w:0,h:0,r:1,s:1,x:0,y:0};
function draw(p){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,alley.width,alley.height);
 const {r,s,x,y}=view;
 if(!view.w||!view.h)return;
 c.setTransform(r*s,0,0,r*s,r*x,r*y);c.lineJoin='round';c.lineCap='round';
 frame();
 c.save();c.beginPath();c.rect(SX,SY,SW,SH);c.clip();
 c.translate(SX-(ART-SW)*p,SY);picture();c.restore();
 // Tangency and lighting on the paper never travel with the drawing.
 pt('M91 73H909V547H91Z',ln(91,0,909,0,[0,'#4933285f'],[.062,'#4d362500'],[.945,'#4d362500'],[1,'#2b232165']));
 pt('M93 73H908V82H93Z',ln(0,73,0,83,'#d0ad77','#b593679e','#b5956200'));
 pt('M93 537H908V547H93Z',ln(0,536,0,547,'#b0885600','#d0ac78bd','#e3c593'));
 pt('M100 74H901M100 545H901',null,'#edcc90a3',1.27);
 roller(80,p,1);roller(920,1-p,-1);
}
let progress=0,auto=null,pointer=null,arrived=false,visible=true,raf=0,content={};
const label=unroll.querySelector('span'),ch=$('vignettes').querySelectorAll('span:not(.divider)'),
 smooth=a=>a*a*(3-2*a);
function wording(){
 const n=String(content.name??'').trim(),f=String(content.from??'').trim();
 $('to').textContent=n?n+'，生日快乐':'生日快乐';
 $('signature').textContent=f?'— '+f:'';
 $('note').textContent=arrived?(String(content.blessing??'').trim()||'愿人间烟火照着你，岁岁都有好光景。'):'向左轻拖长卷，穿过灯市，到桥畔读祝福。';
 label.textContent=auto?(auto.to===1?'游到桥畔':'返回灯市'):arrived?'再逛一次':'去桥畔';
 unroll.setAttribute('aria-disabled',auto?'true':'false')
}
function status(){
 const full=progress>=.999&&(!auto||auto.to===1);
 if(full!==arrived){arrived=full;wording()}
 const s=arrived?'arrived':pointer?'dragging':auto?'scrolling':progress?'partial':'ready';
 const m=auto||pointer?.moved?'moving':'still';
 const v=String(round(progress*100)),vignette=progress<.5?'market':'bridge';
 if(stage.dataset.state!==s)stage.dataset.state=s;
 if(stage.dataset.motion!==m)stage.dataset.motion=m;
 if(stage.dataset.progress!==v){
  stage.dataset.progress=v;ribbon.setAttribute('aria-valuenow',v);
  ribbon.setAttribute('aria-valuetext',v==='0'?'灯市，卷首':v==='100'?'桥畔，卷尾':'长卷 '+v+'%')
 }
 if(stage.dataset.vignette!==vignette){
  stage.dataset.vignette=vignette;ch[0].classList.toggle('active',vignette==='market');ch[1].classList.toggle('active',vignette==='bridge')
 }
}
function request(){if(visible&&!document.hidden&&!raf&&view.w&&view.h)raf=requestAnimationFrame(tick)}
function pause(){if(raf)cancelAnimationFrame(raf);raf=0}
function tick(t){
 raf=0;if(!visible||document.hidden)return;
 if(auto){
  const a=auto,f=clamp((t-a.start)/a.duration);
  progress=mix(a.from,a.to,smooth(f));
  if(f===1){progress=a.to;auto=null;wording()}else request()
 }
 status();draw(progress);
}
function go(to){
 if(auto||pointer)return;
 if(reduced.matches){progress=to;status();wording();request();return}
 auto={from:progress,to,start:performance.now(),duration:max(530,1790*abs(to-progress))};
 wording();status();request()
}
unroll.onclick=()=>go(arrived?0:1);
ribbon.addEventListener('pointerdown',e=>{
 if(pointer||e.button!==0)return;
 auto=null;wording();ribbon.setPointerCapture(e.pointerId);
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,from:progress,moved:false};
 ribbon.classList.add('active');status();request()
});
ribbon.addEventListener('pointermove',e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const dx=pointer.x-e.clientX,dy=e.clientY-pointer.y;
 if(!pointer.moved&&abs(dx)<3)return;
 if(!pointer.moved&&abs(dy)>abs(dx)*1.8)return;
 pointer.moved=true;
 progress=clamp(pointer.from+dx/max(78,view.s*SW*.73));
 status();request()
});
function release(e){
 if(e.pointerId!==pointer?.id)return;
 pointer=null;ribbon.classList.remove('active');status();request()
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])ribbon.addEventListener(event,release);
ribbon.addEventListener('keydown',e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)go(arrived?0:1);return}
 if(e.key==='Escape'&&auto){e.preventDefault();auto=null;wording();status();request();return}
 const p={ArrowLeft:-.10,ArrowRight:.10,ArrowUp:.10,ArrowDown:-.10,PageDown:-.25,PageUp:.25,Home:-1,End:1}[e.key];
 if(typeof p!=='number')return;
 e.preventDefault();auto=null;progress=clamp(round((progress+p)*1000)/1000);wording();status();request()
});
function resize(){
 const w=alley.clientWidth,h=alley.clientHeight;
 if(!w||!h){view.w=0;pause();return}
 const r=min(2.6,max(1.6,devicePixelRatio||1),1900/max(w,h)),s=min(w/W,h/H);
 view={w,h,r,s,x:(w-W*s)*.5,y:(h-H*s)*.5};
 const rw=round(w*r),rh=round(h*r);
 if(alley.width!==rw||alley.height!==rh){alley.width=rw;alley.height=rh}
 ribbon.style.left=(view.x+SX*s)+'px';ribbon.style.top=(view.y+SY*s)+'px';
 ribbon.style.width=(SW*s)+'px';ribbon.style.height=(SH*s)+'px';request()
}
new ResizeObserver(resize).observe(alley);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)request();else pause()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else request()});
addEventListener('pagehide',pause);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{if(reduced.matches&&auto){progress=auto.to;auto=null;status();wording();request()}});
function apply(data){content=data??{};wording();request()}
prepare();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();window.CardHost.start(apply);
