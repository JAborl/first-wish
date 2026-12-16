// 30 · 岁岁生花 · original botanical paper sculpture. All art is procedural.
const $=id=>document.getElementById(id), canvas=$('tree'), stage=$('stage'), g=canvas.getContext('2d');
const {PI,sin,cos,atan2,hypot,min,max,abs}=Math, TAU=2*PI, clamp=(x,a=0,b=1)=>max(a,min(b,x));
const ease=t=>t*t*(3-2*t), lerp=(a,b,t)=>a+(b-a)*t;
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const INK='#463529', FOIL='#ad874e', PEARL='#fff7dc', WIDTH=1130, DEPTH=790;
const q=p=>new Path2D(p);
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function path(cx,d,color,width=0){
  if(width){cx.strokeStyle=color;cx.lineWidth=width;cx.stroke(d)}
  else {cx.fillStyle=color;cx.fill(d)}
}
function line(cx,x,y,u,v,c,w=1){cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()}
function circle(cx,x,y,r,c){cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fillStyle=c;cx.fill()}
function ellipse(cx,x,y,w,h,c){cx.beginPath();cx.ellipse(x,y,w,h,0,0,TAU);cx.fillStyle=c;cx.fill()}
function grad(cx,x,y,a,b,stops){
  const d=cx.createLinearGradient(x,y,a,b);
  stops.forEach((c,i)=>d.addColorStop(i/(stops.length-1),c));return d
}
function poly(cx,vertices,fill,stroke,width=1){
  if(!vertices.length)return;cx.beginPath();cx.moveTo(...vertices[0]);vertices.slice(1).forEach(p=>cx.lineTo(...p));cx.closePath();
  if(fill){cx.fillStyle=fill;cx.fill()}
  if(stroke){cx.strokeStyle=stroke;cx.lineWidth=width;cx.stroke()}
}
function surface(w,h,f){
  const c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d');
  cx.lineCap='round';cx.lineJoin='round'; f(cx);return c;
}
const grain=surface(168,168,cx=>{
  const r=rng(188);
  for(let i=0;i<4750;i++){
    const x=r()*168,y=r()*168, a=r()*.17+.025;
    cx.fillStyle=r()>.47?'rgba(100,72,33,'+a+')':'rgba(255,255,255,'+a*1.65+')';
    cx.fillRect(x,y,1+r()*1.2,.5+r()*.75);
  }
});
function grainAt(cx,x,y,w,h,opacity=.68){
  cx.save();cx.globalAlpha*=opacity;cx.fillStyle=cx.createPattern(grain,'repeat');cx.fillRect(x,y,w,h);cx.restore()
}
const leafA=q('M0 0C-18 -14 -51 -36 -51 -76C-52 -113 -19 -144 0 -187C21 -151 52 -122 54 -88C56 -50 30 -20 0 0Z');
const leafB=q('M0 0C-16 -22 -44 -48 -43 -80C-42 -108 -15 -157 0 -187C12 -156 47 -129 48 -94C51 -61 22 -19 0 0Z');
const wing=q('M0 0C-18 -14 -51 -36 -51 -76C-52 -113 -19 -144 0 -187C7 -121 13 -57 0 0Z');
const wingB=q('M0 0C-16 -22 -44 -48 -43 -80C-42 -108 -15 -157 0 -187C2 -126 11 -60 0 0Z');
const leafPal=[
  ['#af8849','#ead29a','#fcf0c7','#bd9556','#7b5d35','#fbe5b4'],
  ['#b9a27b','#f5edda','#fffbee','#deceaf','#a78d64','#fff8e5'],
  ['#8a713c','#c0a162','#e6c789','#9b7641','#72562f','#e6cd96'],
  ['#a6976f','#e5d3a4','#faf1d7','#c6b78a','#8b784d','#fff4cb'],
  ['#918051','#c5b583','#e6d8aa','#ac965e','#827245','#f2e3bd'],
  ['#caa775','#f4dbab','#fff0cb','#c4a171','#947744','#ffecc2']
];
const leafSet=leafPal.map(p=>[0,1].map(k=>surface(130,224,cx=>{
  const blade=k?leafB:leafA;
  cx.translate(65,205);
  cx.save();cx.translate(2,3);path(cx,blade,'#372d2162');cx.restore();
  cx.save();cx.clip(blade);
  path(cx,blade,grad(cx,-53,-148,51,-8,[p[0],p[1],p[2],p[3],p[0]]));
  path(cx,k?wingB:wing,grad(cx,-51,-46,6,-113,[p[0],p[1],p[2]]));
  grainAt(cx,-57,-190,114,198,.52);
  path(cx,q('M0 -187C4 -132 12 -64 0 0'),p[4],1.4);
  for(let j=0;j<5;j++){
    const y=-29-j*23,x=(4-j)*1.3+4, edge=j===4?14:j===0?24:35;
    path(cx,q('M'+x+' '+y+'Q'+(edge*.54)+' '+(y-10)+' '+edge+' '+(y-26)),p[4]+'69',.95);
    path(cx,q('M'+x+' '+(y-4)+'Q'+(-edge*.6)+' '+(y-19)+' '+(-edge)+' '+(y-28)),p[4]+'62',.95);
  }
  cx.restore();path(cx,blade,p[4]+'e1',1.45);
  path(cx,q('M-1 -185C-1 -145 12 -64 0 -4'),p[5],1.3);
})));
const petal=q('M0 0C-17 -8 -47 -27 -43 -67C-41 -88 -20 -104 -10 -101C-3 -106 3 -99 8 -101C30 -101 43 -87 44 -65C44 -38 22 -10 0 0Z');
const crease=q('M0 0C-16 -10 -46 -28 -43 -66C-43 -82 -22 -105 -10 -102C-4 -97 -6 -92 0 -83C13 -47 5 -24 0 0Z');
const flowers=[['#fff4eb','#ead4ca','#ac7f67','#fff9ee'],['#fff6d9','#e8cca4','#986a40','#fffceb'],['#f8e7e3','#e4c0b7','#ad7772','#fff6ee']].map((pal,k)=>surface(252,270,cx=>{
  const r=rng(4102+k);cx.translate(126,133);
  for(let ring=0;ring<2;ring++)for(let j=0;j<(ring?5:6);j++){
    const n=ring?5:6;
    cx.save();cx.rotate(TAU*(j/n)+ring*.37+(r()-.5)*.15);const s=.93+r()*.15;cx.scale((ring?.70:1)*s,(ring?.65:1)*s);
    cx.save();cx.translate(1,4);path(cx,petal,'#64493365');cx.restore();
    path(cx,petal,grad(cx,-4,-99,1,0,[pal[3],pal[0],pal[1],pal[2]]));
    path(cx,crease,grad(cx,-31,-68,0,-57,[pal[0],pal[1],pal[3]]));
    cx.save();cx.clip(petal);grainAt(cx,-47,-109,94,110,.46);cx.restore();
    path(cx,petal,pal[2]+'ca',1.50);
    path(cx,q('M2 -4Q-7 -47 -1 -75'),pal[2]+'92',1.35);
    cx.restore();
  }
  circle(cx,1,3,18,'#6743287f');circle(cx,0,0,17,'#ca9b58');circle(cx,0,-1,11,'#a46e3a');
  for(let j=0;j<20;j++){const a=r()*TAU,v=r()*15;circle(cx,cos(a)*v,sin(a)*v-1,1.15+r()*1.9,j%3===0?'#80562e':'#ffe6a3')}
}));
const bud=surface(82,90,cx=>{
  cx.translate(43,76);
  path(cx,q('M0 0C-13 -6 -35 -25 -30 -42C-27 -47 -11 -55 -5 -75C15 -71 31 -54 29 -36C28 -20 13 -6 0 0Z'),grad(cx,-30,-33,25,-46,['#9c7d51','#e8d0a5','#fff9e2','#c8a673']));
  path(cx,q('M0 0C8 -20 -10 -35 -5 -65M0 -1Q-8 -11 -24 -28'), '#9a784a',1.2);
  path(cx,q('M0 -1Q12 -29 14 -48'), '#fff1cb',1.25);
});
function drawnSprig(cx,x,y,rot,len,alpha=.64){
  cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(len/106,len/106);
  const c='rgba(137,105,53,'+alpha+')';
  path(cx,q('M0 0C-6 -33 16 -62 10 -106'),c,1.8);
  for(let i=0;i<5;i++){
    cx.save();cx.translate(2+i*.92,-15-i*17);const d=i%2?-1:1;cx.scale(d,1);cx.rotate(.64);
    path(cx,q('M0 0Q-16 -12 0 -30Q13 -10 0 0Z'),c,1.4);cx.restore()
  }
  cx.restore()
}
const base=surface(WIDTH,DEPTH,cx=>{
  cx.fillStyle=grad(cx,168,0,900,790,['#fffdf1','#f5ebd9','#fffdf4','#f9f1df']);cx.fillRect(0,0,WIDTH,DEPTH);
  grainAt(cx,0,0,WIDTH,DEPTH);
  cx.strokeStyle='#b4945e';cx.lineWidth=2.7;cx.strokeRect(19,18,WIDTH-38,DEPTH-36);
  cx.strokeStyle='#a2845566';cx.lineWidth=1;cx.strokeRect(26,25,WIDTH-52,DEPTH-50);
  const X=WIDTH/2,Y=DEPTH/2;cx.save();cx.translate(X,Y);cx.strokeStyle='#b59b6a';cx.lineWidth=1.2;
  for(const v of [196,216,253]){
    cx.beginPath();cx.arc(0,0,v,0,TAU);cx.stroke()
  }
  for(let j=0;j<72;j++){
    const a=(j+.5)*TAU/72,r=249,d=j%6===0?15:5;
    line(cx,cos(a)*r,sin(a)*r,cos(a)*(r-d),sin(a)*(r-d),'#ab8c57',j%6===0?2:1)
  }
  for(let j=0;j<10;j++){
    cx.save();cx.rotate(j*TAU/10);
    path(cx,q('M0 -219Q-23 -268 0 -290Q23 -268 0 -219Z M0 -248Q-12 -273 0 -286 M0 -267Q10 -273 0 -288'),'#a58b5c79',1.3);
    ellipse(cx,0,-303,2.5,4.0,'#b19a70'); cx.restore();
  }
  cx.restore();
  for(const [x,y,ang] of [[39,42,2.15],[WIDTH-39,42,-2.15],[39,DEPTH-42,.94],[WIDTH-39,DEPTH-42,-.94]]){
    drawnSprig(cx,x,y,ang,124);
    drawnSprig(cx,x+sin(ang)*12,y-cos(ang)*12,ang+.45,85,.48);
    circle(cx,x,y,3,'#ae955e');
  }
  cx.textAlign='center';cx.fillStyle='#8e744b';cx.font='17px Georgia,serif';cx.fillText('F L O R E A T    I N    A E T E R N U M',WIDTH/2,DEPTH-57);
});

