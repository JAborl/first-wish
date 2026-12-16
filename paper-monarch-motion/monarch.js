// LP2397 visual study: all outlines, colors, perforations and flowers here are original vector work.
const $=id=>document.getElementById(id),stage=$('stage'),model=$('model'),optic=$('optic'),status=$('status');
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
const hind=P('M-5 13Q20 -22 63 -46Q90 -56 113 -58Q120 -64 130 -61Q140 -66 148 -61Q157 -64 166 -57Q177 -62 181 -51Q191 -54 191 -44Q200 -44 196 -32Q202 -33 194 -18Q197 -13 190 -2Q191 8 183 16Q185 22 175 33Q175 41 167 49Q164 59 156 64Q154 74 145 80Q144 90 134 95Q131 103 122 109Q114 120 103 122Q95 133 84 135Q75 145 67 142Q62 136 59 121Q48 114 48 102Q36 96 33 83Q20 78 18 65Q7 60 9 47Q0 34 -5 25Z');
const orangeUpper='M2 19Q60 -61 135 -144Q168 -183 215 -224Q246 -248 285 -266Q284 -240 268 -223Q261 -199 240 -178Q223 -152 202 -135Q186 -114 170 -99Q159 -82 142 -69Q115 -47 91 -31Q60 -10 30 1Z';
const orangeLower='M3 20Q33 -17 69 -35Q105 -52 134 -45Q163 -49 176 -37Q182 -28 176 -15Q174 2 166 14Q159 38 145 56Q125 79 112 93Q91 109 77 118Q68 105 60 91Q50 80 43 67Q26 51 17 37Z';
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
 pt(bg,ln(-432,-286,367,262,'#365a89','#433d84','#634083','#783b90','#57358f'));
 ob(50,16,414,260,rg(50,10,409,'#ac619274','#9c508650','#904ed000'));
 ob(-265,153,260,216,rg(-266,155,270,'#8a51b388','#724ca641','#704ca900'));
 const blues=[
 [-81,-41,1.49,-1.00,0],[-102,-20,1.53,-1.91,0],[-114,53,1.07,-2.23,1],[-176,39,1.43,-1.22,0],[-120,51,1.53,-2.23,0],[-117,3,1.01,-.67,1],
 [54,21,1.76,1.14,0],[101,65,1.29,1.88,0],[89,67,1.27,2.28,0],[112,87,1.06,2.62,1],[148,10,1.43,.93,0],[196,34,1.11,1.72,1],
 [40,84,1.33,2.8,1],[-34,73,1.21,3.39,1],[268,128,.93,1.82,0],[-249,77,1.05,-2.02,0]
 ];
 for(const [x,y,S,a,p] of blues)sprig(x,y,S,a,!!p);
 sprig(-228,-78,.85,-2.04,true);sprig(227,-92,1.06,2.72,true);
 // The bloom is a connected print on both leaves rather than two circles flanking the hinge.
 peony(-141,-108,1.36,-.18,rose);
 peony(121,-124,1.47,-.78,rose);
 peony(-61,-138,1.33,.52,creamRose);
 peony(45,-72,1.42,.43,rose);
 peony(5,-12,1.14,.23,creamRose);
 peony(202,-88,.89,-.44,rose);
 const loose=[
   [-172,-143,.41,-.67],[-106,-23,.35,1.15],[-206,-103,.32,-.31],[159,-18,.34,1.93],
   [107,19,.39,2.46],[11,13,.41,-2.61],[74,-34,.35,2.27],[-56,39,.28,-1.66]
 ];
 for(const [x,y,s,a] of loose)at(x,y,0,()=>bloomPetal(a,2,s,rose[2]));
 for(const a of [[-8,139,.8,-.89],[57,152,.66,.56],[266,49,.61,.88],[-240,30,.64,-.82],[-125,118,.52,2.19],[112,101,.65,2.19]])goldenBud(...a);
 grain(bg,-432,-297,864,594,17950,725,.125);
}
let UPPER,LOWER,INNER,COVER;
function wingStamp(x,y,s,a){
 at(x,y,a,()=>{
  const back=P('M-3 9Q-32 -6 -47 -40Q-59 -67 -49 -84Q-42 -102 -28 -91Q-12 -68 -6 -43Q0 -26 1 6Z');
  pt(back,ln(-52,-75,5,6,'#8570b0','#554182','#32263c'),'#4a315e',1.15);
  pt('M-4 3Q-42 -30 -46 -81Q-23 -67 -9 -37Q-6 -25 -4 3Z',ln(-47,-65,0,10,'#ffd268','#f3a137','#d4632a'),'#542b46',1.2);
  const hind=P('M-2 10Q-24 -9 -51 -15Q-72 -24 -68 -1Q-65 23 -49 23Q-27 30 -2 10Z');
  pt(hind,ln(-61,-15,-3,25,'#8450a0','#583269','#3f2955'),'#653d73',1.75);
  pt('M-7 10Q-37 -15 -55 -8Q-65 6 -45 21Q-25 27 -7 10Z',ln(-54,-8,-8,19,'#ffcc64','#f8a93b','#e87b35'),'#4d2a40',1.2);
  const Edge=P('M0 15Q15 -22 42 -46Q49 -52 55 -49Q56 -45 49 -36Q28 -17 9 9Z');
  pt(Edge,ln(6,13,50,-50,'#312139','#784487','#9e619c'),'#523252',1.05);
  pt('M4 11Q22 -30 48 -44Q42 -30 20 -9Q10 0 4 11Z','#f7923a','#522a48',1.05);
  for(const d of ['M-4 4Q-13 -27 -31 -60M-5 8Q-22 -14 -43 -42M-6 9Q-39 -4 -53 -4M-6 10Q-35 8 -46 20M-9 12Q-22 20 -31 22M5 7L39 -31'])pt(d,null,'#482941',1.6);
  for(const [x,y] of [[-45,-76],[-38,-72],[-31,-63],[-51,-13],[-58,-9],[-60,1],[-55,14],[-49,21],[51,-45],[48,-39],[43,-32]])ob(x,y,1.2,1.75,'#fbe1b2',null,1,.29);
  pt('M-7 21Q-2 7 10 -7Q14 -10 15 -6Q10 7 -3 23Z','#3b253a');
  pt('M10 -6Q12 -27 24 -34M12 -6Q20 -24 36 -26',null,'#50304c',.9)
 },s)
}
function coverPrint(){
 const p=P('M0 -297H432V297H0Z');
 pt(p,ln(2,-297,412,297,'#f9efe2','#f8ecdf','#f2e4d2','#f5e6d6'));
 grain(p,0,-297,432,594,15500,851,.115);
 at(205,-105,0,()=>{
  // Sweep of blue foliage at left, two warm blooms, rounded purple leaflets below right.
  pt('M-31 11Q-66 -10 -101 -37Q-120 -51 -133 -50M-54 1Q-91 -14 -108 2M-43 6Q-83 22 -105 35',null,'#395b806e',1.2);
  const br=[
   'M-72 -13Q-101 -11 -138 -50Q-111 -38 -90 -33Q-80 -28 -72 -13Z',
   'M-63 -13Q-86 -21 -111 -61Q-79 -48 -68 -34Q-62 -24 -63 -13Z',
   'M-55 -8Q-76 -32 -90 -57Q-72 -45 -63 -32Q-54 -18 -55 -8Z',
   'M-61 -6Q-74 -12 -115 2Q-90 -18 -61 -6Z',
   'M-50 1Q-68 -3 -112 22Q-89 -5 -50 1Z',
   'M-45 6Q-63 6 -106 40Q-72 30 -45 6Z',
   'M-40 9Q-55 11 -87 49Q-67 35 -40 9Z',
   'M-45 -3Q-57 -27 -68 -50Q-46 -33 -45 -3Z',
   'M-32 6Q-42 -18 -44 -42Q-28 -21 -32 6Z'
  ];
  br.forEach((part,i)=>pt(part,ln(-135,-33+i*3,-35,15,'#37518a','#446b99','#699fad','#655084')));
  pt('M24 24Q54 20 102 42Q116 45 126 34',null,'#9f629b',2.75);
  for(const [x,y,L,a] of [[51,31,39,-.77],[65,36,41,2.91],[85,38,33,2.36],[106,42,32,1.37],[118,39,31,.78],[116,41,24,2.05],[49,53,32,2.51]]){
   at(x,y,a,()=>{
    const leaf=P('M0 2Q-12 -8 -16 -26Q-21 -39 -11 -43Q1 -47 11 -37Q23 -23 0 2Z');
    pt(leaf,ln(-13,-30,14,-9,'#8766a5','#a667ad','#9e618f'));
    grain(leaf,-18,-47,40,52,150,55,.11)
   },L/42)
  }
  peony(39,-29,.44,.58,creamRose);peony(28,-21,.37,.63,rose);
  peony(-13,23,.52,-.28,rose);peony(13,22,.37,-.44,rose);
  wingStamp(.5,-2,1.02,.285)
 },.99);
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
 const L1=norm([side*251,273,55]),q=[side*.71,-.696,0];
 const fd=mdot(q,L1),flat=norm(q.map((v,i)=>v-L1[i]*fd));
 const c0=cross(L1,flat),sideDepth=c0.map(v=>v*(c0[2]<0?-1:1));
 const E1=norm(flat.map((v,i)=>.53*v+.848*sideDepth[i]));
 const L=norm(L0.map((v,i)=>mix(v,L1[i],p)));
 const r=E0.map((v,i)=>mix(v,E1[i],p)),ld=mdot(r,L);
 const E=norm(r.map((v,i)=>v-L[i]*ld));
 return [L.map((v,i)=>v*ax*.904+E[i]*nx*1.58),L.map((v,i)=>v*ay*.904+E[i]*ny*1.58)]
}
function flightAxes(a,side,p,w){
 if(!w||p<.995)return a;
 // Each sheet pivots at its own glued root. Only vectors rotate, never their origin or the base.
 const q=w*side, pitch=q*.14,co=cos(q),si=sin(q),ct=cos(pitch),st=sin(pitch);
 const x=a[0]*co-a[2]*si,z=a[0]*si+a[2]*co;
 return [x,a[1]*ct-z*st,a[1]*st+z*ct]
}
function wingGeom(t,side,p,isLower,w=0){
 // Undersides follow the moving paper envelope. Lagging pitch/spread keep the tips inboard.
 const a=mix(.025,isLower?1.18:1.34,isLower?p**1.49:p),b=mix(1.54,isLower?.47:.56,isLower?p**1.22:p),sx=.94,sy=isLower?.887:.934;
 const axes=isLower?[[side*cos(b)*sx,sin(b)*cos(a)*sx,sin(b)*sin(a)*sx],[0,-sin(a)*sy,cos(a)*sy]]:foreAxes(side,p);
 const [u,v]=axes.map(vec=>flightAxes(vec,side,p,w*(isLower?.91:1)));
 const origin=[side*(1.4+p*5.8),mix(8,isLower?112:116,p),mix(1,isLower?11:-3,p)];
 const coord=(x,y)=>project(add(origin,u,x,v,y));
 const A=coord(t.x,t.y),B=coord(t.x+t.w,t.y),D=coord(t.x,t.y+t.h),C=coord(t.x+t.w,t.y+t.h);
 const profile=isLower?[[-5,10],[29,-28],[97,-58],[154,-64],[195,-41],[196,-15],[168,50],[134,95],[67,142],[48,107],[27,79],[5,44]]:[[-4,24],[65,-65],[154,-158],[243,-248],[304,-282],[304,-268],[288,-229],[247,-164],[215,-123],[173,-74],[116,-22],[53,8]];
 return {t,q:[A,B,C,D],probe:profile.map(z=>coord(...z)),depth:coord(t.x+t.w*.47,t.y+t.h*.49)[2],side,lower:isLower}
}
function wings(p,t=null){
 const q=[];
 for(const side of [-1,1]){
  const w=t===null?0:paperyPulse(t,side);
  q.push(wingGeom(LOWER,side,p,true,w),wingGeom(UPPER,side,p,false,w))
 }
 q.sort((a,b)=>a.depth-b.depth);
 for(const item of q){
  const {t,q}=item,im=t.img;
  const uv=[[0,0],[im.width,0],[im.width,im.height],[0,im.height]];
  if(p>.7){c.save();c.filter='brightness(.59) saturate(.89)';c.globalAlpha=.71;
    quad(im,uv,q.map(v=>[v[0]+item.side*1.36,v[1]+2.36]));
    c.restore()
  }
  quad(im,uv,q)
 }
 return q.map(item=>item.probe)
}
function paperyPulse(t,side){
 // Two decreasing breaths and a fractional beat of lag, eased to exact rest at both ends.
 if(t<=0||t>=1)return 0;
 const envelope=sin(PI*t)**1.55*(1-.24*t);
 return .235*envelope*sin(TAU*(1.60*t-.04)+(side===1?.32:0));
}
function bone(points,color,w){
 const q=points.map(project);let d='';
 for(const [i,v] of q.entries())d+=(i?'L':'M')+v[0]+' '+v[1];
 pt(d,null,color,w)
}
function body(p){
 if(p<.17)return;
 const h=mix(10,118,p),fade=clamp((p-.17)/.30),f=(1-p)*1.565;
 const bx=mix(.29,1,p),by=mix(.15,1,p**.93),bz=mix(.80,1,p);
 const P3=(x,y,z)=>project([x*bx,h+(y-h)*by,z*bz]);
 c.save();c.globalAlpha=fade;
 // Saddle tabs and legs share the real paper-leaf transform, not a fixed world-floor y.
 // Two small permanent glue points per leaf stay on the cardstock through the fold.
 for(const side of [-1,1]){
  const foot=(u,z,lift=.9)=>add([side*2.55,2+lift,0],[side*cos(f),sin(f),0],u,[0,0,1],z),
        joint=(a,b,t,sag)=>[mix(a[0],b[0],t)*(.90+.10*p),mix(a[1],b[1],t)+sag,mix(a[2],b[2],t)],
        stem=[side*5.8*bx,h-8*by,20*bz],
        stem2=[side*3.8*bx,h-23*by,-19*bz],
        foot1=foot(41.3,83),foot2=foot(33.8,40);
  const leg=[stem,joint(stem,foot1,.46,7.0*p),joint(stem,foot1,.75,4.4*p),foot1],
        second=[stem2,joint(stem2,foot2,.64,8.2*p),foot(29.7,29,1.2),foot2];
  const tab=[joint(stem,foot1,.30,-3.2*p),joint(stem,foot1,.62,-2.0*p),foot(27.6,61),foot(34.1,73),joint(stem,foot1,.66,3.0*p)];
  poly(tab.map(project),side===1?'#b17c8347':'#74466b67','#6e49693d',1);
  bone(leg,'#422946',mix(1.5,3.4,p));bone(second,'#412640',mix(1.3,2.9,p));
  bone(leg.slice(0,3),'#78506c95',.86);
 }
 bone([[-38*p,h+21*by,-30],[0,h+22*by,-31],[38*p,h+21*by,-30]],'#3c2741',1.76);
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
   const ant=[[side*2.5,h+32,-32],[side*8,h+44,-41],[side*13,h+46,-48],[side*17,h+45,-52]].map(([x,y,z])=>[x*bx,h+(y-h)*by,z*bz]);
   bone(ant,'#251b28',1.16)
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
let hitWings=[],hitLeaves=[];
function paperHit(clientX,clientY){
 const b=model.getBoundingClientRect();
 const x=(clientX-b.left-view.x)/view.s,y=(clientY-b.top-view.y)/view.s;
 return [...hitWings,...hitLeaves].some(pts=>{
   let inside=false;
   for(let i=0,j=pts.length-1;i<pts.length;j=i++){
     const [a,b]=pts[i],[c,d]=pts[j];
     if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside
   }
   return inside
 });
}
function exposeTap(q){
 const x=((view.x+q[0]*view.s)/view.w).toFixed(4),y=((view.y+q[1]*view.s)/view.h).toFixed(4);
 if(stage.dataset.tapX!==x)stage.dataset.tapX=x;
 if(stage.dataset.tapY!==y)stage.dataset.tapY=y
}
function draw(p,yaw=0,offset=0,ph=null){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,model.width,model.height);
 const {r,s,x,y}=view;if(!view.w||!view.h)return;
 c.setTransform(r*s,0,0,r*s,r*x,r*y);c.imageSmoothingEnabled=true;c.lineJoin='round';c.lineCap='round';
 const m=clamp(p),f=(1-m)*1.565,k=ease(m);
 camera={yaw:mix(1.50,0,k)+yaw*k,tilt:mix(.16,.35,k)+offset*k,roll:mix(1.59,0,k),center:mix(340,471,k),y0:sin(f)*HW*.48,scale:mix(.86,1,k)};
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
 hitWings=[];
 hitLeaves=ordered.map(g=>[project(add(g.origin,g.u,0,g.v,-DEP)),project(add(g.origin,g.u,HW,g.v,-DEP)),project(add(g.origin,g.u,HW,g.v,DEP)),project(add(g.origin,g.u,0,g.v,DEP))]);
 // Default press point is in the foreground paper leaf, away from fold and edge.
 const g=ordered[1];exposeTap(project(add(g.origin,g.u,HW*.5,g.v,DEP*.12)));
 if(p>.08){hitWings=wings(m,ph);body(m)}
 for(const g of ordered)if(!g.inner&&p<=.70)pageDraw(g);
}

