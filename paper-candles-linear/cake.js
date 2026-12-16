// LP12654 independently drawn cake popup; geometry, lettering and table print are authored here.
const $=i=>document.getElementById(i),stage=$('stage'),coast=$('cake'),inspect=$('inspect');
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


// LP12654 study: these paper textures and letter paths are individually redrawn. No source image is displayed.
const D={
 I:['M29 12L31 91',60],T:['M7 15L72 12M41 16L43 90',80],
 "'":['M26 13L22 34',40],S:['M69 23Q53 6 35 12Q13 18 16 39Q18 52 45 54Q74 60 71 75Q66 96 40 92L14 82',79],
 C:['M79 19Q63 7 44 10Q15 12 12 48Q8 71 19 85Q43 101 75 81',85],
 A:['M9 93L38 11L52 10L79 89M21 60L65 57',86],
 K:['M17 13L18 92M77 15L21 56L75 90',82],
 E:['M69 14L18 13L18 89L71 88M18 53L63 50',78],
 M:['M13 92L13 18L43 57L69 15L70 91',83],
 '!':['M26 9L27 65M29 88L29.1 91',47],
 H:['M16 12L16 90M67 10L70 91M16 51L67 49',81],
 P:['M18 90L16 13L50 11Q74 13 72 37Q69 54 44 55L18 54',79],
 Y:['M9 14L40 53L72 10M41 51L44 92',81],
 B:['M14 88L13 14L46 12Q72 11 70 34Q67 48 47 49L13 49M48 49Q76 49 76 69Q74 92 48 89L14 88',82],
 R:['M17 91L16 12L50 12Q74 14 70 35Q65 55 44 54L18 53M47 55L73 92',83],
 D:['M15 89L15 12Q50 9 66 26Q77 40 74 60Q69 91 15 89Z',84],
 O:['M70 27Q57 6 32 13Q13 19 11 48Q9 76 30 88Q51 98 65 81Q83 58 70 27Z',83],
 U:['M14 11L15 60Q16 87 36 90Q65 96 70 64L69 11',83],
 L:['M18 12L16 88L70 90',76],
 ' ':['',40]
};
const vals=s=>[...s].map(k=>D[k]?.[1]??40);
function coverWord(s,x,y,zoom,twists,space=2){
 let a=x-(vals(s).reduce((a,b)=>a+b,0)+space*(s.length-1))*zoom*.5;
 for(const [i,k] of [...s].entries()){
  const [d,w]=D[k]||D[' '];
  if(d)at(a+w*zoom*.53,y,twists[i]??0,()=>{
   c.lineCap='square';c.lineJoin='round';c.translate(-w*.53,0);
   c.save();c.translate(1.2,2.4);path(d,null,'#154a47a1',17.8);c.restore();
   path(d,null,'#e5debc',16.1);
   path(d,null,'#f2ebd28f',12.4);
   c.setLineDash([.16,3.55]);c.lineCap='round';path(d,null,'#6f705f',1.62);c.setLineDash([])
  },zoom);
  a+=(w+space)*zoom
 }
}
function printCandle(x,y,h,angle,color,pattern,w=12){
 at(x,y,angle,()=>{
  const a=P('M'+(-w/2)+' 0L'+(w*.47)+' 0L'+(w*.53)+' '+(-h+1)+'Q0 '+(-h-7)+' '+(-w*.44)+' '+(-h)+'Z');
  c.save();sh(1.8,1.6,2.5,'#103c3db1');
  path(a,ln(-w/2,0,w*.5,-h,...color),'#645c496b',.72);c.restore();
  c.save();c.clip(a);
  const ink=pattern==='pink'?'#ffb6cc':'#fff0c49e';
  for(let i=5;i<h-1;i+=pattern==='dots'?13:pattern==='red'?13:8){
    if(pattern==='dots'){dot(-w*.17,-i,2.3,'#fae3a5');dot(w*.25,-i-5,1.9,'#fff1b7')}
    else if(pattern==='pink')path('M'+(-w*.7)+' '+(-i+3)+'Q0 '+(-i-6)+' '+(w*.54)+' '+(-i+1),null,ink,1.29);
    else path('M'+(-w*.54)+' '+(-i-2)+'L'+(w*.57)+' '+(-i+2),null,ink,pattern==='red'?.92:1.1)
  }
  c.restore();path('M0 '+(-h)+'l.2 -6',null,'#314443',1.62);
 },1)
}
function tealGrid(l,t,w,h,alpha=.88,rotation=.0){
 const f=P('M'+l+' '+t+'h'+w+'v'+h+'h-'+w+'Z');
 path(f,ln(l,t,l+w,t+h,'#00796d','#138c7a','#087e74','#067365'));
 c.save();c.clip(f);c.translate(l+w/2,t+h/2);c.rotate(rotation);c.globalAlpha*=alpha;
 for(let i=-25;i<=25;i++){
  const a=i*27.3;
  path('M'+a+' -800V800M-800 '+a+'H800',null,i%4===0?'#225c588d':'#245b5681',i%4===0?1.42:1.23)
 }
 c.restore()
}
function paintCover(){
 tealGrid(0,-DEP,HW,DEP*2,.86,-.323);
 c.save();c.translate(0,-DEP);
 fibersPaper(0,0,HW,DEP*2,32500,113,.115);
 printCandle(15,58,118,1.25,['#e0a740','#ea872f','#da682d'],'dots',17.6);
 printCandle(388,121,132,-.787,['#ee75a5','#e14887','#db3371'],'line',16.1);
 printCandle(395,74,49,.76,['#e9c254','#ffd878','#e2a33e'],'line',10.7);
 printCandle(77,563,106,-.40,['#e1a13d','#f9c954','#e4a542'],'line',18.0);
 printCandle(36,605,142,.81,['#de3879','#e8528e','#a92e69'],'pink',16.5);
 printCandle(388,598,92,-.36,['#cd5e49','#ed674d','#c44642'],'red',17);
 coverWord("IT'S",209,83,1.05,[-.12,-.06,.10,.16],4.5);
 coverWord('CAKE',211,201,1.04,[-.035,.043,.093,-.014],1);
 coverWord('TIME!',225,337,1.03,[-.128,-.075,.018,-.012,.04],1.25);
 c.restore()
}
function fibersPaper(x,y,w,h,n,seedValue=13,strength=.14){
 const R=seed(seedValue);
 for(let i=0;i<n;i++){
  c.fillStyle=R()>.53?'rgba(254,235,193,'+strength+')':'rgba(32,72,57,'+(strength*.87)+')';
  c.fillRect(x+R()*w,y+R()*h,.32+R()*1.95,.31+R()*1.39)
 }
}
function tableNapkin(x,z,a,l=127,ink='#e7a349'){
 at(x,z,a,()=>{
  const shape=P('M-57 -39Q-61 -56 -39 -55H49Q58 -57 55 -46V37Q59 45 47 49H-50Q-61 46 -57 36Z');
  path(shape,ink,'#aa784f',1.2);
  c.save();c.clip(shape);
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
   const u=i*15.3+j*6.3,v=j*16.4;
   path('M'+(u-5)+' '+(v+4)+'L'+(u+5)+' '+(v-4)+'M'+(u-5)+' '+(v-4)+'L'+(u+5)+' '+(v+4)+'M'+u+' '+(v-6)+'V'+(v+6),null,(j+i)%3===0?'#e3658880':'#fbd19893',.88)
  }
  c.restore()
 },l/114)
}
const plateEdge=(x,y,rx,ry,n,depth)=>{
 let p=new Path2D();
 for(let i=0;i<=n*8;i++){
  const a=i/(n*8)*TAU,k=1-depth*(.5+.5*cos(n*a)),u=x+rx*k*cos(a),v=y+ry*k*sin(a);
  i?p.lineTo(u,v):p.moveTo(u,v)
 }
 p.closePath();return p;
};
function tablePlate(x,z,a,rx=94,k=.80,dark=false){
 at(x,z,a,()=>{
  const outline=plateEdge(0,0,rx,rx*k,28,.023);
  c.save();sh(3.8,1.6,3.5,'#073c3d5d');
  path(outline,ln(-rx*.89,rx*.42,rx*.62,-rx*.74,'#d0be94','#e9d7ae','#ebdbb8'),'#bbaa85',1.1);c.restore();
  ob(0,0,rx*.90,rx*k*.9,null,dark?'#c88092':'#baaa83',1.34);
  ob(0,.2,rx*.856,rx*k*.856,'#e5d5af',dark?'#d78289':'#d3c09c',.94);
 },1)
}
function utensil(kind,x,y,a,z=1){
 const forms={
   fork:'M-55 -1L-6 -3Q2 -4 8 -12L27 -12L28 -8L11 -6L27 -6L28 -4L13 -2L28 -1L29 3L13 4L28 6L27 9L9 10Q3 8 -5 6L-56 5Z',
   spoon:'M-60 -1L-4 -4Q1 -9 13 -15Q36 -22 46 -11Q56 1 47 11Q37 22 18 14L-2 5L-60 6Z',
   knife:'M-56 -1L-9 -3Q5 -17 34 -16L48 -12Q29 -4 14 3L-4 6L-57 6Z'
 };
 at(x,y,a,()=>{path(forms[kind],ln(-52,-4,35,10,'#195854','#174e4f','#19615a'));path('M-54 2L-12 1',null,'#3d7f6a89',1.2)},z)
}
function paintTable(){
 tealGrid(-HW,-DEP,HW*2,DEP*2,.77,-.024);
 tableNapkin(-303,-124,-.27,167,'#e6a249');
 tableNapkin(-335,91,-.17,101,'#e8a746');
 tableNapkin(318,235,.12,134,'#eeaf50');
 tableNapkin(333,-210,.53,91,'#d99b52');
 tablePlate(-348,-207,.18,89,.58,true);
 tablePlate(-378,-12,.20,95,.85,true);
 tablePlate(330,12,-.14,85,.77);
 tablePlate(381,258,.31,96,.68,true);
 tablePlate(-396,241,.32,77,.79);
 utensil('fork',-346,-50,-1.11,.86);utensil('knife',-300,-170,-.50,.80);
 utensil('spoon',225,171,-.77,1.24);utensil('fork',387,89,-.77,.82);
 utensil('knife',280,209,-.43,1.16);utensil('fork',310,235,-1.37,.89);
 utensil('spoon',-295,209,-.59,1.06);utensil('knife',-226,181,-.67,.77);
 at(-290,-258,-.12,()=>{
   path('M-44 -9H44V9H-44Z','#ce6680','#a16c66',.65);
   path('M-42 -4H42M-42 3H42',null,'#ec939279',1.25)
 },.93);
 fibersPaper(-HW,-DEP,HW*2,DEP*2,34500,501,.115)
}
let BOARD,COVER,BACK,SPECK;
function texture(){
 BOARD=tex(-HW,-DEP,HW*2,DEP*2,1.69,paintTable);
 COVER=tex(0,-DEP,HW,DEP*2,1.78,paintCover);
 BACK=tex(0,-DEP,HW,DEP*2,1.45,()=>{tealGrid(0,-DEP,HW,DEP*2,.61,-.32);path('M0 -294h421v588H0Z','#185b5449');fibersPaper(0,-DEP,HW,2*DEP,22000,81,.108)});
 const n=tex(0,0,92,88,1.1,()=>fibersPaper(0,0,92,88,4230,61,.171));
 SPECK=ctx.createPattern(n.el,'repeat')
}

