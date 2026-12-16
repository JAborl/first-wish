// #28 · 白金帆船. Hand-drawn procedural paper, without scanned art or external fonts.
import {createMotionMusic} from '/lib/motion-music.js?v=silent1';

const $=id=>document.getElementById(id);
const {PI,abs,cos,sin,hypot,min,max,atan2}=Math,TAU=PI*2;
const clamp=(v,l=0,h=1)=>max(l,min(h,v)),mix=(a,b,t)=>a+(b-a)*t;
const smooth=v=>v*v*(3-2*v), sg=[-1,1];
const W=4080,L=2770,F=248, IVORY='#fffdf6';
function makes(w,h,paint,s=1){
  const d=document.createElement('canvas');
  d.width=Math.round(w*s);d.height=Math.round(h*s);
  const g=d.getContext('2d');g.scale(d.width/w,d.height/h);g.lineCap=g.lineJoin='round';paint(g,w,h);
  return d
}
function tint(src,color,alpha=1){
  return makes(src.width,src.height,g=>{
    g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=alpha;
    g.fillStyle=color;g.fillRect(0,0,src.width,src.height)
  })
}
function ramp(g,x,y,w,h,colors){
  const grad=g.createLinearGradient(x,y,w,h);
  colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));return grad
}
const gold=(g,x,y,w,h)=>ramp(g,x,y,w,h,['#8e6129','#b78d3e','#e7cd91','#a37b31','#d7b869','#936725','#c7a154']);
const ink=(g,p,width,style)=>{g.strokeStyle=style;g.lineWidth=width;g.stroke(typeof p==='string'?new Path2D(p):p)};
const fill=(g,p,style)=>{g.fillStyle=style;g.fill(typeof p==='string'?new Path2D(p):p)};
const circle=(g,x,y,r,style)=>{g.fillStyle=style;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const arc=(g,x,y,r,w,style)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.strokeStyle=style;g.lineWidth=w;g.stroke()};
function grain(g,w,h,col){
  g.fillStyle=col;g.fillRect(0,0,w,h);
  let hash=11;const random=()=>((hash=Math.imul(1664525,hash)+1013904223|0)>>>0)/4294967296;
  g.fillStyle='#7f6f3c17';
  for(let i=0;i<29000;i++)g.fillRect(random()*w,random()*h,1+random()*3,1+random()*2)
}
function scroll(g,x,y,s,r,col,w=8){
  g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);
  const d='M0 0 C23 -70 95 -16 63 18 C36 54 -10 10 22 -8 Q43 -20 41 1 M0 0 C7 110 104 126 128 52 C138 19 106 31 107 53 M0 0 C-43 -119 -123 -80 -119 -26 Q-113 17 -78 -1 Q-54 -20 -80 -35 M-88 32 Q-111 118 -164 83 Q-178 75 -170 57 M-2 -35 Q12 -110 76 -106 Q57 -71 -2 -35 M61 -27 Q108 -81 154 -58 Q133 -22 61 -27';
  ink(g,d,w,col);circle(g,-151,9,8,col);circle(g,163,-8,6,col);g.restore()
}
function compass(g,x,y,r,col,minor='#a78853',letters=false){
  g.save();g.translate(x,y);arc(g,0,0,r*.68,3,minor);arc(g,0,0,r*.74,5,col);
  for(let i=0;i<32;i++){
    const ss=sin(i*PI/16),cc=cos(i*PI/16);
    ink(g,'M'+(r*.83*ss)+' '+(r*.83*cc)+' L'+(r*(i%4===0?.93:.87)*ss)+' '+(r*(i%4===0?.93:.87)*cc),i%4?4:7,minor)
  }
  g.save();for(let i=0;i<8;i++){
    let tip=i%2?r*.55:r*1.03,mid=i%2?r*.083:r*.105;
    fill(g,'M0 '+(-tip)+' L'+mid+' '+(-mid)+' L0 0 Z',col);
    fill(g,'M0 '+(-tip)+' L'+(-mid)+' '+(-mid)+' L0 0 Z','#d6c496');
    g.rotate(PI/4)
  } g.restore();circle(g,0,0,r*.071,minor);circle(g,0,0,r*.044,IVORY);
  if(letters){
    g.fillStyle=minor;g.font=(r*.15)+'px Georgia';g.textAlign='center';g.textBaseline='middle';
    for(const [i,c] of [...'NESW'].entries())g.fillText(c,sin(i*PI/2)*r*1.16,-cos(i*PI/2)*r*1.16)
  }
  g.restore()
}
function anchor(g,x,y,scale,col,shade='#9c793b'){
  g.save();g.translate(x,y);g.scale(scale,scale);
  arc(g,0,-211,46,18,col);
  const silhouette='M-13 -169 H13 L19 119 C100 107 163 86 193 -13 L164 2 L164 -20 L234 -74 L240 16 L213 3 C195 131 90 181 25 201 L0 221 L-25 201 C-90 181 -195 131 -213 3 L-240 16 L-234 -74 L-164 -20 L-164 2 L-193 -13 C-163 86 -100 107 -19 119Z';
  fill(g,silhouette,col);ink(g,silhouette,4,shade);
  ink(g,'M-106 -123 H106',26,col);
  for(const v of [-109,109]){circle(g,v,-123,19,col);circle(g,v,-123,9,'#f5e8bc')}
  ink(g,'M4 -155 V121 M-182 36 Q-135 143 -16 163 Q1 193 16 163 Q135 143 182 36',5,'#fcf0c9');
  scroll(g,0,156,.17,0,'#f5e8c0',13);g.restore()
}
function describeWave(g,cx,cz,size,dir,col,thick){
  g.save();g.translate(cx,cz);g.scale(size*dir,size);
  // Broad curl flares into a fan of fine engraved grooves.
  for(let i=0;i<9;i++){
    const v=i/8;
    const d='M'+(-1080+v*170)+' '+mix(390,630,v)+' C'+mix(-560,-870,v)+' '+mix(485,780,v)+' '+mix(-115,-165,v)+' '+mix(-498,96,v)+' '+mix(340,233,v)+' '+mix(-309,-134,v)+' C'+mix(615,384,v)+' '+mix(-219,-137,v)+' '+mix(499,417,v)+' '+mix(103,-47,v)+' '+mix(257,391,v)+' '+mix(85,-109,v)+' C'+mix(126,535,v)+' '+mix(80,-132,v)+' '+mix(166,894,v)+' '+mix(268,-205,v)+' '+mix(725,1230,v)+' '+mix(335,61,v);
    ink(g,d,thick+(i===0||i===8?3:0),col)
  }
  ink(g,'M350 -309 C549 -375 822 -263 893 -137 C990 54 719 157 693 36 Q681 -14 745 -32 Q797 -38 790 8',thick,col);
  g.restore()
}
function inner(g,w,h,sgn){
  const base=ramp(g,0,0,w,h,sgn===1?['#f0eadb','#fffdf5','#fffefa']:['#e8dfcc','#fdf9ed','#fffdf7']);
  grain(g,w,h,base);
  g.fillStyle=ramp(g,0,0,0,108,['#9a886256','#9a886200']);g.fillRect(0,0,w,109);
  const fo=gold(g,130,240,w-90,h);
  g.save();g.translate(w/2,0);g.scale(1,sgn);
  // Engraved swells share one coordinate field across both leaves.
  for(let j=-15;j<=15;j++){
    const z0=j*207, wave=new Path2D();
    for(let i=0;i<=124;i++){
      const x=(i/124-.5)*W, swell=298*sin(x*.00149+z0*.00061)+162*sin(x*.00271-z0*.00050+.35)
            +58*sin(x*.00394+.8+z0*.0012);
      wave[i?'lineTo':'moveTo'](x,z0+swell);
    }
    g.globalAlpha=j%3===0?.65:.43;
    ink(g,wave,j%3===0?13:9,fo);
  }
  g.globalAlpha=.51;
  for(const [x,z,a,angle] of [[-1140,-1260,1.33,.09],[1440,-1360,1.48,2.55],[-1590,1390,1.50,-.51],[659,2140,1.71,.19],[1530,947,.99,2.88]]){
    scroll(g,x,z,a,angle,fo,7)
  }
  g.restore();
  g.strokeStyle='#ad915e98';g.lineWidth=6;g.strokeRect(57,34,w-114,h-91);
  g.strokeStyle='#af935e59';g.lineWidth=4;g.strokeRect(81,49,w-162,h-129);
  const xx=sgn===1?w-437:392;
  g.save();g.globalAlpha=.82;
  g.fillStyle=ramp(g,xx-229,h-638,xx+172,h-170,['#fffdf5db','#fffdf5c5']);g.beginPath();g.arc(xx,h-433,261,0,TAU);g.fill();
  compass(g,xx,h-433,187,fo,'#a48c5f',true);g.restore()
}
const frontLeaf=makes(W,L,(g,w,h)=>inner(g,w,h,1),.4);
const backLeaf=makes(W,L,(g,w,h)=>inner(g,w,h,-1),.4);
const cover=makes(W,L,(g,w,h)=>{
  grain(g,w,h,ramp(g,0,0,w,h,['#fffdf6','#f4f2e7','#f8f2df']));
  const m=gold(g,50,50,w-30,h), deep='#295b55';
  g.save();g.globalAlpha=.19;
  describeWave(g,-40,1900,1.5,1,m,5);describeWave(g,w-30,550,1.18,-1,m,5);describeWave(g,w-140,2370,1.33,-1,m,5);
  g.restore();
  for(const ins of [98,122]){g.lineWidth=ins===98?7:3;g.strokeStyle=m;g.strokeRect(ins,ins,w-2*ins,h-2*ins)}
  for(const sx of sg)for(const sy of sg){
    g.save();g.translate(w/2+sx*(w/2-307),h/2+sy*(h/2-284));g.scale(sx,sy);
    scroll(g,0,0,.91,-PI/4,m,6);
    g.restore()
  }
  g.translate(w/2,0);
  g.textAlign='center';g.fillStyle='#775c30';g.font='81px Georgia';g.fillText('U N E    L E T T R E    P O U R    T O I',0,473);
  g.save();g.translate(0,1120);const coin=g.createRadialGradient(-56,-65,10,0,0,411);
  coin.addColorStop(0,'#fffdf5');coin.addColorStop(1,'#f5e8c77d');
  circle(g,0,0,411,coin);
  for(const [rad,width,c] of [[424,8,m],[402,3,'#b59a60'],[353,4,m]])arc(g,0,0,rad,width,c);
  for(let i=0;i<64;i++)circle(g,378*sin(i*TAU/64),378*cos(i*TAU/64),i%4===0?8:4.5,m);
  for(let i=0;i<4;i++){const a=i*PI/2+PI/4;compass(g,300*cos(a),300*sin(a),45,m)}
  anchor(g,0,1,1.18,m);g.restore();
  g.fillStyle=deep;g.font='italic 488px Georgia,"Times New Roman",serif';g.fillText('Bon vent',0,2078);
  g.font='83px Georgia';g.fillStyle='#775c30';g.fillText('H A P P Y    B I R T H D A Y',0,2358);
  ink(g,'M-380 2493 C-190 2493 -116 2542 0 2493 C116 2444 190 2493 380 2493',8,m);
  circle(g,0,2493,12,m)
},.55);


