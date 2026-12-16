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
 const p=P('M-421 -294H421V294H-421Z');
 path(p,ln(-420,-284,367,285,'#247f8b','#45b1b8','#62bfc1','#72bfc0','#3d9da5','#318891'));
 for(const [x,y,k,color] of [[-47,48,318,'#ccddd568'],[280,83,215,'#c1ebd652'],[-248,203,215,'#aee5e447'],[265,-182,227,'#7bd0c642'],[3,-255,236,'#144d6480'],[-261,-188,195,'#3374858d'],[329,223,170,'#37859b70']]){
  const clear=color.slice(0,7)+'00';ob(x,y,k,k,rg(x,y,k,color,clear));
 }
 const r=seed(7350);
 for(let i=0;i<1280;i++){
   const x=-414+r()*825,y=-289+r()*582,k=4+r()*38;
   path('M'+x+' '+y+'q'+(k/2)+' '+(r()*4-2)+' '+k+' 0',null,i%3?'#c6e8d93b':'#2b78863e',.72+r()*1.6)
 }
 ob(-2,52,167,108,rg(-7,57,180,'#dde3b8','#c7d9b890','#cee5c200'));
 const island=P('M-155 50Q-137 8 -90 -10Q-39 -32 7 -22Q35 -24 64 -4Q121 0 141 40Q148 61 133 76Q109 107 72 112Q19 124 -24 117Q-76 115 -118 96Q-147 84 -155 50Z');
 path(island,ln(-147,-6,140,105,'#c5d0a1','#e8e0ae','#879d81','#cad2a1'),'#b8d1ae',2.73);
 path('M-139 52Q-111 13 -88 8Q-58 -12 -13 -8Q39 -14 64 7Q117 18 126 47Q141 83 84 102Q40 113 -7 106Q-62 114 -112 85Q-137 74 -139 52Z',ln(-132,-3,129,89,'#728d3b','#88a649','#788d43','#9aa74c','#6f8a3f'));
 path('M-129 46Q-95 8 -29 12Q9 13 57 40Q34 62 -44 58Q-103 51 -129 46Z','#546f376e');
 path('M44 69Q109 72 130 50Q130 79 93 93Q71 103 38 102Z','#b8b95a87');
 for(const [x,y,r,k] of [[103,71,12,1],[90,53,10,2],[-126,46,10,1],[-97,87,10,3],[48,105,11,2]])stone(x,y,r,k);
 boat(-251,74,.69,-.17);boat(-254,141,.84,.135);
 for(const a of [[262,133,1.03,-.37],[270,181,.66,.14],[183,179,.78,.32],[193,211,.65,.22],[302,202,.59,-.14]])fish(...a);
 fibers(p,-421,-294,842,588,27200,193,.18);fibers(island,-153,-23,313,157,2412,50,.19);
}
function oakWheel(x,y,r,a){
 at(x,y,a,()=>{
  const wood=ln(-79,-83,73,84,'#7c4b38','#c58050','#a05d43','#db9d65','#714635');
  for(let i=0;i<8;i++)at(0,0,i*TAU/8,()=>{
   path('M-4 -20L-5 -99Q-7 -108 0 -111Q8 -108 5 -99L4 -20Z',wood,'#714b40',1.9);
   path('M-1 -26V-104',null,'#eccb9a8f',1.45);
  });
  const ring=new Path2D();ring.arc(0,0,84,0,TAU);ring.moveTo(67,0);ring.arc(0,0,67,0,TAU,true);
  c.save();sh(6,1,4,'#154b5d93');path(ring,wood,'#6e5141',2.5);c.restore();ob(0,0,79,79,null,'#e3aa7d',2.4);ob(0,0,70,70,null,'#805441',1.7);
  dot(0,0,27,ln(-24,-20,24,24,'#bd884f','#f0bd76','#98603b'),'#6f5242',2.05);
  dot(0,0,11,'#655044','#eec18a',2.2);
  for(let j=0;j<8;j++)dot(19*cos(j*TAU/8),19*sin(j*TAU/8),2.9,'#6d554a','#e8ad77',.65)
 },r/84)
}
function shell(x,y,r,a,color=0){
 at(x,y,a,()=>{
  const d=P('M0 1Q-24 3 -36 -19Q-43 -40 -17 -49Q-1 -55 16 -47Q40 -39 39 -20Q28 5 0 1Z');
  const pal=color?['#c65b59','#e8977d','#f2b08e','#da6d57']:['#e4a47f','#ffe1b0','#ffcdac','#eaa478'];
  c.save();sh(4,1,3,'#21465874');path(d,ln(-32,-47,33,-9,...pal),'#f2c5a0',1.75);c.restore();
  c.save();c.clip(d);
  for(let i=-7;i<=7;i++)path('M0 -3Q'+(i*4.5)+' -14 '+(i*5.7)+' -47',null,'#fff0cda2',1.22);
  path('M-33 -28Q-13 -41 16 -39Q28 -33 34 -27',null,'#f4dfba9a',1.5);c.restore()
 },r/42)
}
function dollar(x,y,s,a){
 at(x,y,a,()=>{
  const d=P('M-3 -43Q12 -47 29 -36Q46 -25 47 -6Q52 12 36 31Q25 46 7 46Q-13 45 -31 37Q-48 28 -49 8Q-51 -16 -37 -31Q-23 -47 -3 -43Z');
  c.save();sh(5,2,4,'#2352609e');path(d,ln(-28,-37,38,39,'#f6efd4','#fcf3d9','#edd8ba','#e8d1b4'),'#baaa8e',1.5);c.restore();
  for(let j=0;j<5;j++)at(0,0,j*TAU/5,()=>{
    path('M0 1Q-12 -10 -8 -22Q-5 -32 0 -34Q5 -31 9 -23Q12 -10 0 1Z',ln(0,-33,0,1,'#e5cfa9','#faebd1'),'#d9c4a0',.8);
    dot(0,-26,1.45,'#6e827b')
  });
  fibers(d,-48,-47,98,94,805,80,.12)
 },s)
}
function crab(x,y,s,a){
 at(x,y,a,()=>{
  for(const side of [-1,1])at(0,0,0,()=>{
    for(let i=0;i<5;i++){
      const yy=-24+i*11,k=55+(i%3)*8;const leg='M35 '+yy+'Q'+k+' '+(yy+3)+' '+(k+11)+' '+(yy+(i-2)*9)+'Q'+(k+23)+' '+(yy+(i-1)*10)+' '+(k+25)+' '+(yy+(i-1)*14);
      path(leg,null,'#923e35',8.2);path(leg,null,'#dc6954',5.6);path(leg,null,'#ef9c71',1.6);
    }
    path('M41 -24Q65 -29 63 -53Q51 -67 57 -81Q65 -89 71 -74Q71 -67 78 -67Q92 -81 96 -72Q96 -55 83 -49Q79 -39 71 -33Q63 -25 53 -23Z',ln(50,-79,91,-47,'#e69361','#db694d','#b54b41','#ee9f74'),'#8a453d',1.5);
    path('M59 -80Q62 -70 69 -67Q75 -66 79 -68M83 -79Q82 -74 81 -70',null,'#ffd09d',2.7);
    path('M72 -66Q79 -62 84 -68M64 -59Q70 -49 81 -55',null,'#8c4138',1.6)
  },side,1);
  const body=P('M-59 -24Q-41 -43 -12 -38Q5 -41 12 -38Q38 -41 57 -25Q64 -9 56 12Q37 34 0 34Q-34 34 -53 14Q-66 -3 -59 -24Z');
  c.save();sh(7,0,5,'#2556679f');path(body,ln(-44,-27,45,32,'#db5647','#be4b3a','#ce5546','#9f3f34'),'#863f38',1.9);c.restore();fibers(body,-62,-42,124,79,760,711,.17,'106,50,38');
  path('M-50 -23Q-16 -38 45 -24M-40 -14Q-23 -20 -11 -17M16 -19Q28 -24 38 -18M-2 30Q23 21 41 21',null,'#faab7b98',1.6);
  const rng=seed(714);
  for(let i=0;i<39;i++){const X=-48+rng()*96,Y=-29+rng()*51;dot(X,Y,.8+rng()*1.45,i%3?'#fa9b70':'#ffce94')}
  dot(-36,-27,3.5,'#492e39','#ef9f74',.91);dot(35,-28,3.5,'#492e39','#ef9f74',.91);
 },s)
}
function anchor(x,y,s,a){
 at(x,y,a,()=>{
  for(const [xx,yy,ang] of [[14,37,.42],[33,30,.63],[39,20,.49],[32,39,.92]])at(xx,yy,ang,()=>path('M0 42Q-16 -4 2 -57Q19 -17 6 49Z',ln(-4,-42,6,40,'#94aa58','#68a060','#397a66'),'#a7ba63',.79));
  const sil=P('M-7 -67H7V49Q31 39 52 4L42 7L61 -15L68 17L57 11Q43 44 29 59Q15 74 0 85Q-28 67 -45 49Q-61 34 -63 12L-72 20L-67 -13L-46 8L-56 5Q-49 30 -28 42L-7 49Z');
  c.save();sh(6,0,6,'#22556aa2');path(sil,silver(-63,-47,67,65),'#536e79',2);c.restore();
  path('M-1 -60V50M-52 12Q-44 38 -27 52Q-13 65 0 77Q24 54 57 13',null,'#eef0dd',3.2);
  ob(0,-75,16,17,null,'#324f5a',8.2);ob(0,-75,14,16,null,silver(-14,-89,13,-60),5.5);
  path('M-36 -52Q0 -47 36 -52L40 -42Q0 -38 -40 -42Z',silver(-34,-51,35,-42),'#5e7c7c',1.5);
  dot(-36,-47,5.7,'#a8bcb9','#57737a',1);dot(36,-47,5.7,'#adbbb5','#5e747a',1);
 },s)
}
function coverPrint(){
 const p=P('M0 -294H421V294H0Z');
 path(p,ln(0,-294,421,294,'#207a8f','#3d9ea8','#237f95','#2f8599','#1f6c84'));
 const rng=seed(47);
 for(let i=0;i<510;i++){
  const x=5+rng()*410,y=-287+rng()*575,k=.5+rng()*9;
  at(x,y,rng()*3,()=>path('M-2 -1Q-.9 -2.1 .6 -1.7Q1.7 -.9 2 0Q1.3 1.1 -.9 1.7Q-1.8 .61 -2 -1Z',i%2?'#1b566319':'#80beb42b'),k,k*.54);
 }
 fibers(p,0,-294,421,588,36500,82,.255);
 oakWheel(140,-108,76,-.31);
 shell(314,-128,22,-.38,1);dollar(309,-61,.92,.32);
 crab(201,36,.87,-.12);anchor(281,115,1.02,.29);shell(141,156,23,-.11,0);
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
 line3([[0,1,-DEP+2],[0,1,DEP-2]],'#25838b',2.95);
}
const backRidge=[
 // x, fixed base z, ridge z, ridge y: each alternating seam is a standing paper fold.
 [-359,-177,-195,39],[-320,-204,-225,104],[-284,-220,-233,133],[-255,-239,-250,168],[-221,-251,-258,177],[-184,-229,-243,166],[-142,-242,-249,160],[-109,-221,-240,151],[-71,-225,-249,156],
 [-32,-239,-251,159],[11,-248,-255,172],[54,-234,-248,178],[93,-221,-233,156],[125,-224,-235,142],[152,-186,-219,163],[178,-186,-205,145],[205,-164,-194,108],[224,-159,-190,92],
 [246,-154,-175,113],[266,-126,-169,145],[285,-125,-147,121],[307,-97,-130,122],[328,-99,-127,92],[349,-68,-100,114],[371,-67,-95,76],[392,-43,-68,54],[412,-39,-52,18]
];
const greenPalette=[
 ['#405833','#6c843d','#91a249','#647f41'],
 ['#546f3b','#6a8a40','#9dad56','#5b773d'],
 ['#63793c','#879646','#9da750','#708a43'],
 ['#364f36','#5b763b','#8e9a46','#617742'],
 ['#4d6539','#658039','#85964b','#526b3d'],
 ['#57763c','#8c9d4d','#a3b35c','#6d884b']
];
function rockFace(q,i,rich=false){
 const k=q.map(project),p=k[0],b=k[2],v=greenPalette[(i*7+(rich?2:0))%greenPalette.length];
 const l=ln(p[0]-8,p[1]-4,b[0]+11,b[1],v[0],v[1],v[2],'#658046');
 poly(k,l,'#5b72466e',.62,.96);
 const q0=q[0],q1=q[1],q2=q[2],q3=q[3];
 const lerp=(p,b,t)=>p.map((v,i)=>mix(v,b[i],t));
 const peak=lerp(q0,q1,.52+(i%3-.8)*.13);
 const seam=lerp(q3,q2,.19+(i%4)*.17);
 const mid=lerp(peak,seam,.69);mid[0]+=(i%2?9:-8); mid[2]+=(i%3)-2;
 const edge=lerp(q0,q3,.86);
 poly3([peak,mid,seam,edge],i%3?'#a2ad5552':'#334d3556',null,1,.43);
 if(i%4===0)line3([peak,mid,seam],'#c8bf7b6b',.91)
}
function cliffs(){
 const shrink=.86;
 for(let i=0;i<backRidge.length-1;i++){
  const [x,z,z0,y]=backRidge[i],[X,Z,Z0,Y]=backRidge[i+1];
  rockFace([[x,y*shrink,z0],[X,Y*shrink,Z0],[X,1,Z],[x,1,z]],i);
 }
 // Narrow waterfall in the right cliff fold and pale highlights carried into the pool.
 const falls=[
 [265,143,-168],[263,124,-164],[256,99,-156],[253,71,-147],[250,45,-141],[246,19,-133],[247,2,-122]
 ].map(([x,y,z])=>[x,y*shrink,z]);
 const widths=[5,7,9,9,9,8,10];
 const belt=falls.map(([x,y,z],i)=>[x-widths[i]*.68,y,z+3]).concat(falls.map(([x,y,z],i)=>[x+widths[i]*.64,y,z+3]).reverse());
 const a=project(falls[0]),b=project(falls[falls.length-1]);
 poly3(belt,ln(a[0],a[1],b[0],b[1],'#b4ddc3','#81c6bd','#5cb3b1','#97cec0'),'#b3d6aa',.65,.78);
 line3(falls.map(([x,y,z],i)=>[x+(i%2?-1:1),y,z+3.7]),'#ddedce',1.25);
 line3(falls.map(([x,y,z],i)=>[x+3.0,y,z+3.55]),'#4e9fa6b0',.83);
 ob(b[0]+3,b[1]+2,11,3.5,rg(b[0],b[1]+1,13,'#c9ebc7a5','#a2d7bb00'));
 // Lower foreground paper outcrops on the left, darker roots overlapping the tall fold.
 const left=[
 [-376,-136,-145,8],[-352,-138,-152,43],[-326,-148,-166,74],[-295,-149,-165,53],[-270,-156,-173,97],[-245,-159,-183,111],[-225,-150,-163,88],[-191,-158,-171,68],[-158,-159,-179,48],[-134,-160,-166,21],[-119,-165,-175,4]
 ];
 for(let j=0;j<left.length-1;j++){
  const [x,z,z0,y]=left[j],[X,Z,Z0,Y]=left[j+1];
  rockFace([[x,y,z0],[X,Y,Z0],[X,1,Z],[x,1,z]],j,true)
 }
 const mid=[[-316,-145,-159,6],[-304,-150,-162,34],[-283,-157,-171,47],[-255,-162,-175,36],[-235,-167,-177,47],[-206,-172,-178,32],[-182,-171,-175,6]];
 for(let j=0;j<mid.length-1;j++){
   const [x,z,z0,y]=mid[j],[X,Z,Z0,Y]=mid[j+1];
   rockFace([[x,y,z0],[X,Y,Z0],[X,1,Z],[x,1,z]],j+3,true)
 }
 for(const [x,z,s] of [[-375,-135,11],[-364,-139,14],[-334,-145,8],[-310,-142,10],[-279,-146,13],[-154,-158,10],[283,-117,11],[310,-103,8],[346,-68,12],[365,-57,9],[392,-43,11]]){
   const p=project([x,1,z]);
   at(p[0],p[1],-.09,()=>path('M-12 3Q-14 -6 -4 -8Q5 -13 10 -5Q13 -2 12 3Z',ln(-12,-5,11,5,'#bdc4a0','#8c9e80'),'#aab899',.8),s/13,s/18)
 }
 const gulls=[[110,78,-181,7.4,.14],[144,85,-177,5.7,-.36],[160,76,-168,5.8,.14],[174,91,-164,6.2,-.1],[189,87,-156,4.8,.22],[212,96,-149,7.4,-.3],[291,64,-102,6.0,.23]];
 for(const [x,y,z,s,a] of gulls){
  const q=project([x,y*shrink,z]);at(q[0],q[1],a,()=>path('M-8 -.5Q-4 -3 0 1.5Q4 -5 8 -5Q5 -2 1 3L-1 3Q-4 0 -8 -.5Z','#f1edca'),s/8)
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
 const roof=sides.map(([x,z])=>[tower.x+x*49,368,tower.z+z*49]),tip=[tower.x+.1,395,tower.z-.6];
 for(const j of ids){
  const ws=[roof[j],roof[(j+1)%4],tip].map(project),v=ws[0],u=ws[1],p=ws[2];
  poly(ws,ln(v[0],v[1],u[0],u[1],...(j%2?['#a3aead','#d3d6c8','#768d91']:['#728a90','#acb8b6','#c0c5bb','#768287'])),'#617b85',1.05,.96);
  path('M'+p[0]+' '+p[1]+'L'+mix(v[0],u[0],.59)+' '+mix(v[1],u[1],.59),null,'#d9d8c9a3',1.15)
 }
}
function lighthouse(lamp,beam){
 const levels=[0,61,132,194,251,287];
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
const fencePts=[[-126,0,79],[-104,0,94],[-75,0,105],[-44,0,112],[-12,0,116],[22,0,117],[53,0,111],[84,0,102],[102,0,95]];
function fencing(){
 for(const h of [13,29]){
   const q=fencePts.map(v=>[v[0],h,v[2]]);line3(q,'#587e72a7',7.4);line3(q,'#f2f0d9',5.45)
 }
 for(let i=0;i<17;i++){
   const z=i*(fencePts.length-1)/16,k=min(fencePts.length-2,Math.floor(z)),r=z-k;
   const a=fencePts[k],b=fencePts[k+1],x=mix(a[0],b[0],r),Y=mix(a[2],b[2],r),w=i%4===0?7.15:5.85,Hh=43-i*.16;
   const p=[[x-w*.50,0,Y],[x+w*.50,0,Y+1],[x+w*.54,Hh-2,Y+1],[x+w*.18,Hh+2,Y],[x-w*.50,Hh,Y]];
   poly3(p,ln(project(p[0])[0],project(p[0])[1],project(p[3])[0],project(p[3])[1],'#93aa9f','#e5eacc','#fffee6'),'#7c9a8e',.83,.46)
 }
}

let view={w:0,h:0,r:1,s:1,x:0,y:0};
function openFrame(yaw=0,tilt=0,lamp=0,beam=.5){
 camera={yaw:-.44+yaw,tilt:.36+tilt,scale:1,Y:467,dx:0};
 const probes=[[-HW,0,-DEP],[HW,0,-DEP],[HW,0,DEP],[-HW,0,DEP],[-375,35,-136],[387,113,-65],[tower.x,398,tower.z]];
 function bounds(){
  const q=probes.map(project);return [min(...q.map(p=>p[0])),max(...q.map(p=>p[0])),min(...q.map(p=>p[1])),max(...q.map(p=>p[1]))]
 }
 let [lo,hi,t,b]=bounds();camera.scale=min(1,(W-40)/max(1,hi-lo),(H-57)/max(1,b-t));
 [lo,hi,t,b]=bounds();camera.dx=lo<18?18-lo:hi>W-18?W-18-hi:0;
 camera.Y+=b>H-39?H-39-b:t<37?37-t:0;
 deck();cliffs();
 const p=project([tower.x+10,0,tower.z+36]);
 c.save();c.translate(p[0],p[1]);c.scale(1,.315);
 ob(0,0,116,110,rg(-11,0,113,'#28484a77','#4b654f3c','#40665900'));c.restore();
 lighthouse(lamp,beam);fencing();
}
function coverFrame(){
 const s=.88,u=421*s,h=588*s,left=(W-u)/2,y=(H-h)/2-12;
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
