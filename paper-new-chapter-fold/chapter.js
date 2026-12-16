// 58 · 书页新章 · 折叠版. The #49 artwork and the exact settled open pose are unchanged.
const $=id=>document.getElementById(id),main=document.querySelector('main'),stage=$('stage'),can=$('books'),g=can.getContext('2d');
const {PI,cos,sin,abs,min,max,hypot,round}=Math,TAU=2*PI;
const clamp=(x,a=0,b=1)=>max(a,min(x,b)),mix=(a,b,t)=>a+(b-a)*t;
const Q=d=>typeof d==='string'?new Path2D(d):d;
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function surface(w,h,on){const c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d');cx.lineCap='round';cx.lineJoin='round';on(cx);return c}
function rect(x,y,w,h,r=0){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function fill(cx,p,c){cx.fillStyle=c;cx.fill(Q(p))}
function stroke(cx,p,c,w=1){cx.lineWidth=w;cx.strokeStyle=c;cx.stroke(Q(p))}
function line(cx,x,y,u,v,c,w=1){cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()}
function oval(cx,x,y,w,h,c,r=0){cx.beginPath();cx.ellipse(x,y,w,h,r,0,TAU);cx.fillStyle=c;cx.fill()}
function color(cx,x,y,u,v,p){const r=cx.createLinearGradient(x,y,u,v);p.forEach((c,i)=>r.addColorStop(i/(p.length-1),c));return r}
const grain=surface(161,161,cx=>{
 const r=rng(4329);
 for(let i=0;i<10600;i++){
   const x=r()*161,y=r()*161,a=.015+r()*.21;
   cx.fillStyle=r()<.49?'rgba(65,55,31,'+a+')':'rgba(255,250,221,'+a*1.4+')';
   cx.fillRect(x,y,.34+r()*1.28,.34+r()*.94)
 }
});
function texture(cx,x,y,w,h,a=.66){
 cx.save();cx.globalAlpha*=a;cx.fillStyle=cx.createPattern(grain,'repeat');cx.fillRect(x,y,w,h);cx.restore()
}
const oak=Q('M0 2C-7 -10 -14 -11 -18 -21Q-21 -31 -12 -32Q-25 -41 -18 -49Q-16 -54 -8 -52Q-18 -59 -12 -67Q-8 -70 -4 -66Q-12 -79 -5 -83Q0 -87 3 -82Q9 -78 4 -66Q13 -70 15 -63Q19 -56 8 -51Q21 -54 21 -46Q24 -38 12 -32Q23 -33 19 -24Q15 -13 0 2Z');
function leaf(cx,x,y,s,turn,c='#788048',edge='#b7ad61'){
 cx.save();cx.translate(x,y);cx.rotate(turn);cx.scale(s,s);
 fill(cx,oak,c);stroke(cx,oak,edge+'8f',.85);stroke(cx,'M0 -3Q3 -32 1 -72',edge+'a1',.94);
 cx.restore()
}
function daisy(cx,x,y,r,flat=1,turn=0,light=1,seed=1){
 cx.save();cx.translate(x,y);cx.rotate(turn);cx.scale(1,flat);
 const seedRand=rng(seed);
 for(let k=0;k<11;k++){
   const t=k*TAU/11, s=.82+seedRand()*.29;
   cx.save();cx.rotate(t);cx.scale(s,s);
   const p='M'+(-.134*r)+' '+(-.11*r)+'C'+(-.32*r)+' '+(-.44*r)+' '+(-.26*r)+' '+(-1.04*r)+' 0 '+(-r)+'C'+(.20*r)+' '+(-1.04*r)+' '+(.32*r)+' '+(-.69*r)+' '+(.15*r)+' '+(-.21*r)+'Z';
   fill(cx,p,k%3===1?light>.9?'#f8f6e7':'#dfded1':light>.9?'#fffdf0':'#e9e8db');
   stroke(cx,p,'#d1cdb587',.6);
   if(r>17)stroke(cx,'M0 '+(-.38*r)+'Q-1 '+(-.60*r)+' 0 '+(-.80*r),'#b5b79557',.7);
   cx.restore()
 }
 oval(cx,1,r*.03,r*.335,r*.322,'#99763b60');
 oval(cx,0,0,r*.315,r*.303,color(cx,-r*.30,-r*.30,r*.30,r*.30,['#fff0a1','#e9c970','#c79139']));
 const spr=rng(seed+271);
 for(let j=0;j<15;j++){const a=spr()*TAU,d=spr()*r*.28;oval(cx,cos(a)*d,sin(a)*d,r*.024,r*.017,j%3?'#fff2ad8e':'#ae782b68')}
 cx.restore()
}
function frond(cx,x,y,s,rot,c='#daca81'){
 cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,s);
 stroke(cx,'M1 0Q-10 -27 -1 -64',c,1.85);
 for(let j=1;j<=5;j++){
   const y=-j*9,xj=-1+(j-3)**2*.4;
   fill(cx,'M'+xj+' '+y+'Q19 '+(y-9)+' 14 '+(y-18)+'Q4 '+(y-15)+' '+xj+' '+y+'Z',c);
   fill(cx,'M'+xj+' '+(y-3)+'Q-23 '+(y-13)+' -15 '+(y-22)+'Q-2 '+(y-13)+' '+xj+' '+(y-3)+'Z',c);
 }
 cx.restore()
}
const pageH=980,pageW=1400;
const baseArt=surface(pageW,pageH,cx=>{
 cx.fillStyle=color(cx,170,120,1350,811,['#dcc1a0','#f0d9b6','#ebcfa9','#e9cba2','#e2c39e']);cx.fillRect(0,0,pageW,pageH);
 texture(cx,0,0,pageW,pageH,.75);
 const r=rng(4107);
 const centers=[[429,516],[960,509]];
 const greens=['#78804c','#929956','#9b9954','#a4a064'];
 for(const [x,y] of centers){
   for(let j=0;j<27;j++){
     const a=j*TAU/27+(r()-.5)*.38,lx=Math.cos(a)*(205+r()*114), ly=Math.sin(a)*(206+r()*128);
     const gx=x+lx,gy=y+ly;
     stroke(cx,'M'+x+' '+y+'Q'+(x+lx*.77)+' '+(y+ly*.45)+' '+gx+' '+gy,greens[j%4],3);
     leaf(cx,mix(x,gx,.63),mix(y,gy,.67),.84+r()*.9,a+PI/2+(r()-.5),greens[j%4]);
     if(j%2)leaf(cx,gx,gy,.96+r()*.39,a+PI/2+(r()-.5)*.49,greens[(j+1)%4]);
     if(j%3!==1)daisy(cx,gx,gy,28+r()*21,.82+r()*.14,r()*.76,1,j+42);
   }
 }
 for(const [x,y,s] of [[149,237,28],[193,749,32],[258,801,24],[126,815,26],[1175,217,34],[1232,280,29],[1122,176,23],[1299,658,29],[1224,759,28],[1220,840,24]]){
   daisy(cx,x,y,s,1,r()*PI,1,x)
 }
});
function topArt(spec,hi){
 const {w,d}=spec, gc=hi?'#ede1a6':'#d6c777';
 return surface(w,d,cx=>{
   cx.fillStyle=color(cx,21,32,w-20,d-14,hi?['#a89a4b','#ad9b48','#968137']:['#605c37','#6d673b','#565432']);cx.fillRect(0,0,w,d);
   texture(cx,0,0,w,d,.88);
   if(hi){
     stroke(cx,rect(33,31,w-66,d-62,46),gc,3.6);
     stroke(cx,rect(43,42,w-86,d-84,39),gc,1.8);
     for(const [x,y,rot] of [[53,44,2.31],[w-52,44,-2.25],[53,d-44,.80],[w-53,d-44,-.85]]){
       frond(cx,x,y,1.50,rot,gc);frond(cx,x,y,1.24,rot+.65,gc);
     }
     cx.save();cx.translate(w*.52,d*.46);cx.rotate(-PI/2);cx.fillStyle=gc;
     cx.font='94px "French Script MT","Snell Roundhand","Apple Chancery","Segoe Script",cursive';cx.textAlign='center';cx.fillText('Happy',0,-70);
     cx.font='43px Georgia,serif';cx.fillText('B I R T H D A Y',0,66,d*.83);cx.restore()
   }else{
     cx.font='italic 50px Georgia,serif';cx.textAlign='center';cx.fillStyle='#d2c16e';
     cx.fillText('Stories to Keep',w/2,d-54);
     frond(cx,w*.24,d-39,1.17,1.12,'#d9c67d');frond(cx,w*.75,d-34,1.25,-1.14,'#d9c67d')
   }
 });
}
function mixText(cx,x,y,limit,runs){
 const widths=runs.map(([s,f])=>{cx.font=f;return cx.measureText(s).width});
 const total=widths.reduce((a,b)=>a+b,0);
 cx.save();cx.translate(x,y);cx.scale(min(1,limit/total),1);cx.textAlign='left';
 let k=-total/2;
 runs.forEach(([s,f,dy=0],i)=>{cx.font=f;cx.fillText(s,k,dy);k+=widths[i]});cx.restore();
}
const script='"French Script MT","Snell Roundhand","Apple Chancery","Segoe Script",cursive';
function spineArt(b,hi){
 return surface(b.w,b.h,cx=>{
   cx.fillStyle=color(cx,8,14,b.w-12,b.h-15,hi?['#a38e3e','#b2a052','#938039']:['#5d6039','#727044','#545532']);cx.fillRect(0,0,b.w,b.h);
   texture(cx,0,0,b.w,b.h,.94);
   const k='#fff0be';cx.textAlign='center';cx.fillStyle=k;
   if(hi){
     mixText(cx,b.w/2,b.h*.72,b.w-216,[['H','61px Georgia,serif'],['APPY  ','47px Georgia,serif'],['B','61px Georgia,serif'],['IRTHDAY','47px Georgia,serif']]);
   }else{
     mixText(cx,b.w/2,b.h*.53,b.w-229,[['C','48px Georgia,serif'],['HEERS TO A  ','39px Georgia,serif'],['New','75px '+script,-2],['  C','48px Georgia,serif'],['HAPTER','39px Georgia,serif']]);
     mixText(cx,b.w/2,b.h*.86,b.w-236,[['F','37px Georgia,serif'],['ILLED WITH ','30px Georgia,serif'],['J','37px Georgia,serif'],['OY  &  ','30px Georgia,serif'],['A','37px Georgia,serif'],['DVENTURE','30px Georgia,serif']]);
   }
   for(const [x,rev] of [[92,1],[b.w-94,-1]]){
     line(cx,x,b.h*.15,x,b.h*.86,k,3.1);
     line(cx,x+rev*8,b.h*.17,x+rev*8,b.h*.87,k,1.6);
     frond(cx,x-rev*45,b.h*.78,.47,rev*.73,k)
   }
 });
}
function pagesArt(b,seed){
 return surface(b.d,b.h,cx=>{
   cx.fillStyle=color(cx,0,23,b.d-1,b.h-10,['#c9af7c','#e7d0a2','#f0dfb8','#bca076']);cx.fillRect(0,0,b.d,b.h);
   const r=rng(seed);
   for(let i=0;i<37;i++){
     const y=mix(5,b.h-6,i/36)+(r()-.5)*1.7;
     line(cx,r()*6,y,b.d-r()*8,y+r()*1.9,i%2?'#a485605f':'#fbebc9a0',.65+r()*1.4)
   }
   texture(cx,0,0,b.d,b.h,.74);
   line(cx,0,4,b.d,4,'#f1d999',1.8);line(cx,0,b.h-4,b.d,b.h-4,'#a88e65',2);
 });
}
const volumes=[{w:874,d:596,h:126,y:0,t:'#60633b',s:'#3c4429'},{w:682,d:480,h:107,y:126,t:'#9d883d',s:'#6c5c31'}];
for(const [i,b] of volumes.entries()){b.top=topArt(b,!!i);b.spine=spineArt(b,!!i);b.pages=pagesArt(b,1992+i)}

const cover=surface(700,980,cx=>{
 cx.fillStyle=color(cx,52,45,675,938,['#474b31','#53553a','#3e452b']);cx.fillRect(0,0,700,980);
 texture(cx,0,0,700,980,.92);
 const r=rng(8983),pal=['#78834b','#8e9a54','#a1a45e','#708049'],wreath=[];
 for(let i=0;i<29;i++){
   const a=i*TAU/29+(r()-.5)*.1;
   const x=350+cos(a)*(241+r()*33),y=488+sin(a)*(369+r()*40);
   const u=350+cos(a)*(135+r()*31),v=488+sin(a)*(242+r()*37);
   stroke(cx,'M'+u+' '+v+'Q'+(x+u)*.49+' '+(y+v)*.52+' '+x+' '+y,pal[i%4],5.6);
   leaf(cx,mix(u,x,.56),mix(v,y,.61),1.49+r()*.61,a+1.04,pal[i%4]);
   leaf(cx,mix(u,x,.71),mix(v,y,.73),1.33+r()*.52,a+2.03,pal[(i+1)%4]);
   wreath.push([x,y,28+r()*17,.83+r()*.14,r()*PI,1,i+34])
 }
 wreath.forEach(d=>daisy(cx,...d));
 cx.save();cx.translate(349,491);cx.rotate(-.14);
 const plate=rect(-212,-324,424,648,22);cx.save();cx.translate(6,8);fill(cx,plate,'#2a2d2179');cx.restore();
 fill(cx,plate,color(cx,-180,-286,183,311,['#ebd2ac','#f4dfb6','#eed5aa','#e8c799']));
 cx.save();cx.clip(plate);texture(cx,-218,-336,437,669,.86);cx.restore();
 stroke(cx,plate,'#b9865d',2.7);
 stroke(cx,rect(-192,-304,384,608,17),'#c49463a5',1.65);
 line(cx,-174,-317,-174,315,'#ae7a55',3.5);
 for(const y of [-278,-180,-85,73,182,278])line(cx,-206,y,-175,y-3,'#a77754',3.1);
 const ink='#a05631',soft='#b57c4d';
 function engraved(x,y,a){
   cx.save();cx.translate(x,y);cx.rotate(a);
   for(let i=0;i<7;i++){cx.save();cx.rotate(i*TAU/7);stroke(cx,'M0 2Q-17 -4 -14 -18Q-2 -31 8 -23Q19 -15 0 2Z',soft,2.8);cx.restore()}
   stroke(cx,'M-8 6Q-8 -6 4 -5Q13 -4 5 5Q-1 8 -3 2',soft,2.85);
   for(const [k,u] of [[-22,0],[18,4]]){cx.save();cx.translate(k,u);cx.rotate(k<0?-1.6:1.8);stroke(cx,'M0 9Q-21 -6 0 -37Q14 -16 0 9Q-2 -13 0 -37',soft,2.95);cx.restore()}
   cx.restore()
 }
 for(const [x,y,rot] of [[-136,-243,2.41],[138,-245,-2.41],[-134,246,.72],[134,249,-.74]])engraved(x,y,rot);
 for(const [x,y,t] of [[-39,-247,1.98],[47,-245,-2.07],[-36,235,.81],[44,238,-.85]]){
   cx.save();cx.translate(x,y);cx.rotate(t);
   stroke(cx,'M0 6Q-20 -11 -7 -37Q-3 -43 0 -52Q17 -29 10 -14Q4 -11 0 6M0 5Q2 -26 0 -49',soft,2.85);cx.restore()
 }
 stroke(cx,'M-129 -124Q-150 -108 -143 -70Q-160 -59 -132 -39M126 -124Q153 -104 140 -74Q153 -61 130 -38M-129 94Q-145 99 -131 111 M133 96Q149 102 133 115',soft,3.95);
 cx.textAlign='center';cx.fillStyle=ink;
 mixText(cx,17,-125,287,[['W','54px Georgia,serif'],['ISHING','42px Georgia,serif']]);
 mixText(cx,15,-66,270,[['Y','46px Georgia,serif'],['OU  ','36px Georgia,serif'],['A','46px Georgia,serif']]);
 mixText(cx,14,23,275,[['Novel','122px '+script]]);
 mixText(cx,16,86,244,[['Y','47px Georgia,serif'],['EAR','37px Georgia,serif']]);
 mixText(cx,14,143,271,[['A','52px Georgia,serif'],['HEAD','42px Georgia,serif']]);
 cx.restore();
});
const panel={w:1400,d:980};
let w=0,h=0,dpr=1,fit=1,tx=0,ty=0;
let mode='interior', yaw=.32,elev=.45;
const HOME={interior:[.32,.45],cover:[.19,.26]};
let C=1,S=0,EC=1,ES=0;
let foldSide=0,kind='book',theta=0,gap=0,rollC=1,rollS=0,pose=0;
function blade([x,y,z],side){
 const ct=cos(theta),st=sin(theta);return [x*ct-side*y*st+side*gap,side*x*st+y*ct,z];
}
function bend([x,y,z],side=foldSide,k=kind){
 if(!side)return [x,y,z];
 const f=pose*PI/2, b=sin(f), hb=cos(f), H=329;
 const fy=(k==='plant'&&y>H)?b*H+(y-H)*sin((pose**1.17)*PI/2):y*b;
 const fz=(k==='plant'&&y>H)?(.71*H*hb-(y-H)*.66*cos((pose**1.17)*PI/2)):y*.71*hb;
 const p=blade([x,0,z+fz],side);return [p[0],p[1]+fy,p[2]];
}
function raw([x,y,z]){
 const dep=z*C-x*S,u=x*C+z*S,v=-y*EC+dep*ES;
 return [u*rollC-v*rollS,u*rollS+v*rollC,y*ES+dep*EC]
}
function project(p){return raw(foldSide?bend(p):p)}
function XY(p){return project(p).slice(0,2)}
function edgeClip(p,side=foldSide){
 if(!side)return p;
 const out=[];
 for(let i=0;i<p.length;i++){
  const a=p[i],b=p[(i+1)%p.length],ka=a[0]*side>=-1e-7,kb=b[0]*side>=-1e-7;
  if(ka)out.push(a);
  if(ka!==kb){const f=a[0]/(a[0]-b[0]);out.push([0,mix(a[1],b[1],f),mix(a[2],b[2],f)])}
 }
 return out
}
function quad(v){const p=new Path2D();v.forEach((a,i)=>{const b=XY(a);if(i)p.lineTo(...b);else p.moveTo(...b)});p.closePath();return p}
function plane(image,a,b,d,opacity=1){
 const E=b.map((v,i)=>v+d[i]-a[i]),sub=edgeClip([a,b,E,d]);if(sub.length<3)return;
 const A=XY(a),B=XY(b),D=XY(d);
 g.save();g.globalAlpha*=opacity;if(foldSide)g.clip(quad(sub));
 g.transform((B[0]-A[0])/image.width,(B[1]-A[1])/image.width,(D[0]-A[0])/image.height,(D[1]-A[1])/image.height,A[0],A[1]);
 g.drawImage(image,0,0);g.restore()
}
function poly(v,paint,strokeC,w=1){
 const vertices=edgeClip(v);if(vertices.length<3)return;
 const path=quad(vertices);fill(g,path,paint);if(strokeC)stroke(g,path,strokeC,w);
}
function deck(x1,x2,z1,z2,y){return [[x1,y,z1],[x2,y,z1],[x2,y,z2],[x1,y,z2]]}
function pageSpread(){
 const k=panel.w/2,l=panel.d/2;
 const path=quad(deck(-k,k,-l,l,-18));
 g.save();g.translate(12,23);g.shadowColor='#524a346d';g.shadowBlur=15;fill(g,path,'#8377537d');g.restore();
 poly(deck(-k,k,-l,l,-15),'#44492f');
 poly([[-k,-15,l],[k,-15,l],[k,-6,l],[-k,-6,l]],'#393d29');
 poly(deck(-k,k,-l,l,-7),'#42472f','#3c422e');
 plane(baseArt,[-k+12,-4,-l+12],[k-12,-4,-l+12],[-k+12,-4,l-12]);
 line(g,...XY([0,-3,-l+12]),...XY([0,-3,l-7]),'#4c4b31',7.1);
 line(g,...XY([7,-3,-l+12]),...XY([7,-3,l-7]),'#98845c',1.35);
 const sh=quad(deck(-440,440,-305,315,-2));
 g.save();g.translate(14,12);g.shadowColor='#684e2e8f';g.shadowBlur=12;fill(g,sh,'#5b553a75');g.restore();
}
function book(b){
 const x=b.w/2,z=b.d/2,d=b.y,u=d+b.h;
 const sx=(foldSide?S>=0:yaw>=0)?-x:x;
 const front=[[ -x,d,z],[x,d,z],[x,u,z],[-x,u,z]];
 const side=[[sx,d,-z],[sx,d,z],[sx,u,z],[sx,u,-z]];
 poly(side,'#aa9467',b.s,2.5);poly(front,b.t,b.s,2.1);
 plane(b.pages,[sx,u-6,-z+7],[sx,u-6,z-2],[sx,d+7,-z+7]);
 plane(b.spine,[-x+1,u-2,z+1],[x-1,u-2,z+1],[-x+1,d+2,z+1]);
 poly(deck(-x-4,x+4,-z-4,z+4,u),b.t,b.s,2.1);
 plane(b.top,[-x,u+.2,-z],[x,u+.2,-z],[-x,u+.2,z]);
 const p=[[-x-3,u,z+4],[x+3,u,z+4],[x+3,u-4,z+4],[-x-3,u-4,z+4]];
 poly(p,b.t,b.s,.85);
 const edge1=XY([sx,u,z]),edge2=XY([sx,d,z]);
 if(!foldSide||sx*foldSide>=0)line(g,...edge1,...edge2,b.s+'92',1.15)
}
function bookmark(){
 const tab=[[-435,82,83],[-452,78,176],[-530,48,213],[-557,40,176],[-520,55,135]];
 poly(tab,'#d99e76','#a97958',1.3);
 const inside=tab.map(([x,y,z])=>[x*.987-4,y+1,z*.958+3]);
 stroke(g,quad(inside),'#f6d4a2',1.65);
 const [x,y]=XY([-533,43,168]);frond(g,x,y,.33,1.13,'#ffe1ae');
 const rope=Q('M'+x+' '+y+'Q'+(x-54)+' '+(y+16)+' '+(x-60)+' '+(y+60)+'M'+(x+2)+' '+(y+1)+'Q'+(x-47)+' '+(y+24)+' '+(x-52)+' '+(y+52));
 stroke(g,rope,'#8e6234',4.8);stroke(g,rope,'#ddb65d',2.6);
}
function vase(){
 const r=73,s=59,n=8,yl=232,yh=333,pol=[];
 const P=(i,k,y)=>[cos((i+.50)*TAU/n)*k,y,sin((i+.50)*TAU/n)*k];
 const pal=['#f4e3bb','#e6cea4','#f2deba','#cbb38d','#e9d6b4','#f6e7c1','#d9bd96','#e8d1a9'];
 const facets=[];
 for(let j=0;j<n;j++){
   const p=[P(j,s,yl),P(j+1,s,yl),P(j+1,r,yh),P(j,r,yh)];
   const z=p.reduce((q,k)=>q+project(k)[2],0)/4;facets.push({p,z,c:pal[j]});pol.push(P(j,r,yh))
 }
 facets.sort((a,b)=>a.z-b.z).forEach(f=>poly(f.p,f.c,'#baa67d92',1.55));
 poly(pol,'#c1b081','#f4e4bd',3.0);
 const rim=pol.map(([x,y,z])=>[x*.83,y+.1,z*.83]);poly(rim,'#7e7b54','#a59462',1.0);
}

// Eleven slotted paper silhouettes rise from the fixed ivory pot. Their planes are
// deliberately visible edge-on, as in the official detail photograph.
const BOUQUET=Array.from({length:11},(_,i)=>{
 const r=rng(91621+i*9001),ink=['#757749','#868c50','#8f9457','#77864d','#a29f5e'][i%5];
 const im=surface(225,320,cx=>{
   const body=Q('M7 313Q28 284 23 253Q12 265 8 245Q3 225 20 214Q4 206 14 182Q21 168 32 177Q14 150 27 137Q41 126 47 143Q32 116 47 99Q56 94 62 111Q58 91 73 75Q86 70 86 91Q92 55 109 59Q122 59 114 84Q131 74 138 91Q150 62 165 75Q177 87 159 108Q185 98 185 117Q185 132 176 145Q203 126 208 147Q212 169 189 180Q216 169 221 185Q222 204 199 213Q221 204 223 223Q218 242 193 247Q205 259 186 274Q159 291 122 292Q83 293 66 301Q47 315 7 313Z');
   fill(cx,body,color(cx,31,117,199,285,[ink,'#a29f62','#7e8752',ink]));
   cx.save();cx.clip(body);texture(cx,0,49,225,268,.74);
   for(let k=0;k<9;k++){
    const x=43+r()*142,y=172+r()*108;
    leaf(cx,x,y,1.1+r()*.6,(r()-.55)*1.26,k%2?'#8d985b':'#889156','#aea665');
   }
   stroke(cx,'M20 306Q55 237 109 173Q143 134 155 96','#aaad747d',2.25);
   cx.restore();
   stroke(cx,body,'#adad736f',.89);
   const top=[[47,151,26],[85,117,28],[112,96,27],[141,120,26],[172,163,27],[191,200,26],[158,238,30],[108,255,30],[55,232,24],[118,174,25]];
   top.forEach(([x,y,v],k)=>{
     if((k+i*2)%5===1)return;
     const ren=26+(r()-.5)*38;
     const yy=y+(r()-.5)*29+ren*.14;
     daisy(cx,x+(r()-.48)*18,yy,v*(.80+r()*.35),.90+r()*.08,(r()-.5)*1.3,i%4===3?.87:1,i*17+k*93)
   });
 });
 return {a:(i+.14)*TAU/11+(r()-.5)*.102,height:320+(r()-.5)*56,width:204+r()*21,im,n:i};
});
let flowerPoint=null;
function plant(wave=0,accent=false){
 // Shear only the flower planes above the vase rim, never the book, table,
 // threads, or vase itself. The root y stays fixed at 329 under all inputs.
 const HH=329;
 const sway=([x,y,z])=>[x+wave*(y-HH),y,z+wave*(y-HH)*.28];
 const a=BOUQUET.map(f=>{
   const c=cos(f.a),s=sin(f.a),per=f.n%3?2:5,X=cos(f.a+.96)*per,Z=sin(f.a+.96)*per;
   const p=(r,y)=>sway([r*c+X,y,r*s+Z]);
   const P=p(0,HH+f.height),Q=p(f.width,HH+f.height),T=p(0,HH);
   const center=p(85,HH+f.height*.48);
   return {P,Q,T,sz:project(center)[2],f,c,s};
 });
 a.sort((p,q)=>p.sz-q.sz).forEach(k=>{
   const {P,Q,T,f}=k;
   const n=Math.abs(-(Q[0]-P[0])*sin(yaw)-(Q[2]-P[2])*cos(yaw));
   if(n>8){
     const offset=([x,y,z])=>[x+k.s*1.4,y,z-k.c*1.4];
     plane(f.im,offset(P),offset(Q),offset(T),.48)
   }
   plane(f.im,P,Q,T);
 });
 if(!foldSide){const p=project(sway([1,505,0]));flowerPoint={x:tx+p[0]*fit,y:ty+p[1]*fit};}
 if(accent){
   for(const [x,y,z,r] of [[-80,582,51,19],[98,497,85,13],[-104,414,33,10]]){
     const c=XY(sway([x,y,z]));
     const gl=g.createRadialGradient(c[0],c[1],1,c[0],c[1],r*3.7);
     gl.addColorStop(0,'#fff1bd91');gl.addColorStop(.49,'#f1d88137');gl.addColorStop(1,'#f3df9c00');
     oval(g,c[0],c[1],r*3.7,r*3.7,gl)
   }
 }
}
function showCover(){
 const a=-350,b=350,y=980,zt=22,zf=2;
 const back=[ [a,0,-35],[b,0,-35],[b,y,-35],[a,y,-35] ];
 poly(back,'#484d32','#373d27',4.4);
 const side=yaw>=0?a:b;
 poly([[side,8,-34],[side,8,2],[side,971,2],[side,971,-34]],'#bda47b','#816c50',2.0);
 for(let i=0;i<8;i++){
   const z=mix(-33,0,i/7);
   line(g,...XY([side,18,z]),...XY([side,965,z]),'#cfb78d',1.7)
 }
 poly([[a,0,3],[b,0,3],[b,y,3],[a,y,3]],'#3d472e','#373e2b',5.9);
 plane(cover,[a,y,4],[b,y,4],[a,0,4]);
 line(g,...XY([a+11,y-7,4]),...XY([a+11,8,4]),'#282e1f',2.2)
}
function envelope(){
 if(mode==='cover')return [[-375,-26,-43],[373,-26,18],[-375,985,-43],[373,985,18],[-375,-26,18],[373,-26,-43],[-375,985,18],[373,985,-43]];
 return [...deck(-735,733,-508,521,-8),...deck(-248,248,-221,221,656),...deck(-459,458,-314,325,234)]
}

const HALF=700,DEPTH=490,STOCK=11;
const leftInk=surface(700,980,c=>c.drawImage(baseArt,0,0,700,980,0,0,700,980));
const rightInk=surface(700,980,c=>c.drawImage(baseArt,700,0,700,980,0,0,700,980));
const backInk=surface(700,980,c=>{
 c.fillStyle=color(c,22,42,658,937,['#484b31','#53573a','#3f462d']);c.fillRect(0,0,700,980);texture(c,0,0,700,980,.93);
});
const smooth=(x)=>{const q=clamp(x);return q*q*(3-2*q)};
function camera(t){
 pose=t;theta=(1-t)*PI/2;gap=9.2*(1-t)**1.62;
 // Paper angle is linear. Its framing eases separately from the upright
 // portrait cover to the oblique angle used by the existing open #49 model.
 const a=smooth(t/.47),b=smooth((t-.58)/.42);
 const q=mix(mix(1.42,.075,a),yaw,b),p=mix(mix(.196,.52,a),elev,b),r=(1-a)*PI/2;
 C=cos(q);S=sin(q);ES=sin(p);EC=cos(p);rollC=cos(r);rollS=sin(r)
}
function leaves(){
 const out=[];
 for(const s of [-1,1]){
   const V=(x,y,z)=>blade([x,y,z],s);
   const corners=[V(0,-4,-DEPTH),V(s*HALF,-4,-DEPTH),V(s*HALF,-4,DEPTH),V(0,-4,DEPTH)];
   const outside=[V(0,-15,-DEPTH),V(s*HALF,-15,-DEPTH),V(s*HALF,-15,DEPTH),V(0,-15,DEPTH)];
   const facing=s*S*EC*sin(theta)+ES*cos(theta)>.001;
   const d=raw(V(s*HALF*.56,-9,0))[2];
   out.push({s,corners,outside,facing,V,d});
 }
 return out.sort((a,b)=>a.d-b.d)
}
function paintLeaf(o){
 const {s,corners,outside,V,facing}=o;
 for(let i=0;i<4;i++){
  const j=(i+1)%4;
  poly([corners[i],corners[j],outside[j],outside[i]],i%2?'#c1a879':'#55593b','#625f42',1.22);
 }
 if(facing){
   poly(corners,'#4a4b31','#484b32',1.6);
   const x=s<0?-688:0, u=s<0?0:688, img=s<0?leftInk:rightInk;
   plane(img,V(x,-3.64,-478),V(u,-3.64,-478),V(x,-3.64,478));
   line(g,...XY(V(s*3,-3.52,-478)),...XY(V(s*3,-3.52,479)),'#66573c',s<0?4.35:3.25);
 }else{
   poly(outside,'#414631','#374129',1.7);
   plane(s<0?cover:backInk,V(s,-15.30,-488),V(s*698,-15.30,-488),V(s,-15.30,488));
 }
}
function spineJoin(){
 const L=(s,y,z)=>blade([0,y,z],s);
 poly([L(-1,-13,-488),L(1,-13,-488),L(1,-13,488),L(-1,-13,488)],'#555639','#5b5440',1.55);
 line(g,...XY([0,-14,-482]),...XY([0,-14,482]),'#bbb28553',1.54)
}
const probeBooks=volumes.flatMap(b=>[...deck(-b.w/2,b.w/2,-b.d/2,b.d/2,b.y),...deck(-b.w/2,b.w/2,-b.d/2,b.d/2,b.y+b.h)]);
const probeVase=[...deck(-72,72,-72,72,232),...deck(-72,72,-72,72,333)];
const probeFlowers=[...deck(-222,222,-222,222,349),...deck(-222,222,-222,222,629)];
function frameBounds(t){
 camera(t);
 if(t===1){
  // Same endpoint framing as the #49 illustration, with no alternate
  // compressed mesh or separate 2D façade swapped in after animation.
  const p=[...deck(-735,733,-508,521,-8),...deck(-248,248,-221,221,656),...deck(-459,458,-314,325,234)].map(raw);
  return area(p)
 }
 const m=[];
 for(const s of [-1,1])for(const x of [0,s*704])for(const z of [-492,495])for(const y of [-15,-4])
   m.push(blade([x,y,z],s));
 if(t>.019){
   for(const q of [...probeBooks,...probeVase,...[[-643,34,216],[-530,47,213],[-433,80,97]]])
     m.push(bend(q,q[0]<0?-1:1,'book'));
   for(const q of probeFlowers)m.push(bend(q,q[0]<0?-1:1,'plant'))
 }

 const f=area(m.map(raw));
 if(t>.78){
   const exact=area([...deck(-735,733,-508,521,-8),...deck(-248,248,-221,221,656),...deck(-459,458,-314,325,234)].map(raw));
   return f.map((a,i)=>mix(a,exact[i],smooth((t-.78)/.22)))
 }
 return f
}
function area(p){return [min(...p.map(v=>v[0])),max(...p.map(v=>v[0])),min(...p.map(v=>v[1])),max(...p.map(v=>v[1]))]}
let frameKey='',frameMax=1;
function framedWidth(){
 const key=[w,h,yaw,elev].join(':');
 if(key===frameKey)return frameMax;
 frameKey=key;
 let a=0,b=0;
 for(let i=0;i<=36;i++){
  const [xl,xr,yt,yb]=frameBounds(i/36);a=max(a,xr-xl);b=max(b,yb-yt)
 }
 return frameMax=min((w-(w<435?9:29))/a,(h-(h<214?7:12))/b)
}
function foldedShades(p){
 const amp=smooth(p/.32);
 for(const s of [-1,1]){
  const X=(x,z)=>blade([x,-2.2,z],s);
  const a=s<0?-441:0,b=s<0?0:441;
  const layer=quad([X(a,-304),X(b,-304),X(b,313),X(a,313)]);
  g.save();g.globalAlpha=amp*.41;g.shadowColor='#674c2c9f';g.shadowBlur=8;fill(g,layer,'#51452c80');g.restore()
 }
}
function creaseTabs(t){
 const a=sin(t*PI),tex=['#766842','#9f8e50'];
 if(a<.10)return;
 for(const [k,y,z1,z2] of [['book',85,-173,187],['book',190,-106,101],['book',304,-31,32]]){
  const side=(x,s,z)=>bend([x,y,z],s,k);
  g.save();g.globalAlpha=a*.67;
  poly([side(-7,-1,z1),side(0,-1,z1),side(0,1,z1),side(6,1,z1),side(6,1,z2),side(0,1,z2),side(0,-1,z2),side(-7,-1,z2)],k==='book'?tex[y===190?1:0]:'#d4b489');
  g.restore();
 }
}
function attachedBookmark(){
 // Draw the textured tab with the original component, but only its
 // owning half while the two paper sides are moving.
 if(foldSide===-1)bookmark()
}
function foldedParts(p){
 const order=[];
 for(const side of [-1,1]){
   for(const [i,b] of volumes.entries()){
     const z=raw(bend([side*b.w*.28,b.y+b.h*.45,0],side,'book'))[2];
     order.push({side,kind:'book',z,draw:()=>{book(b);if(i===0)attachedBookmark()}});
   }
   order.push({side,kind:'book',z:raw(bend([side*37,275,0],side,'book'))[2],draw:vase});
   order.push({side,kind:'plant',z:raw(bend([side*101,481,0],side,'plant'))[2],draw:()=>plant(0,false)});
 }
 order.sort((a,b)=>a.z-b.z);
 creaseTabs(p);
 for(const part of order){
   foldSide=part.side;kind=part.kind;part.draw();
 }
 foldSide=0;kind='book'
}
let polygons=[];
function paper(p){ 
 const all=leaves();
 polygons=all.map(o=>(o.facing?o.corners:o.outside).map(raw).map(v=>[tx+v[0]*fit,ty+v[1]*fit]));
 // The exposed outer leaf deliberately occludes its folded stack, just
 // as the opaque cardstock would hide its whole interior.
 const [xl,xr,yt,yb]=boundsNow;
 const bottom=max(...all.flatMap(q=>q.outside.map(v=>raw(v)[1])));
 const cx=(xl+xr)/2,w2=max(40,(xr-xl)*.43),bump=mix(5.1,15,p);
 const blend=smooth((p-.48)/.38);
 if(blend<.999){
   g.save();g.globalAlpha=1-blend;g.translate(cx,bottom+2.9);g.scale(1,bump/w2);
   const sh=g.createRadialGradient(0,0,3,0,0,w2);
   sh.addColorStop(0,'#4737176e');sh.addColorStop(.6,'#64532d3b');sh.addColorStop(1,'#7b603800');
   oval(g,0,0,w2,w2,sh);g.restore();
 }
 if(blend>.001){
   const R=(x,z)=>blade([x,-18,z],x>0?1:-1);
   const sh=quad([R(-HALF,-DEPTH),blade([0,-18,-DEPTH],-1),blade([0,-18,-DEPTH],1),R(HALF,-DEPTH),R(HALF,DEPTH),blade([0,-18,DEPTH],1),blade([0,-18,DEPTH],-1),R(-HALF,DEPTH)]);
   g.save();g.globalAlpha=blend;g.translate(12,23);g.shadowColor='#524a346d';g.shadowBlur=15;fill(g,sh,'#8377537d');g.restore()
 }
 spineJoin();
 const near=all.at(-1);
 all.forEach(q=>{if(q!==near||q.facing)paintLeaf(q)});
 if(p>.00001){foldedShades(p);foldedParts(p)}
 if(!near.facing)paintLeaf(near)
}

const quiet=matchMedia('(prefers-reduced-motion: reduce)');
let p=0,target=0,foldClock=null,flowerStart=null,accent=false,drawAt=0,raf=0,drag=null,inView=true,holdAt=null;
let boundsNow=[0,1,0,1],latestFit=1;
const DURATION=1320,SWAY_MS=2180;
const layer=document.createElement('canvas');let layerKey='';
function labels(){
 const q=foldClock?(target?'opening':'closing'):p===1?'open':'closed';
 stage.dataset.state=q;stage.dataset.view=q==='open'?'interior':q==='closed'?'cover':'folding';
 can.setAttribute('aria-expanded',String(target===1));
 can.setAttribute('aria-label',target?'合上书页新章纸艺贺卡':'打开书页新章纸艺贺卡');
 $('guide').textContent=q==='open'?'点纸面合上，或轻点雏菊。':q==='closed'?'点封面，展开书页里的雏菊。':target?'书页正在打开。':'书页正在合上。';
}
function announce(s){$('announce').textContent=s}
function paint(ms=performance.now()){
 if(!w||!h)return;
 fit=framedWidth();
 const b=frameBounds(p);boundsNow=b;
 const [xl,xr,yt,yb]=b;tx=w/2-(xl+xr)*fit*.5;ty=h/2-(yt+yb)*fit*.5;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,can.width,can.height);
 g.setTransform(dpr,0,0,dpr,0,0);g.translate(tx,ty);g.scale(fit,fit);g.lineCap='round';g.lineJoin='round';g.imageSmoothingQuality='high';
 const age=flowerStart==null?0:max(0,ms-flowerStart),u=age/1000;
 const tilt=p===1&&flowerStart!=null?.113*sin(u*8.25)*Math.exp(-u*1.62):0;
 if(p===1&&!foldClock){
   const key=[w,h,yaw,elev,can.width,can.height,fit].join(':');
   if(key!==layerKey){
     foldSide=0;kind='book';
     pageSpread();book(volumes[0]);if(yaw>-.08)bookmark();book(volumes[1]);vase();
     layer.width=can.width;layer.height=can.height;layer.getContext('2d').drawImage(can,0,0);layerKey=key;
   }
   g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,can.width,can.height);g.drawImage(layer,0,0);g.restore();
   plant(tilt,accent);
   polygons=[deck(-702,702,-490,491,-3.6).map(raw).map(a=>[tx+a[0]*fit,ty+a[1]*fit])];
 }else{
   flowerPoint=null;paper(p)
 }
 stage.dataset.fold=String(round(1000*p));
 stage.dataset.paperAngle=(180*p).toFixed(2);
 stage.dataset.bouquet=flowerStart!=null?'swaying':accent?'accent':'still';
 stage.dataset.yaw=String(round(yaw*1000)/1000);
 stage.dataset.elevation=String(round(elev*1000)/1000);
 stage.dataset.flowerOffset=String(round(tilt*10000)/10000);
}
function advance(now){
 if(!foldClock)return;
 const a=foldClock, t=clamp((now-a.start)/a.duration);p=mix(a.from,a.to,t);
 if(t===1){
  p=a.to;foldClock=null;
  if(p===0){yaw=HOME.interior[0];elev=HOME.interior[1]}
  labels();announce(p?'贺卡已展开。两本闭合书上托着一捧雏菊。':'贺卡已合上。')
 }
}
function tick(now){
 raf=0;if(document.hidden||!inView)return;
 advance(now);
 if(flowerStart!=null&&now-flowerStart>=SWAY_MS){flowerStart=null;announce('雏菊恢复静止。')}
 paint(now);
 if(foldClock||flowerStart!=null)draw()
}
function draw(){
 if(document.hidden||!inView||!w||!h)return;
 if(holdAt!=null){
  const d=max(0,performance.now()-holdAt);
  if(foldClock)foldClock.start+=d;if(flowerStart!=null)flowerStart+=d;holdAt=null
 }
 if(!raf)raf=requestAnimationFrame(tick)
}
function stop(){
 if(raf)cancelAnimationFrame(raf);raf=0;
 if(holdAt==null&&(foldClock||flowerStart!=null))holdAt=performance.now()
}
function toggle(){
 const now=performance.now();
 if(foldClock)advance(now);
 target=1-target;accent=false;flowerStart=null;holdAt=null;
 if(quiet.matches||abs(p-target)<1e-6){
   p=target;foldClock=null;
   if(p===0){yaw=HOME.interior[0];elev=HOME.interior[1]}
   announce(p?'贺卡已展开。':'贺卡已合上。');
 }else foldClock={from:p,to:target,start:now,duration:max(1,abs(p-target)*DURATION)};
 labels();draw()
}
function bloom(){
 if(p!==1||foldClock||flowerStart!=null)return;
 if(quiet.matches){accent=!accent;announce(accent?'雏菊露出一点暖光。':'雏菊暖光已退去。')}
 else{flowerStart=performance.now();announce('雏菊轻轻摇晃。')}
 draw()
}
function inside(poly,x,y){
 let yes=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const a=poly[i],b=poly[j];
  if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])yes=!yes
 }
 return yes
}
function hit(e){
 const r=can.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(p===1&&flowerPoint&&hypot(x-flowerPoint.x,y-flowerPoint.y)<max(20,fit*176))return 'flower';
 if(polygons.some(a=>inside(a,x,y)))return 'paper';
 if(p>.52){
   const k=raw([0,140,0]),u=(tx+k[0]*fit),v=(ty+k[1]*fit);
   if(abs(x-u)<fit*360&&abs(y-v)<fit*170)return 'paper'
 }
 return null
}
can.addEventListener('pointerdown',e=>{
 if(drag||e.pointerType==='mouse'&&e.button!==0&&e.button!==1)return;
 const locate=hit(e);if(!locate)return;
 if(e.button===1)e.preventDefault();
 can.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,u:yaw,v:elev,did:false,kind:locate,orbit:p===1&&!foldClock};
});
can.addEventListener('pointermove',e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(hypot(dx,dy)<7)return;
 drag.did=true;
 if(!drag.orbit)return;
 stage.classList.add('turn');yaw=clamp(drag.u+dx/max(1,w)*2.35,-1.06,1.06);
 elev=clamp(drag.v+dy/max(1,h)*1.09,.17,.80);draw()
});
can.addEventListener('pointerup',e=>{
 if(drag?.id!==e.pointerId)return;
 const a=drag;drag=null;stage.classList.remove('turn');
 if(a.did||e.button===1)return;
 if(a.kind==='flower'&&p===1&&!foldClock)bloom();else toggle()
});
for(const t of ['pointercancel','lostpointercapture'])can.addEventListener(t,e=>{
 if(drag?.id===e.pointerId){drag=null;stage.classList.remove('turn')}
});
can.addEventListener('keydown',e=>{
 if(e.repeat)return;
 if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}
 if(e.key==='Escape'&&target===1){e.preventDefault();toggle()}
 if((e.key==='f'||e.key==='F')&&p===1){e.preventDefault();bloom()}
});
quiet.addEventListener?.('change',()=>{
 if(quiet.matches){if(foldClock){p=target;foldClock=null;labels()}if(flowerStart!=null){flowerStart=null;accent=p===1}}
 else accent=false;
 draw()
});
new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView)draw();else stop()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else draw()});
function resize(){
 w=can.clientWidth;h=can.clientHeight;if(!w||!h)return;
 dpr=min(2.5,max(1.7,devicePixelRatio||1),1950/max(w,h));
 const a=round(w*dpr),b=round(h*dpr);
 if(can.width!==a||can.height!==b){can.width=a;can.height=b}
 frameKey='';layerKey='';paint(drag?.at??performance.now());draw()
}
new ResizeObserver(resize).observe(can);
function apply(d={}){
 const q=d||{};
 $('to').textContent=(q.name||'给今天的你')+'，生日快乐';
 $('note').textContent=q.blessing||'愿你翻开新的一页，读到比想象更好的故事。';
 $('signature').textContent=q.from?'— '+q.from:'';
}
labels();apply(location.hash?{}:{from:'汉堡包'});resize();window.CardHost.start(apply);