const HW=3100, HH=666, BEAM=224;
const shell='M60 204 C151 250 320 261 486 247 C1129 217 1951 252 2355 191 L2427 149 L2512 142 L2531 74 Q2822 80 3029 28 L3039 259 C2994 467 2871 548 2624 579 Q2005 628 1139 626 Q627 624 397 539 Q233 472 135 334Z';
function sideArt(g,w,h){
  const paper=ramp(g,30,30,150,h,['#fffdf3','#fbf6e5','#fffef8','#dbcfb3']);
  const m=gold(g,130,220,2940,610);
  fill(g,shell,paper);ink(g,shell,9,'#c7b496');
  g.save();g.clip(new Path2D(shell));
  // Thin paper planks, broad gilded stripe and rounded bronze-rosette portholes.
  for(let i=0;i<10;i++){
    const depth=329+i*24;
    ink(g,'M42 '+(depth-44)+' Q557 '+(depth+73)+' 1300 '+(depth+63)+' Q2378 '+(depth+68)+' 2910 '+(depth-47),4.2,'#b8935050');
  }
  ink(g,'M89 235 Q422 305 922 264 T2248 249 Q2780 222 3006 159',19,m);
  ink(g,'M107 255 Q479 321 932 280 T2253 266 Q2785 236 3005 176',6,'#fff2c8');
  ink(g,'M124 393 Q430 447 960 417 Q2092 400 2491 324 Q2929 273 3013 242',12,m);
  ink(g,'M199 475 Q419 537 1036 497 Q2056 471 2535 392 Q2829 359 2984 304',9,m);
  ink(g,'M299 521 Q435 575 1039 550 Q2015 523 2526 445 Q2824 415 2948 357',6,'#b39354');
  for(let j=0;j<12;j++){
    const x=439+j*176,y=345-0.086*max(0,x-1690)-14*sin(j*PI/11),z=j%2===0?39:32;
    circle(g,x,y,z,m);circle(g,x,y,z-8,'#785d34');circle(g,x-4,y+2,z-12,'#e4d59f');
    ink(g,'M'+(x-z+12)+' '+(y+9)+' Q'+x+' '+(y-19)+' '+(x+z-11)+' '+(y+7),4.5,'#aa843f')
  }
  for(const [x,y,k,r] of [[321,415,.71,-PI*.18],[537,539,.62,-.32],[1178,469,.47,0],[1573,481,.49,0],[2210,444,.48,-.21],[2620,360,.81,-.42],[2898,251,.58,-.65]]){
    scroll(g,x,y,k,r,m,10)
  }
  for(const [x,y,k] of [[2544,201,1],[2708,180,1.12],[2874,157,1.04]]){
    g.save();g.translate(x,y);g.scale(k,k);
    const arch='M-58 61 V-29 A58 58 0 0 1 58 -29 V61Z';
    fill(g,arch,'#88724f');ink(g,arch,12,m);
    fill(g,'M-47 53 V-27 A47 47 0 0 1 47 -27 V53Z','#cfb990');
    ink(g,'M-49 12 H50 M0 -83V64',9,m);
    ink(g,'M-44 48 V-28 Q-42 -56 -21 -62',5,'#fff0c2');g.restore()
  }
  g.restore();
  // Prominent gilded bow scroll and small anchor, kept clear of the mast.
  g.save();g.translate(198,286);g.rotate(-.37);anchor(g,0,0,.36,m);g.restore()
}
const hull=makes(HW,HH,sideArt,.55),hullBack=tint(hull,'#665836',.27);
const hullDark=tint(hull,'#7e683e');
const deck=makes(2960,500,(g,w,h)=>{
  g.fillStyle=ramp(g,0,0,0,h,['#c2aa77','#eadbb5','#fff4d1','#e9d8ad']);g.fillRect(0,0,w,h);
  for(let i=0;i<=10;i++){
    const y=i*h/10;ink(g,'M0 '+y+' H'+w,5,i%2?'#cbb17e':'#aa8b4d');
    for(let j=0;j<17;j++)ink(g,'M'+(j*182+i%2*89)+' '+(y-50)+' v50',4,'#ad975e');
  }
  for(const [x,y] of [[740,110],[790,281],[1370,143],[1700,334],[2040,130],[2300,299]]){
    g.fillStyle='#ae9157';g.fillRect(x,y,54,121);g.fillStyle='#e8d6a0';g.fillRect(x+9,y+11,36,97);
  }
},.55);
const rampDeck=350, deckElevation=x=>rampDeck+max(0,x-600)*.14+max(0,-x-700)*.09;
// Hull sides follow a flattened almond-shaped cross-section. Ends meet exactly.
const end0=-1490,end1=1489;
const hullDepth=x=>BEAM*Math.pow(max(0,sin(PI*clamp((x-end0)/(end1-end0)))),.70);

