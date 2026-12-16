// LP2397 visual study: all outlines, colors, perforations and flowers here are original vector work.
const $=id=>document.getElementById(id),stage=$('stage'),model=$('model'),optic=$('optic'),toggle=$('toggle');
const ctx=model.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const W=1000,H=706,HW=432,DEP=297;
const {PI,cos,sin,max,min,abs,round,hypot}=Math,TAU=PI*2;
const P=d=>new Path2D(d),clamp=(v,a=0,b=1)=>min(b,max(a,v)),mix=(a,b,p)=>a+(b-a)*p;
let c=ctx;
function pt(d,f,s,w=1){const p=typeof d==='string'?P(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}return p}
function ob(x,y,rx,ry,f,s,w=1,a=0){const p=new Path2D();p.ellipse(x,y,rx,ry,a,0,TAU);return pt(p,f,s,w)}
const dot=(x,y,r,f,s,w)=>ob(x,y,r,r,f,s,w);
function ramp(g,cs){cs.forEach((v,i)=>Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(cs.length-1),v));return g}
const ln=(a,b,x,y,...cs)=>ramp(c.createLinearGradient(a,b,x,y),cs);
const rg=(x,y,r,...cs)=>ramp(c.createRadialGradient(x,y,0,x,y,r),cs);
function at(x,y,a,fn,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);fn();c.restore()}
function shade(b=0,x=0,y=0,col='#3827416f'){let n=c.getTransform(),k=hypot(n.a,n.b)||1;c.shadowBlur=b*k;c.shadowOffsetX=x*k;c.shadowOffsetY=y*k;c.shadowColor=b||x||y?col:'transparent'}
function tex(x,y,w,h,scale,fn){
 const el=document.createElement('canvas');el.width=Math.ceil(w*scale);el.height=Math.ceil(h*scale);
 const old=c;c=el.getContext('2d');c.setTransform(scale,0,0,scale,-x*scale,-y*scale);
 c.lineJoin='round';c.lineCap='round';fn();c=old;return {img:el,x,y,w,h}
}
function paint(t,dx=t.x,dy=t.y,w=t.w,h=t.h){c.drawImage(t.img,dx,dy,w,h)}
function seed(q){return()=>((q=Math.imul(1664525,q)+1013904223>>>0)/4294967296)}
function grain(p,x,y,w,h,N,j,g=.14){
 const r=seed(j);c.save();c.clip(p);
 for(let n=0;n<N;n++){c.fillStyle=r()>.51?'rgba(255,232,192,'+g+')':'rgba(65,35,65,'+(g*.83)+')';c.fillRect(x+r()*w,y+r()*h,r()*2+.4,r()*.97+.33)}
 c.restore()
}
const fore=P('M-1 20C26 -20 87 -83 139 -143C180 -188 226 -233 270 -268Q282 -278 294 -280Q305 -282 304 -271Q301 -263 298 -256Q295 -247 289 -245Q291 -235 284 -229Q283 -216 275 -212Q273 -200 265 -194Q267 -186 258 -180Q254 -169 248 -165Q246 -155 236 -150Q235 -141 227 -137Q226 -128 216 -123Q214 -112 205 -109Q204 -101 194 -95Q190 -85 182 -82Q180 -72 170 -69Q166 -60 158 -58Q153 -48 143 -45Q139 -38 130 -33Q126 -25 116 -25Q111 -15 100 -15Q94 -6 83 -7Q74 1 64 1Q58 10 43 11Q29 19 -1 25Z');
const hind=P('M-5 13Q17 -25 63 -46Q90 -58 114 -59Q119 -65 131 -62Q138 -65 145 -61Q158 -66 164 -57Q177 -59 181 -50Q192 -51 193 -41Q201 -38 196 -26Q201 -19 194 -11Q197 0 188 3Q191 16 182 21Q186 32 174 38Q178 48 166 54Q164 63 156 66Q157 75 146 82Q146 92 134 97Q132 105 122 112Q114 123 102 125Q99 135 81 134Q64 125 58 114Q46 108 47 96Q33 90 31 81Q18 78 17 64Q8 60 9 48Q-1 35 -5 25Z');
const orangeUpper='M2 19Q60 -61 135 -144Q168 -183 215 -224Q246 -248 285 -266Q284 -240 268 -223Q261 -199 240 -178Q223 -152 202 -135Q186 -114 170 -99Q159 -82 142 -69Q115 -47 91 -31Q60 -10 30 1Z';
const orangeLower='M3 20Q33 -17 69 -35Q105 -52 134 -45Q163 -49 176 -37Q182 -28 176 -15Q174 2 166 14Q159 38 145 56Q125 79 112 93Q96 109 84 114Q68 103 60 91Q50 80 43 67Q26 51 17 37Z';
function perforate(points,kind){
 const r=seed(kind===1?8869:6261);
 c.save();c.globalCompositeOperation='destination-out';
 for(const [x,y,a] of points){
   const k=.86+r()*.46;
   ob(x,y,(2.15+r()*.95)*k,(3.16+r()*1.45)*k,'#000',null,1,a);
   if(r()>.29){
    const d=5+r()*2.7;ob(x-d*cos(a+.5),y+d*sin(a+.5),1.55+r()*.65,2+r()*1.16,'#000',null,1,a+.09)
   }
 }
 c.restore()
}
function upperWing(){
 const purple=ln(32,6,281,-262,'#221727','#39243f','#593469','#754283','#934b94','#a55b9d');
 pt(fore,purple,'#4d2d59',1.5);
 pt(orangeUpper,ln(28,-22,262,-235,'#e66926','#e9892c','#f5a52c','#ffcb54','#f3bd54'),'#351e2f',2.8);
 c.save();c.clip(P(orangeUpper));
 pt('M-2 25Q109 -90 228 -233Q205 -187 171 -155Q110 -65 35 5Z','#f36c3874');
 pt('M61 -40Q167 -120 255 -229Q235 -183 192 -147Q133 -83 61 -40Z','#ffde6f5a');
 const main=[
  'M-4 22Q63 -39 120 -93Q172 -151 257 -238',
  'M-5 21Q77 -43 147 -91Q201 -124 240 -177',
  'M-2 24Q72 -25 127 -52Q175 -72 196 -107',
  'M145 -92Q176 -122 206 -158Q224 -187 235 -213',
  'M171 -139Q212 -183 239 -225L265 -256',
  'M202 -154Q233 -181 253 -210Q266 -224 278 -245',
  'M116 -57Q145 -60 166 -73M146 -91Q162 -103 182 -109'
 ];
 for(let i=0;i<main.length;i++)pt(main[i],null,ln(5,23,247,-236,'#29172a','#4d2a42','#543349'),i<3?6.25:4.2);
 c.restore();
 const edge=[[295,-271,-.54],[292,-260,-.50],[286,-248,-.52],[282,-236,-.41],[277,-223,-.60],[270,-211,-.68],[263,-199,-.62],[255,-187,-.61],[247,-176,-.71],[239,-166,-.69],[231,-156,-.6],[223,-145,-.70],[213,-133,-.68],[204,-124,-.69],[196,-113,-.8],[186,-103,-.8],[177,-95,-.86],[168,-86,-.8],[156,-76,-.86],[147,-66,-.91],[136,-57,-.95],[126,-49,-.95],[115,-39,-.98],[105,-32,-1.0],[92,-25,-1.1]];
 const back=[[278,-268,.66],[264,-257,.77],[249,-247,.75],[234,-235,.69],[218,-222,.64],[200,-203,.63],[186,-189,.67],[171,-175,.7]];
 const r=seed(702);
 for(const [x,y,a] of [...edge,...back]){
  at(x-4,y+2,a,()=>ob(0,0,4.8+r()*2,6+r()*1.5,'#bb70ac38'))
 }
 grain(fore,-5,-285,315,310,2950,99,.18);
 perforate([...edge,...back],1)
}
function lowerWing(){
 const iris=ln(8,-32,178,103,'#422549','#482747','#6c3a76','#814680','#914e87');
 pt(hind,iris,'#573365',1.6);
 pt(orangeLower,ln(18,-8,155,78,'#e3692a','#ef9230','#f5aa3a','#f9c356','#ffc75a'),'#4b2a41',2.85);
 c.save();c.clip(P(orangeLower));
 pt('M0 21Q65 -28 160 -39Q117 -15 48 22Z','#ffdb6d69');
 pt('M8 16Q58 23 83 62Q92 83 84 114Q53 95 26 64Z','#ee723a59');
 const ribs=[
  'M3 18Q39 6 78 -15Q125 -36 170 -36',
  'M3 21Q39 18 70 20Q119 14 178 -11',
  'M4 24Q45 26 76 46Q120 46 163 28',
  'M6 27Q45 41 62 64Q87 75 134 72',
  'M6 28Q37 41 53 67Q75 91 80 112',
  'M78 -15Q94 -8 108 12Q115 30 116 38M118 14Q136 15 153 18',
  'M67 47Q82 42 95 46Q102 57 107 75M91 73Q98 85 111 94',
  'M127 -30Q140 -21 148 -13L179 -18'
 ];
 for(let n=0;n<ribs.length;n++)pt(ribs[n],null,ln(1,18,159,39,'#342034','#512a46','#654264'),n<5?5.8:4.9);
 c.restore();
 const edge=[[80,125,.2],[92,125,.36],[105,115,.45],[117,105,.5],[129,95,.65],[140,84,.61],[150,72,.69],[160,62,.66],[170,49,.68],[177,35,.74],[184,21,.7],[189,7,.7],[190,-8,.72],[190,-24,.91],[186,-36,1.1],[178,-45,1.2],[168,-51,1.23],[153,-54,1.25],[140,-55,-1.3],[124,-54,-1.2],[111,-51,-1.1],[98,-48,-1.0],[66,111,-.3],[56,98,-.5],[47,85,-.4],[35,73,-.48]];
 for(const [x,y,a] of edge)at(x,y,a,()=>ob(0,0,5,7,'#bc73af59'));
 grain(hind,-7,-68,208,218,2130,810,.18);
 perforate(edge,0)
}

