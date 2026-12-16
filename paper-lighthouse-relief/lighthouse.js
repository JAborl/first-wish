// LP7350 independently drawn paper sculpture and correlated book-spine fold.
const $=i=>document.getElementById(i),stage=$('stage'),coast=$('coast'),inspect=$('inspect');
const buffer=document.createElement('canvas'),ctx=buffer.getContext('2d'),front=coast.getContext('2d',{desynchronized:false}),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const W=1000,H=704,HW=421,DEP=294,{PI,cos,sin,hypot,min,max,abs,round}=Math,TAU=PI*2;
const P=d=>new Path2D(d),clamp=(a,l=0,h=1)=>min(h,max(l,a)),mix=(a,b,t)=>a+(b-a)*t;
let c=ctx;
function path(d,f,s,w=1){const p=typeof d==='string'?P(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}return p}
function ob(x,y,rx,ry,f,s,w=1,a=0){const d=new Path2D();d.ellipse(x,y,rx,ry,a,0,TAU);return path(d,f,s,w)}
const dot=(x,y,r,f,s,w)=>ob(x,y,r,r,f,s,w);
function grd(g,a){a.forEach((n,i)=>Array.isArray(n)?g.addColorStop(...n):g.addColorStop(i/(a.length-1),n));return g}
const ln=(x,y,a,b,...v)=>grd(c.createLinearGradient(x,y,a,b),v);
const rg=(x,y,r,...v)=>grd(c.createRadialGradient(x,y,0,x,y,r),v);
const silver=(x,y,a,b)=>ln(x,y,a,b,'#677979','#c1c9c5','#eef0e2','#a2b3b2','#d1d9d2','#7e8e8d');
function sh(b=0,x=0,y=0,k='#34514d77'){const n=c.getTransform(),r=hypot(n.a,n.b)||1;c.shadowBlur=b*r;c.shadowOffsetX=x*r;c.shadowOffsetY=y*r;c.shadowColor=b||x||y?k:'transparent'}
function at(x,y,a,fn,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);fn();c.restore()}
function tex(x,y,w,h,s,fn){
 const el=document.createElement('canvas');el.width=Math.ceil(w*s);el.height=Math.ceil(h*s);
 const o=c;c=el.getContext('2d');c.setTransform(s,0,0,s,-x*s,-y*s);c.lineCap='round';c.lineJoin='round';
 fn();c=o;return {el,x,y,w,h}
}
function seed(q){return()=>((q=Math.imul(1664525,q)+1013904223>>>0)/4294967296)}
function fibers(p,x,y,w,h,num,j,light=.16,colRgb='35,77,78'){
 const r=seed(j);c.save();c.clip(p);
 for(let i=0;i<num;i++){c.fillStyle=r()>.50?'rgba(255,245,209,'+light+')':'rgba('+colRgb+','+(light*1.02)+')';c.fillRect(x+r()*w,y+r()*h,r()*2.34+.55,r()*1.1+.4)}
 c.restore()
}
function stone(x,y,r,k=0){
 at(x,y,k*.31,()=>path('M-12 2Q-12 -5 -4 -10Q2 -12 7 -8Q13 -6 14 2Q3 7 -9 5Z',ln(-11,-6,12,4,'#bcc29d','#95a781','#758e76'),'#c0c5a0',1.1),r/13,r/16)
}
function boat(x,y,s,a){
 at(x,y,a,()=>{
  const d=P('M-48 0Q-37 -13 -2 -12Q32 -13 47 -1Q30 13 -4 11Q-35 11 -48 0Z');
  c.save();sh(4,0,4,'#286d6f73');
  path(d,ln(-48,-7,46,10,'#d2d0a2','#e0d8a5','#827f57'),'#bfd2b1',1.3);c.restore();
  path('M-42 0Q-24 -8 0 -9Q23 -9 39 -1Q20 8 0 8Q-29 7 -42 0Z',ln(-42,-6,38,6,'#557c69','#5f6f56','#38595a'),'#e4dab2',1.18);
  for(const z of [-17,12])path('M'+z+' -8v16',null,'#ded3a8',3.3);
  path('M-57 -1Q-40 -14 -9 -16M7 16Q36 13 56 1',null,'#eff9d99c',1.65);
 },s)
}
function fish(x,y,s,a){
 at(x,y,a,()=>{
  path('M-13 0Q-1 -6 10 -1L17 -6L15 -1L18 4L10 2Q-3 7 -13 0Z','#285e62','#70a099',.75);
  path('M-3 -2L5 -4M-5 0H7',null,'#bfceb18c',.74)
 },s)
}
function waterPrint(){
 const paper=P('M-421 -294H421V294H-421Z');
 path(paper,ln(-420,-276,376,280,'#4d9aa7','#68b6bc','#abd5d6','#91c4cb','#63abb8','#559ca8'));
 const washes=[
 [-40,35,355,258,'#cce1da81'],[160,142,265,191,'#cde4e193'],[-239,135,239,199,'#daf0dd66'],
 [-255,-154,238,177,'#4381a874'],[304,-235,216,163,'#368d9e7d'],[39,-208,219,131,'#245e795b'],
 [305,253,165,132,'#2e859c62'],[-310,270,171,168,'#56b5bb50'],[98,249,194,122,'#d2e7dd59']
 ];
 for(const [x,y,rx,ry,color] of washes)at(x,y,0,()=>ob(0,0,rx,rx,rg(0,0,rx,color,color.slice(0,7)+'00')),1,ry/rx);
 const rnd=seed(87);
 for(let i=0;i<342;i++){
  const x=-417+rnd()*834,y=-291+rnd()*582,l=1.7+rnd()*20,angle=1.2*(rnd()-.5);
  at(x,y,angle,()=>path('M-'+l/2+' 0Q'+(-l*.09)+' 1 '+l/2+' 0',null,i%3?'#e8f3da42':'#367d8b3d',.45+rnd()*.95));
 }
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.83;path(paper,'#d9fffb');c.restore();
 // A narrow blue channel stays in front of the receding paper hills.
 path('M-410 -138Q-292 -184 -174 -162Q-71 -153 -11 -130Q108 -109 221 -116Q337 -104 398 -71L404 -56Q311 -86 218 -88Q79 -89 -16 -112Q-127 -133 -208 -130Q-306 -151 -410 -117Z',ln(-389,-139,395,-79,'#48899968','#26657a80','#72b1b46b'));
 const sand=P('M-216 58Q-207 26 -179 6Q-151 -13 -97 -22Q-45 -35 4 -32Q56 -27 87 -15Q125 -3 154 18Q180 22 211 39Q244 51 254 65Q267 80 245 98Q222 115 187 126Q151 132 124 135Q75 137 35 134Q-11 130 -45 120Q-93 124 -141 108Q-182 101 -203 84Q-215 72 -216 58Z');
 c.save();sh(15,1,1,'#d9e8bcca');
 path(sand,ln(-206,15,242,114,'#c5d5ae','#e4e0b0','#d5deaa','#bdd09d'),'#cadfc0a0',3.2);c.restore();
 const turf=P('M-197 58Q-192 38 -164 17Q-141 2 -92 -10Q-48 -19 -8 -17Q37 -22 70 -4Q113 6 145 28Q178 34 204 51Q228 61 229 77Q224 90 209 97Q187 110 170 113Q144 112 112 114Q63 123 22 112Q-50 116 -108 105Q-144 102 -169 85Q-190 76 -197 58Z');
 path(turf,ln(-194,3,221,100,'#476c35','#6b9241','#79a84e','#91aa52','#7ea147'));
 const turfFog=[
 [-125,34,75,50,'#3f64358c'],[46,58,118,76,'#a3b44d70'],[156,66,66,54,'#bdc35688'],[-48,84,71,46,'#566e3f76'],[6,28,79,43,'#7ca749a7']
 ];
 c.save();c.clip(turf);
 for(const [x,y,rx,ry,color] of turfFog)at(x,y,.21,()=>ob(0,0,rx,rx,rg(0,0,rx,color,color.slice(0,7)+'00')),1,ry/rx);c.restore();
 for(const [x,y,r,k] of [[129,44,12,1],[113,54,8,2],[144,72,10,1],[-187,46,11,1],[-123,97,10,3],[-71,104,9,2],[205,86,7,3],[184,88,9,2],[77,108,10,4],[201,55,5,4]])stone(x,y,r,k);
 boat(-285,67,1.00,.015);boat(-285,146,1.14,-.24);
 for(const a of [[171,170,.86,.16],[202,186,.85,.11],[199,213,.69,.0],[317,185,1.56,-.16]])fish(...a);
 fibers(paper,-421,-294,842,588,33700,193,.185);fibers(sand,-217,-36,466,166,7500,126,.26,'104,116,69');fibers(turf,-200,-21,433,141,6300,915,.25,'55,76,36');
}
function coverInk(){
 const img=document.createElement('canvas');img.width=521;img.height=732;
 const t=img.getContext('2d',{willReadFrequently:true}),A=t.createImageData(img.width,img.height),r=seed(423);
 const hash=(x,y,p)=>{let h=Math.imul(x+89111,17713)^Math.imul(y+34381,19937)^Math.imul(p+989,11551);h=Math.imul(h^(h>>>15),2246822519);return (h^(h>>>13))>>>0};
 const v=(x,y,p)=>{
  const u=Math.floor(x),w=Math.floor(y),fx=x-u,fy=y-w,ex=fx*fx*(3-2*fx),ey=fy*fy*(3-2*fy);
  return mix(mix(hash(u,w,p),hash(u+1,w,p),ex),mix(hash(u,w+1,p),hash(u+1,w+1,p),ex),ey)/4294967295
 };
 for(let y=0;y<img.height;y++)for(let x=0;x<img.width;x++){
  const X=x/img.width,Y=y/img.height,B=.38*v(X*4,Y*6.2,13)+.29*v(X*10.7,Y*17,81)+.19*v(X*39,Y*57,39)+.14*v(X*91,Y*114,6);
  const dust=(r()-.54)*(r()>.63?29:17),speck=v(X*125,Y*151,21)<.36?-8:0,d=100*(B-.51)+dust+speck;
  const edge=(.45-X)*7+(Y>.71?-(Y-.71)*38:0),j=4*(img.width*y+x);
  A.data[j]=clamp(65+.88*d+edge,0,255);A.data[j+1]=clamp(139+1.06*d+edge,0,255);A.data[j+2]=clamp(163+1.07*d+edge,0,255);A.data[j+3]=255
 }
 t.putImageData(A,0,0);c.drawImage(img,0,-294,421,588);
}
function oakWheel(x,y,r,a){
 at(x,y,a,()=>{
  const gold=ln(-27,-22,29,26,'#9b623b','#eac185','#cf985e','#f6d19a','#9b603a');
  const wm=ln(-86,-80,86,85,'#924e37','#d79364','#854c39','#c67c4e','#e0a06a','#85513c');
  const band=ln(-82,-80,81,83,'#6c4338','#c98056','#d39166','#9a563d','#dda477','#7f503d');
  const space=[[108,-.01],[106,.035],[105,-.02],[103,.024],[104,.008],[112,-.02],[110,.04],[108,.035]];
  for(let i=0;i<8;i++)at(0,0,i*TAU/8+space[i][1],()=>{
   const h=space[i][0],p=P('M-5 -24L-5.7 -87Q-5.5 -92 -8 -99Q-7 -'+(h-2)+' -2 -'+h+'Q3 -'+h+' 7 -'+(h-5)+'Q8 -'+(h-2)+' 5 -96L5.2 -24Z');
   c.save();sh(3,1,3,'#22465385');path(p,ln(-8,-88,8,-81,'#724938','#b87353','#dda27b','#7b513b'),'#754735',1.75);c.restore();
   path('M-2 -29L-2 -82Q-3 -96 0 -'+(h-3),null,'#f3c899b5',1.35);
   for(const yy of [-53,-81]){
    path('M-5.3 '+(yy-2)+'H5.3V'+(yy+2)+'H-5.3Z',gold,'#7b5040',.8);
    path('M-4 '+yy+'H4',null,'#f6c995',.6)
   }
  });
  const rims=[[87,68,wm,'#6d4135',2.2],[84,76,band,'#c58b64',1.22],[74,68,ln(-73,-64,76,63,'#dda779','#93523b','#c67b51','#e5ab7e'),'#9b654a',1.26]];
  for(const [R,r,f,e,w] of rims){
   const p=new Path2D();p.arc(0,0,R,0,TAU);p.moveTo(r,0);p.arc(0,0,r,0,TAU,true);
   c.save();if(R===87)sh(6,2,5,'#264655a3');path(p,f,e,w);c.restore();
   if(R===87)fibers(p,-88,-88,176,176,5500,659,.27,'79,40,35')
  }
  for(let i=0;i<10;i++){
   const p=new Path2D();p.arc(0,0,72+(i%6)*2.3,.29+i*.47,.29+i*.47+.53);
   path(p,null,i%2?'#ebba8c8f':'#804b3c88',1);
  }
  const hub=P('M-26 7Q-29 -11 -15 -22Q3 -29 17 -19Q26 -7 26 9Q19 24 2 25Q-17 24 -26 7Z');
  path(hub,gold,'#9a6646',1.75);path(hub,null,'#f2c59182',.9);
  for(let i=0;i<8;i++){
   const s=i*TAU/8+.13;
   dot(cos(s)*18.2,sin(s)*18.2,3.18,ln(-15,-20,24,17,'#725346','#b18c5d','#f5c998'),'#976b4d',.88);
   dot(cos(s)*18.2-.61,sin(s)*18.2-.82,.8,'#fff0b8')
  }
  dot(0,0,8.6,rg(-3,-4,15,'#b69c70','#77614d','#6d5046'),'#b99770',1.2);
 },r/84)
}
function dollar(x,y,s,a){
 at(x,y,a,()=>{
  const d=P('M-5 -45Q4 -47 16 -43Q34 -42 40 -28Q47 -21 46 -6Q50 1 47 13Q46 26 37 32Q32 45 14 45Q3 50 -6 47Q-27 49 -38 37Q-46 31 -46 16Q-50 8 -48 1Q-53 -17 -42 -29Q-33 -45 -21 -44Q-15 -48 -5 -45Z');
  c.save();sh(4,1,4,'#17475793');path(d,ln(-32,-34,31,39,'#fff8dc','#fff4e4','#eadaca','#f4e7d6'),'#c5b396',1.6);c.restore();
  path('M-44 4Q-43 29 -26 37Q-8 52 12 43Q38 40 45 15',null,'#e0c8b680',2.2);
  for(let j=0;j<5;j++)at(0,0,j*TAU/5-.07,()=>{
    path('M0 2Q-4 -5 -5.7 -13Q-6.8 -24 -.4 -32Q5.4 -25 5.6 -13Q4 -4 0 2Z',ln(1,-31,2,2,'#f2e2d0','#fff5db','#efd9bd'),'#ddc4a8a3',.85);
    path('M-1 -33Q1 -39 1.5 -34L1 -30Q-.75 -29 -1 -33Z','#245557');
    path('M-.1 -27Q-2.5 -17 -.7 -8',null,'#fff0d4ab',.64)
  });
  for(let k=0;k<8;k++)dot(3*cos(k*TAU/8),3*sin(k*TAU/8),.5,'#d7c3a4');
  fibers(d,-49,-48,99,98,890,411,.17,'134,106,73');
 },s)
}
function scallop(x,y,r,a,pink=false){
 at(x,y,a,()=>{
  const p=P('M-8 3L-13 -2Q-26 0 -34 -13Q-45 -26 -30 -43Q-18 -49 -9 -45Q0 -49 8 -46Q17 -48 25 -45Q31 -40 31 -35Q41 -26 34 -14Q29 -1 14 0L10 3Z');
  const pal=pink?['#ae434f','#d66a6f','#e58a86','#c15359']:['#dd845e','#f4ac7e','#ffd5a6','#e8956e'];
  c.save();sh(4,1,3,'#224d5a75');path(p,ln(-31,-42,27,-8,...pal),'#eac6aa',1.7);c.restore();
  c.save();c.clip(p);
  for(let i=-8;i<=8;i++){
   path('M'+i*.55+' -1Q'+i*2.95+' -16 '+i*4.1+' -46',null,i%3?'#fff0cdb1':'#995b5b84',i%3?1.3:.95);
   for(let d=0;d<4;d++)dot(i*(2.04+d*.41),-15-d*5.6,.52,'#fce5c1b9')
  }
  path('M-34 -19Q-10 -32 14 -32Q26 -31 34 -26M-29 -14Q-10 -23 11 -24Q26 -23 31 -20',null,'#fbddb580',1);
  c.restore();fiberTaste();
  function fiberTaste(){fibers(p,-43,-48,86,53,750,197,.15,'111,65,55')}
 },r/38)
}
function crab(x,y,s,a){
 at(x,y,a,()=>{
  const red=ln(-78,-50,100,55,'#b3473a','#ed8362','#bd4b3b','#dc634b','#a4483d');
  const dr=ln(-67,-22,59,32,'#c65342','#bb352d','#b82f23','#d1543e','#9f423b');
  function joint(d,w){path(d,null,'#7e4140',w+2.1);path(d,null,red,w);path(d,null,'#f49370a3',1.7)}
  const arms=[
   'M-38 -19Q-74 -6 -84 -40Q-89 -49 -79 -58',
   'M-45 -8Q-78 -4 -92 -18Q-109 -31 -114 -41',
   'M-55 8Q-86 6 -100 22Q-108 31 -121 33',
   'M-51 17Q-81 18 -82 38Q-94 47 -98 57',
   'M-36 28Q-67 22 -73 38Q-74 49 -82 60',
   'M41 -16Q75 -11 88 -36Q93 -49 88 -57',
   'M51 -8Q85 -3 104 -21Q112 -26 116 -43',
   'M51 6Q81 9 98 1Q114 -9 123 -18',
   'M47 15Q79 19 95 32Q103 40 119 43',
   'M39 27Q67 27 88 46Q97 56 110 72'
  ];
  for(let i=0;i<arms.length;i++)joint(arms[i],i%5===0?6.4:6.8);
  const pawL=P('M-57 -16Q-76 -23 -70 -40Q-61 -58 -41 -58Q-36 -62 -25 -57L-20 -52Q-33 -49 -37 -45Q-28 -44 -26 -39Q-45 -36 -50 -30L-50 -20Z');
  const pawR=P('M59 -7Q79 -9 78 -30Q78 -51 59 -66Q48 -81 31 -87Q19 -91 9 -83Q21 -83 34 -75Q40 -72 44 -65L27 -72Q15 -75 6 -69Q15 -64 30 -53Q43 -47 49 -38Q55 -27 49 -19Q44 -9 59 -7Z');
  for(const [Pth,j] of [[pawL,0],[pawR,1]]){
   c.save();sh(3,1,4,'#203f4d93');
   path(Pth,j?ln(19,-80,73,-17,'#7a4741','#ec9c78','#f8bc94','#c75643','#e67255'):ln(-70,-54,-24,-22,'#a33e38','#d85444','#ee8765','#cb523f'),'#85443c',1.3);c.restore();
   fibers(Pth,-77,-87,151,83,1500,318+j,.165,'116,57,45')
  }
  path('M-66 -38Q-54 -48 -41 -52Q-29 -54 -24 -55M-58 -28Q-49 -35 -38 -39M18 -81Q34 -80 48 -69M12 -72Q31 -70 41 -58M48 -61Q65 -46 66 -33',null,'#fff0c3b9',1.5);
  const body=P('M-63 -23Q-54 -37 -35 -37Q-23 -37 -9 -31Q8 -40 26 -34Q55 -35 61 -16Q71 -5 61 14Q45 31 18 39Q3 41 -17 38Q-43 32 -56 17Q-67 4 -63 -23Z');
  c.save();sh(6,1,5,'#234958a7');path(body,dr,'#883a34',1.76);c.restore();
  path('M-58 -21Q-45 -28 -37 -24Q-20 -35 -6 -22M-48 1Q-51 -11 -43 -17M25 -20Q39 -28 49 -14M-16 34Q14 22 38 28',null,'#f48a68ae',1.8);
  path('M-51 4Q-44 19 -20 28Q5 36 27 25Q34 22 36 15Q12 20 -5 17Q-33 13 -51 4Z','#ef866942');
  const r=seed(950);c.save();c.clip(body);
  for(let i=0;i<62;i++){
   const X=-48+r()*99,Y=-23+r()*51;
   if(r()>.22)dot(X,Y,.8+r()*1.63,i%3?'#f8c991':'#fff2bf')
  }
  c.restore();fibers(body,-64,-40,128,82,1370,931,.20,'108,39,35');
  dot(-38,-29,3.6,'#473341','#f0ab81',1.1);dot(36,-28,3.7,'#493241','#efab7b',1.03)
 },s)
}
function anchor(x,y,s,a){
 at(x,y,a,()=>{
  const sea=[
   ['M4 54Q5 24 4 9Q5 -15 31 -52Q22 -23 24 -2Q19 37 9 55Z','#7a9b47','#477c41','#578f55'],
   ['M8 55Q20 32 33 2Q39 -22 58 -38Q50 -12 49 15Q43 44 15 56Z','#4d8360','#85ad59','#517d49'],
   ['M12 57Q26 48 44 20Q62 -17 80 -22Q72 -7 65 19Q51 49 14 57Z','#92aa50','#91bd65','#4f8653'],
   ['M-4 56Q-14 26 -7 1Q-1 -28 14 -44Q11 -16 9 6Q8 35 0 57Z','#486d55','#86ac52','#3f7e51']
  ];
  for(const [d,b,v,k] of sea){path(d,ln(0,-53,70,57,b,v,k),'#829d49',.78);fibers(P(d),-17,-52,102,113,1120,852,.14,'57,82,42')}
  const p=P('M-9 -71Q0 -75 8 -70L11 35Q12 53 15 58Q40 51 54 29Q62 16 63 5L53 11L69 -13L77 17L67 10Q67 36 50 56Q33 77 3 89Q-24 78 -44 59Q-66 40 -67 11L-78 18L-70 -13L-51 11L-62 5Q-62 18 -56 31Q-44 52 -14 57Q-12 49 -11 37Z');
  c.save();sh(6,2,5,'#244557a5');path(p,silver(-70,-48,78,69),'#536e74',2.85);c.restore();
  path('M-6 -65Q-4 9 -4 43Q-4 61 -8 72L3 84Q21 75 36 64Q59 46 64 20',null,'#f1eddf',3.15);
  path('M-62 11Q-60 36 -47 49Q-28 70 -3 79M55 34Q38 56 14 61',null,'#677e89',2.8);
  path('M-55 21Q-42 53 -15 62M10 58Q29 56 42 45M-3 -67v116',null,'#fff4dfbf',2.45);
  fibers(p,-78,-74,160,166,4970,711,.18,'42,79,89');
  ob(0,-80,16.8,17.5,null,'#3f5969',8.1);ob(0,-80,15.3,16.2,null,silver(-15,-91,15,-64),5.25);
  ob(0,-80,10.5,11.65,null,'#293e55',.99);ob(0,-80,17.75,18.25,null,'#dde3d5bd',.84);
  path('M-42 -52Q-27 -51 -11 -54L10 -54Q26 -53 43 -50L44 -42Q24 -41 10 -44H-10Q-26 -43 -44 -44Z',silver(-42,-54,38,-39),'#5e7c82',1.5);
  for(const h of [-43,43]){dot(h,-47,5.55,silver(h-5,-51,h+5,-43),'#687f83',1.18);dot(h-1.45,-48.85,1.1,'#f7ead4')}
 },s)
}
function coverPrint(){
 coverInk();
 oakWheel(139,-97,84,-.19);
 dollar(302,-55,.865,.15);scallop(307,-99,21,.36,true);
 anchor(289,139,1.085,.305);crab(201,53,.895,-.08);
 scallop(139,177,24,-.36,false);
}
let BOARD,COVER,SPECK=null;
function texture(){
 BOARD=tex(-HW,-DEP,HW*2,DEP*2,1.77,waterPrint);
 COVER=tex(0,-DEP,HW,DEP*2,1.78,coverPrint);
 const grain=tex(0,0,87,83,1,()=>{
  const r=seed(32);
  for(let i=0;i<2780;i++){
   c.fillStyle=i%2?'rgba(255,242,186,.18)':'rgba(51,51,44,.16)';
   c.fillRect(r()*87,r()*83,r()*1.25+.27,r()*.85+.23)
  }
 });
 SPECK=ctx.createPattern(grain.el,'repeat')
}
// Moving artwork uses world coordinates shared by two paper leaves. No CSS cross-fade.
let opened=0,leafAngle=PI/2,spineGap=11,foldPart='page',groundPage=0;
let camera={yaw:-1.51,tilt:.06,roll:-PI/2,scale:1,Y:H*.5,dx:0};
const STOCK=4.4;
function blade(q,s){const [x,y,z]=q,ct=cos(leafAngle),st=sin(leafAngle);return [x*ct-s*y*st+s*spineGap*.5,abs(x)*st+y*ct,z]}
function foldPoint(q,part=foldPart){
 const [x,y,z]=q;
 if(part==='world')return q;
 if(part==='page')return blade(q,groundPage|| (x<0?-1:1));
 // Set the tower in two joined envelopes. Its longitudinal creases widen as the book spreads,
 // preserving the stature of the thin folded sleeve and keeping both base feet on the paper.
 const angle=(1-opened)*PI*.5,co=cos(angle),si=sin(angle);
 let U=x,V=y,Z=z;
 if(part==='tower'){
   const d=z-tower.z,w=x-tower.x,p=clamp(opened/.86),seam=(1-p)**1.30*PI*.48;
   U=tower.x+w+d*sin(seam)*.14;
   Z=tower.z+d+w*sin(seam)*.83;
   const B=blade([U,0,Z],U<0?-1:1);
   const lift=min(1,y/421),spine=1-lift*sin(leafAngle);
   return [B[0],B[1]*spine+y,B[2]]
 } else if(part==='fence'){
  V=y*co;Z=z-y*si;
 } else if(part==='cliff'||part==='fall'){
  V=y*co;Z=z+y*si;
 } else if(part==='tab'){
  const a=(1-opened)*PI*.96,length=max(0,x-(HW-15));
  U=x+length*(cos(a)-1);V=y+length*sin(a);
 } else if(part==='island'){
  V=y*co;Z=z+y*si;
 }
 const B=blade([U,0,Z],U<0?-1:1);
 // In the V, seams rise above their corresponding leaf, not into the neighbouring cardstock.
 return [B[0],B[1]+V,B[2]]
}
function rawProject(q){
 const [x,y,z]=q,{yaw,tilt,roll,scale,Y,dx}=camera;
 const cr=cos(roll),sr=sin(roll),xx=x*cos(yaw)+z*sin(yaw),zz=z*cos(yaw)-x*sin(yaw);
 const yy=-y*cos(tilt)+zz*sin(tilt),power=y*sin(tilt)+zz*cos(tilt),f=scale*(1+power*.00024);
 return [W/2+dx+(xx*cr-yy*sr)*f,Y+(xx*sr+yy*cr)*f,power]
}
function project(q){return rawProject(foldPoint(q))}
function withPart(name,fn){const was=foldPart;foldPart=name;try{return fn()}finally{foldPart=was}}
function projectLeaf(q,s){return rawProject(blade(q,s))}