const sailShape='M95 73 C232 102 596 112 805 62 C873 255 895 641 798 904 C565 817 353 942 94 953 C21 707 27 287 95 73Z';
function kiteArt(g,w,h){
  const plume='M764 64 C610 198 456 512 112 865 Q472 796 784 905 C692 643 683 276 764 64Z';
  const white=ramp(g,66,12,818,663,['#ccc4ad','#fffefa','#faf7ea','#fffdf6','#e6d7b8']);
  const foil=gold(g,80,810,775,234);
  fill(g,plume,white);ink(g,plume,11,foil);
  ink(g,'M723 165 Q587 586 190 823 Q540 749 748 857 Q685 627 723 165',5,'#dac28a');
  ink(g,'M730 167 C641 430 605 568 444 691 Q281 773 198 802',7,'#fefaf3');
  ink(g,'M224 808 Q424 706 505 746 Q599 806 672 861',4,'#cbbb9c');
  scroll(g,591,749,.67,.31,foil,11);
  for(let i=0;i<17;i++)circle(g,154+i*33,858+11*sin(i*.22),4.3,foil)
}
function sailArt(g,w,h,top){
  const lights=ramp(g,17,510,864,430,['#cec0a1','#eee3c8','#fffdf5','#fffefa','#e2d0a5','#f7eccc']);
  const foil=gold(g,46,400,827,535);
  fill(g,sailShape,lights);
  ink(g,sailShape,10,foil);
  ink(g,'M110 102 C283 133 616 126 785 87 C852 258 866 633 786 876 C532 797 355 923 116 926 C54 731 61 313 110 102Z',4.5,'#c0a572');
  const crease='M111 133 C78 386 139 687 125 863 M787 133 C828 323 811 588 762 808 M131 908 Q284 876 417 873 Q514 854 678 859';
  ink(g,crease,8,'#fffefa');
  ink(g,'M131 147 Q240 252 420 160 Q613 261 770 134',11,foil);
  if(top){
    compass(g,451,448,89,foil,'#baa36e');
    ink(g,'M330 460 Q418 494 567 491',5,'#a98c5769');
  }else{
    scroll(g,436,180,.51,-.09,foil,11);
    circle(g,434,180,12,foil)
  }
  for(let i=0;i<12;i++){
    let x=111+i*62,y=x<444?108+11*sin(i*.3):107-2*(i-6);
    circle(g,x,y,8,'#a78c54');circle(g,x-1,y-1,4.5,'#f8eac0')
  }
}
const jib=makes(900,1000,kiteArt,.88), jibBack=tint(jib,'#9f906b',.19);
const lowerS=makes(900,1000,(g,w,h)=>sailArt(g,w,h,false),.9);
const upperS=makes(900,1000,(g,w,h)=>sailArt(g,w,h,true),.9);
const lowerBack=tint(lowerS,'#8c8063',.20),upperBack=tint(upperS,'#8c8063',.20);
const lowerShadow=tint(lowerS,'#b29a61'),upperShadow=tint(upperS,'#a58e56'),jibShadow=tint(jib,'#b09b65');
const flag=makes(670,290,(g,w,h)=>{
  const d='M4 66 C95 -4 164 39 236 73 C352 128 432 93 659 19 Q611 109 538 154 Q602 181 650 220 C481 243 354 227 256 188 C177 156 66 141 6 199Z';
  const m=gold(g,10,13,w-10,h-13);fill(g,d,m);ink(g,d,5,'#a27434');
  ink(g,'M28 81 C111 30 176 66 247 94 C356 141 461 114 607 60 M35 169 Q128 141 239 177 Q438 261 593 213',6,'#f7e4ad');
  compass(g,280,137,52,'#f4e5b1','#fff4d2')
},.82);
const flagBack=tint(flag,'#ae8e42',.19);
const crest=makes(390,390,(g,w,h)=>{anchor(g,195,190,.74,gold(g,0,0,w,h))},.8);
const MASTS=[[-760,1330,386],[60,2102,380],[948,1554,408]];
const SAILS=[
  {x:-756,y:1253,w:766,h:764,z:70,img:lowerS,back:lowerBack,shadow:lowerShadow,id:0},
  {x:61,y:2029,w:685,h:703,z:56,img:upperS,back:upperBack,shadow:upperShadow,id:1},
  {x:49,y:1315,w:802,h:847,z:92,img:lowerS,back:lowerBack,shadow:lowerShadow,id:2},
  {x:943,y:1465,w:730,h:891,z:65,img:lowerS,back:lowerBack,shadow:lowerShadow,id:3},
  {x:-1286,y:1264,w:867,h:733,z:33,img:jib,back:jibBack,shadow:jibShadow,id:4}
];


