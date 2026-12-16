// 47 · 林间营地. Independently modeled visible craft; no product image assets.
const $=id=>document.getElementById(id),stage=$('stage'),can=$('camp'),g=can.getContext('2d');
const {PI,cos,sin,abs,min,max,hypot,round}=Math,TAU=2*PI;
const clamp=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const Q=d=>typeof d==='string'?new Path2D(d):d;
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function surf(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d');cx.lineJoin='round';cx.lineCap='round';f(cx);return c}
function fill(cx,p,c){cx.fillStyle=c;cx.fill(Q(p))}
function stroke(cx,p,c,w=1){cx.lineWidth=w;cx.strokeStyle=c;cx.stroke(Q(p))}
function line(cx,x,y,u,v,c,w=1){cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()}
function ellipse(cx,x,y,w,h,c,s=null,sw=1,angle=0){
 const p=new Path2D();p.ellipse(x,y,w,h,angle,0,TAU);fill(cx,p,c);if(s)stroke(cx,p,s,sw)
}
function rr(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function grad(cx,x,y,u,v,p){const r=cx.createLinearGradient(x,y,u,v);p.forEach((c,i)=>r.addColorStop(i/(p.length-1),c));return r}
const dust=surf(129,129,cx=>{
 const r=rng(9291);
 for(let j=0;j<6780;j++){
  const x=r()*129,y=r()*129,a=.023+r()*.18;
  cx.fillStyle=r()<.55?'rgba(29,56,43,'+a+')':'rgba(255,244,217,'+a*1.53+')';
  cx.fillRect(x,y,.42+r()*1.21,.40+r()*1.09)
 }
});
function fiber(cx,x,y,w,h,a=.60){
 cx.save();cx.globalAlpha*=a;cx.fillStyle=cx.createPattern(dust,'repeat');cx.fillRect(x,y,w,h);cx.restore()
}
function twig(cx,x,y,s,a,c='#1f2922'){
 cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(s,s);
 stroke(cx,'M0 5Q-2 -6 -12 -14 M0 5Q3 -4 3 -19 M0 5Q7 -2 15 -8',c,2.7);cx.restore()
}
function shrub(cx,x,y,s,a,c){
 cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(s,s);
 const p='M-41 10Q-64 -4 -46 -15Q-36 -20 -27 -11Q-38 -31 -22 -32Q-9 -34 -7 -15Q-11 -42 7 -40Q22 -38 17 -16Q29 -37 40 -23Q46 -15 31 -7Q55 -21 59 -5Q63 10 42 12Q55 26 41 33Q25 38 18 22Q24 45 5 42Q-6 42 -7 25Q-17 44 -31 33Q-40 25 -27 18Q-46 31 -53 19Q-52 13 -41 10Z';
 fill(cx,p,c);stroke(cx,p,'#367165',2.85);stroke(cx,'M-18 10Q-1 3 22 7M-3 7L-12 -8M15 8L25 -2','#407867ad',1.8);
 cx.restore()
}
function acorn(cx,x,y,s,a,c){
 cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(s,s);
 fill(cx,'M-12 0Q-12 -8 1 -10Q14 -9 14 0Q16 17 2 19Q-13 14 -12 0Z',c);
 stroke(cx,'M-12 0Q-12 -8 1 -10Q14 -9 14 0Q16 17 2 19Q-13 14 -12 0Z M-13 0L14 0 M0 -11L3 -16','#292c25',2.1);cx.restore()
}
const GROUND_W=1400,GROUND_D=980,FIRE_X=-72,FIRE_Z=174;
function nearFire(cx,x,y){
 cx.save();cx.translate(x,y);const r=rng(3750);
 for(let i=0;i<6;i++){
   const a=i*TAU/6+.47;
   cx.save();cx.rotate(a);const p=rr(-26,28,52,135,14);
   fill(cx,p,'#f3dfac');stroke(cx,p,'#272b24',3.4);
   ellipse(cx,-.4,142,20,13,'#ead29c','#2a2a23',3);
   ellipse(cx,-1,142,12,7,'#d8be86','#2f3026',2.2);
   for(let j=0;j<3;j++)stroke(cx,'M'+(-17+j*14)+' 54Q'+(-12+j*10)+' 88 '+(-16+j*15)+' 121','#564735',1.9);
   cx.restore()
 }
 for(let j=0;j<16;j++){
   const a=j*TAU/16+(r()-.5)*.12,l=181+r()*15;
   ellipse(cx,cos(a)*l,sin(a)*l,14+r()*10,7+r()*5,'#f4f6df','#4b827a',2.6,a+.5)
 }
 cx.restore()
}
const groundArt=surf(GROUND_W,GROUND_D,cx=>{
 cx.fillStyle=grad(cx,73,42,1265,970,['#dcebc8','#eaf0d0','#edf0d5','#dceac9']);cx.fillRect(0,0,GROUND_W,GROUND_D);fiber(cx,0,0,GROUND_W,GROUND_D,.30);
 const r=rng(41980);
 for(let i=0;i<73;i++){
   const x=46+r()*1310,y=44+r()*885;
   if((x-700-FIRE_X)**2+(y-490-FIRE_Z)**2<208**2||x>657&&x<947&&y>120&&y<528)continue;
   twig(cx,x,y,.68+r()*.67,(r()-.5)*2,i%6?'#253028':'#644941')
 }
 for(const [x,y,s,a,k] of [[104,100,.81,-.1,0],[162,83,.77,-.47,1],[270,149,.62,.64,1],[120,645,.81,.42,2],[224,569,.67,.43,0],[477,204,.48,.48,1],[1030,379,.67,-.19,0],[1093,501,.84,.5,2],[1247,777,1.37,.2,0],[1206,862,.81,.78,2],[1316,866,.72,.3,1],[1296,406,.81,-.4,0],[140,806,.55,-.38,2]]){
   shrub(cx,x,y,s,a,['#9ed0ad','#c4d59b','#81b4a4'][k])
 }
 nearFire(cx,700+FIRE_X,490+FIRE_Z);
 for(const [x,y] of [[117,477],[352,320],[1122,562],[1230,661],[396,795],[966,761]]){
   for(let i=0;i<3;i++)acorn(cx,x+(i-1)*18,y+abs(i-1)*9,.47+(i%2)*.21,-.72+i*.49,i%2?'#d78c8a':'#f2eee0')
 }
 const ball='#35342e';
 stroke(cx,'M273 492q-16 -24 6 -36q14 -10 22 5q9 13 -7 24q-15 10 -19 -6q-5 -11 9 -11q10 0 8 8','#272e29',2.5);
 stroke(cx,'M1082 536q-12 -29 14 -35q19 -6 22 9q2 18 -13 27q-16 11 -23 -1q-3 -12 12 -15q14 -2 11 7','#252c23',2.55);
 for(let j=0;j<6;j++){
   const x=1014+j*49,y=96+(j%2)*32;
   stroke(cx,'M'+x+' '+y+'q7 15 15 0q7 14 16 0',ball,2.25);
   stroke(cx,'M'+(x+12)+' '+(y+39)+'q8 12 17 0q6 13 14 0',ball,2.1)
 }
 stroke(cx,'M55 476Q136 331 242 283 M119 376Q104 305 74 262 M170 321Q202 285 204 243 M31 895Q62 862 69 821 M1336 864Q1364 789 1382 766','#273025',3.3);
 for(const [x,y,sgn] of [[95,315,-1],[132,342,1],[178,320,-1],[226,281,1],[48,853,1],[1348,835,-1],[1362,803,-1]]){
   const a=x+sgn*25;stroke(cx,'M'+x+' '+y+'Q'+a+' '+(y-31)+' '+(a+sgn*11)+' '+(y-23)+'Q'+a+' '+(y-10)+' '+x+' '+y,'#273025',2.2)
 }
 cx.save();cx.setLineDash([12,14]);stroke(cx,'M95 691Q148 548 238 551T365 523Q372 458 290 393T318 304 M1297 859Q1276 723 1190 662T1024 625Q1009 586 1103 542T1197 426','#2a3127',3.4);cx.restore();
});
const coverArt=surf(700,980,cx=>{
 cx.fillStyle=grad(cx,12,86,685,921,['#254d37','#385c43','#2a4a37']);cx.fillRect(0,0,700,980);fiber(cx,0,0,700,980,.98);
 const r=rng(20207);
 for(let j=0;j<17300;j++){
   const x=r()*700,y=r()*980;
   line(cx,x,y,x+.3,y+2.1,j%3===0?'#142d2190':'#bdd0a724',.51+r()*.44)
 }
 cx.translate(350,342);cx.scale(1.025,1.025);
 const dark='#0e211a',edge='#76907a';
 for(const [rad,sw] of [[182,9],[131,4.2],[118,3],[148,2.1],[96,2.6]]){
   const p=new Path2D();p.arc(0,0,rad,0,TAU);
   cx.save();cx.translate(1.8,2.4);stroke(cx,p,edge+'9f',sw+1.15);cx.restore();stroke(cx,p,dark,sw)
 }
 for(let i=0;i<48;i++){
   const a=i*TAU/48;
   line(cx,cos(a)*119,sin(a)*119,cos(a+.064)*145,sin(a+.064)*145,dark,2.7);
   if(i%12>1&&i%12<11)ellipse(cx,cos(a)*165,sin(a)*165,i%2?3.3:4,3.4,dark)
 }
 for(let i=0;i<8;i++){
   const a=i*PI/4,q=i%2?104:143,si=i%2?PI*.095:PI*.081;
   const l=[cos(a-si)*35,sin(a-si)*35],k=[cos(a+si)*35,sin(a+si)*35],p=[cos(a)*q,sin(a)*q];
   fill(cx,'M0 0L'+l.join(' ')+'L'+p.join(' ')+'Z',i%2?'#142b22':'#14291f');
   fill(cx,'M0 0L'+p.join(' ')+'L'+k.join(' ')+'Z',i%2?'#355141':'#2a4a37');
   stroke(cx,'M'+l.join(' ')+'L'+p.join(' ')+'L'+k.join(' '),dark,2.2)
 }
 ellipse(cx,0,0,8.5,8.5,dark,'#82917a',1.6);
 cx.font='bold 28px Georgia,serif';cx.textAlign='center';cx.fillStyle=dark;
 for(const [x,y,n] of [[0,-153,'N'],[0,174,'S'],[166,8,'E'],[-166,8,'W']])cx.fillText(n,x,y);
});

const tentX=103,tentZ=-160,tentYaw=-.065,RIBS=[
 {z:-215,w:159,h:205},{z:-157,w:196,h:278},{z:-59,w:231,h:322},{z:48,w:229,h:301},{z:134,w:219,h:267},{z:207,w:203,h:226}
];
const tentFace=surf(436,261,cx=>{
 const w=436,h=261;
 const outline=Q('M0 261C-2 117 79 0 219 0C356 0 436 117 436 261Z');
 cx.save();cx.clip(outline);
 cx.fillStyle=grad(cx,21,42,414,236,['#c04e55','#d95f62','#d25953','#b94b52']);cx.fillRect(0,0,w,h);
 fill(cx,'M66 242C68 104 135 34 218 28C319 27 365 117 371 246Z',grad(cx,131,50,361,246,['#ee795e','#e16c55','#d35d49','#bf5349']));
 const floor=Q('M-4 221Q217 236 441 219V266H-4Z');fill(cx,floor,'#211f23');
 fiber(cx,0,0,w,h,.47);
 stroke(cx,'M7 258C10 137 77 25 217 5C356 12 424 149 431 257','#ef9b84',2.3);
 const win1=Q('M124 157L177 90L179 159Z'),win2=Q('M260 88L317 155L260 159Z');
 [win1,win2].forEach(q=>{
  fill(cx,q,'#983d3d');
  cx.save();cx.clip(q);
  for(let i=0;i<28;i++){
   line(cx,69+i*17,87,142+i*17,179,'#f6dfad',4.2);
   line(cx,112+i*16,80,48+i*16,179,'#ffe9b8',4.0)
  }
  cx.restore();stroke(cx,q,'#f4dfad',4)
 });
 const D=Q('M177 259Q201 196 218 98Q237 204 268 259Z');
 fill(cx,D,grad(cx,173,171,275,244,['#561e2a','#6f2937','#332227']));
 stroke(cx,'M178 259Q199 207 218 98Q238 205 267 260','#231f22',4.1);
 stroke(cx,'M111 191Q167 179 176 159 M261 165Q291 183 337 179 M146 200Q165 191 176 199 M306 191Q285 190 275 198','#c95448',2);
 cx.restore()
});
const fireSprites=['#f0bc25','#f7c231','#f0b02a','#ffcf49'].map((c,i)=>surf(205,270,cx=>{
 const p=Q('M22 247Q-2 218 16 175Q23 158 19 125Q24 109 31 128Q40 160 42 167Q68 119 45 81Q68 86 78 116Q77 74 96 35L102 '+(i===0?5:i===1?25:13)+'Q110 38 103 68Q117 51 124 25Q145 59 130 99Q154 96 156 60Q173 84 167 119Q190 111 188 94Q207 129 190 168Q211 157 201 193Q205 235 176 249Q99 269 22 247Z');
 fill(cx,p,grad(cx,40,43,172,255,['#ffe257',c,'#e3a727','#c47527']));
 cx.save();cx.clip(p);fiber(cx,9,12,196,254,.40);
 fill(cx,'M35 253Q19 219 42 189Q47 176 44 155Q56 136 65 169Q70 183 72 199Q89 183 85 159Q80 139 96 117Q97 130 103 136Q113 106 113 92Q131 113 125 137Q142 143 135 168Q159 148 159 128Q175 158 163 193Q183 179 185 191Q200 218 162 254Z',grad(cx,60,125,158,250,['#f8bd4e','#f4a045','#df7930','#b86125']));
 cx.restore();
 stroke(cx,p,'#d59737',.82)
}));
const wood=surf(230,106,cx=>{
 cx.fillStyle=grad(cx,2,19,220,79,['#453629','#69543d','#766046','#4a3b2b']);cx.fillRect(0,0,230,106);
 for(let j=0;j<7;j++){
   const y=7+j*15;
   stroke(cx,'M0 '+y+'Q54 '+(y-11)+' 108 '+(y+3)+'T230 '+(y-4),j%2?'#a68b64':'#b29a73',2.1);
 }
 fiber(cx,0,0,230,106,.61);line(cx,0,1,230,1,'#b8a074',3);
});
const textile=surf(164,171,cx=>{
 cx.fillStyle=grad(cx,2,15,144,165,['#777caa','#646597','#444b80']);cx.fillRect(0,0,164,171);
 fiber(cx,0,0,164,171,.78);
 for(let j=0;j<2;j++){
   const y=46+j*41;
   stroke(cx,'M4 '+y+'L46 '+(y+44)+'L86 '+y+'L126 '+(y+42)+'L160 '+(y+8),'#a5acc7',9.1);
 }
 line(cx,2,2,162,2,'#c0bbd5',3.6);line(cx,2,170,162,169,'#373d6d',2.2)
});
let w=0,h=0,dpr=1,fit=1,ox=0,oy=0;
const HOME={interior:[-.39,.53],cover:[.18,.25]};
let view='interior',yaw=-.39,elev=.53,C=1,S=0,EC=1,ES=0;
function project([x,y,z]){
 const depth=z*C-x*S;return [x*C+z*S,-y*EC+depth*ES,y*ES+depth*EC]
}
const XY=p=>project(p).slice(0,2);
function depth(p){return project(p)[2]}
function avg(points){return points.reduce((a,p)=>a+depth(p),0)/points.length}
function path(p){
 const q=new Path2D();p.forEach((v,i)=>i?q.lineTo(...XY(v)):q.moveTo(...XY(v)));q.closePath();return q
}
function poly(p,c,s=null,sw=1){const v=path(p);if(c)fill(g,v,c);if(s)stroke(g,v,s,sw)}
function plane(tex,a,b,d){
 const A=XY(a),B=XY(b),D=XY(d);
 g.save();g.transform((B[0]-A[0])/tex.width,(B[1]-A[1])/tex.width,(D[0]-A[0])/tex.height,(D[1]-A[1])/tex.height,A[0],A[1]);
 g.drawImage(tex,0,0);g.restore()
}
function geom(x,z,theta=0){
 const c=cos(theta),s=sin(theta);return (u,y,v)=>[x+u*c+v*s,y,z+v*c-u*s]
}
function deck(x,u,z,v,y){return [[x,y,z],[u,y,z],[u,y,v],[x,y,v]]}
function shadow(x,z,rx,rz,opacity='.17',a=0){
 const P=geom(x,z,a),p=[];for(let j=0;j<24;j++){let b=j*TAU/24;p.push(P(cos(b)*rx,.4,sin(b)*rz))}
 g.save();g.shadowColor='#263a2c4b';g.shadowBlur=8;poly(p,'rgba(45,53,40,'+opacity+')');g.restore()
}
function ground(){
 const k=GROUND_W/2,l=GROUND_D/2;
 g.save();g.translate(9,19);g.shadowColor='#374b3b7b';g.shadowBlur=16;poly(deck(-k,k,-l,l,-15),'#6e7c61a8');g.restore();
 poly(deck(-k-4,k+4,-l-4,l+4,-12),'#273f31','#233a30',2.2);
 poly([[-k-4,-12,l+4],[k+4,-12,l+4],[k+4,-3,l+4],[-k-4,-3,l+4]],'#2a4b3a');
 poly(deck(-k,k,-l,l,-3),'#335443','#243e32',1.9);
 plane(groundArt,[-k+11,-1,-l+11],[k-11,-1,-l+11],[-k+11,-1,l-11]);
 line(g,...XY([0,-.5,-l+11]),...XY([0,-.5,l-7]),'#2e5c42',7.7);
 line(g,...XY([6,-.5,-l+12]),...XY([6,-.5,l-7]),'#5e8260',1.30);
}
function tent(){
 const P=geom(tentX,tentZ,tentYaw);
 const r=RIBS.at(-1),b=RIBS[0],items=[];
 const shade=['#772f3c','#91414e','#a64552','#ae4852','#b34e58','#bd5760','#b6545d','#b14a51','#a4474b','#944254','#833949','#732e40'];
 const count=shade.length;
 const v=(u,t)=>{
  let q=RIBS[u],a=t*PI/count;
  return P(-cos(a)*q.w,sin(a)*q.h,q.z);
 };
 // Derive the cut panels from consecutive arch ribs, rather than painting a single triangle.
 for(let i=0;i<RIBS.length-1;i++){
  for(let j=0;j<count;j++){
   const p=[v(i,j),v(i+1,j),v(i+1,j+1),v(i,j+1)];
   if(j<2||j>=count-2)items.push({d:avg(p),p,c:j<2?'#bc6256':j>=count-2?'#bb5e53':shade[j]});
  }
  for(const side of [-1,1]){
   const a=RIBS[i],d=RIBS[i+1];
   const p=[P(a.w*side,0,a.z),P(d.w*side,0,d.z),P(d.w*side*.994,28,d.z),P(a.w*side*.994,28,a.z)];
   items.push({d:avg(p)+.02,p,c:'#231f24'});
  }
 }
 const fan=(q)=>{
  const out=[];for(let j=0;j<=count;j++){
   const a=j*PI/count;out.push(P(-cos(a)*q.w,sin(a)*q.h,q.z))
  }
  return out
 };
 // Upright paper arches and short supporting side strips leave visible seams like slotted cardstock.
 for(let j=0;j<RIBS.length-1;j++){
   const q=RIBS[j],p=fan(q),d=avg(p);
   items.push({p,d,arch:j});
 }
 items.sort((a,b)=>a.d-b.d);
 for(const item of items){
  if(item.arch!=null){
    const q=RIBS[item.arch], p=item.p,left=XY(p[0]),top=XY(P(0,q.h,q.z)),right=XY(p.at(-1));
    const cs=item.arch%2?['#983f47','#bd545e','#b44855','#873843']:['#953941','#c35055','#ad4956','#8f3948'];
    poly(p,grad(g,left[0],top[1],right[0],right[1],cs));
    g.beginPath();p.forEach((s,i)=>i?g.lineTo(...XY(s)):g.moveTo(...XY(s)));g.strokeStyle=item.arch?'#eea099ad':'#9d4a4e';g.lineWidth=item.arch?2.6:1.4;g.stroke();
  }else poly(item.p,item.c,item.c?.startsWith('#23')?'#201f25':null,1.2)
 }
 // The illustrated door panel stands at the foremost fabric plane.
 plane(tentFace,P(-r.w,r.h,r.z+.6),P(r.w,r.h,r.z+.6),P(-r.w,0,r.z+.6));
}
function flames(time=null,glow=false){
 const P=geom(FIRE_X,FIRE_Z),r=105,n=8;
 const edge=(k,h,radius)=>P(sin((k+.22)*TAU/n)*radius,h,cos((k+.22)*TAU/n)*radius);
 const faces=[];
 for(let j=0;j<n;j++){
  const a=edge(j,0,r),b=edge(j+1,0,r),c=edge(j+1,66,r+1),d=edge(j,66,r+1);
  const li=edge(j,64,r-11),ri=edge(j+1,64,r-11);
  faces.push({d:avg([a,b,c,d]),a,b,c,d0:d,li,ri});
 }
 faces.sort((a,b)=>a.d-b.d);
 const show=(f)=>{
  plane(wood,f.d0,f.c,f.a);
  poly([f.d0,f.c,f.ri,f.li],'#42362a','#9c8968',1.9);
  poly([f.li,f.ri,P((f.ri[0]-FIRE_X)*.86,18,(f.ri[2]-FIRE_Z)*.86),P((f.li[0]-FIRE_X)*.86,18,(f.li[2]-FIRE_Z)*.86)],'#59432e')
 };
 for(const f of faces.slice(0,4))show(f);
 const p0=Array.from({length:n},(_,j)=>edge(j,12,r-14));poly(p0,'#3a302a');
 const pipes=[{a:.12,w:174,h:254,z:-20,x:-9},{a:1.57,w:153,h:206,z:-2,x:16},{a:-.78,w:174,h:229,z:13,x:4},{a:.65,w:170,h:210,z:25,x:-8}];
 pipes.forEach((f,i)=>{
  const m=geom(FIRE_X+f.x,FIRE_Z+f.z,f.a);
  const sway=time==null?0:sin(time*(4.0+i*.72)+i*2.31)*(6.3+i*.67);
  const rise=time==null?0:sin(time*(3.2+i*.65)+i*.78)*(3.4+i*.55);
  plane(fireSprites[i],m(-f.w/2+sway,47+f.h+rise,0),m(f.w/2+sway,47+f.h+rise,0),m(-f.w/2,45,0));
 });
 for(const f of faces.slice(4))show(f);
}
const CHAIR=[[-417,234,1.82],[-357,-30,.96],[327,162,-1.54]];
function chair(x,z,theta){
 const P=geom(x,z,theta);
 const seat=[P(-73,4,-53),P(73,4,-53),P(73,4,93),P(-73,4,93)];
 const left=P(-75,154,-98),right=P(75,154,-98),bl=P(-75,4,-52),br=P(75,4,-52);
 poly(seat,'#4c4f80','#353c68',1.65);
 poly([P(-73,4,93),P(73,4,93),P(73,0,93),P(-73,0,93)],'#252e60');
 plane(textile,left,right,bl);
 line(g,...XY(left),...XY(bl),'#d8cece',1.4);
 line(g,...XY(right),...XY(br),'#444c75',2.2);
 for(const side of [-1,1]){
  const u=side*68,sz=side*76;
  const arm=[P(u,1,35),P(sz,61,31),P(sz,61,-59),P(u,54,-59),P(u,53,13),P(u,0,13)];
  poly(arm,'#a5619a','#724774',1.5);
  line(g,...XY(P(u,60,31)),...XY(P(sz,62,-59)),'#c685bd',2.1)
 }
}

function showCover(){
 const a=-350,b=350,h=980,side=yaw>=0?a:b;
 g.save();g.translate(6,6);g.shadowColor='#39443765';g.shadowBlur=14;
 poly(deck(-354,403,-43,119,-1),'#47544755');g.restore();
 poly(deck(-353,355,-35,6,-.4),'#48504462');
 poly([[a,0,-33],[b,0,-33],[b,h,-33],[a,h,-33]],'#263f31','#1e382b',6);
 poly([[side,8,-32],[side,8,3],[side,h-12,3],[side,h-12,-32]],'#e2e6c5','#718468',2.35);
 for(let i=0;i<8;i++){
  const z=mix(-31,2,i/7);line(g,...XY([side,16,z]),...XY([side,h-22,z]),'#c7d2a5',1.3)
 }
 poly([[a,0,4],[b,0,4],[b,h,4],[a,h,4]],'#2b4839','#273c31',5.0);
 plane(coverArt,[a,h,5],[b,h,5],[a,0,5]);
 line(g,...XY([a+11,h-6,5]),...XY([a+11,6,5]),'#172d20',1.9)
}
function bounds(){
 if(view==='cover')return [[-374,-14,-42],[372,-14,23],[-374,991,-42],[372,991,23],[-374,-14,23],[372,-14,-42],[-374,991,23],[372,991,-42]];
 return [...deck(-727,733,-515,519,-7),[tentX-207,327,tentZ-180],[tentX+207,327,tentZ+179],[FIRE_X,287,FIRE_Z+71],[-459,151,206],[368,160,188]];
}
let shotFire=null, raf=0,drag=null,hot=false,inView=true;
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
function moving(){return view==='interior'&&hot&&!quiet.matches&&inView&&!document.hidden}
function glow(time){
 const p=XY([FIRE_X,2,FIRE_Z]);
 g.save();g.translate(...p);g.scale(1,.52);
 const halo=g.createRadialGradient(0,0,34,0,0,208+3*sin(time??0));
 halo.addColorStop(0,'#ffbd6358');halo.addColorStop(.65,'#f4c87024');halo.addColorStop(1,'#f9d78200');
 g.fillStyle=halo;g.fillRect(-218,-218,436,436);g.restore()
}
function paint(ms=0){
 if(!w||!h)return;
 g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 C=cos(yaw);S=sin(yaw);EC=cos(elev);ES=sin(elev);
 const p=bounds().map(project),xl=min(...p.map(x=>x[0])),xr=max(...p.map(x=>x[0])),yt=min(...p.map(x=>x[1])),yb=max(...p.map(x=>x[1]));
 fit=min((w-(w<435?5:27))/(xr-xl),(h-(h<207?6:13))/(yb-yt));
 ox=w/2-(xl+xr)*fit*.5;oy=h/2-(yt+yb)*fit*.5;
 g.translate(ox,oy);g.scale(fit,fit);g.lineJoin='round';g.lineCap='round';g.imageSmoothingQuality='high';
 const t=moving()?ms/1000:null;
 if(view==='cover'){showCover();shotFire=null}
 else{
  ground();
  shadow(tentX,tentZ+22,233,207,'.13',.14);
  shadow(FIRE_X,FIRE_Z,119,115,'.12');
  CHAIR.forEach(([x,z,a])=>shadow(x,z+11,74,89,'.12',a));
  if(hot)glow(t);
  const order=[...CHAIR.map(q=>({d:depth([q[0],49,q[1]]),f:()=>chair(...q)})),
    {d:depth([tentX,100,tentZ]),f:tent},
    {d:depth([FIRE_X,57,FIRE_Z]),f:()=>flames(t,hot)}];
  order.sort((a,b)=>a.d-b.d);for(const o of order)o.f();
  const p=XY([FIRE_X,135,FIRE_Z]);shotFire={x:ox+p[0]*fit,y:oy+p[1]*fit};
 }
 stage.dataset.view=view;stage.dataset.yaw=String(round(yaw*1000)/1000);stage.dataset.elevation=String(round(elev*1000)/1000);
 stage.dataset.fire=view==='interior'&&hot?(quiet.matches?'glow':'moving'):'still';
 stage.dataset.fireMark=t==null?'0':String(round(t*100));
}
function draw(){if(!raf)raf=requestAnimationFrame(t=>{raf=0;paint(t);if(moving())draw()})}
function reset(){
 [yaw,elev]=HOME[view];labels();draw()
}
function labels(){
 const inside=view==='interior';
 $('cta').textContent=inside?'看封面':'看内页';
 $('reset').hidden=abs(yaw-HOME[view][0])<.001&&abs(elev-HOME[view][1])<.001;
 $('fire').hidden=!inside;
 $('fire').setAttribute('aria-pressed',String(hot));
 $('fire').textContent=hot?(quiet.matches?'收起营火暖光':'让营火静一静'):(quiet.matches?'看营火暖光':'看营火微动');
 $('guide').textContent=inside?'拖动画面看营地，也可以点亮营火。':'封面指南针 · 切回内页看纸艺营地。';
 can.setAttribute('aria-label',inside?'薄荷色林地上的纸艺营地，珊瑚色圆顶帐篷旁，有金色营火和三把靛蓝椅子。':'暗绿色纸面，刻有深色指南针玫瑰纹，封面无字。');
}
function flameToggle(){
 if(view==='cover')return;
 hot=!hot;labels();
 $('announce').textContent=hot?(quiet.matches?'营火暖光已显示。':'纸艺营火在轻轻摇动。'):'营火已停下来。';
 draw()
}
$('fire').onclick=flameToggle;
$('view').onclick=()=>{
 if(drag)return;view=view==='interior'?'cover':'interior';
 if(view==='cover')hot=false;
 $('announce').textContent=view==='cover'?'现在看的是贺卡封面。':'现在看的是纸艺营地内页。';
 reset()
};
$('reset').onclick=reset;
can.addEventListener('pointerdown',e=>{
 if(drag||e.pointerType==='mouse'&&e.button!==0&&e.button!==1)return;
 if(e.button===1)e.preventDefault();
 can.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,u:yaw,v:elev,did:false};stage.classList.add('turn')
});
can.addEventListener('pointermove',e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(hypot(dx,dy)<5)return;
 drag.did=true;yaw=clamp(drag.u+dx/max(1,w)*2.45,-1.12,1.12);
 elev=clamp(drag.v+dy/max(1,h)*1.22,.17,view==='cover'?.62:.86);labels();draw()
});
can.addEventListener('pointerup',e=>{
 if(drag?.id!==e.pointerId)return;
 const click=!drag.did&&e.button!==1;drag=null;stage.classList.remove('turn');
 if(click&&shotFire){
   const c=can.getBoundingClientRect(),x=e.clientX-c.left,y=e.clientY-c.top;
   if(hypot(x-shotFire.x,y-shotFire.y)<max(23,fit*111))flameToggle()
 }
});
for(const x of ['pointercancel','lostpointercapture'])can.addEventListener(x,e=>{
 if(drag?.id===e.pointerId){drag=null;stage.classList.remove('turn')}
});
quiet.addEventListener?.('change',()=>{labels();draw()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)draw()});
new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView)draw()}).observe(stage);
function resize(){
 w=can.clientWidth;h=can.clientHeight;if(!w||!h)return;
 dpr=min(2.5,max(1.7,devicePixelRatio||1),1950/max(w,h));
 const a=round(w*dpr),b=round(h*dpr);
 if(can.width!==a||can.height!==b){can.width=a;can.height=b}draw()
}
new ResizeObserver(resize).observe(can);
function apply(d={}){
 const o=d||{};
 $('to').textContent=(o.name||'给今天的你')+'，生日快乐';
 $('note').textContent=o.blessing||'愿你有勇气去远方，也有一处温暖的营地可以回来。';
 $('signature').textContent=o.from?'— '+o.from:'';
}
labels();apply(location.hash?{}:{from:'汉堡包'});resize();window.CardHost.start(apply);