let opened=0,leafAngle=PI/2,spineGap=11,foldPart='page',groundPage=0;
let camera={yaw:-1.51,tilt:.06,roll:-PI/2,scale:1,Y:H*.5,dx:0};
const STOCK=4.4;
function blade(q,s){const [x,y,z]=q,ct=cos(leafAngle),st=sin(leafAngle);return [x*ct-s*y*st+s*spineGap*.5,abs(x)*st+y*ct,z]}
function foldPoint(q,part=foldPart){
 const [x,y,z]=q;
 if(part==='world')return q;
 if(part==='page')return blade(q,groundPage|| (x<0?-1:1));
 if(part==='plate'){
   return blade(q,x<0?-1:1);
 }
 // A pleated paper band: local cross-sections collapse towards the fold; base and plate
 // share their glued coordinates, while the thin flame inserts stay attached to the cake crown.
 const S=x<0?-1:1,Q=blade([x,0,z],S),retain=min(1,max(0,y/421));
 return [Q[0],Q[1]*(1-retain*sin(leafAngle))+y,Q[2]]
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


// Cross-sections: one true cover spine, a folded circular band, and individually supported paper flame leaves.
const cake={x:0,z:-8,body:115,R:185,plate:216},rim=122;
const RAD=TAU/72;
const V=(a,r,y,z=cake.z)=>[cake.x+sin(a)*r,y,z+cos(a)*r];
function shade(hex,f){
 const q=parseInt(hex.slice(1),16),k=[q>>16,(q>>8)&255,q&255].map(v=>round(clamp(v*f,0,255)));
 return 'rgb('+k.join(',')+')'
}
const area2=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const mids=(a,b,t=.5)=>a.map((u,i)=>mix(u,b[i],t));
function wholeRing(r,y,w=1,offset=0,teeth=0){
 const points=[],M=teeth?teeth*7:74;
 for(let i=0;i<M;i++){
   const a=i/M*TAU,rr=r-(teeth?5*(.5+.5*cos(a*teeth)):0),q=V(a,rr,y);
   q[0]*=w;q[2]+=offset;points.push(q);
 }
 return points
}
function ellipse3(x,y,z,rx,rz,fill,line=null,th=.7){
 const list=[];
 for(let i=0;i<18;i++){const a=TAU*i/18;list.push([x+rx*cos(a),y,z+rz*sin(a)])}
 poly3(list,fill,line,th)
}
function cakeCast(){
 withPart('page',()=>{
  const A=project([-5,.64,-1]),B=project([79,.64,82]);
  const q=wholeRing(222,.36,1,8,0).map(([x,y,z])=>[x+11,y,z]).map(project);
  const a=outline(q);
  path(a,rg(A[0]+16,A[1]+9,max(29,hypot(B[0]-A[0],B[1]-A[1])*2.8),'#2636377f','#2147435c','#2f685021','#4c6e5900'))
 })
}
const CONFETTI=['#f6c64b','#ec7553','#f4a632','#e65b87','#f1926e','#e9bb37','#f87c6d','#eb5d86','#ef8a32','#fda63a'];
function doily(){
 withPart('plate',()=>{
  const a=wholeRing(cake.plate,2.5,1,2,30),b=wholeRing(cake.plate,.47,1,2,30);
  for(let i=0;i<a.length;i++){
    const j=(i+1)%a.length,q=[a[i],a[j],b[j],b[i]].map(project);
    if(area2(q[0],q[1],q[2])>0)poly(q,i%2?'#d2b981':'#d7be93');
  }
  const view=a.map(project),p=view[23],q=view[116];
  poly(view,ln(p[0],p[1],q[0],q[1],'#e8d7a9','#f7e8c6','#ebd7a8'),'#cbaa83',.86,.78);
  for(let i=0;i<32;i++){
   const a=i/32*TAU+.026*sin(i),[x,y,z]=V(a,191+i%3*1.8,2.92);
   ellipse3(x,y,z,9.5+(i%3)*.52,8.2+(i%4)*.48,CONFETTI[i%CONFETTI.length],null,0)
  }
 })
}
const outerSide=(a,y,w)=>[-sin(camera.yaw)*sin(a)+cos(camera.yaw)*cos(a)]>.018;
function sliceSide(r0,r1,y0,y1,mode){
 const n=72,qpts=[];
 for(let k=0;k<n;k++){
  const a=k/n*TAU-.007,b=(k+1)/n*TAU+.007,m=(a+b)*.5;
  const u=[V(a,r0,y0),V(b,r0,y0),V(b,r1,y1),V(a,r1,y1)].map(project);
  if(!outerSide(m,y0,r0)&&opened>.82||area2(u[0],u[1],u[2])>.04)continue;
  const lit=clamp(.97+.156*cos(m+.85)-.051*sin(m-.3),.80,1.09);
  const colors=mode==='cream'?['#e5d1a5','#f0e2ba','#f2e2b9','#ead7ae']:
        mode==='plum'?['#59303b','#733843','#763946']:['#d58b90','#d99098','#bc7578'];
  poly(u,ln(u[3][0],u[3][1],u[0][0],u[0][1],...colors.map(t=>shade(t,lit))),null,1,mode==='cream'?.39:.55);
 }
}
function icingBeads(h,ra,type){
 const choices=type===0?['#dc88a0','#ecb4bd','#e9a8b8','#efb1c0','#d790a4']:['#d99aa9','#edb1ba','#e1a1b1','#e2a4b0','#efc0c3'];
 const n=68;
 for(let i=0;i<n;i++){
  const a=i/n*TAU;
  if(!outerSide(a,h,ra)&&opened>.71)continue;
  const rr=ra+(i%3)*.18;
  const bead=[];
  for(let j=0;j<10;j++){const t=j*TAU/10;bead.push(V(a+.050*cos(t),rr+.75,h+6.3*sin(t)))}
  const dark=bead.map(([x,y,z])=>[x*1.0023,h+(y-h)*1.33+(type===0?1.3:1.0),cake.z+(z-cake.z)*1.0023]);
  poly3(dark,type===0?'#70414b':'#70404d','#6f4350',.44,.62);
  const u=bead.map(project),A=u[3],B=u[7],dx=A[0],dy=A[1],sx=B[0],sy=B[1];
  const k=choices[i%5];
  poly(u,ln(dx,dy,sx,sy,'#f1c6c8',k,'#c27889'),'#a56079',.68,.52);
  const b=[];
  for(let j=0;j<5;j++){const t=(.07+j*.215)*PI;b.push(V(a+.034*cos(t),rr+1,h+.85+4.26*sin(t)))}
  line3(b,'#f8d4ce80',1.02)
 }
}
function royalIcing(){
 const n=12;
 for(let i=0;i<n;i++){
  const a=(i+.13)/n*TAU,b=(i+1.13)/n*TAU;
  const m=(a+b)*.5;
  if(!outerSide(m,92,cake.R)&&opened>.71)continue;
  const q=[];
  for(let k=0;k<=32;k++){
   const t=k/32,aa=mix(a,b,t);
   q.push(V(aa,cake.R+2,108-(19+sin(i*2.15)*2.3)*sin(t*PI)**.88))
  }
  line3(q,'#773c47',4.1);line3(q.map(([x,y,z])=>[x,y+.86,z]),'#ae6570a9',.92);
  const p=project(V(a,cake.R+2.1,107));
  dot(p[0],p[1],3.50,'#d3688c','#bc5376',.55)
 }
}
function frosting(){
 sliceSide(cake.R-4,cake.R,8,16,'plum');
 sliceSide(cake.R,cake.R,16,107,'cream');
 sliceSide(cake.R,cake.R+3,106,115,'plum');
 sliceSide(cake.R+3,cake.R-1,115,122,'pink');
 const p=wholeRing(cake.R-1,121.9).map(project),a=p[0],b=p[35];
 poly(p,ln(a[0],a[1],b[0],b[1],'#e9c791','#f4deb2','#d6a86e'),'#d3a880',.83,.82);
 const q=wholeRing(cake.R-11,122.45).map(project);poly(q,'#f1d9a6',null,1,.41);
 const e=project([cake.x+radians15(),45,cake.z+cake.R+1]),f=project([cake.x+1,92,cake.z+cake.R+1]);
 path('M'+e[0]+' '+e[1]+'L'+f[0]+' '+f[1],null,'#98876b51',1.10);
 function radians15(){return .23}
 const clip=wholeRing(cake.R-9,122.65).map(project);
 poly(clip,ln(a[0],a[1],b[0],b[1],'#f0d9a4','#f2deaf','#e8c58e'),null,1,.58)
}
function cakeShadowsBehind(lamp){
 withPart('cake',()=>{
   const u=wholeRing(cake.R-13,122.76).map(project),clip=outline(u),
    C=project([cake.x,122.8,cake.z+11]);
   c.save();c.clip(clip);
   const R=seed(141);
   for(let i=0;i<24;i++){
    const s=R(),d=R()*(cake.R-18),a=TAU*R(),x=sin(a)*d,z=cake.z+cos(a)*d;
    const p=project([x,123.1,z]),r=(3+s*11)*camera.scale;
    c.save();c.translate(p[0],p[1]);c.scale(1,.45);
    ob(0,0,r,r,rg(0,0,r,'#82452b72','#8c502b38','#b8612f00'));c.restore()
   }
   if(lamp>.001){
    c.globalAlpha*=lamp*.67;c.translate(C[0],C[1]);c.scale(1,.47);
    ob(0,0,148,145,rg(0,0,148,'#ffe87bb3','#ffd55979','#faba3c35','#f8b73500'))
   }
   c.restore()
 })
}
function bladeArt(x,y,z,r,a){
 return [x+r*cos(a),y,z+r*sin(a)]
}
function petal(o,lamp){
 const {x,y,z,h,w,a,v,kind}=o,d=seed(v*563+31);
 // Anchor each flame at the wick (j=0). Only its upper outline bends, independently of the wax, paper
 // flame silhouettes and the brightness the card already supplied.
 const m=o.bend;
 const p=(u,j)=>bladeArt(x+sin(a)*j*h*.074+(m?m[0]*j*j:0),y+j*h*(1+(m?m[2]*j:0)),z+(m?m[1]*j*j:0),u*w,a);
 const points=[p(-.44,0),p(-.52,.18),p(-.49,.37),p(-.65,.67),p(-.41,.58),p(-.21,.71),
    p(-.29,.89-(v%4)*.047),p(-.094,.83),p(.05,1),p(.18,.88),p(.24,.69+(v%3)*.042),
    p(.48,.80),p(.43,.62),p(.60,.52),p(.58,.29),p(.39,0)];
 const r=points.map(project),t=r[8],b=r[0],fold=(v%3)*.10+.06;
 const paper=kind==='wall'?['#a9632d','#d58b35','#fac03d','#e17d29','#b9622b']:kind==='back'?['#b55a2e','#e5742e','#f4a638','#ffc34f','#e9802e']:kind==='mid'?['#ce6e2d','#e88b27','#ffb83f','#faa832','#da702d']:['#db822a','#f4b842','#ffcd54','#ffc451','#e89032'];
 const alpha=.89+(v%5)*.022;
 c.save();c.globalAlpha*=alpha;poly(r,ln(b[0],b[1],t[0],t[1],...paper),kind==='wall'?'#a0633a':'#d39b4a',.67,.91);c.restore();
 const z2=points.map(([a,b,c])=>[a,b,c+.82]);
 const g=[4,5,7,8,11,13,14].map(k=>z2[k]);
 poly3(g,kind==='wall'?'#e8a54f66':'#ffcc6e55',null,1,.42);
 if(lamp>.002){
  const u=project(p(.10,.46)),r0=max(3,w*.73*camera.scale);
  c.save();c.clip(outline(r));c.globalAlpha*=lamp*(kind==='wall'?.28:kind==='mid'?.59:.74);
  ob(u[0],u[1]-4,r0,r0*1.22,rg(u[0],u[1],r0,'#fff8dc','#fee291c4','#ffca6763','#ffad4b00'));
  c.restore()
 }
}
const cC=[
 ['#d87956','#f27d6d','#b94352'],['#e4aa3d','#f4bf4c','#ce7131'],['#f57cac','#ec658c','#c64e80'],['#308a85','#50aa98','#307b72'],
 ['#f3bc46','#fbd174','#dc983a'],['#c94573','#ef649b','#b34368'],['#77a89b','#74b6a5','#4e8f80'],['#df755c','#e9886f','#bf5a55']
];
function wax(o,lamp,t,strength){
 const {x,z,y,h,w,a,v}=o,u=(t,j,k=0)=>bladeArt(x+sin(a)*j*.06,y+j,z+k,t*w,a);
 const q=[u(-.53,0),u(.47,0),u(.52,h-1),u(.34,h+2),u(-.38,h+2),u(-.51,h-.6)].map(project);
 const A=q[0],B=q[3],tones=cC[v%cC.length];
 poly(q,ln(A[0],A[1],B[0],B[1],...tones),'#895b8268',.74,.63);
 const p=outline(q);
 c.save();c.clip(p);
 for(let i=4;i<h-2;i+=8.1){
  line3([u(-.66,i-.9,.4),u(.65,i+2.1,.5)],v%3===0?'#fbe5c79c':'#ffdfbc89',v%3===2?.84:.99)
 }
 c.restore();
 line3([u(-.02,h+.4),u(.02,h+5.7)],'#5a4840',1.23);
 const f={x:x+sin(a)*h*.06,y:y+h+4.8,z:z+.2,h:10+v%7*1.77,w:w*.84,a,v,kind:'wax'};
 if(strength>.0001){
   const seed=.73*v+.26*(v%5),p=t*(.77+.087*(v%7))*TAU+seed,
     q=t*(.36+.078*((v+3)%6))*TAU+seed*2.17;
   const front=o.z>62?1.24:1;
   // Give the visible front tips a readable lean without translating their wicks or the paper behind them.
   f.bend=[strength*front*(4.85*sin(p)+1.26*sin(q)),strength*(1.12*cos(p*.84+seed)+.35*sin(q)),strength*(.129*sin(p+1.30)+.047*cos(q+seed))];
 }
 petal(f,lamp);
 if(lamp>.004){
   const g=project([f.x,f.y+f.h*.55,f.z]);
   c.save();c.globalAlpha*=lamp*.54;
   const r0=max(3,6.4*camera.scale+w*.52);
   ob(g[0],g[1],r0,r0,rg(g[0],g[1],r0,'#fff7c8','#ffcf5896','#ffac4b25','#ffa14000'));
   c.restore()
 }
}
const flameWall=[];
const candleBeds=[];
for(let i=0;i<29;i++){
 const a=i/29*TAU+.05*sin(i*1.5),h0=28+6*(i%6)+13*sin(i*.91)**2;
 const [x,y,z]=V(a,154-i%3*1.9,122.3);
 const view=-.67+.71*sin(i*1.41);
 candleBeds.push({x,y,z,h:h0*.63,w:8.5+(i%5)*1.13,a:view,v:i});
 if(i%4!==1)flameWall.push({x:x*.96,y:123.85,z:z*.94-6,h:h0+20+(z<-34?23:abs(x)>131&&z<18?14:0),w:17.2+(i%6)*3.65,a:view,v:i,kind:'wall'})
}
const torchRows=[];
for(const [j,z,list] of [[0,-92,[[-117,82],[-96,99],[-65,113],[-37,126],[-15,153],[11,138],[40,150],[65,126],[90,119],[121,91]]],
 [1,-61,[[-129,68],[-99,97],[-69,120],[-50,144],[-22,155],[7,160],[38,148],[67,123],[90,116],[119,97]]],
 [2,-27,[[-108,79],[-88,91],[-51,109],[-28,114],[-1,124],[38,128],[72,110],[99,96],[126,72]]],
 [3,18,[[-112,51],[-82,79],[-49,81],[-19,95],[16,99],[49,93],[78,76],[108,57]]]]){
 for(const [i,[x,h]] of list.entries()){
  const rise=j<2?12+31*(1-abs(x)/155):j===2?11:0;
  torchRows.push({x,y:122.7,z:z+(i%3)*3.44,h:h+rise,w:(j<2?35:26)+(i%4)*4.1,a:(i%2?.24:-.12)+.13*j,v:i+j*14,kind:j<2?'back':'mid'})
 }
}
const typeColors=['#ec7169','#82a998','#ef7759','#278f7d','#d85883','#ee7b55','#ed9e52','#3f9386','#a7bd80','#d96652'];
const upright=[
 {s:'HAPPY',y:260,z:-72,scale:.522,dy:[1,3,0,0,2]},
 {s:'BIRTHDAY',y:222,z:-48,scale:.452,dy:[0,2,-2,2,0,1,-1,0]},
 {s:"YOU'RE",y:190,z:-17,scale:.431,dy:[-1,3,-2,0,0,2]},
 {s:'OLD',y:156,z:18,scale:.429,dy:[-3,1,4]}
];
function signGlyph(x,y,z,k,scale,color,slant){
 const v=D[k];if(!v||!v[0])return;
 const A=project([x,y,z]),X=project([x+scale,y+scale*slant,z]),B=project([x,y-scale,z]);
 c.save();c.transform(X[0]-A[0],X[1]-A[1],B[0]-A[0],B[1]-A[1],A[0],A[1]);
 c.lineCap='square';c.lineJoin='round';
 c.save();c.translate(.8,1.8);path(v[0],null,'#a75943a8',13.4);c.restore();
 path(v[0],null,color,10.83);
 c.restore()
}
function banner(o,row){
 let x=-(vals(o.s).reduce((a,b)=>a+b,0)+1.2*(o.s.length-1))*o.scale*.5+(-3+row*2.6);
 for(const [i,k] of [...o.s].entries()){
  const v=D[k],z=o.z+(i%3)*.70,y=o.y+45+(o.dy[i]||0),a=(i%3-1)*.076;
  if(v[0]){
   const hold=x+v[1]*o.scale*.46,r=3.2+(i%2);
   poly3([[hold-r,122.3,z-.8],[hold+r,122.3,z-.8],[hold+r,y-15,z-.8],[hold-r,y-19,z-.8]],i%2?'#b574356b':'#cb794078');
   signGlyph(x,y,z,k,o.scale,typeColors[(i+row*4)%typeColors.length],a)
  }
  x+=(v[1]+1.2)*o.scale
 }
}
function crown(lamp,t,strength){
 const d=(x,y,z)=>project([x,y,z])[2];
 for(const o of [...flameWall,...torchRows].sort((a,b)=>d(a.x,a.y+36,a.z)-d(b.x,b.y+36,b.z)))petal(o,lamp);
 for(const [i,o] of upright.entries())banner(o,i);
 const frontTongues=[[-113,60,61,29],[-72,67,70,33],[-12,69,54,24],[46,60,64,30],[107,46,77,30]];
 for(const [i,[x,z,h,w]] of frontTongues.entries())petal({x,z,y:122.9,h,w,a:(i%3)*.27-.25,v:60+i,kind:'mid'},lamp);
 for(const o of candleBeds.sort((a,b)=>d(a.x,a.y+12,a.z)-d(b.x,b.y+12,b.z)))wax(o,lamp,t,strength);
}
function partyCake(lamp,t,strength){
 doily();
 withPart('cake',()=>{
  frosting();
  cakeShadowsBehind(lamp);
  crown(lamp,t,strength);
  royalIcing();icingBeads(19,cake.R+2.3,0);icingBeads(111.25,cake.R+4.3,1);
 })
}

function camAt(p,yaw,tilt){
 // Start straight over the actual illustrated cover; then take a brief look down the narrow
 // book opening so we see both paper leaves, their paper seam and the cake unfolding together.
 const turn=ease(clamp(p/.29)),arrival=ease(clamp((p-.64)/.28));
 const lift=ease(clamp(p/.34));
 // p is linear time for both leaves, from the first frame to the last. These separate easings belong
 // only to the inspection camera; there is no deadzone, smoothstep, or easing on the physical paper angle.
 opened=p;leafAngle=(1-p)*PI/2;spineGap=11*(1-p)**1.45;
 camera={
  yaw:mix(mix(-1.524,-.079,turn),-.39+yaw,arrival),
  tilt:mix(mix(.042,.407,lift),.319+tilt,arrival),
  roll:-PI*.5*(1-ease(clamp(p/.34))),scale:1,Y:H/2,dx:0
 }
}
function extent(){
 const worlds=[];
 for(const s of [-1,1])for(const x of [0,s*HW])for(const y of [0,-STOCK])for(const z of [-DEP,DEP])worlds.push(blade([x,y,z],s));
 for(const q of [[-169,214,-12],[0,328,-72],[84,291,-81],[172,200,11],[188,7,22],[-180,4,0]])worlds.push(foldPoint(q,'cake'));
 worlds.push(foldPoint([448,-1,182],'page'));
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
  poly(b,'#116d62','#27635f',1.22);
  const im=s>0?COVER:BACK;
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

let view={w:0,h:0,r:1,s:1,x:0,y:0};
function paperPull(){
 const q=[];
 const travel=ease(clamp((opened-.28)/.58)),cx=HW-10-37*(1-travel);
 for(let i=0;i<32;i++){const a=i/32*TAU;q.push([cx+30*cos(a),-.7,188+23*sin(a)])}
 withPart('plate',()=>poly3(q,'#f8efdb','#c9baab',.94,.32))
}
function paintScene(p,yaw,tilt,lamp,t,strength){
 cameraFit(p,yaw,tilt);
 floorShadow();paperPull();
 const leaves=[leaf(-1),leaf(1)].sort((a,b)=>a.d-b.d),nearOut=[];
 for(const l of leaves){if(l.inDot<0&&l===leaves[1])nearOut.push(l);else paintLeaf(l)}
 binding();
 if(p>.001){cakeCast();partyCake(lamp,t,strength)}
 for(const l of nearOut)paintLeaf(l)
}

function draw(v,yaw,tilt,lamp=0,t=0,strength=0){
 const {r,s,x,y,w,h}=view;if(!w||!h)return;
 const rw=round(w*r),rh=round(h*r);
 if(buffer.width!==rw||buffer.height!==rh){buffer.width=rw;buffer.height=rh}
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,rw,rh);
 c.setTransform(r*s,0,0,r*s,r*x,r*y);c.imageSmoothingEnabled=true;c.lineJoin='round';c.lineCap='round';
 paintScene(v,yaw,tilt,lamp,t,strength);
 const span=(180-(leafAngle*360/PI)).toFixed(2);
 if(stage.dataset.paperAngle!==span)stage.dataset.paperAngle=span;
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
 const text=String(content.blessing??'').trim()||'这一岁的愿望，愿你每一个都敢点亮。';
 change('to',name?name+'，生日快乐':'生日快乐');
 const note=change('note',text),sign=change('signature',from?'— '+from:' ');
 // Reserve the entire readable note/author heights before the click. Hiding speech must not reflow the art.
 stage.dataset.copy=open?'visible':'reserved';
 note.setAttribute('aria-hidden',open?'false':'true');note.inert=!open;
 sign.setAttribute('aria-hidden',open&&from?'false':'true');sign.inert=!open||!from;
 sign.dataset.hasAuthor=from?'yes':'no';
 change('hint',transition?(transition.to?'蛋糕与烛片随书页慢慢立起。':'烛光淡下，蛋糕随卡页收好。'):open?'拖动看侧面 · 轻点卡面合拢':'点封面打开烛光蛋糕');
 inspect.setAttribute('aria-pressed',open?'true':'false');
 const help=open?'烛光蛋糕已经展开。拖动看侧面，轻点卡面或按回车合拢。':'青绿的蛋糕贺卡封面，轻点或按回车打开。';
 coast.setAttribute('aria-label',open?'青绿餐桌上的奶油蛋糕纸雕，圆边有粉红裱花，顶部立起彩色蜡烛与生日字样。':'青绿格纹封面，彩色蜡烛围着手绘米白字 IT’S CAKE TIME!。');
 inspect.setAttribute('aria-label',help);inspect.title=help
}
function status(){
 const vs=transition?(transition.to?'opening':'closing'):pointer?.moved&&phase>.999?'rotating':phase>.999?'open':'cover';
 const moving=transition||pointer?.moved?'moving':'still';
 const level=round(lampAmount(phase)*1000);
 const lamp=level<1?'quiet':transition?(transition.to?'rising':'dimming'):'lit';
 for(const [k,v] of [['state',vs],['motion',moving],['angle',String(round(yaw*180/PI))],['lamp',lamp],['flame',fireActive()?'swaying':'still'],['light',String(level)],['fold',String(round(phase*1000))]])
  if(stage.dataset[k]!==v)stage.dataset[k]=v
}
let suspendedAt=null, flameT=0, flameStamp=null, lastPaint=-1e9, visual=null;
const fireGain=p=>ease(clamp((p-.83)/.17));
function fireActive(){return !reduced.matches&&phase>.830001&&visible&&!document.hidden}
function request(){
 if(!visible||document.hidden||!view.w||!view.h)return;
 if(suspendedAt!==null){
  if(transition)transition.start+=max(0,performance.now()-suspendedAt);
  suspendedAt=null
 }
 if(!raf)raf=requestAnimationFrame(tick)
}
function stop(){
 if(raf)cancelAnimationFrame(raf);raf=0;flameStamp=null;
 if(transition&&suspendedAt===null)suspendedAt=performance.now();
}
function tick(t){
 raf=0;if(!visible||document.hidden)return;
 if(transition){
  const a=transition,f=clamp((t-a.start)/a.d);
  phase=mix(a.from,a.to,f);
  if(f>=1){phase=a.to;transition=null;speak()}
 }
 const moving=fireActive();
 if(moving){
  if(flameStamp!==null)flameT+=clamp((t-flameStamp)/1000,0,.052);
  flameStamp=t
 }else{
  flameStamp=null;
  if(phase<=.000001)flameT=0
 }
 status();
 const dirty=!visual||visual.p!==phase||visual.yaw!==yaw||visual.tilt!==tilt||visual.view!==view||visual.moving!==moving;
 if(dirty||(moving&&t-lastPaint>=31)){
  draw(phase,yaw,tilt,lampAmount(phase),flameT,moving?fireGain(phase):0);
  lastPaint=t;visual={p:phase,yaw,tilt,view,moving}
 }
 if(transition||moving)request()
}
function flip(){
 const now=performance.now(),active=transition;
 const to=active?1-active.to:phase>.999?0:1;
 if(reduced.matches){phase=to;transition=null;speak();status();request();return}
 // Start reversing from the exact current angle, even if the click comes between two paints.
 if(active)phase=mix(active.from,active.to,clamp((now-active.start)/active.d));
 const distance=abs(to-phase);
 if(distance<1e-7){phase=to;transition=null;speak();status();request();return}
 transition={from:phase,to,start:now,d:1300*distance};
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
texture();apply(location.hash?{}:{name:'小满',from:'知夏'});resize();status();window.CardHost.start(apply);