function outline(q){
 const d=new Path2D();d.moveTo(q[0][0],q[0][1]);for(let i=1;i<q.length;i++)d.lineTo(q[i][0],q[i][1]);d.closePath();return d
}
function poly(q,f,s,w=1,textureAlpha=0){
 const d=outline(q);path(d,f,s,w);
 if(textureAlpha&&SPECK){c.save();c.globalAlpha*=textureAlpha;c.fillStyle=SPECK;c.fill(d);c.restore()}
}
function poly3(q,f,s,w=1,t=0){poly(q.map(project),f,s,w,t)}
function line3(q,s,w=1){
 const d=new Path2D(),v=q[0]?project(q[0]):[0,0];d.moveTo(v[0],v[1]);
 for(let i=1;i<q.length;i++){const p=project(q[i]);d.lineTo(p[0],p[1])}
 path(d,null,s,w)
}
function tri(im,src,A,B,D){
 const [o,u,v]=src,ux=u[0]-o[0],uy=u[1]-o[1],vx=v[0]-o[0],vy=v[1]-o[1],det=ux*vy-uy*vx;
 if(abs(det)<.001)return;
 const a=((B[0]-A[0])*vy-(D[0]-A[0])*uy)/det,b=((B[1]-A[1])*vy-(D[1]-A[1])*uy)/det;
 const c0=((D[0]-A[0])*ux-(B[0]-A[0])*vx)/det,d=((D[1]-A[1])*ux-(B[1]-A[1])*uy)/det;
 c.save();
 const m=[(A[0]+B[0]+D[0])/3,(A[1]+B[1]+D[1])/3],ends=[A,B,D].map(q=>[q[0]+(q[0]-m[0])*.009,q[1]+(q[1]-m[1])*.009]);
 c.clip(outline(ends));c.transform(a,b,c0,d,A[0]-o[0]*a-o[1]*c0,A[1]-o[0]*b-o[1]*d);
 const sx=max(0,min(o[0],u[0],v[0])-1),sy=max(0,min(o[1],u[1],v[1])-1);
 const sw=min(im.width,max(o[0],u[0],v[0])+1)-sx,hh=min(im.height,max(o[1],u[1],v[1])+1)-sy;
 c.drawImage(im,sx,sy,sw,hh,sx,sy,sw,hh);c.restore()
}
function quad(im,src,q){tri(im,[src[0],src[1],src[3]],q[0],q[1],q[3]);tri(im,[src[2],src[3],src[1]],q[2],q[3],q[1])}
const rearL=[
 [-382,-180,-211,16],[-358,-178,-221,42],[-333,-179,-231,92],[-318,-165,-250,117],[-297,-172,-252,126],
 [-279,-189,-257,132],[-253,-178,-264,150],[-230,-164,-266,161],[-213,-165,-270,167],[-203,-174,-248,150],
 [-178,-149,-250,158],[-159,-152,-216,128],[-129,-152,-229,137],[-112,-154,-214,105],[-90,-157,-201,78],[-63,-162,-196,61],[-37,-165,-186,24]
];
const middleL=[
 [-397,-121,-151,4],[-382,-125,-157,19],[-367,-109,-178,38],[-348,-111,-181,66],[-321,-114,-195,81],
 [-309,-120,-205,105],[-290,-115,-206,102],[-278,-105,-186,87],[-259,-110,-191,98],[-238,-103,-185,81],[-220,-116,-166,65],
 [-203,-114,-167,59],[-185,-106,-157,49],[-176,-105,-149,50],[-154,-103,-137,36],[-123,-111,-129,8]
];
const nearL=[
 [-392,-89,-115,4],[-374,-96,-119,15],[-350,-76,-129,39],[-326,-80,-127,46],[-302,-90,-142,65],[-284,-74,-122,52],
 [-268,-61,-127,52],[-244,-72,-131,55],[-230,-78,-111,56],[-211,-75,-115,41],[-191,-78,-105,29],[-173,-91,-108,20],[-157,-94,-102,4]
];
const saddle=[
 [-111,-202,-216,14],[-95,-200,-221,47],[-77,-190,-221,62],[-62,-172,-224,75],[-38,-184,-219,104],[-21,-168,-223,97],
 [-4,-172,-227,99],[18,-166,-217,78],[34,-160,-214,53],[53,-159,-198,49],[67,-149,-186,24],[83,-150,-181,8]
];
const ridgeR=[
 [-39,-189,-229,64],[-9,-188,-244,105],[21,-184,-248,128],[47,-170,-257,156],[61,-159,-248,169],[80,-164,-245,160],
 [98,-145,-238,175],[118,-145,-236,165],[136,-158,-242,179],[153,-141,-237,165],[167,-126,-222,175],[182,-122,-220,154],
 [201,-116,-196,166],[216,-116,-191,148],[231,-112,-185,164],[244,-104,-172,167],[258,-100,-161,171],[270,-102,-157,161]
];
const ledgeR=[
 [34,-138,-193,4],[51,-127,-180,25],[71,-115,-180,47],[87,-103,-180,58],[107,-105,-175,75],[128,-105,-167,60],
 [143,-92,-151,56],[156,-96,-151,62],[170,-88,-148,54],[186,-89,-132,50],[200,-87,-127,43],[211,-104,-139,35],[229,-86,-115,22],[247,-89,-110,6]
];
const fallR=[
 [277,-95,-156,145],[290,-92,-152,147],[304,-87,-142,147],[315,-85,-135,131],[326,-74,-130,133],[334,-62,-111,124],
 [346,-66,-111,129],[356,-57,-100,117],[362,-43,-84,109],[373,-42,-75,86],[379,-27,-68,75],[389,-37,-70,50],[404,-29,-52,20],[414,-19,-45,4]
];
const pointR=[
 [324,-49,-98,6],[341,-49,-89,36],[354,-37,-89,64],[369,-31,-84,92],[380,-25,-80,114],[384,-26,-78,129],
 [395,-16,-64,118],[399,-10,-54,101],[405,0,-46,88],[409,-4,-43,70],[410,7,-36,55],[417,13,-25,30],[417,20,-16,5]
];
const footR=[
 [334,-34,-57,4],[350,-32,-64,14],[361,-19,-59,24],[374,-14,-51,27],[384,-11,-43,34],[396,-13,-32,26],[408,0,-21,22],[414,15,-16,4]
];
const inkHill=[
 ['#314e31','#476239','#5a703a','#82974a','#99a65a','#5c6d3f'],
 ['#2d4a37','#465c35','#5f763c','#819644','#94a454','#658445'],
 ['#334f39','#4f6941','#657d46','#839859','#a3ac6a','#61744e'],
 ['#3e5137','#526741','#71814a','#8c9c5c','#b0b178','#626e54']
];
const cameraDepth=v=>project(v)[2];
const avg=(a,b,t=.5)=>a.map((v,i)=>mix(v,b[i],t));
const nvec=(a,b,d)=>{
 const U=b.map((v,i)=>v-a[i]),V=d.map((v,i)=>v-a[i]);
 const i=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],m=hypot(...i)||1;
 return i.map(v=>v/m)
};
function facet(P,sheet,n,top){
 const A=P.map(project),d=outline(A),v=nvec(...P);
 const front=v[2]<0?-1:1, illumination=clamp((v[0]*-.65+v[1]*.87+v[2]*.55)*front,-1,1);
 const rank=clamp(round(2.14+illumination*2.4+(n%6===0?.37:n%7===0?-.32:0)),0,4);
 const k=inkHill[sheet],a=A[0],b=A[2];
 path(d,ln(a[0],a[1],b[0],b[1],k[rank],k[min(4,rank+(top?1:0))],k[max(0,rank-1)]),null);
 c.save();c.fillStyle=SPECK;c.globalAlpha*=.72;c.fill(d);c.restore()
}
function shadowOnFoot(ridge,k){
 const lead=ridge.map(([x,z],i)=>[x,.36,z+(i%3===1?5:1)]),trail=ridge.map(([x,z],i)=>[x,.35,z+(i%4===0?21:14)]).reverse();
 const q=lead.concat(trail).map(project),start=project(lead[floor53(lead.length/2)]),end=project(trail[floor53(trail.length/2)]);
 poly(q,ln(start[0],start[1],end[0],end[1],k,'#3150372b','#425b3a00'));
 line3(lead,'#384c3282',1.6)
}
const floor53=Math.floor;
function hill(ridge,sheet,n){
 shadowOnFoot(ridge,sheet===3?'#30453f60':'#3d56326e');
 // Columns are actual folds in world Z, not green streaks painted onto one plane.
 const ribs=ridge.map(([x,k,z,y],i)=>{
  const wig=[1,-9,20,-14,11,-12,9,17,-16,18,-8,14,-14,10,1,15,-9,13];
  const u=wig[(i+n)%wig.length]*(sheet===3?.72:1.15),j=wig[(i+n+5)%wig.length],
   M=[x+j*.36,max(2,y*(.61+.13*sin(i*1.8))),mix(z,k,.37)+u],
   L=[x-j*.27,max(1,y*(.23+.08*cos(i*2.17))),mix(z,k,.72)+u*.24-j*.44];
  return [[x,y,z],M,L,[x,.6,k]]
 });
 for(let i=0;i<ribs.length-1;i++){
  const A=ribs[i],B=ribs[i+1],m=mid=>avg(A[mid],B[mid]);
  for(let j=0;j<3;j++){
   const k=i+j+n,X=A[j],Y=B[j],Z=A[j+1],R=B[j+1];
   if(k%2){facet([X,Y,Z],sheet,k,j<1);facet([Y,R,Z],sheet,k+1,j<1)}
   else{facet([X,Y,R],sheet,k,j<1);facet([X,R,Z],sheet,k+1,j<1)}
   if(j<2&&i%3===1)line3([X,Z],j===0?'#d5d18d45':'#334e346b',j===0?1.38:1.12);
  }
  // Visible two-layer cream cut edges are thin and broken, and not a continuous decorative neon stroke.
  line3([A[0],B[0]],i%4<2?'#a6ab738b':'#718448',1.24);
  if(i%3===0){
    const O=m(0),T=m(1);
    const r=seed(n*977+i*467);
    for(let k=0;k<7;k++){
      const u=(k*.129+r()*.21)%1, q=avg(avg(A[0],B[0],u),avg(A[1],B[1],u),.21+r()*.68);
      const g=project([q[0],q[1],q[2]+.86]),m2=mix(.83,2.9,r());
      ob(g[0],g[1],m2,m2*.58,k%3?'#c8c98a79':'#253f30a0')
    }
  }
 }
 for(const i of [0,ribs.length-1]){
   const d=i===0?-1:1,A=ribs[i],B=A.map(([x,y,z])=>[x-2*d,y,z-5]);
   for(let j=0;j<3;j++)poly3([A[j],A[j+1],B[j+1],B[j]],sheet%2?'#546344':'#607048','#bec89998',.7,.57)
 }
}
function footStones53(a){
 let i=0;
 for(const [x,z,w,h] of a){
  const m=seed(i++*567+19),k=.68+m()*.3;
  const q=[[x-w,-.25,z],[x-w*.58,h*.48,z-2.5],[x+w*.02,h,z-4.1],[x+w*.68,h*.66,z-2],[x+w,0,z+.5],[x+w*.47,0,z+h*.67],[x-w*.42,0,z+h*.66]];
  const p=avg(q[0],q[3],.53);p[1]=h*.66;p[2]=z+1.9;
  poly3(q,'#72866b','#59745f',.54,.6);
  poly3([q[0],q[1],q[2],p,q[6]],k>.80?'#c0c6a4':'#9dae9a','#b9bf9e',.72,.8);
  poly3([p,q[2],q[3],q[4],q[5]],k>.84?'#7f9c8e':'#8d9d7b',null,1,.58);
  line3([q[1],q[2],q[3]],'#dadcbc8c',.86)
 }
}
function falls53(){
 const center=[
  [268,168,-156],[269,155,-150],[272,130,-131],[269,109,-128],[265,88,-111],[261,73,-115],
  [258,55,-106],[255,34,-101],[251,17,-96],[248,1.15,-91]
 ];
 const widths=[7,8,9,10.5,14,11.4,15,13.5,15.1,17.4], l=[],r=[],core=[];
 center.forEach(([x,y,z],i)=>{
   l.push([x-widths[i]*.63,y,z-1]);r.push([x+widths[i]*.66,y,z-.68]);core.push([x+(i%2-.5)*2.2,y,z+(i%3===2?3.8:1.7)])
 });
 for(let i=0;i<l.length-1;i++){
   poly3([l[i],core[i],core[i+1],l[i+1]],['#78adb0','#7bc3c8','#98cecb','#6cabb3'][i%4],null,1,.68);
   poly3([core[i],r[i],r[i+1],core[i+1]],['#abcdc1','#559daa','#87c5c8','#619ba7'][i%4],null,1,.71);
   line3([l[i],l[i+1]],'#3f8691',1.06)
 }
 line3(core,'#d2e4ca9c',1.54);
 line3(center.map(([x,y,z],i)=>[x-3.6+.6*sin(i),y,z+2.12]),'#d3e6d06e',.92);
 const [x,y,z]=center.at(-1);const p=project([x,y,z+3]);
 for(let i=0;i<4;i++)ob(p[0]+(i-1.5)*3,p[1]+i*.28,4.3-i*.4,1.7,'#cce6d695')
}