function bloomPetal(angle,n,s,palette){
 const p=P(n%3===0?'M0 0Q-26 -3 -46 -36Q-68 -61 -55 -87Q-45 -100 -27 -94Q-9 -105 9 -101Q25 -102 39 -93Q59 -89 65 -65Q62 -35 32 -17Q18 -6 0 0':n%3===1?'M0 0Q-36 -13 -51 -45Q-62 -74 -45 -89Q-34 -99 -16 -94Q-2 -104 16 -96Q36 -98 48 -83Q62 -68 49 -44Q24 -18 0 0':'M0 0Q-42 -16 -52 -41Q-71 -69 -52 -86Q-42 -96 -24 -95Q-8 -100 9 -97Q32 -103 45 -88Q66 -87 67 -58Q59 -27 27 -14Q10 -4 0 0');
 at(0,0,angle,()=>{
  const [a,b,d,e]=palette;
  pt(p,ln(-8,1,9,-102,a,b,d,e));
  c.save();c.clip(p);
  pt('M0 0Q-28 -21 -39 -63Q-41 -83 -25 -98Q-2 -101 10 -94Q-7 -91 -12 -78Q-10 -58 9 -23Z','#fff2ce56');
  pt('M0 -3Q15 -21 23 -41Q37 -68 44 -85Q53 -70 50 -60Q42 -33 17 -11Z','#ac5f7c29');
  for(let j=-7;j<=7;j++){
    const x=j*6.1;
    pt('M'+j*.55+' -1Q'+x*.32+' -31 '+x*.65+' -55Q'+x*.91+' -76 '+x+' -92',null,j%2?'#fff4d951':'#bc7f8760',1.0)
  }
  c.restore();grain(p,-64,-105,130,111,190,n+172,.17)
 },s)
}
const rose=[
 ['#9a426d','#c36588','#e59ab0','#f9c9c7'],
 ['#9b466f','#d27a9b','#edaabb','#f8c9c4'],
 ['#ac5579','#d986a4','#f3acbc','#ffd3c6'],
 ['#bd678b','#e493a6','#f0adc0','#ffe0c4']
];
const creamRose=[
 ['#a55e68','#cf8e86','#eeb6a1','#f7d4af'],
 ['#b16d76','#d89690','#f9bea7','#f9d9b9'],
 ['#c7857c','#efaa93','#f9ccaa','#ffe2bf'],
 ['#c88b7b','#eab6a0','#fadcab','#fff2c6']
];
function peony(x,y,scale,a,pal=rose){
 at(x,y,a,()=>{
  for(let row=0;row<5;row++){
   const n=[9,8,8,7,6][row],r=[1.04,.91,.75,.56,.37][row];
   for(let i=0;i<n;i++)bloomPetal(i*TAU/n+.26*row,(i+row)%3,r*(.87+((i*13+row)%8)*.027),pal[min(3,row)]);
  }
  const rand=seed(4);
  for(let j=0;j<43;j++){const a=rand()*TAU,r=8+rand()*20;
   const x=cos(a)*r,y=sin(a)*r;
   pt('M'+x*.47+' '+y*.64+'L'+x+' '+y,null,'#cc917c',1.23);
   ob(x,y,.9+rand()*1.4,1.5+rand()*1.1,j%2?'#ebc485':'#ffe1a3','#d69c73',.35,a)
  }
 },scale)
}
function blueLeaf(x,y,L,a,purple=false){
 at(x,y,a,()=>{
  const p=P('M0 0C-17 -14 -23 -44 0 -102Q27 -63 18 -36Q14 -14 0 0Z');
  pt(p,purple?ln(-16,-41,12,-69,'#704788','#a15f9f','#8a64a6'):ln(-20,-46,17,-62,'#337688','#5bb0b0','#5b8f9f','#305d83'));
  pt('M0 0Q19 -28 13 -56Q9 -83 0 -102Q-6 -53 0 0','#3f416747');
  pt('M0 -4Q6 -46 0 -94M3 -43Q-9 -49 -14 -59M3 -59Q11 -67 13 -74',null,purple?'#d396b189':'#a5c9b67a',1.2)
 },L/100)
}
function sprig(x,y,s,a,purple=false){
 at(x,y,a,()=>{
   pt('M1 0Q38 -68 13 -178',null,purple?'#ae74a0':'#5b9eae',3.7);
   for(let j=0;j<8;j++){
    const yy=-17-j*21,xx=13+8*sin(j*.55),side=j%2?1:-1;
    blueLeaf(xx,yy,76-j*5,side*(1.15-.065*j),purple)
   }
   blueLeaf(14,-158,54,-.09,purple)
 },s)
}
function goldenBud(x,y,s,a){
 at(x,y,a,()=>{
  pt('M0 0Q16 -48 -7 -94M4 -32Q26 -45 32 -67M1 -51Q-21 -54 -34 -73M2 -57Q24 -81 25 -95',null,'#c89d68',3.9);
  for(const [x,y,b] of [[-8,-95,-.3],[31,-70,.59],[-33,-74,-.7],[24,-96,.37],[13,-72,.12]])at(x,y,b,()=>ob(0,0,8,4.5,ln(-8,-5,7,5,'#dec98d','#f3d5a2','#ce9476')))
 },s)
}
function basePrint(){
 const bg=P('M-432 -297H432V297H-432Z');
 pt(bg,ln(-436,-232,405,227,'#334783','#533c87','#77438b','#62438a','#383981'));
 ob(112,-85,359,298,rg(111,-78,370,'#95609b60','#a7708d40','#793c9c00'));
 ob(-270,167,298,221,rg(-266,155,297,'#844eaa88','#714aab41','#704ca900'));
 const plants=[
 [-159,52,1.51,-1.18,0],[-118,26,1.3,-2.04,0],[-133,39,1.14,-2.35,1],[-222,132,1.32,-1.22,0],[-84,108,.95,2.4,1],[-197,30,.93,-.55,1],[-198,38,1.33,-.85,0],
 [117,63,1.38,1.12,0],[189,54,1.14,1.56,1],[145,66,1.33,2.08,0],[157,87,1.06,2.62,1],[159,10,1.24,.79,0],[229,34,1.05,1.98,0],[111,146,.79,2.43,1],[265,153,.80,1.2,0]
 ];
 for(const [x,y,S,a,p] of plants)sprig(x,y,S,a,!!p);
 sprig(-258,-145,.86,-2.23,true);sprig(252,-138,.94,2.27,true);
 peony(-195,-101,1.52,-.24,rose);peony(-65,-95,1.03,.76,creamRose);
 peony(147,-113,1.58,.27,rose);peony(213,-38,1.38,-.63,creamRose);
 peony(90,-29,.98,.36,rose);peony(-243,14,.64,-.54,creamRose);
 for(const a of [[-13,125,.76,-.78],[63,171,.62,.57],[265,38,.66,1.11],[-277,28,.73,-.92],[-107,129,.45,2.13],[94,94,.51,2.49]])goldenBud(...a);
 grain(bg,-432,-297,864,594,16000,725,.19);
}
let UPPER,LOWER,INNER,COVER;
function wingStamp(x,y,s,a){
 at(x,y,a,()=>{
  const back=P('M-3 9Q-32 -6 -47 -40Q-59 -67 -49 -84Q-38 -91 -26 -74Q-11 -55 -6 -43Q0 -26 1 6Z');
  pt(back,ln(-52,-75,5,6,'#895095','#4e356e','#362638'),'#4a315e',1.45);
  pt('M-4 3Q-42 -30 -46 -72Q-23 -65 -9 -37Q-6 -25 -4 3Z',ln(-47,-65,0,10,'#ffd268','#f3a137','#d4632a'),'#542b46',1.2);
  const hind=P('M-2 10Q-24 -9 -51 -15Q-65 -16 -64 -3Q-64 19 -46 28Q-25 35 -2 10Z');
  pt(hind,ln(-61,-15,-3,25,'#8450a0','#583269','#3f2955'),'#653d73',1.75);
  pt('M-7 10Q-37 -15 -55 -8Q-65 6 -45 21Q-25 27 -7 10Z',ln(-54,-8,-8,19,'#ffcc64','#f8a93b','#e87b35'),'#4d2a40',1.2);
  const Edge=P('M0 15Q15 -22 42 -46Q49 -52 55 -49Q56 -45 49 -36Q28 -17 9 9Z');
  pt(Edge,ln(6,13,50,-50,'#312139','#784487','#9e619c'),'#523252',1.05);
  pt('M4 11Q22 -30 48 -44Q42 -30 20 -9Q10 0 4 11Z','#f7923a','#522a48',1.05);
  for(const d of ['M-4 4Q-13 -27 -31 -60M-5 8Q-22 -14 -43 -42M-6 9Q-39 -4 -53 -4M-6 10Q-35 8 -46 20M-9 12Q-22 20 -31 22M5 7L39 -31'])pt(d,null,'#482941',1.6);
  for(const [x,y] of [[-45,-76],[-38,-72],[-31,-63],[-51,-13],[-58,-9],[-60,1],[-55,14],[-49,21],[51,-45],[48,-39],[43,-32]])ob(x,y,1.2,1.75,'#fbe1b2',null,1,.29);
  pt('M-7 21Q-2 7 10 -7Q14 -10 15 -6Q10 7 -3 23Z','#3b253a');
  pt('M10 -6Q12 -23 26 -29M12 -6Q18 -21 35 -25',null,'#66426a',1.25)
 },s)
}
function coverPrint(){
 const p=P('M0 -297H432V297H0Z');
 pt(p,ln(2,-297,412,297,'#f8eedc','#f4e7d8','#f9eddd','#eadac5'));
 grain(p,0,-297,432,594,12800,851,.16);
 const k=1;
 at(214,-100,.1,()=>{
  sprig(-10,37,.53,-1.23,false);sprig(10,31,.60,1.98,true);sprig(-4,25,.53,1.87,true);
  peony(-10,9,.49,-.29,rose);peony(29,-21,.43,.61,creamRose);peony(10,33,.38,.0,rose);
  wingStamp(-4,0,1.03,.18)
 },k);
}
function prepare(){
 UPPER=tex(-9,-292,323,325,2.42,upperWing);
 LOWER=tex(-10,-72,218,216,2.45,lowerWing);
 INNER=tex(-HW,-DEP,2*HW,2*DEP,1.86,basePrint);
 COVER=tex(0,-DEP,HW,2*DEP,1.96,coverPrint)
}