// The facing leaves describe a V. The fold changes the paper's depth, while
// each mast's length (and the along-hull lengths) stay fixed in its plane.
function rig(p){
  const a=p*PI*.5,s=sin(a),c=cos(a);
  const front=(x,z)=>[x,0,z];
  const far=(x,z)=>[x,z*sin(2*a),z*cos(2*a)];
  const local=(x,h,z)=>[x,(h+(F-z)*c)*s,(h+F*c)*c+z*s*s];
  return {front,far,local,s,c};
}
const stage=$('stage'),paper=$('paper'),ctx=paper.getContext('2d',{alpha:true});
const music=createMotionMusic(stage,$('music')),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let wpx=0,hpx=0,resolution=1,p=0,aim=0,breeze=Infinity;
let yaw=0,pitch=0,turn=null,dirty=true,seen=false,inMotion=false,last=0,data={};
const OPEN=1.92,WIND=6.8;
function picture(){
  if(!wpx||!hpx)return;
  const fraction=smooth(p),{front,far,local,s,c}=rig(fraction);
  const Y=mix(-.168,.294,fraction)+.33*sin(PI*fraction)+yaw*fraction;
  const T=.301+.839*(1-fraction)**4+pitch*fraction;
  const cy=cos(Y),sy=sin(Y),ct=cos(T),st=sin(T);
  const ortho=([x,y,z])=>[x*cy+z*sy,(z*cy-x*sy)*st-y*ct];
  const u=[[0,0],[W,0],[W,L],[0,L]],n=u.map(([x,y])=>front(x-W/2,y)),f=u.map(([x,y])=>far(x-W/2,y));
  const bounds=n.concat(f,[
    local(-1820,606,0),local(1510,545,0),local(-756,1357,0),local(61,2182,0),
    local(600,2150,0),local(950,1585,0),local(-1570,120,F),local(1510,120,-F)
  ]).map(ortho);
  const xx=bounds.map(a=>a[0]),yy=bounds.map(a=>a[1]);
  const x0=min(...xx),x1=max(...xx),y0=min(...yy),y1=max(...yy);
  const scale=min((wpx-12)/(x1-x0),(hpx-14)/(y1-y0))*(.92+.052*fraction);
  const ox=(wpx-(x0+x1)*scale)/2,oy=(hpx-(y0+y1)*scale)/2;
  const vp=q=>{const v=ortho(q);return [ox+scale*v[0],oy+scale*v[1]]};
  const pt=(x,y,z)=>vp(local(x,y,z));
  ctx.setTransform(resolution,0,0,resolution,0,0);ctx.clearRect(0,0,wpx,hpx);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
  function shape(ps){
    ctx.beginPath();ps.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath()
  }
  function path(ps,color,width=0,closed=false){
    ctx.beginPath();ps.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(closed)ctx.closePath();
    if(width){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin=ctx.lineCap='round';ctx.stroke()}
    else{ctx.fillStyle=color;ctx.fill()}
  }
  function place(im,A,B,D,alpha=1,sx=0,sw=im.width){
    const x=B[0]-A[0],y=B[1]-A[1],u=D[0]-A[0],v=D[1]-A[1];
    if(abs(x*v-y*u)<.04||!alpha)return;
    ctx.save();ctx.globalAlpha=alpha;ctx.transform(x,y,u,v,A[0],A[1]);
    ctx.drawImage(im,sx,0,sw,im.height,0,0,1,1);ctx.restore();
  }
  function rectangle(im,fn,alpha=1){place(im,fn(0,0),fn(1,0),fn(0,1),alpha)}
  function smear(p,w,h,alpha){
    ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,max(.05,h/w));
    const g=ctx.createRadialGradient(0,0,0,0,0,w);
    g.addColorStop(0,'rgba(76,59,25,'+alpha+')');g.addColorStop(.49,'rgba(93,74,32,'+alpha*.43+')');
    g.addColorStop(1,'rgba(93,74,32,0)');ctx.fillStyle=g;ctx.fillRect(-w,-w,2*w,2*w);ctx.restore()
  }
  const np=n.map(vp),fp=f.map(vp), shift=max(.7,15*scale);
  const frontOfCover=(fp[1][0]-fp[0][0])*(fp[3][1]-fp[0][1])-(fp[1][1]-fp[0][1])*(fp[3][0]-fp[0][0])>0;
  function leaf(img,screen,top=false){
    const below=screen.map(([x,y])=>[x,y+shift]);
    if(top)smear([(screen[3][0]+screen[2][0])/2,(screen[3][1]+screen[2][1])/2+shift+2],W*scale*.52,19,.095);
    path(below,'#b8ad92',0,true);place(img,screen[0],screen[1],screen[3]);
    path(screen,top?'#ab9b7292':'#ae9e7894',.72,true)
  }
  if(!frontOfCover)leaf(backLeaf,fp);
  leaf(frontLeaf,np,true);
  if(!frontOfCover){
    path([np[0],np[1]],'#9c8c6e78',.75);
    ctx.save();shape([np[2],np[3],fp[3],fp[2]]);ctx.clip();
    const k=clamp((fraction-.48)/.52);
    const floor=vp(front(-48,120));
    smear([floor[0],floor[1]+4],1670*scale,375*scale*max(.29,st*2.4),.48*k);
    smear([floor[0]+31*scale,floor[1]+11*scale],1280*scale,227*scale*max(.37,st*2.4),.23*k);
    const pshadow=(u,v)=>vp(front((u-.5)*HW+(1-v)*-95,(1-v)*350+206));
    rectangle(hullDark,pshadow,.12*k);
    ctx.restore()
  }
  if(p>.00015){
    const side=s*cy*ct-c*st>0?1:-1;
    const rope=(a,b,weight,col,curve=0)=>{
      const A=pt(...a),B=pt(...b);
      ctx.beginPath();ctx.moveTo(...A);
      if(curve)ctx.quadraticCurveTo((A[0]+B[0])/2,(A[1]+B[1])/2+curve*scale,B[0],B[1]);else ctx.lineTo(...B);
      ctx.strokeStyle=col;ctx.lineWidth=max(.34,weight*scale);ctx.lineCap='round';ctx.stroke()
    };
    function strips(im,k,count,fn,alpha=1){
      for(let i=0;i<count;i++){
        const a=i/count,b=(i+1)/count;
        const d=max(0,a-.00042),e=min(1,b+.00042);
        const A=fn(d,0,k),B=fn(e,0,k),D=fn(d,1,k);
        place(im,A,B,D,alpha,d*im.width,(e-d)*im.width)
      }
    }
    const shellPoint=(u,v,k)=>{
      const x=mix(-HW/2,HW/2,u);
      return pt(x,HH*(1-v),hullDepth(x)*k)
    };
    // Opposite walls, central deck, then the near wall. Card tabs always
    // sit at ±F for any fold, including nearly closed.
    for(const dir of [-side,side]){
      const lower=[pt(-998,0,F*dir),pt(992,0,F*dir)];
      const upper=[pt(937,77,185*dir),pt(-867,77,185*dir)];
      path([...lower,...upper],dir===side?'#e4d9b3':'#c7b69a');
      path(lower,'#b89751',max(.45,5*scale));
    }
    const shroudMax=(x,h,j,behind)=>{
      const z=(behind?-1:1)*side;const stop=hullDepth(x);
      for(const xShift of [-219,-128,42,154])rope([x,h-91,0],[x+xShift,deckElevation(x+xShift),.89*stop*z],7,behind?'#98753b89':'#ac935dc7',6);
      for(let step=0;step<9;step++){
        const rate=.30+step*.07;
        const ax=x-220*rate,bx=x-128*rate;
        const by=mix(h-91,deckElevation(x),rate);
        rope([ax,by,.88*stop*rate*z],[bx,by-1,.88*stop*rate*z],5,behind?'#ad965b85':'#a18246b8',2)
      }
    };
    strips(hullBack,-side,27,shellPoint);
    for(let j=0;j<MASTS.length;j++)shroudMax(...MASTS[j].slice(0,2),j,true);
    strips(deck,1,24,(u,v)=>{
      const x=mix(-1450,1470,u);return pt(x,deckElevation(x),(v-.5)*1.97*hullDepth(x)*side)
    });
    for(const [x,h,b] of MASTS){
      const base=[x-19,b,0],top=[x,h,0];
      rope(base,top,52,'#aa7e35');
      rope([base[0]+10,base[1],7],[top[0]+9,top[1],7],21,'#d8b461');
      rope([base[0]+14,base[1]+30,12],[top[0]+10,top[1]-15,12],7,'#f9e1a1');
      const fin=pt(x,h,0);circle(ctx,fin[0],fin[1],max(.63,26*scale),'#b88f4c');
      const finHi=pt(x-8,h+4,5);circle(ctx,finHi[0],finHi[1],max(.45,11*scale),'#f1d599')
    }
    rope([-1340,370,0],[-1810,587,0],38,'#a78249');rope([-1348,383,6],[-1810,600,5],13,'#edd19a');
    for(const [a,b,tw] of [
      [[-1811,595,0],[-760,1323,0],12],
      [[-1810,584,-17],[60,2012,0],21],
      [[-760,1300,0],[60,2102,0],11],
      [[60,2098,0],[948,1547,0],12],
      [[948,1552,0],[1488,550,0],22]
    ]){rope(a,b,10,'#9b814ead',tw);rope([a[0],a[1]+8,a[2]],[b[0],b[1]+8,b[2]],4,'#fff2ca',tw)}
    const time=min(breeze,WIND),moving=breeze<WIND;
    const gust=moving?sin(PI*time/WIND)**1.15:0;
    const twist=TAU*time/2.46;
    function triangle(im,A,B,C,a,b,c2,d,e,f,alpha=1){
      // Affine UV fit. Expand by fractions of a pixel to close anti-alias seams.
      const mx=(A[0]+B[0]+C[0])/3,my=(A[1]+B[1]+C[1])/3;
      const ux=c2-a,uy=d-b,vx=e-a,vy=f-b,det=ux*vy-uy*vx;
      if(abs(det)<1e-8||!alpha)return;
      ctx.save();ctx.globalAlpha=alpha;
      shape([A,B,C].map(q=>{const dx=q[0]-mx,dy=q[1]-my,r=max(1,hypot(dx,dy));return [q[0]+dx*.41/r,q[1]+dy*.41/r]}));ctx.clip();
      const m11=((B[0]-A[0])*vy-(C[0]-A[0])*uy)/det,m12=((B[1]-A[1])*vy-(C[1]-A[1])*uy)/det;
      const m21=((C[0]-A[0])*ux-(B[0]-A[0])*vx)/det,m22=((C[1]-A[1])*ux-(B[1]-A[1])*vx)/det;
      ctx.transform(m11,m12,m21,m22,A[0]-a*m11-b*m21,A[1]-a*m12-b*m22);
      ctx.drawImage(im,0,0,1,1);ctx.restore()
    }
    function silk(im,nx,ny,at){
      const grid=Array.from({length:ny+1},(_,y)=>Array.from({length:nx+1},(_,x)=>at(x/nx,y/ny)));
      for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
        const a=x/nx,b=y/ny,c=(x+1)/nx,d=(y+1)/ny;
        const A=grid[y][x],B=grid[y][x+1],C=grid[y+1][x],D=grid[y+1][x+1];
        triangle(im,A,B,C,a,b,c,b,a,d);
        triangle(im,D,C,B,c,d,a,d,c,b)
      }
    }
    const sail=(v,u,t,styleSide)=>{
      const ease=sin(PI*u), ripple=sin(twist-v.id*.72-u*4.25+t*.87);
      const bow=sin(PI*t*.70)*ease;
      const wind=gust*(.44+.56*ripple)*bow;
      const z=styleSide*(v.z+(v.id===4?57:89)*bow+24*wind);
      const drift=gust*18*sin(twist-u*3-v.id*.73)*sin(PI*t*.77)*ease;
      return [v.x+(u-.5)*v.w+drift,v.y-v.h*t+wind*19,z]
    };
    for(const v of SAILS){
      const small=v.id===4, styleSide=small?-side:side;
      // Fine edge cast only. The rigs stay behind the sail silhouettes.
      if(!small){
        rope(sail(v,.09,.104,styleSide),sail(v,.91,.102,styleSide),25,'#927039');
        rope(sail(v,.095,.101,styleSide),sail(v,.9,.10,styleSide),9,'#e3c27f');
      }
      silk(v.shadow,4,2,(u,t)=>{const x=sail(v,u,t,styleSide);return pt(x[0]-4,x[1]-7,x[2]-17*side)});
      silk(styleSide===side?v.img:v.back,6,3,(u,t)=>pt(...sail(v,u,t,styleSide)));
      if(!small){
        const y=v.y-v.h*.083;
        rope([v.x-v.w*.458,y+14,v.z*styleSide],[v.x+v.w*.463,y+2,v.z*styleSide],23,'#a47a37',7);
        rope([v.x-v.w*.449,y+18,v.z*styleSide+2],[v.x+v.w*.454,y+7,v.z*styleSide+2],8,'#e2bc6c',7);
        for(const shift of [-v.w*.44,v.w*.44])rope([v.x,y+99,0],[v.x+shift,y+13,v.z*styleSide],6.8,'#b4975ab7',4)
      }
    }
    silk(side>0?flag:flagBack,9,2,(u,v)=>{
      const move=gust*sin(twist-u*5.9)*u;
      return pt(56+u*504,2173-v*213+move*54+13*sin(5*u)*u,13+move*36+18*sin(PI*u));
    });
    // Put the deck-edge filigree in front of the join, not in front of the sails.
    for(const [x,h] of MASTS){
      const d=hullDepth(x);
      rope([x-8,h*.49,21],[x-226,deckElevation(x-226)+50,d*.91*side],7.5,'#987439a3',3);
      rope([x-4,h*.47,17],[x-175,deckElevation(x-175)+50,d*.90*side],5.4,'#af926784',3);
    }
    strips(hull,side,27,shellPoint);
    const lo=-1370,hi=1401;
    let rails=[];
    for(let i=0;i<=46;i++){
      const x=mix(lo,hi,i/46),z=.95*hullDepth(x)*side, y=deckElevation(x)+87;
      if(x>686&&x<975)continue;
      const A=pt(x,y+3,z),B=pt(x,y-74,z);
      if(rails.length&&x-rails[rails.length-1][0]>100){path(rails.map(a=>a[1]),'#c7a85e',max(.78,9*scale));rails=[]}
      path([A,B],'#8e774d8c',max(.62,12*scale));
      rope([x+4,y+2,z],[x+4,y-69,z],8,'#fef9e9');rails.push([x,A]);
    }
    if(rails.length)path(rails.map(a=>a[1]),'#b79a5e',max(.63,8*scale));
    const plate=(u,v)=>pt(-1476+(u-.5)*243,320+(.5-v)*224,side*101);
    rectangle(crest,plate);
  }
  if(frontOfCover){
    const closeOffset=max(.66,15*scale)*(1-fraction);
    leaf(cover,fp.map(([x,y])=>[x,y-closeOffset]),true)
  }
}