// Layered cardstock: a deeper real Z fold, separate valleys and a formed basefoot.
// Each sheet is modelled as a short pleated shell. The return is another paper panel rather
// than a colour gradient painted onto the postcard. The ridge lengths remain unchanged when folding.
const sewn=[
 {id:'west-outer',crest:[[-345,68,-151],[-319,92,-171],[-299,104,-177],[-276,88,-166],[-245,61,-151]],
  front:[[-383,-112],[-360,-87],[-313,-52],[-270,-63],[-223,-96]],
  rear:[[-380,-157],[-342,-196],[-295,-205],[-255,-173],[-220,-150]],
  dark:'#344e3d',light:'#81985c',mid:'#6f8655',paper:'#a8b487',grit:1},
 {id:'west-inset',crest:[[-240,64,-135],[-216,77,-149],[-184,81,-151],[-164,69,-148],[-144,53,-129]],
  front:[[-260,-105],[-240,-76],[-204,-62],[-165,-76],[-131,-95]],
  rear:[[-269,-148],[-231,-178],[-183,-167],[-150,-159],[-134,-126]],
  dark:'#415c45',light:'#82985e',mid:'#718854',paper:'#b9be8c',grit:2},
 {id:'east-mid',crest:[[73,94,-185],[114,114,-179],[145,131,-180],[173,118,-164],[190,109,-149],[224,67,-124]],
  front:[[44,-132],[86,-108],[130,-66],[170,-70],[197,-74],[230,-92]],
  rear:[[59,-184],[101,-211],[143,-216],[180,-191],[206,-163],[238,-136]],
  dark:'#425c43',light:'#8da068',mid:'#6e8757',paper:'#b2b786',grit:3},
 {id:'east-tip',crest:[[307,52,-102],[330,77,-114],[353,103,-103],[376,119,-86],[392,95,-68],[407,61,-48]],
  front:[[293,-64],[321,-45],[345,-16],[372,10],[399,10],[415,16]],
  rear:[[301,-119],[321,-139],[349,-125],[372,-102],[392,-87],[415,-50]],
  dark:'#3b5746',light:'#83995f',mid:'#6b8353',paper:'#b7be8e',grit:4}
];
function shellShade(o){
 return withPart('page',()=>{
   const F=o.front.map(([x,z],i)=>[x,.43,z]);
   const G=o.front.map(([x,z],i)=>[x+2+i*.92,.38,z+13+(i%3)*2.5]).reverse();
   const A=project(F[Math.floor(F.length/2)]),B=project(G[Math.floor(G.length/2)]);
   poly3(F.concat(G),ln(A[0],A[1],B[0],B[1],'#253e356e','#3d654442','#45634f00'));
   line3(F,'#42603d7d',1.51);
 })
}
const printedTones={
 light:[.22,.68,.82],dark:[.56,.63,.71],paper:[.9,.93,.96]
};
function darken(hex,s){
 const v=parseInt(hex.slice(1),16);
 const p=[v>>16,(v>>8)&255,v&255].map(x=>round(clamp(x*s,0,255)));
 return 'rgb('+p.join(',')+')'
}
function terrainPlate(polyPoints,tone,edge=null,line=.72,grain=.82){
 const Q=polyPoints.map(project),a=Q[0],b=Q[Math.min(2,Q.length-1)],v=nvec(...polyPoints),flip=v[2]<0?-1:1;
 const lam=clamp((v[0]*-.58+v[1]*.53+v[2]*.46)*flip,-1,1);
 const s=.92+lam*.18;
 poly(Q,ln(a[0],a[1],b[0],b[1],darken(tone,s*.83),darken(tone,s*1.04),darken(tone,s*.98)),edge,line,grain);
}
function foldedMass(o){
 const ridge=o.crest,fp=o.front,bk=o.rear,n=ridge.length;
 const A=fp.map(([x,z])=>[x,.62,z]),B=bk.map(([x,z])=>[x,.48,z]);
 const M=ridge.map(([x,y,z],i)=>[mix(A[i][0],x,.70),max(1,y*(.47+.17*cos((i+o.grit)*1.9))),mix(A[i][2],z,.48)+(i%3-1)*11]);
 const R=ridge.map(([x,y,z],i)=>[x-1.3+(i%2)*1.8,y-1.12,z-(3.7+i%3*.66)]);
 const W=ridge.map(([x,y,z],i)=>[mix(x,B[i][0],.54),max(1,y*.35),mix(z,B[i][2],.62)]);
 for(let i=0;i<n-1;i++){
   terrainPlate([R[i],R[i+1],W[i+1],W[i]],o.dark, null,.3,.85);
   terrainPlate([W[i],W[i+1],B[i+1],B[i]],o.dark,null,.6,.67);
   terrainPlate([ridge[i],ridge[i+1],R[i+1],R[i]],o.paper,'#999e6db5',.71,.58)
 }
 for(let i=0;i<n-1;i++){
   const [a,b,c,d,e,f]=[ridge[i],ridge[i+1],M[i],M[i+1],A[i],A[i+1]];
   if(i%2===0){
    terrainPlate([a,b,c],o.mid,null,1,.8);
    terrainPlate([b,d,c],o.light,null,1,.63);
    terrainPlate([c,d,f,e],o.mid,null,1,.74)
   }else{
    terrainPlate([a,b,d,c],o.light,null,1,.82);
    terrainPlate([c,d,e],o.dark,null,1,.63);
    terrainPlate([d,f,e],o.mid,null,1,.78)
   }
   if(i%2===0)line3([b,d,f],'#acb7796e',1.07);
   line3([e,f],'#3f5d4279',1.09)
 }
 for(const i of [0,n-1]){
   terrainPlate([ridge[i],A[i],B[i],R[i]],o.dark,'#738c65',.92,.85);
   line3([ridge[i],A[i]],'#a4af827f',1.43)
 }
}
const boulderShoals=[
 [-370,-82,12.5,6],[-349,-73,14.5,9],[-331,-60,11.5,6],[-317,-53,10,7],[-307,-42,7.5,4],
 [-293,-45,13.5,8],[-277,-56,10,6],[-262,-51,11,7],[-246,-60,8.5,5],[-226,-70,8.2,5],[-203,-60,8.9,5],[-178,-72,12,5],
 [115,-78,12,7],[128,-63,10,6],[142,-65,13,7],[154,-57,9,4],[173,-62,9,6],[189,-60,14,5],[208,-66,10,7],[228,-85,10,5],
 [321,-37,11,6],[340,-26,12,4],[357,-10,9,7],[373,11,9,7],[389,5,12,7],[404,14,11,6]
];
function cliffs(){
 for(const o of sewn)shellShade(o);
 withPart('cliff',()=>{
   hill(rearL,0,3);hill(saddle,0,6);hill(ridgeR,1,8);hill(middleL,2,2);
   hill(ledgeR,2,5);foldedMass(sewn[2])
 });
 withPart('fall',falls53);
 withPart('cliff',()=>{
   hill(fallR,0,1);hill(pointR,1,9);hill(nearL,3,11);hill(footR,3,10);
   foldedMass(sewn[0]);foldedMass(sewn[1]);foldedMass(sewn[3]);
   footStones53(boulderShoals);
   const birds=[[133,72,-133,7,.19],[151,84,-137,6.6,-.26],[170,78,-125,6.5,.14],[179,67,-120,5.8,.13],[190,89,-122,6.3,-.19],[203,92,-118,7.1,-.33],[284,52,-93,5,.34],[236,42,-107,5,.27]];
   for(const [x,y,z,s,a] of birds){const q=project([x,y,z]);at(q[0],q[1],a,()=>path('M-8 -.7Q-4 -3 0 1.3Q4 -5 8 -4.5Q5 -1 1 3.1L-1 3Q-4 0 -8 -.7Z','#f1efd8'),s/8)}
 })
}
const tower={x:-4,z:31,base:60,top:45,body:287};
function towerWidth(y){return mix(tower.base,tower.top,y/tower.body)}
const sides=[[-1,-1],[1,-1],[1,1],[-1,1]],
normals=[[0,-1],[1,0],[0,1],[-1,0]];
function face(j,u,y,w=towerWidth(y)){
 const a=sides[j],b=sides[(j+1)%4];return [tower.x+mix(a[0],b[0],u)*w,y,tower.z+mix(a[1],b[1],u)*w]
}
function onface(j){if(opened<.999){const A=faceStrip(j,0,1,30,142,57,52).map(project),a=A[0],b=A[1],c=A[2];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>.16}const n=normals[j];return -sin(camera.yaw)*n[0]+cos(camera.yaw)*n[1]>0}
function jDepth(j,y,w){return project(face(j,.5,y,w))[2]}
function faceStrip(j,u0,u1,y0,y1,w0,w1){
 return [face(j,u0,y0,w0),face(j,u1,y0,w0),face(j,u1,y1,w1),face(j,u0,y1,w1)]
}
function frameFace(j,u0,u1,y0,y1,w0,w1,f,s,line=1,grain=0){
 const ws=faceStrip(j,u0,u1,y0,y1,w0,w1),q=ws.map(project);
 poly(q,typeof f==='function'?f(q):f,s,line,grain);
 const dim=.48*(1-clamp(opened/.67))**1.27;
 if(dim>.004)poly(q,'rgba(31,47,38,'+dim+')');
}
const brickPalette=[
 ['#b74227','#bf572f','#df633d','#a44c2d'],['#b04026','#c04d2c','#db6138','#9d3f2f'],['#b8472c','#c7512c','#df613b','#ae4c32'],['#953f2f','#b24f30','#c9623c','#923f32']
];
const ivoryPalette=[
 ['#e0e7da','#f4f4e8','#e0e8de'],['#dfe5d4','#eeefe3','#d4e0d8'],['#e5e8d9','#fffbef','#e3e9e0'],['#d0dfd7','#e9eee0','#d7e3d9']
];
function faceOrnament(j,u,y,p,q,fn){
 const center=project(face(j,u,y)),X=project(face(j,u+p,y)),Y=project(face(j,u,y+q));
 c.save();c.transform(X[0]-center[0],X[1]-center[1],Y[0]-center[0],Y[1]-center[1],center[0],center[1]);fn();c.restore()
}
function porthole(j,u,y,R=1){
 faceOrnament(j,u,y,.104,16,()=>{
  const shd=rg(-.08,.15,1.37,'#84684d','#bba682','#e0ca9f','#b39771');
  ob(0,0,1.05*R,1.06*R,shd,'#9d947a',.063);
  ob(0,0,.76*R,.83*R,ln(-.8,.8,.7,-.7,'#536057','#384946','#212e2a'),'#b8a481',.113);
  path('M-.70 0H.70M0 -.79V.79',null,'#d3bd94',.155);
  path('M-.56 .52Q0 .87 .56 .59',null,'#eee3ba',.085);
  for(const [x,y] of [[-.83,.36],[.71,.50],[.74,-.56],[-.72,-.56]])dot(x,y,.049,'#6c6352')
 })
}
function door(j,u,y){
 faceOrnament(j,u,y,.117,22,()=>{
  path('M-1.31 -.10V.74Q-1.3 1.65 0 1.68Q1.33 1.63 1.31 .74V-.12Z',ln(-1.3,1.4,1.3,-.2,'#a78a60','#dcc3a0','#b09474'),'#9b866f',.09);
  path('M-.93 -.13V.63Q-.88 1.30 0 1.30Q.9 1.27 .97 .64V-.13Z',ln(-.91,1.21,.9,.16,'#aaa58b','#707875','#6e6c54'),'#eddbc0',.125);
  path('M0 -.1V1.31M-.94 .55H.98',null,'#c1b091',.10);
  dot(.42,.34,.10,'#ecd4a3');
 })
}
function ring(y0,y1,w0,w1,pal,visibleOnly=true,stroke='#7d908c',grain=.83){
 const ids=[0,1,2,3].filter(j=>!visibleOnly||onface(j)).sort((a,b)=>jDepth(a,y0,w0)-jDepth(b,y0,w0));
 for(const j of ids){
  frameFace(j,0,1,y0,y1,w0,w1,q=>ln(q[0][0],q[0][1],q[2][0],q[2][1],...pal),stroke,1.1,grain)
 }
}
function balcony(){
 ring(282,305,55,57,['#6a7f81','#a4b2ad','#859998','#647d80']);
 ring(304,307,57,57,['#9caeaa','#c7cfbf','#b4beb9']);
 const p=sides.map(([x,z])=>[tower.x+x*57,307,tower.z+z*57]);
 poly3(p,'#bbc5b7','#778c8b',1,.86);
 const order=[0,1,2,3].filter(onface);
 for(const j of order){
  frameFace(j,0,1,309,314,53,53,'#a6b6b4','#819494',.64,.87);
  for(let a=0;a<=9;a++){
    const u=a/9,s=.020+(a%2?.002:0);
    frameFace(j,clamp(u-s),clamp(u+s),311,325,53,53,
      q=>ln(q[0][0],q[0][1],q[2][0],q[2][1],'#97a9a9','#d0d8c5','#a2b2ae'),'#829496',.5,.61);
  }
  frameFace(j,0,1,324,328,54,54,'#bdc9c1','#829796',.75,.77)
 }
}
function cageWall(j,near){
 const [pal,edge]=near?[['#98aaa8','#c2cbc4','#9aa9a5'],'#7d9494']:[['#677c81','#849591','#788a8b'],'#6b8290'];
 frameFace(j,0,1,329,335,45,45,q=>ln(q[0][0],q[0][1],q[2][0],q[2][1],...pal),edge,1.1,.59);
 frameFace(j,0,1,364,370,45,45,q=>ln(q[0][0],q[0][1],q[2][0],q[2][1],...pal),edge,1.1,.69);
 for(const u of [0,.285,.565,.87,1]){
  const b=u===0||u===1?.074:.041;
  frameFace(j,clamp(u-b),clamp(u+b),334,367,45,45,
   q=>ln(q[0][0],q[0][1],q[2][0],q[2][1],...pal),edge,.80,.63)
 }
 for(const u of [.15,.43,.725]){
   const q=[face(j,u-.080,365,45),face(j,u+.080,365,45),face(j,u+.032,360,45),face(j,u-.032,360,45)];
   poly3(q,pal[1],edge,.58,.39)
 }
}
function lanternRoom(lamp=0,beam=.5){
 const ids=[0,1,2,3].sort((a,b)=>jDepth(a,351,45)-jDepth(b,351,45));
 for(const j of ids.filter(j=>!onface(j)))cageWall(j,false);
 const q=project([tower.x,345,tower.z]);
 const shadows=sides.map(([x,z])=>[tower.x+x*44,331,tower.z+z*44]);
 poly3(shadows,'#6f8585','#88a093',.88,.75);
 const X=project([tower.x+11,345,tower.z]),Y=project([tower.x,358,tower.z]);
 c.save();c.transform(X[0]-q[0],X[1]-q[1],Y[0]-q[0],Y[1]-q[1],q[0],q[1]);
 ob(0,-.09,.83,1.1,ln(-.67,-1.1,.66,.93,'#b2a75e','#e5d587','#f1e995','#d6c579'),'#a19562',.077);
 ob(-.21,.18,.25,.45,'#fcf1a88e');c.restore();
 if(lamp>0){
  const mask=outline([[tower.x-41,333,tower.z+39],[tower.x+38,333,tower.z+42],[tower.x+38,367,tower.z+42],[tower.x-41,367,tower.z+39]].map(project));
  c.save();c.clip(mask);c.globalAlpha*=lamp*.96;
  const front=project(face(2,.50,349,45)),sweep=front[0]+(beam-.5)*49;
  ob(sweep,front[1],29,20,rg(sweep,front[1]-1,32,'#fff6c0','#ffe38abd','#ffda654f','#fff1ab00'));
  ob(sweep,front[1]+2,7.5,10.5,rg(sweep,front[1]+2,12,'#fff9cdef','#fbe68870','#fbf29200'));c.restore()
 }
 for(const j of ids.filter(onface))cageWall(j,true);
 const roof=sides.map(([x,z])=>[tower.x+x*49,368,tower.z+z*49]),tip=[tower.x+.1,403,tower.z-.6];
 for(const j of ids){
  const ws=[roof[j],roof[(j+1)%4],tip].map(project),v=ws[0],u=ws[1],p=ws[2];
  poly(ws,ln(v[0],v[1],u[0],u[1],...(j%2?['#a3aead','#d3d6c8','#768d91']:['#728a90','#acb8b6','#c0c5bb','#768287'])),'#617b85',1.05,.96);
  const dim=.39*(1-clamp(opened/.67))**1.22;
  if(dim>.004)poly(ws,'rgba(33,49,41,'+dim+')');
  path('M'+p[0]+' '+p[1]+'L'+mix(v[0],u[0],.59)+' '+mix(v[1],u[1],.59),null,'#d9d8c9a3',1.15)
 }
}
function lighthouse(lamp,beam){
 const levels=[0,65,128,198,255,287];
 const faces=[0,1,2,3].filter(onface).sort((a,b)=>jDepth(a,132,57)-jDepth(b,132,57));
 for(const j of faces){
  for(let k=0;k<levels.length-1;k++){
   const a=levels[k],b=levels[k+1],m=k%2?brickPalette[j]:ivoryPalette[j];
   frameFace(j,0,1,a,b,towerWidth(a),towerWidth(b),q=>ln(q[0][0],q[0][1],q[2][0],q[2][1],...m),k%2?'#a3614b':'#d0ccb4',.88,k%2?.98:.51)
  }
  const edge=[face(j,1,0),face(j,1,tower.body)];
  line3(edge,'#e9dec2a6',1.40)
 }
 if(onface(2)){porthole(2,.42,163);door(2,.43,0)}
 if(onface(1)){porthole(1,.58,98,.94)}
 if(onface(3)){porthole(3,.5,149,.93)}
 balcony();lanternRoom(lamp,beam)
}
const fencePts=[[-165,0,71],[-134,0,117],[-74,0,136],[103,0,137],[121,0,135]];
function fencing(){
  line3(fencePts.map(([x,y,z])=>[x,.6,z+5.1]),'#506b4b74',4.15);
 for(const h of [12,29]){
   const q=fencePts.map(v=>[v[0],h,v[2]]);line3(q,'#587e72a7',8.55);line3(q,'#ebede1',6.49)
 }
 const posts=[[-165,71],[-152,91],[-135,116],[-107,125],[-74,136],[-43,136],[-11,136],[21,136],[55,137],[89,137],[120,135]];
 for(let i=0;i<posts.length;i++){
   const [x,Y]=posts[i],w=i%3===0?9.0:7.6,Hh=43-i*.19;
   const p=[[x-w*.50,0,Y],[x+w*.50,0,Y+1],[x+w*.54,Hh-2,Y+1],[x+w*.18,Hh+2,Y],[x-w*.50,Hh,Y]];
   const deep=p.map(([x,y,z])=>[x-2.28,y,z-3.15]);
    poly3([p[0],p[4],deep[4],deep[0]],'#728a83','#a6b6a1',.66,.65);
    poly3([p[4],p[3],p[2],deep[2],deep[3],deep[4]],'#abbeb4','#9eb1a7',.63,.54);
    poly3(p,ln(project(p[0])[0],project(p[0])[1],project(p[3])[0],project(p[3])[1],'#8ca29a','#d8e0d7','#fafaf3'),'#8c9b91',.80,.65)
 }
}

