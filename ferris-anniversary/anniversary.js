// 27 · 鎏金年轮. Original procedural paper cutwork; no catalogue scans or external assets.
import { createMotionMusic } from '/lib/motion-music.js?v=silent1';

const $ = id => document.getElementById(id);
const {PI,sin,cos,abs,min,max,atan2,hypot} = Math, TAU = 2 * PI;
const clamp = (x,a=0,b=1) => max(a,min(b,x));
const ease = t => t*t*(3-2*t);
const mix = (a,b,t) => a+(b-a)*t;
const CREAM='#fffdf5', MILK='#fffefb', OCHRE='#a57931', OLIVE='#847042', VANILLA='#f4edda';
const sign = [-1,1];
function texture(w,h,paint,k=1){
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(w*k)); c.height=Math.max(1,Math.round(h*k));
  const g=c.getContext('2d'); g.scale(c.width/w,c.height/h);
  g.lineCap=g.lineJoin='round'; paint(g,w,h); return c;
}
function line(g,d,w,c,fill=false){
  const p=typeof d==='string'?new Path2D(d):d;
  if(fill){g.fillStyle=c;g.fill(p,fill==='even'?'evenodd':'nonzero')}
  else{g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
}
function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function ring(g,x,y,r,w,c){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()}
function grad(g,x0,y0,x1,y1,colors){
  const m=g.createLinearGradient(x0,y0,x1,y1);
  colors.forEach((c,i)=>m.addColorStop(i/(colors.length-1),c));return m;
}
const foil=(g,x0,y0,x1,y1)=>grad(g,x0,y0,x1,y1,['#9b732e','#c5a259','#e6c87e','#ac8137','#c19c4d','#e5cb85','#96702b']);
function radial(g,n,fn,offset=0){
  g.save();g.rotate(offset);
  for(let i=0;i<n;i++){fn(i);g.rotate(TAU/n)}
  g.restore();
}
function mirror(g,fn){for(const s of sign){g.save();g.scale(s,1);fn(s);g.restore()}}
function tint(c,col,opacity=1){
  return texture(c.width,c.height,g=>{
    g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=opacity;g.fillStyle=col;g.fillRect(0,0,c.width,c.height)
  })
}
// Bevel and a warm paper edge are baked once, not re-blurred per animation frame.
function raised(c,depth=3,shadow='#79623e',strength=.41){
  return texture(c.width,c.height,g=>{
    g.globalAlpha=strength; const edge=tint(c,shadow);
    for(let j=1;j<=depth;j++)g.drawImage(edge,j*.46,j*.8);
    g.globalAlpha=1;g.drawImage(c,0,0)
  })
}
const R=1000,HUB=1360,FOOT=258,AXLE=184,W=3500,L=2860;
const BAY=10, BASKET_R=977, ANGLE=TAU/BAY;
function cutWheel(g,w,h){
  g.translate(w/2,h/2);
  const metal=foil(g,-180,-970,140,885),paper=grad(g,-280,-960,580,1000,[MILK,'#fffdf6','#faf6e9',MILK]);
  // Twenty inset foil rays sit behind an ivory lace rosette.
  radial(g,20,()=>{
    const petal='M0 -206 C-34 -250 -68 -431 -46 -492 C-26 -546 26 -546 46 -492 C68 -431 34 -250 0 -206Z';
    line(g,petal,0,metal,true);line(g,petal,5,'#9d783b');line(g,'M-9 -254 Q-55 -421 -31 -484',6,'#f7d992');
    line(g,'M0 -242 Q-144 -660 0 -539 Q144 -660 0 -242',22,paper);
    line(g,'M0 -170 L0 -230 M-35 -226 Q0 -194 35 -226',17,paper);
    dot(g,0,-226,31,paper);dot(g,0,-226,13,metal);
  },ANGLE/4);
  ring(g,0,0,154,35,paper);ring(g,0,0,147,5,metal);
  ring(g,0,0,200,16,paper);
  radial(g,10,()=>{
    const spine='M0 -214 Q-12 -434 0 -961';
    line(g,spine,18,paper);
    // Center fleur, interwoven acanthus leaves, pierced heart arches.
    line(g,'M0 -525 C-6 -611 -138 -647 -77 -712 Q-29 -748 0 -667 Q29 -748 77 -712 C138 -647 6 -611 0 -525',14,paper);
    line(g,'M0 -754 Q-102 -805 0 -928 Q102 -805 0 -754Z',14,paper);
    line(g,'M0 -748 C-48 -778 -69 -879 -136 -865 Q-220 -839 -134 -769 C-103 -745 -50 -743 0 -748',12,paper);
    line(g,'M0 -748 C48 -778 69 -879 136 -865 Q220 -839 134 -769 C103 -745 50 -743 0 -748',12,paper);
    mirror(g,()=>{
      line(g,'M0 -954 Q66 -880 300 -868 L68 -214',18,paper);
      line(g,'M0 -546 C154 -539 215 -694 160 -711 C89 -726 82 -640 116 -646 C147 -649 129 -686 117 -668',14,paper);
      line(g,'M0 -524 C63 -535 88 -568 88 -614 C91 -718 228 -785 229 -872',13,paper);
      line(g,'M24 -537 Q88 -468 114 -546 C142 -611 204 -587 180 -642',13,paper);
      line(g,'M0 -924 C-18 -822 123 -866 125 -820 C130 -785 70 -786 94 -820 M0 -750 C50 -752 90 -760 136 -732 C230 -688 263 -785 211 -802 C161 -819 151 -762 182 -761 Q206 -764 194 -781',13,paper);
      line(g,'M46 -858 Q108 -965 158 -867 M112 -896 Q83 -880 92 -860 M224 -856 Q291 -813 245 -790',13,paper);
      line(g,'M25 -706 Q-2 -655 19 -632 Q70 -683 25 -706 M59 -667 Q111 -666 65 -606 Q38 -631 59 -667',12,paper);
      line(g,'M0 -566 Q40 -597 74 -590 Q65 -542 0 -566 M41 -744 Q79 -718 124 -729',11,paper);
      // Pearl scallops read as small punched, gilded holes around the perimeter.
      const points=[];
      for(let j=0;j<=5;j++){
        const a=j*ANGLE/10,r=957-52*sin(j*PI/10);
        const x=r*sin(a),y=-r*cos(a);
        points.push([x,y]);dot(g,x,y,36,paper);
      }
      line(g,'M'+points.map(p=>p.join(' ')).join(' L'),34,paper);
      points.forEach(([x,y],j)=>{dot(g,x,y,j?12:15,metal);dot(g,x-2,y-3,j?8:10,'#bb994d')})
    });
    dot(g,0,-748,17,paper);dot(g,0,-748,7,metal);
    line(g,'M0 -984 Q-57 -939 -11 -901 M0 -984 Q57 -939 11 -901',14,paper);
    line(g,'M0 -979 L0 -925',8,metal);
    line(g,'M0 -925 Q-62 -954 -34 -923 Q-21 -909 0 -900 Q21 -909 34 -923 Q62 -954 0 -925',6,metal);
  });
  // A small die-cut rosette directly around the axle.
  radial(g,10,()=>{
    line(g,'M0 -147 C-91 -172 -25 -236 0 -171 C25 -236 91 -172 0 -147Z',13,paper);
    line(g,'M0 -152 Q-51 -180 0 -189 Q51 -180 0 -152',5,metal)
  });
  dot(g,0,0,124,paper);ring(g,0,0,110,9,metal);
}
const wheel=raised(texture(2050,2050,cutWheel,.78),3,'#65573e',.32);
const wheelRear=tint(wheel,'#887b61',.36);
const wheelShade=tint(wheel,'#68532f');
function knot(g,gold,y,sx=1,sy=1){
  g.save();g.translate(0,y);g.scale(sx,sy);
  const cross='M0 0 C70 -10 96 -103 129 -65 Q154 -32 111 -27 Q94 -28 108 -49 M0 0 C53 8 92 55 148 36 C185 25 208 -39 249 -26 C307 -11 278 65 239 40 Q214 25 243 14 Q259 11 254 25';
  const lily='M0 -10 Q-54 -84 0 -115 Q54 -84 0 -10 M0 -10 C-160 -99 -38 -137 -25 -63 M0 -10 C160 -99 38 -137 25 -63 M0 0 C-78 34 -15 112 0 66 C15 112 78 34 0 0';
  // Swept ivory body carries the fine gold scrollwork as a second pass.
  for(const [w,col] of [[54,CREAM],[8,gold]]){
    mirror(g,()=>line(g,cross,w,col));
    line(g,lily,w,col)
  }
  dot(g,0,0,12,gold);g.restore()
}
function supportArt(g,w,h){
  g.translate(w/2,182);
  const gold=grad(g,-370,0,425,280,['#805a22','#a98238','#8e6422','#a78136','#966826','#725124']);
  const gild=(d,width=47,emboss=8)=>{line(g,d,width,CREAM);line(g,d,emboss,gold)};
  mirror(g,()=>{
    line(g,'M51 0 L170 1269 M74 0 L342 1264 M0 59 L0 1278',38,CREAM);
    line(g,'M49 114 L160 1260',4,'#e6d6ac');
    const vine='M84 113 C67 211 230 332 157 415 C122 458 86 383 131 385 Q145 385 137 398 M184 428 Q175 552 238 665 C291 762 183 777 192 722 Q196 697 218 711 M259 797 C203 861 280 917 313 1005 C351 1091 255 1130 260 1074 Q262 1040 285 1060 M326 1077 C361 1114 381 1196 339 1239';
    gild(vine,49,7);
    gild('M79 114 Q183 78 135 31 C101 7 92 57 118 54 M81 70 C170 123 186 -36 133 -57 Q93 -72 109 -34 M96 -33 Q95 -122 0 -86',42,7);
  });
  for(let i=0;i<10;i++)dot(g,0,248+i*83,9,gold);
  knot(g,gold,504,.66,.83);knot(g,gold,895,1,.94);knot(g,gold,153,.34,.47);
  mirror(g,()=>{
    gild('M0 1153 C38 1198 52 1130 16 1118 Q-14 1103 0 1083',35,7);
    gild('M0 1305 C70 1266 54 1357 82 1324 Q94 1303 68 1307 M42 1296 C145 1236 182 1197 233 1241 C260 1277 222 1308 190 1297 Q154 1281 181 1260 M199 1223 C277 1253 291 1328 356 1322 C402 1321 408 1252 368 1250 Q335 1251 358 1276',45,7)
  });
  dot(g,0,0,90,CREAM);ring(g,0,0,80,7,gold);dot(g,0,0,67,gold);
  dot(g,-4,2,49,'#d4be85');dot(g,-9,6,42,'#a3937c');dot(g,-12,8,32,'#746550');
  gild('M0 -85 C-69 -119 0 -154 0 -154 C0 -154 69 -119 0 -85',23,6);
}
const stand=raised(texture(900,1580,supportArt,.87),4,'#57452d',.44);
const standRear=tint(stand,'#87765a',.25),standShade=tint(stand,'#64451e');
const car=raised(texture(292,350,(g,w,h)=>{
  g.translate(146,0);
  const gold=foil(g,-126,94,120,240);
  const arc='M0 19 C-78 25 -95 85 -123 141 H123 C95 85 78 25 0 19 M0 19 Q-91 69 -58 143 M0 19 Q91 69 58 143 M-108 140 V248 M108 140 V248 M-8 142 V239 M8 142 V239';
  line(g,arc,20,'#947238');line(g,arc,14,gold);
  const piece='M-123 229 H123 V263 C123 323 67 305 0 316 C-67 305 -123 323 -123 263Z';
  line(g,piece,9,'#92672f');line(g,piece,0,gold,true);
  mirror(g,()=>{
    line(g,'M0 288 Q-101 216 -99 268 C-97 294 -48 286 -59 270 Q-71 259 -74 271',6,'#fff4c5');
    line(g,'M-101 146 Q-64 190 -24 145',8,'#b68e3f');
  });
  line(g,'M-118 245 H118',5,'#fff2c6');dot(g,0,18,16,'#a67735');dot(g,0,16,9,'#fbdfa0')
},1.15),2);
const carBack=tint(car,'#795427',.22),carShade=tint(car,'#6b4b2c');


// A quarter-turn acanthus motif; all of the artwork stays inside the trim.
function finial(g,x,y,angle,scale,metal){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
  const v='M0 0 C0 -132 193 -120 158 -13 C136 55 34 40 74 -16 Q101 -49 121 -13 Q86 -25 98 3 M0 0 Q4 96 92 103 C187 114 246 -26 385 0 C455 10 425 68 398 59 C362 45 385 16 403 34';
  mirror(g,()=>{
    line(g,v,9,metal);
    line(g,'M0 -17 Q-5 -110 82 -167 Q78 -99 0 -17 M69 -87 C92 -160 180 -140 135 -94',8,metal);
    dot(g,202,44,9,metal);dot(g,243,24,6,metal)
  });
  line(g,'M0 -67 Q-56 -152 0 -225 Q56 -152 0 -67 M0 12 Q-40 79 0 103 Q40 79 0 12',10,metal);
  dot(g,0,0,14,metal);g.restore()
}
function stock(g,w,h,base){
  g.fillStyle=base;g.fillRect(0,0,w,h);
  // Seeded, subtle paper grain.
  let seed=17;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  g.fillStyle='#98753712';
  for(let j=0;j<52000;j++)g.fillRect(rnd()*w,rnd()*h,1+rnd()*3,1+rnd()*4)
}
function innerLeaf(g,w,h){
  stock(g,w,h,grad(g,110,12,620,h,['#e5dbc7','#fffdf7','#fffef9','#fffdf8']));
  g.fillStyle=grad(g,0,0,0,107,['#b3a58c80','#d7cebd00']);
  g.fillRect(0,0,w,107);
  const m=foil(g,170,0,w-170,h);
  g.translate(w/2,0);
  g.save();g.beginPath();g.rect(-w/2,0,w,h);g.clip();
  radial(g,12,()=>{
    g.save();g.translate(0,-894);g.scale(.72,.68);finial(g,0,0,0,1,m);g.restore();
    dot(g,0,-636,12,m);dot(g,-65,-632,6,m);dot(g,65,-632,6,m)
  });
  ring(g,0,0,571,4,'#d3b477');
  for(let j=0;j<94;j++)dot(g,585*cos(j*TAU/94),585*sin(j*TAU/94),5,m);
  g.restore();
  mirror(g,()=>{
    const a=w/2-93;
    line(g,'M'+a+' 38 V'+(h-476)+' M'+(a-341)+' '+(h-95)+'H274',8,m);
    for(let j=0;j<42;j++)dot(g,a-32,62+j*55,8.5,m);
    for(let j=0;j<20;j++)dot(g,314+j*55,h-125,8.5,m);
    finial(g,w/2-263,h-251,-PI/4,.67,m);
    line(g,'M1428 2537 Q1365 2426 1439 2401 Q1501 2387 1497 2430 Q1490 2465 1463 2438',7,m)
  });
  finial(g,0,h-144,0,.62,m);
}
const inside=texture(W,L,innerLeaf,.46);
const insideFar=tint(inside,'#afa182',.065);
function coverArt(g,w,h){
  stock(g,w,h,grad(g,0,0,w,h,['#fffdfa','#fcf8ec','#f3ead6']));
  const m=foil(g,70,0,w-220,h), deep='#85622c';
  g.strokeStyle=m;
  for(const n of [88,116]){g.lineWidth=n===88?8:3;g.strokeRect(n,n,w-2*n,h-2*n)}
  for(const sx of sign)for(const sy of sign){
    g.save();g.translate(w/2+sx*(w/2-331),h/2+sy*(h/2-331));g.scale(sx,sy);
    finial(g,0,0,-PI/4,.57,m);g.restore()
  }
  g.translate(w/2,0);g.textAlign='center';
  g.fillStyle=deep;g.font='76px Georgia,serif';g.fillText('P O U R    T O I',0,396);
  g.save();g.translate(0,1090);
  const gold=foil(g,-400,-300,380,460);
  radial(g,10,()=>{
    line(g,'M0 -137 L0 -495 M0 -214 C-65 -265 -155 -385 0 -484 C155 -385 65 -265 0 -214Z',8,gold);
    line(g,'M0 -137 Q71 -153 90 -282 Q85 -344 0 -365 M0 -137 Q-71 -153 -90 -282 Q-85 -344 0 -365',6,gold);
    line(g,'M-144 -437 Q0 -412 144 -437 M-144 -437 Q0 -545 144 -437',9,gold);
    dot(g,0,-489,18,gold);dot(g,0,-489,6,CREAM)
  });
  radial(g,20,()=>{
    line(g,'M0 -108 Q-64 -275 0 -265 Q64 -275 0 -108Z',0,gold,true);
    dot(g,0,-96,12,gold)
  });
  for(let j=0;j<BAY;j++){
    const a=j*ANGLE;
    g.drawImage(car,488*sin(a)-74,-488*cos(a)-13,148,171);
  }
  line(g,'M-204 643 L-28 21 H28 L204 643 M0 21V643 M-229 645H229',26,CREAM);
  line(g,'M-204 643 L-28 21 H28 L204 643 M0 21V643 M-229 645H229',13,gold);
  knot(g,gold,255,.37,.41);knot(g,gold,467,.62,.55);knot(g,gold,608,.77,.43);
  dot(g,0,0,90,CREAM);ring(g,0,0,72,16,gold);dot(g,0,0,40,gold);
  g.restore();
  g.fillStyle='#32574e';g.font='italic 242px Georgia,"Times New Roman",serif';
  g.fillText('Joyeux anniversaire',0,2172,w*.8);
  g.fillStyle=deep;g.font='65px Georgia,serif';g.fillText('A    W I S H    F O R    Y O U',0,2436);
  finial(g,0,2627,0,.42,m)
}
const cover=texture(W,L,coverArt,.52);


// The two pages form a V. Each foot is planted exactly FOOT units from the
// hinge on its own page. Both faces of the wheel move in the bisector plane.
// Only the paper stack folds in depth; the in-plane radius never changes.
function rig(p){
  const a=p*PI/2,s=sin(a),c=cos(a);
  const front=(x,z)=>[x,0,z];
  const far=(x,z)=>[x,z*sin(2*a),z*cos(2*a)];
  const local=(x,h,z)=>[x,(h+(FOOT-z)*c)*s,(h+FOOT*c)*c+z*s*s];
  return {front,far,local,s,c}
}
const main=$('stage'),canvas=$('paper'),ctx=canvas.getContext('2d',{alpha:true});
const music=createMotionMusic(main,$('music')),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let Wpx=0,Hpx=0,ratio=1,progress=0,theta=0,yawOff=0,tiltOff=0,drag=null;
let target=0,dirty=true,inView=false,stamp=0,playing=false;
let data={},photos=[],current=0,centers=[],thumbs=[];
function render(){
  if(!Wpx||!Hpx)return;
  const p=ease(progress),{front,far,local,s,c}=rig(p);
  const yaw=mix(-.147,.187,p)+.48*sin(PI*p)+yawOff*p,tilt=.224+.916*Math.pow(1-p,4)+tiltOff*p;
  const cy=cos(yaw),sy=sin(yaw),ct=cos(tilt),st=sin(tilt);
  const proj=([x,y,z])=>[x*cy+z*sy, -y*ct+(z*cy-x*sy)*st];
  const near=[[0,0],[0,L],[W,L],[W,0]].map(([x,y])=>front(x-W/2,y));
  const rear=[[0,0],[0,L],[W,L],[W,0]].map(([x,y])=>far(x-W/2,y));
  const bounds=near.concat(rear);
  // Envelope, independent of spin phase, keeps the framing still as cars move.
  for(const signZ of sign)for(let j=0;j<24;j++){
    const phi=TAU*j/24;
    bounds.push(local(1140*cos(phi),HUB+1060*sin(phi)-(sin(phi)<0?250:0),signZ*FOOT))
  }
  const xy=bounds.map(proj),xs=xy.map(t=>t[0]),ys=xy.map(t=>t[1]);
  const x0=min(...xs),x1=max(...xs),y0=min(...ys),y1=max(...ys);
  const mag=min((Wpx-12)/(x1-x0),(Hpx-18)/(y1-y0))*(.91+.064*p);
  const offX=(Wpx-(x0+x1)*mag)/2,offY=(Hpx-(y0+y1)*mag)/2;
  const view=q=>{const r=proj(q);return [r[0]*mag+offX,r[1]*mag+offY]};
  const flat=(x,y,z)=>view(local(x,y,z));
  ctx.setTransform(ratio,0,0,ratio,0,0);
  ctx.clearRect(0,0,Wpx,Hpx);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="medium";
  const path=(points)=>{
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
  };
  const band=(a,b,width,color)=>{
    ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.stroke();
  };
  // An orthographic plane, including a true affine transform for each paper layer.
  function place(img,a,b,d,alpha=1){
    const xx=b[0]-a[0],xy=b[1]-a[1],yx=d[0]-a[0],yy=d[1]-a[1];
    if(abs(xx*yy-xy*yx)<.03||alpha<=0)return;
    ctx.save();ctx.globalAlpha=alpha;
    ctx.transform(xx/img.width,xy/img.width,yx/img.height,yy/img.height,a[0],a[1]);
    ctx.drawImage(img,0,0);ctx.restore()
  }
  function piece(img,x,y,z,w,h,rot=0,alpha=1){
    const u=cos(rot),v=sin(rot);
    const pos=(a,b)=>flat(x+a*u+b*v,y+a*v-b*u,z);
    place(img,pos(-w/2,-h/2),pos(w/2,-h/2),pos(-w/2,h/2),alpha)
  }
  function contact(coords,w,dx=0,dy=0,opacity=.18){
    ctx.save();path(coords);ctx.fillStyle='rgba(86,61,19,'+opacity+')';
    ctx.shadowBlur=w*ratio;ctx.shadowColor='rgba(64,46,19,.48)';
    ctx.shadowOffsetX=dx*ratio;ctx.shadowOffsetY=dy*ratio;ctx.fill();
    ctx.restore()
  }
  const n=near.map(view),r=rear.map(view);
  const coverUp=(r[3][0]-r[0][0])*(r[1][1]-r[0][1])-(r[3][1]-r[0][1])*(r[1][0]-r[0][0])>0;
  const side=s*cy*ct-c*st>0?1:-1;
  const depth=max(.75,16*mag);
  function page(img,q,coverSide=false){
    ctx.save();ctx.translate(0,depth);path(q);ctx.fillStyle='#bdac8f';ctx.fill();ctx.restore();
    place(img,q[0],q[3],q[1]);
    ctx.save();path(q);ctx.strokeStyle=coverSide?'#ab915b83':'#ad9c7b69';ctx.lineWidth=.7;ctx.stroke();ctx.restore()
  }
  contact(n,15,2,5,.08);
  if(!coverUp){
    if(p>.77)contact(r,13,2,5,.09*clamp((p-.77)/.23));
    page(insideFar,r)
  }
  page(inside,n);
  // Keep illumination on the physical leaves and the hinge in the same world.
  if(!coverUp){
    band(n[0],n[3],.7,'#a8997d6b');
    const q=flat(0,0,0);
    ctx.save();path([n[1],n[2],r[2],r[1]]);ctx.clip();
    ctx.translate(q[0],q[1]+1);ctx.scale(1,max(.15,st*.91));
    const shadow=ctx.createRadialGradient(0,0,0,0,0,1000*mag);
    shadow.addColorStop(0,'#55391365');shadow.addColorStop(.62,'#8c754529');shadow.addColorStop(1,'#59401900');
    ctx.fillStyle=shadow;ctx.fillRect(-1100*mag,-1100*mag,2200*mag,2200*mag);
    ctx.restore();
    if(p>.69){
      const opacity=.052*clamp((p-.69)/.31);
      const shadowPt=(x,y)=>view(front(x*.86-y*.43,y*.48+60));
      ctx.save();path(n);ctx.clip();
      for(let j=0;j<4;j++){
        const u=cos(theta),v=sin(theta),f=(x,y)=>shadowPt(x*u+y*v-26*j,HUB+x*v-y*u+38*j);
        place(wheelShade,f(-1025,-1025),f(1025,-1025),f(-1025,1025),opacity)
      }
      ctx.restore()
    }
  }
  centers=[];
  if(progress>.001){
    const z=FOOT*side,sz=AXLE*side;
    const frame=(sgn,rearFace)=>{
      const zp=FOOT*sgn,im=rearFace?standRear:stand;
      const a=flat(-402,0,zp),b=flat(402,0,zp);
      const pathFoot=[a,b,flat(402,74,zp),flat(-402,74,zp)];
      path(pathFoot);ctx.fillStyle=rearFace?'#d8cdb3':CREAM;ctx.fill();
      band(a,b,max(.72,8*mag),'#a58745');
      piece(im,0,HUB+182-790,zp,900,1580);
    };
    const rods=[];
    for(let j=0;j<BAY;j++){
      const a=ANGLE*j+theta;
      rods.push([BASKET_R*sin(a),HUB+BASKET_R*cos(a),j])
    }
    rods.sort((a,b)=>a[0]*(-sy*ct)+a[1]*(s*st+c*cy*ct)-b[0]*(-sy*ct)-b[1]*(s*st+c*cy*ct));
    frame(-side,true);
    // Box foot on both leaves. Any oblique view still shows paper joining the bases.
    for(const x of [-394,394]){
      const a=flat(x,0,-z),b=flat(x,0,z),c=flat(x,80,z),d=flat(x,80,-z);
      path([a,b,c,d]);ctx.fillStyle=x*sy>0?'#e1d5bb':'#e9deca';ctx.fill();
      band(a,b,max(.6,7*mag),'#a38a59')
    }
    piece(wheelRear,0,HUB,-sz,2050,2050,-theta);
    const rod=(x,y,w,colors)=>{
      const a=flat(x,y,-sz),b=flat(x,y,sz);
      band(a,b,max(1,w*mag),colors[0]);
      band([a[0],a[1]-w*mag*.15],[b[0],b[1]-w*mag*.15],max(.6,w*mag*.56),colors[1])
    };
    for(const [x,y,j] of rods){
      rod(x,y,34,['#755b2b','#c8a465']);
      piece(carBack,x,y-132,-sz*.81,240,288);
      for(const offset of [-86,86])rod(x+offset,y-216,13,['#916e33','#c2a568']);
      piece(car,x,y-132,sz*.85,240,288)
    }
    rod(0,HUB,110,['#a49170','#e8dabb']);
    piece(wheelShade,-8,HUB-11,sz-15*side,2050,2050,-theta,.23);
    piece(wheel,0,HUB,sz,2050,2050,-theta);
    // Optional keepsake photos are clipped into small gilt frames on the cabins.
    for(const [x,y,j] of rods){
      const i=photos.length?Math.floor(j*photos.length/BAY):-1;
      if(i<0||!thumbs[i]||j!==Math.ceil(i*BAY/photos.length))continue;
      piece(thumbs[i],x,y-152,sz*1.04,204,206);
      centers.push([i,...flat(x,y-152,sz*1.04)])
    }
    piece(standShade,-29,HUB+182-790-17,sz,900,1580,0,.18);
    piece(standShade,-12,HUB+182-790-8,sz+8*side,900,1580,0,.26);
    frame(side,false);
  }
  if(coverUp){
    const shift=depth*2*(1-p),q=r.map(([x,y])=>[x,y-shift]);
    page(cover,q,true);
    ctx.save();path(q);ctx.clip();
    const shade=ctx.createLinearGradient(0,q[0][1],0,Math.max(1,q[1][1]));
    shade.addColorStop(0,'rgba(138,117,74,'+(.04+p*.11)+')');
    shade.addColorStop(1,'#fff2ce00');ctx.fillStyle=shade;ctx.fillRect(0,0,Wpx,Hpx);ctx.restore()
  }
}


// CardHost receives the editor payload or decrypts the recipient's link.
const album=$('zoom'),toggleMusic=$('music');
const hint={closed:'轻点展开',opening:'',open:'轻点合上  ·  拖动换个角度',closing:''};
function sync(){
  const mode=progress===1&&target?'open':progress===0&&!target?'closed':target?'opening':'closing';
  main.dataset.state=mode;
  canvas.setAttribute('aria-expanded',String(!!target));
  canvas.setAttribute('aria-label',target?'合上贺卡，拖动可转动视角':'打开贺卡');
  $('to').textContent=(data.name||'披萨')+'，生日快乐';
  $('note').textContent=target?(data.blessing||'愿每一圈年岁，都有新的风景。'):'有一份祝福，等你亲手打开。';
  $('signature').textContent=data.from?'— '+data.from:'';
  $('tip').textContent=hint[mode];
  $('album').hidden=!photos.length||mode!=='open';
  $('reset').hidden=(!yawOff&&!tiltOff)||mode!=='open';
}
function motion(active){
  if(playing===active)return;
  playing=active;music.setMotion(active)
}
function toggle(){
  music.arm(); target=1-target;
  if(reduced.matches)progress=target;
  if(!target&&progress===0)yawOff=tiltOff=0;
  sync();dirty=true;stamp=0
}
function apply(next){
  data=next||{};
  const list=(Array.isArray(data.photos)?data.photos:[]).filter(x=>typeof x==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(x)).slice(0,6);
  if(list.length!==photos.length||list.some((x,i)=>x!==photos[i])){
    if(album.open)album.close();
    photos=list;thumbs=[];current=0;
    photos.forEach((src,i)=>{
      const im=new Image();im.onload=()=>{
        if(photos[i]!==src||!im.width||!im.height)return;
        thumbs[i]=texture(206,206,(g,w,h)=>{
          g.fillStyle=foil(g,0,0,w,h);g.fillRect(0,0,w,h);
          g.fillStyle=CREAM;g.fillRect(9,9,w-18,h-18);
          g.beginPath();g.rect(16,16,w-32,h-32);g.clip();
          const r=max(w/im.width,h/im.height);
          g.drawImage(im,(w-im.width*r)/2,(h-im.height*r)/2,im.width*r,im.height*r)
        });dirty=true
      };im.src=src
    });
  }
  if(album.open)showPhoto(current);
  sync();dirty=true;
}
function showPhoto(i){
  if(!photos.length)return;
  current=(i+photos.length)%photos.length;
  const img=album.querySelector('img');img.src=photos[current];img.alt='回忆照片 '+(current+1);
  $('memory').textContent=String(data.memories||'').split(/\r?\n/)[current]||'';
  $('prev').hidden=$('next').hidden=photos.length<2;
  $('count').textContent=(current+1)+' / '+photos.length;
  if(!album.open){album.showModal();motion(false)}
}
$('album').onclick=()=>showPhoto(current);
$('prev').onclick=()=>showPhoto(current-1);
$('next').onclick=()=>showPhoto(current+1);
$('dismiss').onclick=()=>album.close();
album.addEventListener('click',e=>{if(e.target===album)album.close()});
album.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight')showPhoto(current+1);
  if(e.key==='ArrowLeft')showPhoto(current-1)
});
album.addEventListener('close',()=>{stamp=0;canvas.focus({preventScroll:true})});
$('reset').onclick=()=>{yawOff=tiltOff=0;dirty=true;sync()};
new MutationObserver(()=>{
  const label=toggleMusic.textContent;toggleMusic.title=label;toggleMusic.setAttribute('aria-label',label)
}).observe(toggleMusic,{childList:true});
canvas.addEventListener('pointerdown',e=>{
  if(drag||e.pointerType==='mouse'&&e.button!==0&&e.button!==1)return;
  if(e.button===1)e.preventDefault();
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:yawOff,b:tiltOff,moved:false,allowed:progress===1&&target}
});
canvas.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(hypot(dx,dy)>7)drag.moved=true;
  if(drag.allowed&&drag.moved){
    canvas.classList.add('drag');
    yawOff=clamp(drag.a+dx*PI/max(1,Wpx),-1.38,.978);
    tiltOff=clamp(drag.b+dy*2/max(1,Hpx),-.184,1.13);
    dirty=true;$('reset').hidden=false
  }
});
canvas.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const {moved}=drag;drag=null;canvas.classList.remove('drag');
  if(moved||e.button===1)return;
  const r=canvas.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
  const hit=progress===1&&target&&centers.find(([,x,y])=>hypot(mx-x,my-y)<max(13,min(Wpx,Hpx)*.036));
  if(hit)showPhoto(hit[0]);else toggle()
});
for(const ev of ['pointercancel','lostpointercapture']){
  canvas.addEventListener(ev,()=>{drag=null;canvas.classList.remove('drag')})
}
canvas.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)toggle()});
canvas.addEventListener('keydown',e=>{
  if(e.repeat)return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}
});
function resize(){
  Wpx=canvas.clientWidth;Hpx=canvas.clientHeight;
  ratio=min(max(devicePixelRatio||1,1.8),2.5,1800/max(1,Wpx,Hpx));
  if(Wpx>0&&Hpx>0){canvas.width=Math.round(Wpx*ratio);canvas.height=Math.round(Hpx*ratio)}
  else motion(false);
  dirty=true
}
function frame(t){
  const dt=stamp?max(0,min(.1,(t-stamp)/1000)):0;stamp=t;
  const live=inView&&!document.hidden&&Wpx&&Hpx&&!album.open;
  if(live){
    if(target!==progress){
      progress=reduced.matches?target:clamp(progress+(target?1:-1)*dt/1.86);
      if(progress===target){if(!target)yawOff=tiltOff=0;sync()}
      dirty=true;
    }
    const spin=progress===1&&target&&!reduced.matches;
    if(spin){theta=(theta+dt*TAU/34)%TAU;dirty=true}
    if(dirty){render();dirty=false}
    motion(!!(target!==progress||spin))
  }else motion(false);
  requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{stamp=0;if(document.hidden)motion(false)});
window.addEventListener('pagehide',()=>motion(false));
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([item])=>{inView=item.isIntersecting;stamp=0;dirty=true;if(!inView)motion(false)}).observe(main);
apply({from:'汉堡包'});resize();requestAnimationFrame(frame);window.CardHost.start(apply);