const branchDefs=[
  [[-25,66,34],[-120,165,81],[-273,258,177],[-447,324,166]],// left bank
  [[-9,114,-43],[-111,254,-77],[-273,366,-175],[-427,464,-162]],// left rear
  [[-3,128,-47],[-31,321,-133],[-132,471,-168],[-226,590,-174]],// high left rear
  [[14,122,-35],[72,274,-93],[81,488,-107],[150,658,-119]],// high right rear
  [[17,111,-15],[105,257,-34],[270,344,-87],[413,455,-136]],// right rear
  [[23,76,41],[158,162,117],[300,221,159],[443,310,131]],// right bank
  [[-3,135,12],[25,281,74],[-10,467,95],[-77,650,105]],// central paper fan
  [[17,114,37],[74,252,121],[131,347,166],[257,488,165]]
];
const directionOrder=[1,4,2,3,0,5], wingGroup=[0,1,2,3,4,5,2,4], counts=[4,6,5,5,6,4,5,4];
function bez(points,t){
  const s=1-t, w=[s*s*s,3*s*s*t,3*s*t*t,t*t*t];
  return [0,1,2].map(k=>points.reduce((a,p,j)=>a+w[j]*p[k],0));
}
function tangent(points,t){
  const a=bez(points,max(0,t-.01)),b=bez(points,min(t+.01,1));
  return atan2(b[1]-a[1],b[0]-a[0]);
}
function offset(pt,l,a,z=0){return [pt[0]+cos(a)*l,pt[1]+sin(a)*l,pt[2]+z]}
const armStyles=[
  ['#9e7846','#f0d5a0','#b48b50'],['#a78657','#fff0c7','#dcc29a'],['#9b7847','#ead3a5','#ab8554'],
  ['#997143','#f1d39a','#b08852'],['#b59564','#fff0c8','#cda971'],['#ac824b','#efca8c','#ab8252'],
  ['#8d7346','#ead0a2','#ae8957'],['#b08b55','#f2d4a0','#bc985f']
];
const arms=branchDefs.map((nodes,i)=>{
  const r=rng(43173+i*1601), twigs=[], smooth=[], leaves=[], blossoms=[];
  for(let n=0;n<=17;n++)smooth.push(bez(nodes,n/17));
  function leaf(loc,angle,span,size,tries=0){
    const [x,y,z]=loc, out=offset(loc,span,angle,size);
    if(max(abs(out[0]),abs(x))>531||out[1]>748||out[1]<175){
      if(tries>1)return;
      return leaf(loc,angle+.27*(x>0?1:-1),span*.79,size*.79,tries+1)
    }
    leaves.push({from:loc,to:out,p:(r()*leafPal.length)|0,s:r()>.35?1:0,w:r()*.73+.74});
  }
  const num=counts[i];
  for(let j=0;j<num;j++){
    const t=.28+j*(.61/max(1,num-1))+(r()-.5)*.055, from=bez(nodes,t), a=tangent(nodes,t);
    const flip=(j+i)%2?-1:1, angle=a+flip*(.49+r()*.58), length=(78+r()*63)*(j===num-1?.63:1);
    const dz=(r()-.49)*54;
    const p1=offset(from,length*.34,angle+flip*.32,dz*.23),p2=offset(from,length*.70,angle+flip*.11,dz*.84),p3=offset(from,length,angle-flip*.09,dz);
    if(abs(p3[0])>513||p3[1]>737||p3[1]<182)continue;
    const ls=[from,p1,p2,p3]; const samples=Array.from({length:9},(_,n)=>bez(ls,n/8));
    twigs.push({sample:samples,thick:5+r()*4,p:j%3===1?'#a88958':'#c7a371'});
    for(let k=0;k<5;k++){
      const b=.26+k*.17+(r()-.5)*.05,v=bez(ls,b),a2=tangent(ls,b);
      leaf(v,a2+(k%2?1:-1)*(.55+r()*.74),38+r()*47,(r()-.45)*28)
    }
    leaf(p3,angle+(r()-.5)*.47,43+r()*31,(r()-.59)*23);
    if(j%2===(i%2) || (i===7&&j===1))blossoms.push({at:p3,angle:(r()-.5)*1.33,len:26+r()*19,delay:clamp(.18+t*.49+(r()-.55)*.15),p:(i+j)%5===0?2:i<4?1:0});
    const core=bez(nodes,t+(r()-.5)*.043);
    leaf(core,a-flip*(.55+r()*.47),51+r()*44,(r()-.53)*40);
  }
  leaf(nodes[3],tangent(nodes,1)+.08,56,(r()-.5)*28);
  blossoms.push({at:nodes[3],angle:(r()-.5)*.75,len:41+r()*12,delay:.75,p:i===2||i===5||i===7?2:i%4===1?1:0});
  return {i,id:wingGroup[i],nodes,smooth,twigs,leaves,blossoms,style:armStyles[i]}
});
const foliage=arms.flatMap(a=>a.leaves).length;
const YAW=-.30,ELEV=.38, YS=sin(YAW), YC=cos(YAW), ES=sin(ELEV), EC=cos(ELEV);
function P([x,y,z]){
  const visible=z*YC-x*YS;return [x*YC+z*YS,-y*EC+visible*ES,y*ES+visible*EC];
}
const ZCMP=(a,b)=>a.z-b.z;
const plate=[[-WIDTH/2,0,-DEPTH/2],[WIDTH/2,0,-DEPTH/2],[WIDTH/2,0,DEPTH/2],[-WIDTH/2,0,DEPTH/2]];
const projectedBox=[...plate.map(P),...arms.flatMap(a=>[...a.leaves.map(l=>P(l.to)),...a.blossoms.map(l=>P(l.at))])];
const bounds=[min(...projectedBox.map(p=>p[0]))-15,min(...projectedBox.map(p=>p[1]))-23,max(...projectedBox.map(p=>p[0]))+15,max(...projectedBox.map(p=>p[1]))+47];
const flat=(x,y,z)=>P([x,y,z]).slice(0,2);
function baseAt(y=0){
  const [origin,x,z]=[flat(-WIDTH/2,y,-DEPTH/2),flat(WIDTH/2,y,-DEPTH/2),flat(-WIDTH/2,y,DEPTH/2)];
  g.transform((x[0]-origin[0])/WIDTH,(x[1]-origin[1])/WIDTH,(z[0]-origin[0])/DEPTH,(z[1]-origin[1])/DEPTH,origin[0],origin[1])
}
function placeBase(){
  g.save();
  const pts=plate.map(P).map(l=>l.slice(0,2)), sh=pts.map(([x,y])=>[x+15,y+42]);
  g.shadowColor='#65502a3e';g.shadowBlur=17;g.shadowOffsetY=7;poly(g,sh,'#6f562f2a');g.restore();
  poly(g,pts.map(([x,y])=>[x+3,y+12]),'#a38a5d','#886d453b');
  for(const [y,c] of [[9,'#d7bc8d'],[7,'#f7e8ca'],[5,'#bea57d'],[3,'#fff4db']])poly(g,pts.map(([x,v])=>[x,v+y]),c);
  g.save();baseAt();g.drawImage(base,0,0);
  const cx=WIDTH/2,cy=DEPTH/2;
  for(let i=11;i>0;i--){
    g.save();g.translate(cx+i*3,cy+12+i*2.1);g.rotate(.47);
    ellipse(g,0,0,76+i*12,52+i*6,'#7d633716');g.restore()
  }
  for(const [x,z,k,a] of [[-263,121,1,-.9],[285,84,0,.63],[-196,-175,1,2.14],[203,197,3,2.92]]){
    g.save();g.translate(cx+x,cy+z);g.rotate(a);
    g.drawImage(leafSet[k][1],-13,-41,26,44.8);g.restore()
  }
  g.restore()
}
function ribbon(nodes,width,style,highlight=0){
  const samples=nodes.map(P), L=samples.length-1, plus=[],minus=[];
  for(let j=0;j<=L;j++){
    const p=samples[j], a=samples[max(0,j-1)], b=samples[min(L,j+1)], d=hypot(b[0]-a[0],b[1]-a[1])||1;
    const w=(1-j/L)*width*.94+width*.06,u=(a[1]-b[1])*w/d,v=(b[0]-a[0])*w/d;
    plus.push([p[0]+u,p[1]+v]);minus.push([p[0]-u,p[1]-v])
  }
  const sh=[...plus,...minus.slice().reverse()],p=samples[0],e=samples[L], c=style[0];
  poly(g,sh.map(([x,y])=>[x+1.5,y+2.4]),'#624f3a44');
  poly(g,sh,grad(g,p[0]-width,p[1],e[0]+width,e[1],style),c+'c9',.82);
  g.beginPath();plus.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=1.2;g.strokeStyle='#fff4d8da';g.stroke();
  if(highlight>0){
    const pLen=highlight*L, j=Math.ceil(pLen);
    if(!j)return;
    g.save();g.globalAlpha=.6;
    g.beginPath();g.moveTo(samples[0][0],samples[0][1]);
    for(let k=1;k<j;k++)g.lineTo(samples[k][0],samples[k][1]);
    g.lineTo(lerp(samples[j-1][0],samples[j][0],pLen-j+1),lerp(samples[j-1][1],samples[j][1],pLen-j+1));
    g.lineWidth=2.7;g.strokeStyle='#eec877';g.stroke();g.restore()
  }
}
function roots(part){
  const cv=part===0?[
    [[-6,0,-61],[-60,0,47],[-46,21,8],[-33,54,-15],[-19,135,-43],[1,200,-46],[14,203,-27],[25,136,-22],[27,46,2],[46,5,32],[41,0,53]],
    [[14,0,-148],[-6,0,-41],[5,27,-22],[0,98,-18],[-7,167,-18],[7,204,-12],[18,141,19],[22,39,21],[55,0,71]]
  ]:[
    [[-93,0,30],[-44,12,41],[-24,35,32],[-9,98,24],[-13,159,10],[10,171,4],[28,132,17],[41,91,27],[42,37,29],[103,0,40],[33,0,58],[-18,0,56]],
    [[-39,0,93],[-23,32,56],[-2,100,23],[-11,162,7],[10,180,4],[27,132,27],[24,76,43],[39,31,58],[43,0,90]],
    [[-5,0,87],[-3,40,48],[6,88,25],[13,170,12],[19,132,30],[18,78,50],[46,0,79]]
  ];
  cv.forEach((poly3,n)=>{
    const verts=poly3.map(P).map(v=>v.slice(0,2));const [x,y]=verts[0];
    poly(g,verts,grad(g,x,y,x+142,y-65,n%2?['#8e6d40','#c49d62','#ead5a2','#a18049']:['#a28553','#d5b776','#8a6637','#e5c98b','#f3ddad']),'#856b45',.95);
    for(let j=1;j<Math.min(poly3.length-2,6);j++){
      const start=flat(...poly3[j]),end=flat(...poly3[j+1]);
      line(g,...start,...end,j%2?'#efe0b183':'#835f3999',j%2?1.65:1)
    }
  });
}
function drawLeaf(l,amount){
  const a=P(l.from),b=P(l.to), dx=b[0]-a[0], dy=b[1]-a[1], L=hypot(dx,dy);
  const img=leafSet[l.p][l.s];const w=L*l.w/187, scale=1+amount*.055;
  g.save();g.translate(a[0],a[1]);g.rotate(atan2(dy,dx)+PI/2);
  g.scale(w*scale,L*scale/187);
  g.drawImage(img,-65,-205);g.restore()
}
function drawFlower(f,amount){
  const [x,y]=P(f.at); const ratio=ease(clamp((amount-f.delay)*3.8));
  const before=1-ease(clamp(ratio*1.5)), r=f.len;
  g.save();g.translate(x,y);g.rotate(f.angle);
  if(before>.006){
    const s=r/92;g.globalAlpha=before;g.drawImage(bud,-43*s,-76*s,82*s,90*s)
  }
  if(ratio>.004){
    const s=r/104*(.34+ratio*.66);g.globalAlpha=min(1,ratio*1.8);g.rotate((1-ratio)*.43);
    g.drawImage(flowers[f.p],-126*s,-133*s,252*s,270*s)
  }
  g.restore()
}