const wind=$('wind'), mute=$('music'), note=$('note');
const intro='这一封海上的信，写给今天的你。';
const wish='愿你心中有海，向前有风。';
function state(){
  return p===0&&!aim?'closed':p===1&&aim?'open':aim?'opening':'closing'
}
let resetNeeded=false;
function sync(){
  const name=state(), open=name==='open', blowing=breeze<WIND;
  stage.dataset.state=name;
  stage.dataset.wind=blowing&&open?'blowing':'calm';
  paper.setAttribute('aria-expanded',!!aim);
  paper.setAttribute('aria-label',aim?'合上帆船贺卡，拖动可转动视角':'展开帆船贺卡');
  $('tip').textContent=open?'轻点合上  ·  拖动看船':name==='closed'?'轻点展开':'';
  const words=aim?(data.blessing||wish):intro;
  if(note.textContent!==words){
    note.textContent=words;
    note.classList.toggle('long',words.length>56);
    note.scrollTop=0;checkOverflow();
  }
  $('reset').hidden=!(open&&resetNeeded);
  wind.hidden=!open||reduce.matches;
  wind.setAttribute('aria-disabled',String(blowing));
  wind.textContent=blowing?'风正好':'再吹一阵风';
}
function checkOverflow(){
  const scrollable=note.scrollHeight>note.clientHeight+2;
  note.tabIndex=scrollable?0:-1;
  if(scrollable)note.title='可滚动阅读完整祝福';else note.removeAttribute('title');
}
new ResizeObserver(checkOverflow).observe(note);
function moving(next){
  if(inMotion!==next){inMotion=next;music.setMotion(next)}
}
function turnPage(){
  music.arm();
  aim=1-aim;
  if(reduce.matches){p=aim;breeze=Infinity}
  if(!aim&&p===0){breeze=Infinity;yaw=pitch=0;resetNeeded=false}
  dirty=true;last=0;sync()
}
function windUp(){
  if(state()!=='open'||breeze<WIND||reduce.matches)return;
  music.arm();breeze=0;last=0;dirty=true;sync()
}
function setData(v){
  data=v||{};
  $('to').textContent=(data.name||'披萨')+'，生日快乐';
  $('signature').textContent=data.from?'来自 '+data.from:'';
  sync();
}
wind.onclick=windUp;
$('reset').onclick=()=>{yaw=pitch=0;resetNeeded=false;dirty=true;sync()};
new MutationObserver(()=>{
  const label=mute.textContent;mute.title=label;mute.setAttribute('aria-label',label)
}).observe(mute,{childList:true});
const orbitAllowed=()=>state()==='open';
paper.addEventListener('pointerdown',e=>{
  if(turn||e.pointerType==='mouse'&&e.button!==0&&e.button!==1)return;
  if(e.button===1)e.preventDefault();
  paper.setPointerCapture(e.pointerId);
  turn={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,dragged:false,allow:orbitAllowed()};
});
paper.addEventListener('pointermove',e=>{
  if(!turn||turn.id!==e.pointerId)return;
  const dx=e.clientX-turn.x,dy=e.clientY-turn.y;
  if(hypot(dx,dy)>7)turn.dragged=true;
  if(turn.allow&&turn.dragged){
    paper.classList.add('drag');
    yaw=clamp(turn.yaw+dx*PI/max(1,wpx),-1.54,.83);
    pitch=clamp(turn.pitch+dy*2.2/max(1,hpx),-.21,1.09);
    resetNeeded=!!yaw||!!pitch;dirty=true;$('reset').hidden=!resetNeeded
  }
});
paper.addEventListener('pointerup',e=>{
  if(!turn||turn.id!==e.pointerId)return;
  const dragged=turn.dragged;turn=null;paper.classList.remove('drag');
  if(!dragged&&e.button!==1)turnPage()
});
for(const ev of ['pointercancel','lostpointercapture']){
  paper.addEventListener(ev,()=>{turn=null;paper.classList.remove('drag')})
}
paper.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)turnPage()});
paper.addEventListener('keydown',e=>{
  if(!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();turnPage()}
});
function resize(){
  wpx=paper.clientWidth;hpx=paper.clientHeight;
  resolution=min(max(devicePixelRatio||1,1.75),2.5,1800/max(1,wpx,hpx));
  if(wpx&&hpx){paper.width=Math.round(wpx*resolution);paper.height=Math.round(hpx*resolution)}
  else moving(false);
  dirty=true
}
function frame(t){
  const dt=last?max(0,min(.1,(t-last)/1000)):0;last=t;
  if(seen&&!document.hidden&&wpx&&hpx){
    if(p!==aim){
      p=reduce.matches?aim:clamp(p+(aim?1:-1)*dt/OPEN);
      if(p===aim){
        if(aim&&!reduce.matches)breeze=0;
        if(!aim){breeze=Infinity;yaw=pitch=0;resetNeeded=false}
        sync()
      }dirty=true;
    }
    if(breeze<WIND){
      breeze=reduce.matches?Infinity:min(WIND,breeze+dt);
      if(breeze>=WIND)sync();
      dirty=true;
    }
    if(dirty){picture();dirty=false}
    moving(p!==aim||breeze<WIND);
  }else moving(false);
  requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden)moving(false)});
window.addEventListener('pagehide',()=>moving(false));
reduce.addEventListener('change',()=>{if(reduce.matches){p=aim;breeze=Infinity;moving(false)}dirty=true;sync()});
new ResizeObserver(resize).observe(paper);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;last=0;dirty=true;if(!seen)moving(false)}).observe(stage);
setData({from:'汉堡包'});resize();requestAnimationFrame(frame);window.CardHost.start(setData);