let camera={yaw:0,tilt:.34,roll:0,center:474,y0:0,scale:1};
function project([x,y,z]){
 const {yaw,tilt,roll,center,y0,scale}=camera;
 const yy=y-y0,a=x*cos(yaw)+z*sin(yaw),b=z*cos(yaw)-x*sin(yaw);
 const vertical=-yy*cos(tilt)+b*sin(tilt),depth=yy*sin(tilt)+b*cos(tilt);
 const perspective=scale*(1+depth*.00033);
 return [W/2+(camera.dx||0)+perspective*(a*cos(roll)-vertical*sin(roll)),center+perspective*(a*sin(roll)+vertical*cos(roll)),depth]
}
const add=(o,u,a,v,b)=>[o[0]+u[0]*a+v[0]*b,o[1]+u[1]*a+v[1]*b,o[2]+u[2]*a+v[2]*b];
function poly(points,f,s,w=1){
 if(!points.length)return;
 let d='M'+points[0][0]+' '+points[0][1];
 for(let i=1;i<points.length;i++)d+='L'+points[i][0]+' '+points[i][1];
 pt(d+'Z',f,s,w)
}
function tri(img,src,A,B,D){
 const [o,u,v]=src,ux=u[0]-o[0],uy=u[1]-o[1],vx=v[0]-o[0],vy=v[1]-o[1];
 const det=ux*vy-uy*vx;if(abs(det)<.01)return;
 const a=((B[0]-A[0])*vy-(D[0]-A[0])*uy)/det,b=((B[1]-A[1])*vy-(D[1]-A[1])*uy)/det;
 const cc=((D[0]-A[0])*ux-(B[0]-A[0])*vx)/det,d=((D[1]-A[1])*ux-(B[1]-A[1])*vx)/det;
 c.save();
 const center=[(A[0]+B[0]+D[0])/3,(A[1]+B[1]+D[1])/3];
 const pad=[A,B,D].map(v=>[v[0]+(v[0]-center[0])*.008,v[1]+(v[1]-center[1])*.008]);
 c.beginPath();c.moveTo(...pad[0]);c.lineTo(...pad[1]);c.lineTo(...pad[2]);c.closePath();c.clip();
 c.transform(a,b,cc,d,A[0]-o[0]*a-o[1]*cc,A[1]-o[0]*b-o[1]*d);c.drawImage(img,0,0);
 c.restore()
}
function quad(img,src,q){
 tri(img,[src[0],src[1],src[3]],q[0],q[1],q[3]);
 tri(img,[src[2],src[3],src[1]],q[2],q[3],q[1])
}
function pageGeometry(side,fold){
 const u=[side*cos(fold),sin(fold),0],v=[0,0,1],origin=[side*2.55,2,0];
 const x=side*(-sin(fold));
 const normal=[x,cos(fold),0];
 const Ndot=-sin(camera.yaw)*cos(camera.tilt)*normal[0]+sin(camera.tilt)*normal[1];
 const q=project(add(origin,u,HW*.5,v,0));
 return {side,u,v,origin,normal,inner:Ndot>0,depth:q[2]}
}
function pageDraw(g,face=true){
 const {side,u,v,origin,inner}=g;
 const find=(x,z,dy=0)=>project(add([origin[0],origin[1]+dy,origin[2]],u,x,v,z));
 const quadPts=[find(0,-DEP),find(HW,-DEP),find(HW,DEP),find(0,DEP)];
 const lower=[find(0,-DEP,-4),find(HW,-DEP,-4),find(HW,DEP,-4),find(0,DEP,-4)];
 for(let q=0;q<4;q++){const n=(q+1)%4;poly([quadPts[q],quadPts[n],lower[n],lower[q]],q%2?'#deceb6':'#eadbc2','#bda98c',.85)}
 poly(quadPts,inner?'#674288':'#f4e7d2','#c5b395',2.85);
 if(!face)return;
 const t=inner?INNER:COVER,C=t.img;
 const x0=4,x1=HW-3,z0=-DEP+3,z1=DEP-3;
 const ux=q=>inner?((HW+q*side)/(2*HW))*C.width:(q/HW)*C.width,zz=q=>(q+DEP)/(2*DEP)*C.height;
 for(let j=0;j<7;j++){
  const a=mix(z0,z1,j/7),b=mix(z0,z1,(j+1)/7);
  const src=[[ux(x0),zz(a)],[ux(x1),zz(a)],[ux(x1),zz(b)],[ux(x0),zz(b)]];
  quad(C,src,[find(x0,a),find(x1,a),find(x1,b),find(x0,b)])
 }
 // Surface border and the short pale tangency at the fold.
 poly(quadPts,null,inner?'#dbcca8':'#cfbda4',2.5);
 if(inner){
  const a=find(0,-DEP+2),b=find(0,DEP-2);
  pt('M'+a[0]+' '+a[1]+'L'+b[0]+' '+b[1],null,'#efe4bf',2.08)
 }
}
const norm=q=>{const d=hypot(...q)||1;return q.map(v=>v/d)};
const mdot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function foreAxes(side,p){
 // Long edge holds the familiar high-V tip. The orthogonal span opens in true depth.
 // Stroke lengths are constant; an oblique look changes their projection, not the artwork.
 const ax=304/hypot(304,280),ay=-280/hypot(304,280),nx=-ay,ny=ax;
 const u0=[side*cos(1.54),sin(1.54)*cos(.025),sin(1.54)*sin(.025)],v0=[0,-sin(.025),cos(.025)];
 const L0=norm(add([0,0,0],u0,ax,v0,ay)),E0=norm(add([0,0,0],u0,nx,v0,ny));
 const L1=norm([side*266,273,48]),q=[side*.71,-.696,0];
 const fd=mdot(q,L1),flat=norm(q.map((v,i)=>v-L1[i]*fd));
 const c0=cross(L1,flat),sideDepth=c0.map(v=>v*(c0[2]<0?-1:1));
 const E1=norm(flat.map((v,i)=>.53*v+.848*sideDepth[i]));
 const L=norm(L0.map((v,i)=>mix(v,L1[i],p)));
 const r=E0.map((v,i)=>mix(v,E1[i],p)),ld=mdot(r,L);
 const E=norm(r.map((v,i)=>v-L[i]*ld));
 return [L.map((v,i)=>v*ax*.927+E[i]*nx*1.59),L.map((v,i)=>v*ay*.927+E[i]*ny*1.59)]
}
function wingGeom(t,side,p,isLower){
 const a=mix(.025,isLower?1.18:1.34,p),b=mix(1.54,isLower?.47:.56,p),sx=.94,sy=isLower?.887:.934;
 const [u,v]=isLower?[[side*cos(b)*sx,sin(b)*cos(a)*sx,sin(b)*sin(a)*sx],[0,-sin(a)*sy,cos(a)*sy]]:foreAxes(side,p);
 const origin=[side*(1.4+p*5.8),mix(8,isLower?112:116,p),mix(1,isLower?11:-3,p)];
 const coord=(x,y)=>project(add(origin,u,x,v,y));
 const A=coord(t.x,t.y),B=coord(t.x+t.w,t.y),D=coord(t.x,t.y+t.h),C=coord(t.x+t.w,t.y+t.h);
 return {t,q:[A,B,C,D],probe:[[0,21],[110,-25],[212,-124],[266,-195],[305,-280],[232,-235],[154,-160],[61,-39]].map(z=>coord(...z)),depth:coord(t.x+t.w*.47,t.y+t.h*.49)[2],side,lower:isLower}
}
function wings(p){
 const q=[];
 for(const side of [-1,1]){q.push(wingGeom(LOWER,side,p,true),wingGeom(UPPER,side,p,false))}
 q.sort((a,b)=>a.depth-b.depth);
 for(const item of q){
  const {t,q}=item,im=t.img;
  const uv=[[0,0],[im.width,0],[im.width,im.height],[0,im.height]];
  if(p>.7){c.save();c.filter='brightness(.59) saturate(.89)';c.globalAlpha=.71;
    quad(im,uv,q.map(v=>[v[0]+item.side*1.18,v[1]+2.1]));
    c.restore()
  }
  quad(im,uv,q)
 }
}
function bone(points,color,w){
 const q=points.map(project);let d='';
 for(const [i,v] of q.entries())d+=(i?'L':'M')+v[0]+' '+v[1];
 pt(d,null,color,w)
}
function body(p){
 if(p<.17)return;
 const h=mix(10,118,p),fade=clamp((p-.17)/.30);
 const P3=(x,y,z)=>project([x,y,z]);
 c.save();c.globalAlpha=fade;
 // Two articulated cut-paper saddles meet the stationary cream spine.
 for(const side of [-1,1]){
  const X=side*(10+p*11);
  const leg=[[side*6,h-8,20],[X,h*.51,31],[X*1.27,h*.32,54],[side*(5+p*40),3,83]];
  const second=[[side*4,h-25,-19],[X*.92,h*.39,-6],[X*1.52,4,28],[X*1.76,3,41]];
  bone(leg,'#422946',3.72);bone(second,'#412640',3.12);
  bone(leg.slice(0,3),'#78506c95',1);
 }
 bone([[-38*p,h+21,-30],[0,h+22,-31],[38*p,h+21,-30]],'#3c2741',2);
 const pts=[P3(-5,h+39,-37),P3(-11,h+27,-20),P3(-18,h-6,4),P3(-16,h-25,39),P3(-8,h-45,61),P3(0,h-51,65),P3(12,h-40,54),P3(18,h-15,29),P3(13,h+10,-1),P3(9,h+28,-25),P3(2,h+41,-35)];
 let top=pts[0],base=pts[6];
 c.save();shade(4,2,3,'#271c36bd');poly(pts,ln(top[0]-9,top[1],base[0]+9,base[1],'#191522','#271b2c','#33243b','#392741'),'#3e2848',1.75);c.restore();
 const left=[P3(-3,h+29,-34),P3(-12,h+10,-12),P3(-13,h-24,40),P3(-5,h-43,59),P3(1,h-34,46)];
 poly(left,'#51324f','#291d34',1.15);
 poly([P3(-11,h+9,-14),P3(-3,h+31,-33),P3(1,h+18,-31),P3(-1,h-22,38)],'#312237','#76556e88',.95);
 const face=[P3(0,h+36,-36),P3(8,h+21,-15),P3(12,h-11,16),P3(4,h-35,51),P3(0,h-36,54)];
 poly(face,'#241a2c','#2f213c',1.36);
 const head=P3(0,h+30,-31);
 dot(head[0],head[1],5.8,'#201824','#5d395b',1.35);
 for(const side of [-1,1]){
   const ant=[[side*2.5,h+32,-32],[side*8,h+58,-49],[side*21,h+73,-56],[side*32,h+74,-63]];
   bone(ant,'#251b28',1.75);const z=project(ant[ant.length-1]);dot(z[0],z[1],1.7,'#362638')
 }
 c.restore()
}
function silhouetteShadow(p){
 const o=project([0,0,35]),a=p*170+30,b=p*51+7;
 c.save();c.translate(o[0],o[1]);c.scale(1,b/a);c.globalAlpha=clamp((p-.45)*1.6);
 ob(0,0,a,a,rg(0,0,a,'#30204075','#3d285454','#3d285400'));
 c.restore()
}
let view={w:0,h:0,r:1,s:1,x:0,y:0};
const ease=t=>t*t*(3-2*t);
function draw(p,yaw=0,offset=0){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,model.width,model.height);
 const {r,s,x,y}=view;if(!view.w||!view.h)return;
 c.setTransform(r*s,0,0,r*s,r*x,r*y);c.imageSmoothingEnabled=true;c.lineJoin='round';c.lineCap='round';
 const m=ease(p),f=(1-m)*1.565;
 camera={yaw:mix(1.50,0,m)+yaw*m,tilt:mix(.16,.35,m)+offset*m,roll:mix(1.59,0,m),center:mix(340,471,m),y0:sin(f)*HW*.48,scale:mix(.86,1,m)};
 const ordered=[pageGeometry(-1,f),pageGeometry(1,f)].sort((a,b)=>a.depth-b.depth);
 function bounds(){
   const probes=[];
   for(const g of ordered)for(const u of [0,HW])for(const v of [-DEP,DEP])probes.push(project(add(g.origin,g.u,u,g.v,v)));
   if(m>.33)for(const side of [-1,1])probes.push(...wingGeom(UPPER,side,m,false).probe);
   return [min(...probes.map(q=>q[0])),max(...probes.map(q=>q[0])),min(...probes.map(q=>q[1])),max(...probes.map(q=>q[1]))]
 }
 let [lo,hi,t,b]=bounds();
 camera.scale*=min(1,(W-38)/max(1,hi-lo),(H-49)/max(1,b-t));
 [lo,hi,t,b]=bounds();
 camera.dx=lo<19?19-lo:hi>W-19?W-19-hi:0;
 camera.center+=t<21?21-t:b>H-24?H-24-b:0;
 const o=project([0,0,77]),spread=mix(142,448,m),slim=mix(13,91,m);
 c.save();c.translate(p<.63?o[0]+36*(1-p):o[0],p<.63?min(676,b+5):o[1]+113);c.scale(1,slim/spread);
 ob(0,0,spread,spread,rg(0,0,spread,'#493c4144','#59424d22','#493c4100'));c.restore();
 for(const g of ordered)if(g.inner||p>.70)pageDraw(g);
 silhouetteShadow(m);
 if(p>.08){wings(m);body(m)}
 for(const g of ordered)if(!g.inner&&p<=.70)pageDraw(g);
}