const groups=Array.from({length:6},()=>({start:0,active:false,value:0}));
const paintOrder=arms.slice().sort((a,b)=>a.nodes[2][2]-b.nodes[2][2]);
let w=0,h=0,dpr=1,fit=1,cx=0,cy=0,frame=0,dirty=true,current=null,lastGesture=0;
const TWEEN=1270;
let hits=[];
function render(){
  if(!w||!h)return;
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  g.lineCap='round';g.lineJoin='round';
  const [xl,yt,xr,yb]=bounds, maxHeight=h<200?h-13:h-21;
  fit=min((w-(w<410?5:18))/(xr-xl),maxHeight/(yb-yt));
  cx=w*.50-(xl+xr)*fit*.5;cy=(h-maxHeight)*.43+maxHeight*.5-(yt+yb)*fit*.5;
  g.translate(cx,cy);g.scale(fit,fit);g.imageSmoothingQuality='high';
  placeBase();roots(0);hits=[];
  for(const a of paintOrder){
    const val=groups[a.id].value;
    g.save();
    if(a.i===1||a.i===2||a.i===3||a.i===4) g.globalAlpha=.94;
    ribbon(a.smooth,a.i===0||a.i===5?15:12,a.style,val);
    const lf=a.leaves.map(l=>({item:l,z:P(l.to)[2]})).sort(ZCMP);
    for(const l of a.twigs)ribbon(l.sample,l.thick,[l.p,'#e6cb96','#b79666'],max(0,(val-.39)*1.6));
    for(const {item:l} of lf)drawLeaf(l,val);
    for(const f of a.blossoms)drawFlower(f,val);
    g.restore();
    for(const l of a.smooth.slice(5).concat(a.twigs.flatMap(t=>t.sample.slice(2)),a.blossoms.map(f=>f.at))) {
      const [x,y]=P(l);hits.push({x:cx+x*fit,y:cy+y*fit,id:a.id});
    }
  }
  roots(1);
}
function count(){return groups.filter(a=>a.active).length}
function labels(n){
  const done=n===groups.length;
  stage.dataset.bloom=n;
  $('bloom').dataset.done=done;
  $('progress').textContent=n+' / 6 枝';
  $('cta').textContent=done?'再看一次':'点亮一枝';
  $('hint').textContent=done?'满树花开，岁岁都有好事发生。':'轻点树枝，或沿枝轻扫，让花循着指尖开。';
  document.querySelectorAll('.dots i').forEach((d,j)=>d.classList.toggle('on',j<n));
}
function announce(i){$('announce').textContent=i===6?'六枝全部盛开。可以选择再看一次。':i?'已点亮 '+i+' 枝，共 6 枝。':'花枝已复位。'}
function schedule(){if(!frame)frame=requestAnimationFrame(tick)}
function draw(){dirty=true;schedule()}
function tick(now){
  frame=0;
  let moving=false;
  for(const a of groups){
    if(a.active&&a.value<1){
      a.value=quiet.matches?1:ease(clamp((now-a.start)/TWEEN));
      moving ||= a.value<1;dirty=true;
    }
  }
  const state=moving?'blooming':count()===6?'blossomed':count()?'growing':'ready';
  stage.dataset.state=state;
  if(dirty){render();dirty=false}
  if(moving) schedule()
}
function light(i){
  if(i==null||groups[i].active)return false;
  const p=groups[i];p.active=true;p.start=performance.now();
  p.value=quiet.matches?1:0;
  const n=count();labels(n);announce(n);draw();return true
}
function reset(){
  for(const a of groups){a.active=false;a.value=0;a.start=0}
  labels(0);announce(0);draw()
}
$('bloom').addEventListener('click',()=>{
  if(count()===groups.length){reset();return}
  light(directionOrder.find(i=>!groups[i].active))
});
function hitAt(ev){
  const b=canvas.getBoundingClientRect(),u=ev.clientX-b.left,v=ev.clientY-b.top;
  const d=clamp(w*.073,23,55);
  let best=-1,dist=d;
  for(const h of hits){
    if(groups[h.id].active)continue;
    const r=hypot(h.x-u,h.y-v);
    if(r<dist){dist=r;best=h.id}
  }
  if(best===-1)return false;
  return light(best)
}
canvas.addEventListener('pointerdown',ev=>{
  if(current!=null||ev.pointerType==='mouse'&&ev.button!==0)return;
  current=ev.pointerId;canvas.setPointerCapture(current);
  lastGesture=hitAt(ev)?performance.now():0
});
canvas.addEventListener('pointermove',ev=>{
  if(current!==ev.pointerId||performance.now()-lastGesture<135)return;
  if(hitAt(ev))lastGesture=performance.now();
});
for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,ev=>{if(ev.pointerId===current)current=null});
function resized(){
  w=canvas.clientWidth;h=canvas.clientHeight;
  if(!w||!h)return;
  dpr=min(2.5,max(1.7,devicePixelRatio||1),1950/max(w,h));
  const a=Math.round(w*dpr),b=Math.round(h*dpr);
  if(canvas.width!==a||canvas.height!==b){canvas.width=a;canvas.height=b}
  draw()
}
quiet.addEventListener?.('change',draw);
new ResizeObserver(resized).observe(canvas);
function apply(d={}){
  $('to').textContent=(d.name||'给今天的你')+'，生日快乐';
  $('note').textContent=d.blessing||'愿你有自己的四季，也总有花开的时候。';
  $('signature').textContent=d.from?'— '+d.from:'';
}
labels(0);
apply(location.hash?{}:{from:'汉堡包'});resized();window.CardHost.start(apply);