let p=0,yaw=0,tilt=0,anim=null,flight=null,pointer=null,frame=0,visible=true,greeting={};
function words(){
 const n=String(greeting.name??'').trim(),f=String(greeting.from??'').trim(),open=p>.95;
 $('to').textContent=n?n+'，生日快乐':'生日快乐';
 $('signature').textContent=f?'— '+f:'';
 $('note').textContent=open?(String(greeting.blessing??'').trim()||'愿你自在舒展，飞向下一片温柔的春天。'):'展开纸卡，看看藏在蝶翼里的祝福。';
 $('hint').textContent=open?'轻点卡面合上 · 左右拖动换角度':'轻点卡面，展开纸雕。';
 optic.setAttribute('aria-pressed',open?'true':'false');
 optic.setAttribute('aria-label',open?'纸卡已展开，轻点或按回车合上，左右拖动换角度':'贺卡封面，轻点或按回车展开');
}
function metadata(){
 const state=anim?'folding':pointer?.moved?'rotating':p>.95?'open':'cover';
 const wing=flight?(flight.active?'moving':'waiting'):'still';
 const motion=anim||flight?.active||pointer?.moved?'moving':'still';
 for(const [k,v] of [['state',state],['motion',motion],['flight',wing],['fold',String(round(p*100))],['angle',String(round(yaw*180/PI))]]){
   if(stage.dataset[k]!==v)stage.dataset[k]=v
 }
}
function request(){if(visible&&!document.hidden&&!frame&&view.w&&view.h)frame=requestAnimationFrame(tick)}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
function wingCue(t){
 if(reduced.matches){
  flight=null;status.textContent='纸卡已展开，蝶翼保持静止。';
  stage.dataset.response='static';return
 }
 flight={start:t+520,duration:2340,active:false};
}
function tick(t){
 frame=0;if(!visible||document.hidden)return;
 if(anim){
  const a=anim,f=clamp((t-a.start)/a.duration);
  p=mix(a.from,a.to,f);
  if(f===1){
    p=a.to;anim=null;words();
    if(p===1)wingCue(t);
    else status.textContent='纸卡已合上。';
  }else request()
 }
 let ph=null;
 if(flight){
  const f=(t-flight.start)/flight.duration;
  if(f>=1){flight=null;status.textContent='蝶翼回到原位。'}
  else{
   if(f>=0){
    if(!flight.active){flight.active=true;status.textContent='蝶翼轻轻摆动。';stage.dataset.response='flutter'}
    ph=f
   }
   request()
  }
 }
 metadata();draw(p,yaw,tilt,ph)
}
function flip(){
 const to=anim?1-anim.to:p>.5?0:1;
 flight=null;status.textContent='';delete stage.dataset.response;
 if(to===1&&p<.08){yaw=0;tilt=0}
 if(reduced.matches){
  anim=null;p=to;words();
  if(to===1)wingCue(performance.now());
  else status.textContent='纸卡已合上。';
  metadata();request();return
 }
 anim={from:p,to,start:performance.now(),duration:max(33,1320*abs(to-p))};
 metadata();request()
}
optic.addEventListener('pointerdown',e=>{
 if(pointer||e.button!==0||!paperHit(e.clientX,e.clientY))return;
 optic.setPointerCapture(e.pointerId);
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,tilt,moved:false};optic.classList.add('active')
});
optic.addEventListener('pointermove',e=>{
 if(pointer?.id!==e.pointerId)return;
 const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
 if(!pointer.moved&&hypot(dx,dy)<7)return;
 pointer.moved=true;
 if(p<.95||anim)return;
 yaw=clamp(pointer.yaw+dx/max(93,view.w*.44),-.69,.69);
 tilt=clamp(pointer.tilt+dy/max(143,view.w*.80),-.13,.19);
 metadata();request()
});
function release(e,cancel=false){
 if(pointer?.id!==e.pointerId)return;
 const tap=!pointer.moved;pointer=null;optic.classList.remove('active');
 if(tap&&!cancel)flip();else{metadata();request()}
}
optic.addEventListener('pointerup',e=>release(e));
for(const event of ['pointercancel','lostpointercapture'])optic.addEventListener(event,e=>release(e,true));
optic.addEventListener('keydown',e=>{
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)flip();return}
 if(p<.95||anim)return;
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
reduced.addEventListener?.('change',()=>{
 if(!reduced.matches)return;
 if(anim){p=anim.to;anim=null;words()}
 if(p>.95)wingCue(performance.now());
 else flight=null;
 metadata();request();
});
function apply(data){greeting=data??{};words();request()}
prepare();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();window.CardHost.start(apply);
