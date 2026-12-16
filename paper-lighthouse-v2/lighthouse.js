// LP7350 coastal visual study. This page uses only manually drawn paper geometry and print.
const $=i=>document.getElementById(i),stage=$('stage'),coast=$('coast'),inspect=$('inspect'),toggle=$('toggle');
const ctx=coast.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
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
 const sand=P('M-216 58Q-207 26 -179 6Q-151 -13 -97 -22Q-45 -35 4 -32Q56 -27 87 -15Q125 -3 154 18Q178 23 204 40Q230 52 249 68Q253 73 237 90Q217 107 183 113Q152 115 124 118Q75 128 35 125Q-11 130 -45 120Q-93 124 -141 108Q-182 101 -203 84Q-215 72 -216 58Z');
 c.save();sh(15,1,1,'#d9e8bcca');
 path(sand,ln(-206,15,242,114,'#c5d5ae','#e4e0b0','#d5deaa','#bdd09d'),'#cadfc0a0',3.2);c.restore();
 const turf=P('M-197 58Q-192 38 -164 17Q-141 2 -92 -10Q-48 -19 -8 -17Q37 -22 70 -4Q113 6 145 28Q179 33 204 52Q229 63 225 80Q214 99 183 102Q146 105 112 110Q63 123 22 112Q-50 116 -108 105Q-144 102 -169 85Q-190 76 -197 58Z');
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
let camera={yaw:-.45,tilt:.39,scale:1,Y:469,dx:0};
function project(q){
 const [x,y,z]=q,{yaw,tilt,scale,Y,dx}=camera;
 const xx=x*cos(yaw)+z*sin(yaw),zz=z*cos(yaw)-x*sin(yaw);
 const yy=-y*cos(tilt)+zz*sin(tilt),power=y*sin(tilt)+zz*cos(tilt);
 const f=scale*(1+power*.00028);
 return [W/2+dx+xx*f,Y+yy*f,power]
}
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
function deck(){
 const outer=[[-HW,0,-DEP],[HW,0,-DEP],[HW,0,DEP],[-HW,0,DEP]],q=outer.map(project),lower=outer.map(v=>project([v[0],-5,v[2]]));
 c.save();c.translate(500,604);c.scale(1,.194);ob(0,0,467,443,rg(0,0,467,'#35524c52','#48706625','#4c706800'));c.restore();
 for(let i=0;i<4;i++){const j=(i+1)%4;poly([q[i],q[j],lower[j],lower[i]],i%2?'#72a9a0':'#589d9b','#316c75',1.13)}
 poly(q,'#4baeb5','#226e7a',3);
 const t=BOARD.el,u=x=>t.width*(x+HW)/(2*HW),v=z=>t.height*(z+DEP)/(2*DEP);
 for(const [x0,x1] of [[-HW+2,-1.6],[1.6,HW-2]]){
  for(let i=0;i<8;i++){
   const z0=mix(-DEP+2,DEP-2,i/8),z1=mix(-DEP+2,DEP-2,(i+1)/8);
   const p=[[x0,0,z0],[x1,0,z0],[x1,0,z1],[x0,0,z1]].map(project);
   quad(t,[[u(x0),v(z0)],[u(x1),v(z0)],[u(x1),v(z1)],[u(x0),v(z1)]],p)
  }
 }
 poly(q,null,'#246c77',2.55);
 line3([[-HW+1,-.1,DEP-1],[HW-1,-.1,DEP-1],[HW-1,-.1,-DEP+1]],'#dde6c2b3',1.41);
 line3([[0,1,-DEP+2],[0,1,DEP-2]],'#207c88',3.83);
}
const backLeft=[
 [-370,-160,-209,22],[-340,-158,-219,60],[-313,-163,-228,103],[-281,-157,-252,124],
 [-255,-157,-256,128],[-230,-150,-266,162],[-208,-158,-263,169],[-177,-153,-248,164],
 [-148,-146,-243,160],[-127,-143,-238,130],[-100,-161,-223,127],[-76,-166,-215,98],
 [-59,-160,-208,74],[-35,-154,-199,48]
];
const rightRidge=[
 [-27,-179,-231,88],[6,-183,-244,107],[35,-175,-246,152],[61,-163,-242,164],[83,-149,-237,170],
 [103,-146,-233,179],[125,-153,-233,175],[155,-139,-227,180],[174,-132,-214,167],[190,-123,-208,176],
 [222,-116,-184,171],[243,-111,-178,173],[264,-105,-169,166],[273,-101,-162,174],[278,-99,-157,166]
];
const rightApron=[
 [31,-117,-176,12],[54,-109,-176,34],[79,-102,-164,48],[104,-97,-167,58],[126,-98,-159,54],[145,-95,-150,47],
 [173,-91,-146,42],[197,-92,-138,36],[218,-93,-124,28],[239,-95,-110,18],[247,-91,-105,7]
];
const rightMid=[
 [277,-98,-155,153],[282,-96,-149,151],[285,-97,-147,146],[291,-95,-141,139],[299,-88,-140,147],[311,-85,-127,134],[316,-81,-122,143],
 [324,-71,-111,124],[338,-66,-106,126],[346,-64,-103,105],[357,-54,-86,115],
 [369,-44,-80,96],[383,-38,-73,74],[390,-25,-62,19],[397,-24,-57,4]
];
const rightSpur=[
 [327,-55,-91,7],[347,-43,-82,28],[359,-39,-82,65],[367,-28,-75,81],[379,-21,-68,116],[386,-20,-64,133],
 [393,-12,-60,125],[399,-10,-54,105],[406,3,-42,95],[410,4,-38,77],[418,11,-35,57],[427,13,-24,21],[431,12,-14,4]
];
const frontLeft=[
 [-382,-108,-129,7],[-362,-113,-143,40],[-337,-115,-166,65],[-311,-119,-173,76],
 [-286,-120,-186,96],[-258,-121,-193,111],[-228,-117,-182,104],[-207,-111,-173,93],
 [-185,-110,-163,75],[-158,-102,-151,61],[-130,-106,-144,52],[-108,-100,-130,27],[-89,-99,-119,6]
];
const foothillLeft=[
 [-374,-88,-117,5],[-351,-91,-132,29],[-332,-83,-137,37],[-307,-88,-142,47],
 [-281,-86,-139,40],[-254,-91,-145,55],[-223,-89,-139,49],[-194,-91,-138,37],[-166,-91,-130,18],[-137,-95,-116,5]
];
function surfaceAt(ridge,x,t){
 let i=0;while(i<ridge.length-2&&x>ridge[i+1][0])i++;
 const a=ridge[i],b=ridge[i+1],r=clamp((x-a[0])/(b[0]-a[0]));
 return [x,mix(1,mix(a[3],b[3],r),1-t),mix(mix(a[2],b[2],r),mix(a[1],b[1],r),t)]
}
const hillWash=[
 /* whole-sheet diagonal light and valley stripes: [edge X, X halfway, X at shore, width, pigment] */
 [[36,38,13,55,'#294f3d85'],[92,72,43,42,'#98ae447d'],[147,114,104,58,'#87a14853'],[191,170,151,43,'#294e4076'],[235,215,183,54,'#a2b25163'],[281,257,244,33,'#6e9a498a'],[320,325,298,32,'#365c3e80'],[388,375,353,44,'#9bab4d72']],
 [[-320,-333,-352,39,'#4d693879'],[-268,-283,-309,66,'#96aa4d70'],[-212,-224,-254,53,'#b6c55d49'],[-175,-199,-220,62,'#3957377f'],[-133,-156,-187,41,'#819a4289'],[-98,-108,-123,40,'#54703a83']],
 [[-349,-356,-368,36,'#9aac4f63'],[-314,-331,-347,39,'#4b6b3c80'],[-269,-280,-301,51,'#9eaf5570'],[-240,-242,-255,46,'#a8b64d7a'],[-202,-220,-248,48,'#4f713e83'],[-169,-184,-206,51,'#91a74863'],[-122,-149,-172,34,'#7f96488c']],
 [[-358,-362,-370,24,'#526d3788'],[-318,-329,-340,35,'#b0bc5588'],[-277,-292,-315,56,'#8fa54e98'],[-231,-251,-275,51,'#3f603980'],[-186,-205,-229,49,'#91a84e82']]
];
const sheetPaint=[
 ['#3b603d','#6c8e3c','#799a4b','#668747'],
 ['#4a6d40','#718e3d','#87a647','#617f40'],
 ['#536f3b','#799843','#8ba74a','#76964c'],
 ['#58723d','#7b9847','#99ad53','#839c57']
];
function layerCliff(ridge,sheet){
 const b=ridge[0],e=ridge.at(-1),all=ridge.map(([x,z,t,y])=>[x,y,t]).concat([...ridge].reverse().map(([x,z])=>[x,1,z])),all2=all.map(project);
 const rim=outline(all2),A=all2[0],B=project([e[0],2,e[1]]);
 path(rim,ln(A[0]+(B[0]-A[0])*.15,A[1]-45,B[0],B[1]+8,...sheetPaint[sheet]),'#6f8b4c',1.0);
 c.save();c.clip(rim);
 const vertex=(x,t)=>project(surfaceAt(ridge,x,t));
 for(const [xa,xb,xc,w,f] of hillWash[sheet]){
   const a=vertex(xa-w*.37,-.035),b=vertex(xa+w*.43,-.025),m=vertex(xb+w*.35,.49),p=vertex(xc+w*.40,1.045),q=vertex(xc-w*.43,1.055),n=vertex(xb-w*.44,.52);
   const tone=P('M'+a[0]+' '+a[1]+'Q'+b[0]+' '+(b[1]-4)+' '+b[0]+' '+b[1]+'Q'+m[0]+' '+m[1]+' '+p[0]+' '+p[1]+'Q'+q[0]+' '+q[1]+' '+q[0]+' '+q[1]+'Q'+n[0]+' '+n[1]+' '+a[0]+' '+a[1]+'Z');
   path(tone,ln(a[0],a[1],q[0],q[1],f,f.slice(0,7)+'36'));
 }
 const shadowK=sheet===0?[4,8,12,16]:sheet===1?[3,7,10]:sheet===2?[3,6,9]:[5,8];
 for(const j of shadowK){
   const k=ridge[j];if(!k)continue;
   const [x,z,Z,Y]=k,n=ridge[min(ridge.length-1,j+1)],m=project([x,Y,Z]),b=project([x,1,z]);
   const p0=surfaceAt(ridge,mix(x,n[0],.62),.54),p1=surfaceAt(ridge,mix(x,n[0],.36),.83);
   poly3([[x,Y,Z],p0,p1,[x,1,z]],ln(m[0],m[1],b[0],b[1],'#e2d08735','#3855372e'),null,1,.40);
   line3([[x,Y*.97,Z+.48],[x,1,z]],'#d3cd8550',1.0)
 }
 c.save();c.globalAlpha*=.83;c.fillStyle=SPECK;c.fill(rim);c.restore();
 c.restore();
 for(const i of [0,ridge.length-1]){
  const [x,z,u,y]=ridge[i],side=i===0?-1:1;
  poly3([[x,y,u],[x+side*1.7,y-.6,u-1.6],[x+side*2,1,z],[x,1,z]],'#688451','#809256',.72,.45)
 }
}
function footStones(shore){
 let index=0;
 for(const [x,z,w,h] of shore){
  const q=project([x,.4,z]),j=index++;
  at(q[0],q[1],.17*(j%3-1),()=>{
   const f=P('M-13 2Q-12 -6 -7 -8Q-1 -11 5 -7Q11 -6 14 2Q3 4 -9 4Z');
   path(f,ln(-12,-7,13,3,'#c5ccb1','#a5b49c','#899e92'),'#94ad96',.83);
   path('M-8 -3Q-3 -8 1 -6Q8 -5 12 -1',null,'#e1e3bf8e',1.1);
  },w/13,h/9);
 }
}
function waterfall(){
 const top=[[273,172,-161],[273,163,-160],[270,144,-151],[266,119,-140],[264,103,-134],[259,83,-129],[257,61,-118],[255,38,-111],[253,17,-105],[256,.8,-100]];
 const w=[10.5,13,15.8,17.5,18,19,21,22,23,27];
 const r=top.map(([x,y,z],i)=>[x-w[i]*.59,y,z+2.4]).concat(top.map(([x,y,z],i)=>[x+w[i]*.5,y,z+2.2]).reverse());
 const a=project(top[0]),b=project(top.at(-1));
 const gutter=top.map(([x,y,z],i)=>[x-w[i]*.81,y,z+1.8]).concat(top.map(([x,y,z],i)=>[x+w[i]*.66,y,z+2]).reverse());
 poly3(gutter,ln(a[0],a[1],b[0],b[1],'#5d9282','#397e8b','#549ca7','#73aeb3'),'#477f87',.68,.80);
 poly3(r,ln(a[0],a[1],b[0],b[1],'#98d1c3','#67b5b5','#4c9da9','#a9d7ca'),'#9fcbaf',.51,.81);
 line3(top.map(([x,y,z],i)=>[x+.6*sin(i),y,z+3.4]),'#dcead0a3',1.5);
 line3(top.map(([x,y,z],i)=>[x+3.9,y,z+3.1]),'#327f9780',.93);
 line3(top.map(([x,y,z],i)=>[x-4.2-i*.14,y,z+3.25]),'#b9ddd0a9',1.47);
 ob(b[0]+2,b[1]+1,10,3.5,rg(b[0],b[1]+1,12,'#d4e7cdb9','#b8d7c000'));
}
function leftForegroundCreases(){
 const lines=[
  [[-367,.95],[-323,.06],[-307,.35],[-266,.98],[-319,1.05]],
  [[-309,.99],[-273,.01],[-257,.07],[-235,.39],[-269,.87],[-293,1.01]],
  [[-252,.96],[-226,.1],[-207,.09],[-181,.48],[-176,1.0]],
 ];
 c.save();
 for(const [i,item] of lines.entries()){
  const list=item.map(([x,y])=>surfaceAt(frontLeft,x,y)),p=list.map(project),a=p[1],b=p.at(-1);
  poly(p,ln(a[0],a[1],b[0],b[1],...(i===1?['#c8c66caa','#a1af5a62','#788b412d']:['#384f379b','#5b743668','#b3b85b4d'])),null,1,.36);
 }
 c.restore();
}
function cliffs(){
 layerCliff(backLeft,1);
 layerCliff([[-97,-207,-221,27],[-75,-195,-212,56],[-40,-178,-206,85],[-21,-174,-219,94],[3,-169,-225,90],[26,-165,-220,74],[56,-157,-201,56],[79,-153,-196,38]],1);
 layerCliff(rightRidge,0);layerCliff(rightApron,3);
 waterfall();layerCliff(rightMid,2);layerCliff(rightSpur,0);
 layerCliff(frontLeft,2);leftForegroundCreases();layerCliff(foothillLeft,3);
 footStones([
 [-386,-89,9,4],[-361,-88,15,7],[-344,-88,11,5],[-319,-86,10,5],[-297,-84,15,7],[-280,-86,13,6],[-256,-85,9,5],[-226,-86,11,7],[-205,-85,10,6],[-181,-88,9,4],[-146,-89,9,5],
 [-35,-157,13,5],[-17,-154,8,4],[115,-103,13,5],[132,-98,4,4],[146,-94,7,7],[179,-89,12,6],[195,-87,7,5],[211,-90,10,5],[233,-88,9,5],[270,-85,14,6],[285,-82,9,4],[297,-72,10,6],[326,-57,9,4],[368,-21,13,5],[386,-16,8,5],[411,8,16,7]
 ]);
 const birds=[[133,72,-144,7,.19],[151,84,-146,6.6,-.26],[170,78,-137,6.5,.14],[179,67,-134,5.8,.13],[190,89,-139,6.3,-.19],[203,92,-138,7.1,-.33],[284,52,-104,5.0,.34],[236,42,-113,5.0,.27]];
 for(const [x,y,z,s,a] of birds){
  const q=project([x,y,z]);at(q[0],q[1],a,()=>path('M-8 -.7Q-4 -3 0 1.3Q4 -5 8 -4.5Q5 -1 1 3.1L-1 3Q-4 0 -8 -.7Z','#ecedcc'),s/8);
 }
}
const tower={x:-4,z:31,base:60,top:45,body:287};
function towerWidth(y){return mix(tower.base,tower.top,y/tower.body)}
const sides=[[-1,-1],[1,-1],[1,1],[-1,1]],
normals=[[0,-1],[1,0],[0,1],[-1,0]];
function face(j,u,y,w=towerWidth(y)){
 const a=sides[j],b=sides[(j+1)%4];return [tower.x+mix(a[0],b[0],u)*w,y,tower.z+mix(a[1],b[1],u)*w]
}
function onface(j){const n=normals[j];return -sin(camera.yaw)*n[0]+cos(camera.yaw)*n[1]>0}
function jDepth(j,y,w){return project(face(j,.5,y,w))[2]}
function faceStrip(j,u0,u1,y0,y1,w0,w1){
 return [face(j,u0,y0,w0),face(j,u1,y0,w0),face(j,u1,y1,w1),face(j,u0,y1,w1)]
}
function frameFace(j,u0,u1,y0,y1,w0,w1,f,s,line=1,grain=0){
 const ws=faceStrip(j,u0,u1,y0,y1,w0,w1),q=ws.map(project);
 poly(q,typeof f==='function'?f(q):f,s,line,grain)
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
 const lime=ln(q[0]-7,q[1]+12,q[0]+10,q[1]-15,'#c3b76b','#e4d586','#f0e788','#ded982');
 ob(q[0],q[1]+2,9.3,13.9,lime,'#a5a26a',.92);
 ob(q[0]-2.7,q[1]-3,3.55,7.4,'#f8ed9aa4');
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
 for(const h of [12,29]){
   const q=fencePts.map(v=>[v[0],h,v[2]]);line3(q,'#587e72a7',8.55);line3(q,'#ebede1',6.49)
 }
 const posts=[[-165,71],[-152,91],[-135,116],[-107,125],[-74,136],[-43,136],[-11,136],[21,136],[55,137],[89,137],[120,135]];
 for(let i=0;i<posts.length;i++){
   const [x,Y]=posts[i],w=i%3===0?9.0:7.6,Hh=43-i*.19;
   const p=[[x-w*.50,0,Y],[x+w*.50,0,Y+1],[x+w*.54,Hh-2,Y+1],[x+w*.18,Hh+2,Y],[x-w*.50,Hh,Y]];
   poly3(p,ln(project(p[0])[0],project(p[0])[1],project(p[3])[0],project(p[3])[1],'#91a6a4','#d7dfd9','#fafaf3'),'#809695',.91,.65)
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
function openFrame(yaw=0,tilt=0,lamp=0,beam=.5){
 camera={yaw:-.52+yaw,tilt:.346+tilt,scale:1,Y:467,dx:0};
 const probes=[[-HW,0,-DEP],[HW,0,-DEP],[HW,0,DEP],[-HW,0,DEP],[-375,35,-136],[387,113,-65],[451,0,138],[tower.x,406,tower.z]];
 function bounds(){
  const q=probes.map(project);return [min(...q.map(p=>p[0])),max(...q.map(p=>p[0])),min(...q.map(p=>p[1])),max(...q.map(p=>p[1]))]
 }
 let [lo,hi,t,b]=bounds();camera.scale=min(1,(W-40)/max(1,hi-lo),(H-57)/max(1,b-t));
 [lo,hi,t,b]=bounds();camera.dx=lo<18?18-lo:hi>W-18?W-18-hi:0;
 camera.Y+=b>H-39?H-39-b:t<37?37-t:0;
 deck();blankPullTab();cliffs();
 const p=project([tower.x+10,0,tower.z+36]);
 c.save();c.translate(p[0],p[1]);c.scale(1,.315);
 ob(0,0,116,110,rg(-11,0,113,'#28484a77','#4b654f3c','#40665900'));c.restore();
 lighthouse(lamp,beam);fencing();
}
function coverFrame(){
 const s=.975,u=421*s,h=588*s,left=(W-u)/2,y=(H-h)/2-12;
 c.save();c.translate(left+u*.42,y+h+6);c.scale(1,.10);
 ob(0,0,u*.58,u*.58,rg(0,0,u*.58,'#2f504751','#456e5f2d','#4b6f5f00'));c.restore();
 c.save();c.translate(left+u/2,y+h/2);c.rotate(-.018);
 c.save();sh(9,1,5,'#345a5765');
 path('M'+(-u/2+4)+' '+(-h/2-4)+'H'+(u/2-4)+'V'+(h/2+3)+'H'+(-u/2+4)+'Z','#216c80','#275e6c',1.7);c.restore();
 c.drawImage(COVER.el,-u/2,-h/2,u,h);
 path('M'+(-u/2)+' '+(-h/2)+'H'+(u/2)+'V'+(h/2)+'H'+(-u/2)+'Z',null,'#598e8c',1.2);c.restore()
}
function draw(v,yaw,tilt,lamp=0,beam=.5){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,coast.width,coast.height);
 const {r,s,x,y}=view;if(!view.w||!view.h)return;
 c.setTransform(r*s,0,0,r*s,r*x,r*y);c.imageSmoothingEnabled=true;c.lineJoin='round';c.lineCap='round';
 if(v<.999){c.globalAlpha=1-v;openFrame(yaw,tilt,lamp,beam)}
 if(v>.001){c.globalAlpha=v;coverFrame()}
 c.globalAlpha=1;
}
let phase=0,yaw=0,tilt=0,transition=null,glow=null,pointer=null,visible=true,raf=0,content={};
const lampBtn=$('glow'),lampText=lampBtn.querySelector('span'),togText=toggle.querySelector('span'),ease=t=>t*t*(3-2*t);
function speak(){
 const name=String(content.name??'').trim(),from=String(content.from??'').trim(),viewing=phase<.5;
 $('to').textContent=name?name+'，生日快乐':'生日快乐';
 $('signature').textContent=from?'— '+from:'';
 $('note').textContent=viewing?(String(content.blessing??'').trim()||'愿海风吹来的每一程，都有一盏灯为你亮着。'):'打开海岸纸雕，看看写给你的生日祝福。';
 $('hint').textContent=viewing?'拖动查看灯塔侧面，也可以点一阵微光。':'封面印着舵轮、螃蟹与银锚。';
 togText.textContent=transition?(transition.to===1?'转到封面':'转回海岸'):viewing?'看封面':'回到海岸';
 toggle.setAttribute('aria-disabled',transition?'true':'false');
 lampBtn.hidden=!viewing;
 lampText.textContent=glow?'灯塔亮着':'点亮灯塔';
 lampBtn.setAttribute('aria-disabled',glow||transition?'true':'false');
 inspect.setAttribute('aria-pressed',viewing?'true':'false');
 inspect.setAttribute('aria-label',viewing?'立体灯塔已展示，拖动可换角度，轻点或按回车看封面':'海洋图案封面，轻点或按回车回到立体海岸')
}
function status(){
 const vs=transition?'changing':pointer?.moved?'rotating':phase>.5?'cover':'open';
 const moving=transition||pointer?.moved||(glow&&!glow.static)?'moving':'still';
 for(const [k,v] of [['state',vs],['motion',moving],['angle',String(round(yaw*180/PI))],['lamp',glow?'lit':'quiet']])
  if(stage.dataset[k]!==v)stage.dataset[k]=v;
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
 let lamp=0,beam=.5;
 if(glow){
  const f=clamp((t-glow.start)/glow.d);
  if(f>=1){glow=null;speak()}
  else if(glow.static){lamp=.58;beam=.5}
  else{lamp=sin(PI*f)**1.24;beam=.5-.38*cos(PI*f);request()}
 }
 status();draw(phase,yaw,tilt,lamp,beam)
}
function flip(){
 if(transition)return;
 const to=phase<.5?1:0;
 glow=null;
 if(reduced.matches){phase=to;speak();status();request();return}
 transition={from:phase,to,start:performance.now(),d:510};
 speak();status();request()
}
toggle.onclick=flip;
lampBtn.onclick=()=>{
 if(phase>.5||transition||glow)return;
 glow={start:performance.now(),d:reduced.matches?1050:2510,static:reduced.matches};
 if(glow.static){const held=glow;setTimeout(()=>{if(glow===held){glow=null;speak();status();request()}},held.d)}
 speak();status();request()
};
inspect.addEventListener('pointerdown',e=>{
 if(pointer||transition||e.button!==0)return;
 inspect.setPointerCapture(e.pointerId);pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,tilt,moved:false};inspect.classList.add('active')
});
inspect.addEventListener('pointermove',e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const d=e.clientX-pointer.x,q=e.clientY-pointer.y;
 if(!pointer.moved&&hypot(d,q)<4)return;
 pointer.moved=true;
 if(phase<.5){
  yaw=clamp(pointer.yaw+d/max(110,view.w*.48),-.32,.52);
  tilt=clamp(pointer.tilt+q/max(160,view.w*.82),-.115,.195);
  status();request()
 }
});
function release(e,cancel=false){
 if(pointer?.id!==e.pointerId)return;
 const tap=!pointer.moved;pointer=null;inspect.classList.remove('active');
 if(tap&&!cancel)flip();else {status();request()}
}
inspect.addEventListener('pointerup',e=>release(e));
for(const key of ['pointercancel','lostpointercapture'])inspect.addEventListener(key,e=>release(e,true));
inspect.addEventListener('keydown',e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)flip();return}
 if(phase>.5)return;
 if(e.key==='Home'){e.preventDefault();yaw=tilt=0;status();request();return}
 const ds={ArrowLeft:-.10,ArrowRight:.10,ArrowUp:.07,ArrowDown:-.07}[e.key];
 if(!ds)return;
 e.preventDefault();
 if(['ArrowLeft','ArrowRight'].includes(e.key))yaw=clamp(yaw+ds,-.32,.52);
 else tilt=clamp(tilt+ds,-.115,.195);
 status();request()
});
function resize(){
 const w=coast.clientWidth,h=coast.clientHeight;
 if(!w||!h){view.w=0;stop();return}
 const r=min(2.65,max(1.60,devicePixelRatio||1),1900/max(w,h)),s=min(w/W,h/H);
 view={w,h,r,s,x:(w-W*s)*.5,y:(h-H*s)*.5};
 const rw=round(w*r),rh=round(h*r);
 if(coast.width!==rw||coast.height!==rh){coast.width=rw;coast.height=rh}
 request()
}
new ResizeObserver(resize).observe(coast);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)request();else stop()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else request()});
addEventListener('pagehide',stop);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{
 if(reduced.matches){if(transition){phase=transition.to;transition=null}glow=null;speak();status();request()}
});
function apply(data){content=data??{};speak();request()}
texture();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();window.CardHost.start(apply);
