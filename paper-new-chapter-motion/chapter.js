// 49 · 书页新章 · 花语版. Independently drawn geometry and paper textures; no seller images.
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
function project([x,y,z]){
 const dep=z*C-x*S;
 return [x*C+z*S,-y*EC+dep*ES, y*ES+dep*EC]
}
function XY(p){return project(p).slice(0,2)}
function quad(v){const p=new Path2D();v.forEach((a,i)=>{const b=XY(a);if(i)p.lineTo(...b);else p.moveTo(...b)});p.closePath();return p}
function plane(image,a,b,d,opacity=1){
 const A=XY(a),B=XY(b),D=XY(d);
 g.save();g.globalAlpha*=opacity;
 g.transform((B[0]-A[0])/image.width,(B[1]-A[1])/image.width,(D[0]-A[0])/image.height,(D[1]-A[1])/image.height,A[0],A[1]);
 g.drawImage(image,0,0);g.restore()
}
function poly(v,paint,strokeC,w=1){
 const path=quad(v);fill(g,path,paint);if(strokeC)stroke(g,path,strokeC,w);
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
 const sx=yaw>=0?-x:x;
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
 line(g,...edge1,...edge2,b.s+'92',1.15)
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
 const p=project(sway([1,505,0]));flowerPoint={x:tx+p[0]*fit,y:ty+p[1]*fit};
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
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
let swayStart=null,accent=false,inView=true;
const stillLayer=document.createElement('canvas');let stillId='';
const SWAY_MS=2250;
function paint(ms=0){
 if(!w||!h)return;
 let age=swayStart==null?null:max(0,ms-swayStart);
 if(age!=null&&(age>=SWAY_MS||mode==='cover')){
   swayStart=null;age=null;updateUI();$('announce').textContent='雏菊恢复静止。';
 }
 const phase=age==null?0:age/1000;
 const tilt=age==null?0:.118*sin(phase*8.6)*Math.exp(-phase*1.55);
 stage.dataset.bouquet=age==null?(accent?'accent':'still'):'swaying';
 stage.dataset.flowerOffset=String(round(tilt*10000)/10000);
 stage.dataset.flowerFrame=age==null?'0':String(round(age));
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 C=cos(yaw);S=sin(yaw);EC=cos(elev);ES=sin(elev);
 const pts=envelope().map(project),xl=min(...pts.map(v=>v[0])),xr=max(...pts.map(v=>v[0])),yl=min(...pts.map(v=>v[1])),yr=max(...pts.map(v=>v[1]));
 fit=min((w-(w<435?5:28))/(xr-xl),(h-(h<214?6:12))/(yr-yl));
 tx=w/2-(xl+xr)*fit/2;ty=h/2-(yl+yr)*fit/2;
 g.translate(tx,ty);g.scale(fit,fit);
 g.lineJoin='round';g.lineCap='round';g.imageSmoothingQuality='high';
 if(mode==='interior'){
   // Bake the books, binding, printed panels, shadows and pot as a single
   // unchanged layer: animation only ever overpaints the floral cutouts.
   const key=[can.width,can.height,w,h,dpr,yaw,elev].join(':');
   if(key!==stillId){
     pageSpread();book(volumes[0]);if(yaw>-.08)bookmark();book(volumes[1]);vase();
     stillLayer.width=can.width;stillLayer.height=can.height;
     stillLayer.getContext('2d').drawImage(can,0,0);stillId=key;
   }
   g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,can.width,can.height);g.drawImage(stillLayer,0,0);g.restore();
   plant(tilt,accent);
 }else{
   g.save();g.translate(7,5);const shade=quad(deck(-363,405,-48,117,-1));g.shadowColor='#60563663';g.shadowBlur=15;fill(g,shade,'#70664b43');g.restore();
   poly(deck(-354,358,-35,6,-.4),'#605b454d');
   flowerPoint=null;showCover()
 }
 stage.dataset.view=mode;
 stage.dataset.yaw=String(round(yaw*1000)/1000);stage.dataset.elevation=String(round(elev*1000)/1000)
}
let data={},raf=0,drag=null;
function draw(){if(!raf)raf=requestAnimationFrame(ms=>{
 raf=0;paint(ms);if(swayStart!=null&&mode==='interior'&&inView&&!document.hidden)draw();
})}
function bloom(){
 if(mode!=='interior'||swayStart!=null)return;
 if(quiet.matches)accent=!accent;else{swayStart=performance.now();accent=false}
 $('announce').textContent=quiet.matches?(accent?'雏菊出现了一点暖光。':'雏菊暖光已退去。'):'雏菊开始轻晃。';
 updateUI();draw()
}
$('sway').onclick=bloom;
quiet.addEventListener?.('change',()=>{
 if(quiet.matches&&swayStart!=null){swayStart=null;accent=true}
 if(!quiet.matches)accent=false;updateUI();draw()
});
new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView)draw()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)draw()});
function updateUI(){
 const interior=mode==='interior';$('cta').textContent=interior?'看封面':'看内页';
 $('reset').hidden=abs(yaw-HOME[mode][0])<.001&&abs(elev-HOME[mode][1])<.001;
 $('sway').hidden=!interior;
 $('sway').setAttribute('aria-disabled',String(swayStart!=null));
 $('sway').textContent=swayStart!=null?'花枝轻晃…':quiet.matches?(accent?'收起花语暖光':'看花语暖光'):'轻晃雏菊';
 $('guide').textContent=interior?'拖动画面换角度，或轻点雏菊。':'封面细节 · 切回内页看叠书与雏菊。';
 can.setAttribute('aria-label',interior?'打开的纸艺贺卡，浅纸页叠着两本闭合的精装书，顶部立着一捧雏菊。':'深橄榄绿贺卡封面，白雏菊围着题为 Wishing You a Novel Year Ahead 的米白书牌。')
}
function reset(){
 [yaw,elev]=HOME[mode];updateUI();draw()
}
$('view').onclick=()=>{
 if(drag)return;
 mode=mode==='interior'?'cover':'interior';
 if(mode==='cover'){swayStart=null;accent=false}
 $('announce').textContent=mode==='cover'?'现在看的是贺卡封面。':'现在看的是打开后的叠书内页。';
 reset()
};
$('reset').onclick=reset;
can.addEventListener('pointerdown',e=>{
 if(drag||e.pointerType==='mouse'&&e.button!==0&&e.button!==1)return;
 if(e.button===1)e.preventDefault();
 can.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,u:yaw,v:elev,moved:false};
 stage.classList.add('turn')
});
can.addEventListener('pointermove',e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(hypot(dx,dy)<5)return;
 drag.moved=true;
 yaw=clamp(drag.u+dx/max(1,w)*2.7,-1.12,1.12);
 elev=clamp(drag.v+dy/max(1,h)*1.27,.16,mode==='cover'?.62:.86);updateUI();draw()
});
can.addEventListener('pointerup',e=>{
 if(drag?.id!==e.pointerId)return;
 const tap=!drag.moved&&e.button!==1;drag=null;stage.classList.remove('turn');
 if(tap&&mode==='interior'&&flowerPoint){
  const r=can.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(hypot(x-flowerPoint.x,y-flowerPoint.y)<max(25,fit*195))bloom()
 }
});
for(const t of ['pointercancel','lostpointercapture'])can.addEventListener(t,e=>{if(drag?.id===e.pointerId){drag=null;stage.classList.remove('turn')}});
function resize(){
 w=can.clientWidth;h=can.clientHeight;if(!w||!h)return;
 dpr=min(2.5,max(1.7,devicePixelRatio||1),1950/max(w,h));
 const a=round(w*dpr),b=round(h*dpr);
 if(can.width!==a||can.height!==b){can.width=a;can.height=b}
 draw()
}
new ResizeObserver(resize).observe(can);
function apply(d={}){
 data=d||{};$('to').textContent=(data.name||'给今天的你')+'，生日快乐';
 $('note').textContent=data.blessing||'愿你翻开新的一页，读到比想象更好的故事。';
 $('signature').textContent=data.from?'— '+data.from:'';
}
updateUI();apply(location.hash?{}:{from:'汉堡包'});resize();window.CardHost.start(apply);