let view={w:0,h:0,r:1,s:1,x:0,y:0};
function blankPullTab(){
 const points=[];
 for(let i=0;i<28;i++){
  const a=i*TAU/28;points.push([HW-3+cos(a)*31,-1,138+sin(a)*27]);
 }
 const q=points.map(project);
 c.save();sh(3,1,2,'#3b637854');poly(q,'#faf9e9','#a9b6af',1.05,.27);c.restore();
}
let coverBack=null;
function shellArt(){
 coverBack=tex(0,-DEP,HW,DEP*2,1.55,()=>{
   coverInk();path('M0 -294h421v588H0Z','#245f7468');path('M5 -289h411v578H5Z',null,'#437e90',1.8)
 })
}
function camAt(p,yaw,tilt){
 // Start straight over the actual illustrated cover; then take a brief look down the narrow
 // book opening so we see both paper leaves, their glue feet and the tower unfolding together.
 const turn=ease(clamp(p/.29)),arrival=ease(clamp((p-.64)/.28));
 const lift=ease(clamp(p/.34));
 const raw=clamp((p-.042)/.958),q=raw-.076*sin(PI*raw)*(1-raw);
 opened=q;leafAngle=(1-q)*PI/2;spineGap=11*(1-q)**1.45;
 camera={
  yaw:mix(mix(-1.524,-.079,turn),-.52+yaw,arrival),
  tilt:mix(mix(.042,.407,lift),.346+tilt,arrival),
  roll:-PI*.5*(1-ease(clamp(p/.34))),scale:1,Y:H/2,dx:0
 }
}
function extent(){
 const worlds=[];
 for(const s of [-1,1])for(const x of [0,s*HW])for(const y of [0,-STOCK])for(const z of [-DEP,DEP])worlds.push(blade([x,y,z],s));
 for(const q of [[-5,403,31],[45,368,38],[-47,287,-14]])worlds.push(foldPoint(q,'tower'));
 for(const q of [[-383,9,-118],[-250,159,-244],[134,174,-218],[390,125,-64]])worlds.push(foldPoint(q,'cliff'));
 worlds.push(foldPoint([449,-1,138],'tab'));
 const a=worlds.map(rawProject);
 return [min(...a.map(q=>q[0])),max(...a.map(q=>q[0])),min(...a.map(q=>q[1])),max(...a.map(q=>q[1]))]
}
function cameraFit(p,yaw,tilt){
 camAt(p,yaw,tilt);
 let [l,r,t,b]=extent();
 const border=53*(1-p)+29*p;
 camera.scale=min(1.083,(W-border*2)/(r-l),(H-68)/(b-t));
 [l,r,t,b]=extent();
 camera.dx=(W-l-r)*.5;camera.Y+=(H-t-b)*.5+mix(-7,9,p)
}
const leafCorners=s=>[[0,0,-DEP],[s*HW,0,-DEP],[s*HW,0,DEP],[0,0,DEP]];
function leaf(s){
 const A=leafCorners(s),B=A.map(([x,y,z])=>[x,y-STOCK,z]),v=camera.yaw,b=camera.tilt;
 const inDot=s*sin(leafAngle)*sin(v)*cos(b)+cos(leafAngle)*sin(b);
 return {s,A,B,inDot,d:projectLeaf([s*HW*.50,-STOCK*.5,0],s)[2]};
}
function paintPlane(im,surf,x0,x1,srcX0,srcX1,y,edge=1.7,rows=6){
 const t=im.el, v=z=>t.height*(z+DEP)/(DEP*2),step=(DEP*2-edge*2)/rows;
 for(let i=0;i<rows;i++){
  const p=-DEP+edge+step*i,q=-DEP+edge+step*(i+1);
  quad(t,[[srcX0,v(p)],[srcX1,v(p)],[srcX1,v(q)],[srcX0,v(q)]],
       [[x0,y,p],[x1,y,p],[x1,y,q],[x0,y,q]].map(v=>projectLeaf(v,surf.s)))
 }
}
function paintLeaf(l){
 const {s,A,B,inDot}=l,a=A.map(q=>projectLeaf(q,s)),b=B.map(q=>projectLeaf(q,s));
 for(let i=0;i<4;i++){
  const j=(i+1)%4;poly([a[i],a[j],b[j],b[i]],i%2?'#bfcfc1':'#2e6577','#396f76',.87,.65)
 }
 if(inDot>0){
  poly(a,'#5d9bab','#296979',1.8);
  const x0=s<0?-HW+1.1:.35,x1=s<0?-.35:HW-1.1,u=x=>BOARD.el.width*(x+HW)/(HW*2);
  paintPlane(BOARD,l,x0,x1,u(x0),u(x1),.055);
  const L=projectLeaf([0,.2,-DEP+2],s),R=projectLeaf([0,.2,DEP-2],s);
  path('M'+L[0]+' '+L[1]+'L'+R[0]+' '+R[1],null,s<0?'#389aa2a3':'#185f7885',1.75)
 }else{
  poly(b,'#23677f','#246370',1.22);
  const im=s>0?COVER:coverBack;
  paintPlane(im,l,s>0?HW-1.35:0,s>0?0:-HW+1.35,0,im.el.width,-STOCK-.05,1.35,8);
  poly(b,null,'#557f7f',1.02)
 }
}
function binding(){
 const l=projectLeaf([0,-STOCK,-DEP],-1),r=projectLeaf([0,-STOCK,-DEP],1),s=projectLeaf([0,-STOCK,DEP],1),q=projectLeaf([0,-STOCK,DEP],-1);
 poly([l,r,s,q],'#246878','#4b7c82',.98,.72)
}
function floorShadow(){
 const land=[...[-1,1].flatMap(s=>leafCorners(s).map(q=>projectLeaf(q,s)))],xs=land.map(o=>o[0]),ys=land.map(o=>o[1]);
 const x=(min(...xs)+max(...xs))*.5,y=max(...ys)+5,r=max(9,(max(...xs)-min(...xs))*.525);
 c.save();c.translate(x,y);c.scale(1,mix(.136,.154,opened));
 ob(0,0,r,r,rg(0,0,r,'#2f4e4560','#556c532d','#55735800'));c.restore()
}
function islandEdge(){
 // Thin paper shoreline: a pale lower cut and flatter olive upper cap, with separate rocks on the sand.
 // Two halves meet on the card spine, letting the knees and tower feet stay attached.
 const islands=[
  [[0,1],[-32,-2],[-71,1],[-103,9],[-135,22],[-158,39],[-176,66],[-161,84],[-126,97],[-83,106],[-42,113],[0,115]],
  [[0,1],[32,4],[66,12],[98,25],[128,42],[152,55],[176,66],[193,78],[178,92],[154,99],[106,112],[65,117],[0,115]]
 ];
 for(let side=0;side<islands.length;side++){
  const a=islands[side];
  withPart('page',()=>{
   // Contact shadow follows the paper plane and is not dropped onto the canvas underneath it.
   const c=a.map(([x,z])=>[x,.28,z+2]);
   const d=a.filter(q=>q[1]>58).reverse().map(([x,z],i)=>[x+2,.24,z+12+(i%3)]);
   const A=project(c[Math.floor(c.length/2)]),B=project(d[Math.floor(d.length/2)]);
   poly3(c.concat(d),ln(A[0],A[1],B[0],B[1],'#45583a2c','#63745046','#73834a00'))
  });
  withPart('island',()=>{
   for(let i=0;i<a.length;i++){
    const [x,z]=a[i],[X,Z]=a[(i+1)%a.length];
    if(i===a.length-1)continue;
    const cut=2.8+(i%3===1?.64:.2);
    poly3([[x,.43,z],[X,.43,Z],[X,cut,Z],[x,cut,z]],i%3===0?'#9da57a':'#acb484','#6e7a54',.42,.73);
    line3([[x,cut,z],[X,cut,Z]],i%2?'#ced1a280':'#a9b07a80',.86)
   }
   const P=a.map(([x,z])=>[x,3.24,z]).map(project),A=P[0],B=P[8];
   poly(P,ln(A[0],A[1],B[0],B[1],'#6e8d4738','#9dad5945','#a6b2602b'),null,1,.42)
  });
 }
 withPart('island',()=>footStones53([[-180,57,8,3],[-171,75,8,4],[94,108,10,5],[118,105,9,4],[142,101,8.5,4],[159,92,10,5],[172,86,7,4],[188,82,7,3]]));
}
function castTower(){
 withPart('page',()=>{
  const base=project([tower.x+17,.75,tower.z+16]),edge=project([tower.x+136,.75,tower.z+73]);
  const q=[[-68,0,1],[43,0,0],[149,0,75],[108,0,104],[-15,0,90],[-52,0,65]].map(([x,y,z])=>project([tower.x+x,y+1,tower.z+z]));
  poly(q,ln(base[0],base[1],edge[0],edge[1],'#354e36a6','#354d3d57','#466c4907'));
  c.save();c.translate(base[0],base[1]);c.scale(1,.295);
  ob(-12,0,111,99,rg(-12,0,111,'#213b3481','#52654c4a','#53745600'));c.restore()
 })
}
function paintScene(p,yaw,tilt,lamp,beam){
 cameraFit(p,yaw,tilt);
 floorShadow();
 const leaves=[leaf(-1),leaf(1)].sort((a,b)=>a.d-b.d),nearOut=[];
 for(const l of leaves){if(l.inDot<0&&l===leaves[1])nearOut.push(l);else paintLeaf(l)}
 binding();
 if(p>.0005){
  withPart('tab',blankPullTab);
  cliffs();islandEdge();castTower();
  withPart('tower',()=>lighthouse(lamp,beam));
  withPart('fence',fencing)
 }
 for(const l of nearOut)paintLeaf(l)
}
function draw(v,yaw,tilt,lamp=0,beam=.5){
 const {r,s,x,y,w,h}=view;if(!w||!h)return;
 const rw=round(w*r),rh=round(h*r);
 if(buffer.width!==rw||buffer.height!==rh){buffer.width=rw;buffer.height=rh}
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,rw,rh);
 c.setTransform(r*s,0,0,r*s,r*x,r*y);c.imageSmoothingEnabled=true;c.lineJoin='round';c.lineCap='round';
 paintScene(v,yaw,tilt,lamp,beam);
 // Only swap a painted buffer into the visible canvas, in the same synchronous animation callback.
 // View-size observation never exposes a cleared canvas while waiting for a later frame.
 if(coast.width!==rw||coast.height!==rh){coast.width=rw;coast.height=rh}
 front.setTransform(1,0,0,1,0,0);front.globalCompositeOperation='copy';front.drawImage(buffer,0,0);
 front.globalCompositeOperation='source-over'
}
let phase=0,yaw=0,tilt=0,transition=null,pointer=null,visible=true,raf=0,content={};
const ease=t=>.86*t*t*(3-2*t)+.14*t*t*t*(t*(6*t-15)+10);
const lampAmount=p=>.64*ease(clamp((p-.37)/.63));
const change=(id,text)=>{const n=$(id);if(n.textContent!==text)n.textContent=text;return n};
function speak(){
 const name=String(content.name??'').trim(),from=String(content.from??'').trim(),open=phase>.999&&!transition;
 const text=String(content.blessing??'').trim()||'愿海风吹来的每一程，都有一盏灯为你亮着。';
 change('to',name?name+'，生日快乐':'生日快乐');
 const note=change('note',text),sign=change('signature',from?'— '+from:' ');
 // Reserve the entire readable note/author heights before the click. Hiding speech must not reflow the art.
 stage.dataset.copy=open?'visible':'reserved';
 note.setAttribute('aria-hidden',open?'false':'true');note.inert=!open;
 sign.setAttribute('aria-hidden',open&&from?'false':'true');sign.inert=!open||!from;
 sign.dataset.hasAuthor=from?'yes':'no';
 change('hint',transition?(transition.to?'纸崖与灯塔随卡页慢慢立起。':'纸雕随卡页缓缓收好。'):open?'拖动看侧面 · 轻点卡面合拢':'点封面打开海岸纸雕');
 inspect.setAttribute('aria-pressed',open?'true':'false');
 const help=open?'灯塔已经亮起。拖动查阅侧面，轻点卡面或按回车合拢。':'海洋图案封面，轻点或按回车打开。';
 coast.setAttribute('aria-label',open?'暖灯亮着的红白灯塔与绿色折纸海崖，瀑布落入碧海。':'青色封面上画着铜舵、红蟹与银锚。');
 inspect.setAttribute('aria-label',help);inspect.title=help
}
function status(){
 const vs=transition?(transition.to?'opening':'closing'):pointer?.moved&&phase>.999?'rotating':phase>.999?'open':'cover';
 const moving=transition||pointer?.moved?'moving':'still';
 const level=round(lampAmount(phase)*1000);
 const lamp=level<1?'quiet':transition?(transition.to?'rising':'dimming'):'lit';
 for(const [k,v] of [['state',vs],['motion',moving],['angle',String(round(yaw*180/PI))],['lamp',lamp],['light',String(level)],['fold',String(round(phase*1000))]])
  if(stage.dataset[k]!==v)stage.dataset[k]=v
}
function request(){if(visible&&!document.hidden&&!raf&&view.w&&view.h)raf=requestAnimationFrame(tick)}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0}
function tick(t){
 raf=0;if(!visible||document.hidden)return;
 if(transition){
  const a=transition,f=clamp((t-a.start)/a.d);
  phase=mix(a.from,a.to,ease(f));
  if(f>=1){phase=a.to;transition=null;speak()}else request()
 }
 status();draw(phase,yaw,tilt,lampAmount(phase),.5)
}
function flip(){
 const to=transition?1-transition.to:phase>.999?0:1;
 if(reduced.matches){phase=to;transition=null;speak();status();request();return}
 transition={from:phase,to,start:performance.now(),d:Math.max(260,(to?1210:1060)*abs(to-phase))};
 speak();status();request()
}
inspect.addEventListener('pointerdown',e=>{
 if(pointer||e.button!==0)return;
 inspect.setPointerCapture(e.pointerId);pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,tilt,moved:false};inspect.classList.add('active')
});
inspect.addEventListener('pointermove',e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const d=e.clientX-pointer.x,q=e.clientY-pointer.y;
 if(!pointer.moved&&hypot(d,q)<5)return;
 pointer.moved=true;
 if(phase>.999&&!transition){
  yaw=clamp(pointer.yaw+d/max(132,view.w*.63),-.33,.49);
  tilt=clamp(pointer.tilt+q/max(157,view.w*.86),-.107,.192);
  status();request()
 }
});
function release(e,cancel=false){
 if(pointer?.id!==e.pointerId)return;
 const tap=!pointer.moved;pointer=null;inspect.classList.remove('active');
 if(tap&&!cancel)flip();else {status();request()}
}
inspect.addEventListener('pointerup',e=>release(e));
inspect.addEventListener('click',e=>{if(e.detail===0&&!pointer)flip()});
for(const key of ['pointercancel','lostpointercapture'])inspect.addEventListener(key,e=>release(e,true));
inspect.addEventListener('keydown',e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)flip();return}
 if(phase<.999||transition)return;
 if(e.key==='Home'){e.preventDefault();yaw=tilt=0;status();request();return}
 const ds={ArrowLeft:-.10,ArrowRight:.10,ArrowUp:.07,ArrowDown:-.07}[e.key];
 if(!ds)return;
 e.preventDefault();
 if(['ArrowLeft','ArrowRight'].includes(e.key))yaw=clamp(yaw+ds,-.33,.49);
 else tilt=clamp(tilt+ds,-.107,.192);
 status();request()
});
function resize(){
 const w=coast.clientWidth,h=coast.clientHeight;
 if(!w||!h){view.w=0;stop();return}
 const r=min(2.45,max(1.52,devicePixelRatio||1),1900/max(w,h)),s=min(w/W,h/H);
 view={w,h,r,s,x:(w-W*s)*.5,y:(h-H*s)*.5};
 request()
}
new ResizeObserver(resize).observe(coast);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)request();else stop()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else request()});
addEventListener('pagehide',stop);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{
 if(reduced.matches){if(transition){phase=transition.to;transition=null}speak();status();request()}
});
function apply(data){content=data??{};speak();request()}
texture();shellArt();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();status();window.CardHost.start(apply);