let p=1,yaw=0,tilt=0,anim=null,pointer=null,frame=0,visible=true,greeting={};
const text=$('toggle').querySelector('span');
function words(){
 const n=String(greeting.name??'').trim(),f=String(greeting.from??'').trim(),open=p>.95;
 $('to').textContent=n?n+'，生日快乐':'生日快乐';
 $('signature').textContent=f?'— '+f:'';
 $('note').textContent=open?(String(greeting.blessing??'').trim()||'愿你自在舒展，飞向下一片温柔的春天。'):'展开纸卡，看看藏在蝶翼里的祝福。';
 $('hint').textContent=open?'轻轻拖动，看看蝶翅的另一面。':'象牙色封面上的花与蝶。';
 text.textContent=anim?(anim.to===1?'纸卡展开中':'纸卡合上中'):open?'看封面':'展开纸卡';
 toggle.setAttribute('aria-disabled',anim?'true':'false');
 optic.setAttribute('aria-pressed',open?'true':'false');
 optic.setAttribute('aria-label',open?'已展开，拖动换角度，轻点或按回车看封面':'封面，轻点或按回车展开纸卡');
}
function metadata(){
 const state=anim?'folding':pointer?.moved?'rotating':p>.95?'open':p<.05?'cover':'partial';
 const motion=anim||pointer?.moved?'moving':'still';
 for(const [k,v] of [['state',state],['motion',motion],['fold',String(round(p*100))],['angle',String(round(yaw*180/PI))]]){
   if(stage.dataset[k]!==v)stage.dataset[k]=v
 }
}
function request(){if(visible&&!document.hidden&&!frame&&view.w&&view.h)frame=requestAnimationFrame(tick)}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
function tick(t){
 frame=0;if(!visible||document.hidden)return;
 if(anim){
  const a=anim,f=clamp((t-a.start)/a.duration);
  p=mix(a.from,a.to,ease(f));
  if(f===1){p=a.to;anim=null;words()}else request()
 }
 metadata();draw(p,yaw,tilt)
}
function flip(){
 if(anim)return;
 const to=p>.5?0:1;
 if(reduced.matches){p=to;words();metadata();request();return}
 if(to===1){yaw=0;tilt=0}
 anim={from:p,to,start:performance.now(),duration:1070};
 words();metadata();request()
}
toggle.onclick=flip;
optic.addEventListener('pointerdown',e=>{
 if(pointer||anim||e.button!==0)return;
 optic.setPointerCapture(e.pointerId);
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,tilt,moved:false};optic.classList.add('active')
});
optic.addEventListener('pointermove',e=>{
 if(pointer?.id!==e.pointerId||p<.94)return;
 const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
 if(!pointer.moved&&hypot(dx,dy)<4)return;
 pointer.moved=true;
 yaw=clamp(pointer.yaw+dx/max(93,view.w*.44),-.69,.69);
 tilt=clamp(pointer.tilt+dy/max(143,view.w*.80),-.13,.19);
 metadata();request()
});
function release(e,cancel=false){
 if(pointer?.id!==e.pointerId)return;
 const tap=!pointer.moved;pointer=null;optic.classList.remove('active');
 if(tap&&!cancel)flip();else {metadata();request()}
}
optic.addEventListener('pointerup',e=>release(e));
for(const event of ['pointercancel','lostpointercapture'])optic.addEventListener(event,e=>release(e,true));
optic.addEventListener('keydown',e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)flip();return}
 if(p<.95)return;
 if(e.key==='Home'){e.preventDefault();yaw=0;tilt=0;metadata();request();return}
 const n={ArrowLeft:-.12,ArrowRight:.12,ArrowDown:-.075,ArrowUp:.075}[e.key];
 if(!n)return;
 e.preventDefault();
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw=clamp(yaw+n,-.69,.69);
 else tilt=clamp(tilt+n,-.13,.19);
 metadata();request()
});
function resize(){
 const w=model.clientWidth,h=model.clientHeight;
 if(!w||!h){view.w=0;stop();return}
 const r=min(2.6,max(1.55,devicePixelRatio||1),1900/max(w,h)),s=min(w/W,h/H);
 view={w,h,r,s,x:(w-W*s)*.5,y:(h-H*s)*.5};
 const Wp=round(r*w),Hp=round(r*h);
 if(model.width!==Wp||model.height!==Hp){model.width=Wp;model.height=Hp}
 request()
}
new ResizeObserver(resize).observe(model);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)request();else stop()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else request()});
addEventListener('pagehide',stop);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{if(reduced.matches&&anim){p=anim.to;anim=null;words();metadata();request()}});
function apply(data){greeting=data??{};words();request()}
prepare();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();window.CardHost.start(apply);
