// #59 · 一杯暖意 · 折叠版. Authored paper surfaces; a linked book fold and a rigid slotted lattice.
(() => {
'use strict';
const $=id=>document.getElementById(id),{PI,sin,cos,max,min,abs,hypot,round}=Math,TAU=2*PI;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)), mix=(a,b,p)=>a+(b-a)*p;
const W=4970,HW=W/2,D=1753,cz=-111,CUP=.925;
const cup=([x,y,z])=>[x*CUP,y*CUP,cz+(z-cz)*CUP];
function make(w,h,fn,scale=1){
  const c=document.createElement('canvas');c.width=round(w*scale);c.height=round(h*scale);
  const g=c.getContext('2d');g.scale(c.width/w,c.height/h);g.lineCap=g.lineJoin='round';fn(g,w,h);return c;
}
function grad(g,x,y,a,b,cs){
  const r=g.createLinearGradient(x,y,a,b);cs.forEach((e,i)=>r.addColorStop(i/(cs.length-1),e));return r
}
function fill(g,d,c,rule='nonzero'){g.fillStyle=c;g.fill(typeof d==='string'?new Path2D(d):d,rule)}
function trace(g,d,w,c){g.lineWidth=w;g.strokeStyle=c;g.stroke(typeof d==='string'?new Path2D(d):d)}
function oval(g,x,y,a,b,c){g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fillStyle=c;g.fill()}
function paper(g,w,h,color,a){
  g.fillStyle=color;g.fillRect(0,0,w,h);
  let s=31;const rnd=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
  g.fillStyle=a;
  for(let i=0;i<19100;i++){const x=rnd()*w,y=rnd()*h;g.fillRect(x,y,1+rnd()*1.65,1+rnd()*1.37)}
}
function tint(src,shade,opacity){
  return make(src.width,src.height,g=>{
    g.drawImage(src,0,0);g.globalCompositeOperation='source-atop';
    g.globalAlpha=opacity;g.fillStyle=shade;g.fillRect(0,0,src.width,src.height)
  })
}
const coffeeBean='M-29 0 Q-25-11-11-12C3-14 27-9 29-2C30 4 18 13 0 13C-20 13-29 8-29 0Z';
function bean(g,x,y,a,s){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
  fill(g,coffeeBean,'#342019');
  trace(g,'M-29 1 C-14 4-6 2 4-3Q16-7 30-4',3.5,'#f6f2e8');
  g.restore()
}
const board=make(1560,1100,(g,w,h)=>{
  paper(g,w,h,grad(g,100,0,w-200,h,['#e8e4dc','#fffcf4','#fffdf7','#fcf9ed']),'#67584d16');
  const d=10;
  g.strokeStyle='#352019';g.lineWidth=d;g.strokeRect(d/2,d/2,w-d,h-d);
  trace(g,`M${w/2} 0v${h}`,8.6,'#38251e');
  trace(g,`M${w/2+5} 9v${h-18}`,1.11,'#a0857353');
  for(const [x,y,a,s] of [
    [86,944,.76,.62],[144,956,-.36,.64],[102,996,.03,.74],[182,990,.91,.83],
    [89,1032,-.53,.62],[157,1034,.59,.59],[245,1033,.16,.68],[334,1037,-.38,.66],
    [1263,82,.12,.56],[1322,70,.58,.54],[1365,65,-.42,.60],[1384,92,-.14,.65],[1428,99,.20,.54],[1477,107,-.01,.52]
  ])bean(g,x,y,a,s);
},1.14);
const inside=[-1,1].map(side=>make(board.width/2,board.height,(g,w,h)=>{
  g.drawImage(board,side<0?0:board.width/2,0,board.width/2,board.height,0,0,w,h)
}));
const brownBack=make(370,510,(g,w,h)=>paper(g,w,h,'#2e1d17','#ac806e16'));
const darkCover=make(1030,1450,(g,w,h)=>{
  const brown=grad(g,0,0,w,h,['#38241b','#2d1a13','#322017']);
  paper(g,w,h,brown,'#dfbc9b0b');
  const cream=grad(g,277,500,697,1000,['#fbf7ec','#fffdf3','#e2dace']);
  g.save();g.translate(510,655);g.scale(.945,1.14);g.translate(-523,-710);
  const letters=['M452 626C478 588 432 558 448 516Q471 542 471 578Q469 605 452 626Z',
    'M518 633C553 582 485 538 523 480Q515 538 539 555C557 585 530 615 518 633Z',
    'M600 621C573 585 614 551 606 517Q642 541 619 577Q605 599 600 621Z'];
  for(const p of letters)fill(g,p,cream);
  oval(g,514,718,161,25,cream);oval(g,514,727,151,15,'#36231c');
  fill(g,'M353 733Q507 779 674 733C677 826 632 867 579 884Q578 894 570 899H449Q445 893 444 884C396 868 356 828 353 733Z',cream);
  fill(g,'M685 750 C722 701 769 731 779 765Q791 813 736 837Q714 845 714 862Q709 875 699 866Q687 852 701 831Q715 817 739 806Q763 790 748 760Q736 743 714 760L690 769Z',cream);
  fill(g,'M312 884Q349 855 419 854Q442 863 448 879Q429 889 422 890Q503 916 610 890Q595 886 590 882Q602 868 622 857Q695 863 717 888C694 931 335 934 312 884Z',cream);
  fill(g,'M367 923Q511 947 661 925L616 940L413 940Z',cream);g.restore();
},1);
const handle=make(500,625,(g)=>{
  const span='M19 186 C91 110 154 71 217 54 C341 30 452 100 461 205 C473 324 345 440 232 483Q142 517 68 512 Q51 514 31 556Q14 579 0 549 L0 422 C136 452 286 370 345 297 Q407 218 375 159 C338 107 260 112 183 155 Q66 218 24 287 L0 298Z';
  const t=grad(g,20,165,450,446,['#342018','#47291e','#4d2d21','#302019']);
  fill(g,span,t);trace(g,span,2.2,'#2c1a15');
  trace(g,'M13 193Q81 118 171 86Q247 53 317 77',1.1,'#72513f');
  trace(g,'M73 508Q210 492 291 450',1.06,'#543326');
},1.38);
const handleEdge=tint(handle,'#231611',.85);
const steam=make(300,660,(g)=>{
  const shape='M168 649 C190 584 145 517 109 460 C45 361 41 259 91 157 Q128 76 228 4 C186 75 158 142 150 212 C139 296 166 345 197 407 C246 503 233 592 168 649Z';
  const ink=grad(g,99,83,195,649,['#e8e4da','#f3f0e7','#f5efe1','#d9d1bd']);
  fill(g,shape,ink);
  trace(g,'M166 642Q218 562 182 491Q149 427 111 374',1.56,'#bbb6a691');
  trace(g,'M111 463Q173 558 168 636',1.2,'#fffff8c6');
},1.5),steamEdge=tint(steam,'#afaa98',.38);


const ring=[[-3,266],[103,356],[156,407],[219,511],[340,651],[488,737],[660,782],[852,799],[1032,806],[1168,798]];
function radius(y){
  for(let i=1;i<ring.length;i++){
    if(y<=ring[i][0]){
      const [a,u]=ring[i-1],[b,v]=ring[i];return mix(u,v,clamp((y-a)/(b-a)))
    }
  }
  return ring[ring.length-1][1];
}
const positions=[-657,-447,-221,0,221,447,657],steps=[-865,-657,-447,-221,0,221,447,657,865];
const levels=[127,167,208,244,288,331,383,439,500,573,632,703,775,872,950,1004,1056,1103,1147,1192];
const mix3=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
const rgb=v=>'rgb('+v.map(round).join(',')+')';
const faces=[];
function sheet(f,station,m,y){return f===0?[m,y,cz+station]:[station,y,cz+m]}
function addFace(points,paint){
  faces.push({points,paint});
}
for(let f=0;f<2;f++)for(const j of positions){
  const limit=1168-(abs(j)>500?19:abs(j)>300?11:0)+(f===1?10:-2);
  const rt=radius(limit);
  const high=Math.sqrt(max(0,rt*rt-j*j));
  function cut(y,s){
    const corner=clamp((s/high-.73)/.27);
    return min(y,limit-71*(1-Math.sqrt(max(0,1-corner**2))));
  }
  for(let h=1;h<levels.length;h++){
    const y=levels[h-1],up=levels[h],r=radius(y),R=radius(up);
    if(up<161||R<abs(j)+.01)continue;
    const a=Math.sqrt(max(0,r*r-j*j)),b=Math.sqrt(max(0,R*R-j*j));
    const marks=up<1060?steps:steps.flatMap((q,i)=>i?[mix(steps[i-1],q,.33),mix(steps[i-1],q,.66),q]:[q]);
    for(let step=1;step<marks.length;step++){
      const l=marks[step-1],u=marks[step];
      if(l>=b||u<=-b)continue;
      const sx=clamp(l,-a,a),ex=clamp(u,-a,a),bx=clamp(l,-b,b),dx=clamp(u,-b,b);
      if((ex-sx+dx-bx)<.013)continue;
      const mid=(sx+ex+bx+dx)*.25,hi=(y+up)/2;
      const cooked=clamp((hi-748)/405);
      const rim=clamp((hypot(j,mid)-485)/208);
      const baseBrown=f===0?[51,29,21]:[50,29,22],creamBrown=f===0?[85,56,30]:[93,63,34];
      const color=mix3(baseBrown,creamBrown,cooked*(1-rim)*.995);
      const sector=steps.findIndex(n=>n>mid);
      const cell=sector%2?1:-1;
      const shadow=1.0+ .041*Math.cos(j*.014+sector*.64)-.036*cell + .094*clamp((hi-350)/702);
      const detail=color.map((c,i)=>c*shadow+(i===0?4:0)*(1-rim));
      const topLeft=cut(up,abs(bx)),topRight=cut(up,abs(dx));
      if(y>max(topLeft,topRight))continue;
      addFace([sheet(f,j,sx,min(y,topLeft)),sheet(f,j,ex,min(y,topRight)),sheet(f,j,dx,topRight),sheet(f,j,bx,topLeft)],
        {col:detail,dim:f,j,edge:h===levels.length-1||up>=limit,hi,step});
    }
  }
}
const feet=[];
function footFace(q,side=0){
  const base=q.map(a=>side?[a[1],a[0],a[2]+cz]:[a[2],a[0],a[1]+cz]);
  feet.push({points:base,paint:{col:[56,33,25],dim:side,j:0,hi:63,edge:false,step:0}});
}
for(const x of [-177,157]){
  footFace([[0,x-17,-284],[0,x-17,293],[156,x-17,238],[227,x-17,-227]],0);
  footFace([[0,x+32,-257],[0,x+32,284],[177,x+32,218],[250,x+32,-219]],1);
}
// A few recessed coffee-brown cells leave the open lattice clearly visible.
const cells=[];
for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const a=positions[i],b=positions[i+1],c=positions[j],d=positions[j+1];
  const h=897+26*cos(i*PI/6+j*.62);
  if(hypot((a+b)/2,(c+d)/2)>615)continue;
  const t=(((i+j*3)%7)-2)*2.3;
  cells.push({points:[[a+2,h,cz+c+2],[b-2,h,cz+c+2],[b-2,h,cz+d-2],[a+2,h,cz+d-2]],
    paint:{col:[61+t,43+t*.65,25+t*.5],dim:3,j:0,hi:h,step:0}});
}
const stage=$('stage'),cv=$('paper'),ctx=cv.getContext('2d',{alpha:true}),note=$('note');
const ORIGIN_YAW=.265,ORIGIN_PITCH=.376;
let yaw=ORIGIN_YAW,pitch=ORIGIN_PITCH,width=0,height=0,dpr=1,drag=null,frame=0,p=0,fold=null,heat=null,steamWave=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const materialEdges=[92,66,47],announce=$('announce'),hint=$('hint');
const ease=t=>t*t*(3-2*t);
const corners=[[0,-D],[HW,-D],[HW,D],[0,D]];
let hitPaper=[];
function enclosed(x,y,points){
  let inside=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[c,d]=points[j];
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside
  }
  return inside;
}
function hit(e){
  const box=cv.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
  return hitPaper.some(poly=>enclosed(x,y,poly))
}
function geometry(p){
  const f=(1-p)*(PI*.5-.004),cf=cos(f),sf=sin(f),gap=(1-p)*16;
  const u=.260*cf/max(1e-5,sf);
  // Rhombus motion: the lattice axes remain unit length and its paper sheets stay rigid.
  // They become parallel inside the cover; their included angle is coupled to the page angle.
  const free=p===1?1:p===0?0:u/(1+u**3)**(1/3),towards=Math.sqrt(max(0,1-free*free));
  const leaf=(side,x,z,out=0)=>[side*(gap+x*cf+out*sf),x*sf-out*cf,z];
  function modelPoint(q){
    const [x,y,z]=cup(q);
    return [x*free,y,z+x*towards]
  }
  function glue(q){
    const [x,,z]=cup(q),side=x<0?-1:1;
    const N=leaf(side,abs(x),z,-.8);
    return N;
  }
  // Show the wedge from its open side before the bowl has finished spreading.
  // Only the camera eases; the page hinge itself always turns at constant speed.
  const turn=ease(clamp(p*2.22)),rise=ease(clamp(p*1.90)),roll=ease(clamp(p*1.12));
  const yy=mix(1.519,yaw,turn),pp=mix(.082,pitch,rise),rr=mix(1.559,0,roll);
  const c=cos(yy),s=sin(yy),a=cos(pp),b=sin(pp),cs=cos(rr),ss=sin(rr),distance=9900;
  function raw([x,y,z]){
    const d=-x*s+z*c,dep=d*a+y*b,zoom=distance/(distance-dep);
    const u=(x*c+z*s)*zoom,v=-(y*a-d*b)*zoom;
    return [u*cs-v*ss,u*ss+v*cs,dep];
  }
  const sides=[-1,1].map(side=>{
    const inner=side*sf*s*a+cf*b>=0;
    return {side,inner,depth:raw(leaf(side,HW*.53,0,inner?0:20))[2]}
  }).sort((a,b)=>a.depth-b.depth);
  const bounds=[...sides.flatMap(({side})=>corners.flatMap(([u,v])=>[leaf(side,u,v),leaf(side,u,v,20)])),
    ...[[-493,1662,cz+81],[122,1810,cz+84],[571,1658,cz+25],[1310,1000,cz]].map(modelPoint)];
  const A=bounds.map(raw),X=A.map(q=>q[0]),Y=A.map(q=>q[1]);
  const l=min(...X),r=max(...X),t=min(...Y),bott=max(...Y);
  const sc=min((width-16)/(r-l),(height-16)/(bott-t))*.952,ox=(width-(l+r)*sc)/2,oy=(height-(t+bott)*sc)/2;
  const project=v=>{const q=raw(v);return [ox+q[0]*sc,oy+q[1]*sc,q[2]]};
  return {leaf,modelPoint,glue,sc,sides,project,screenBottom:oy+bott*sc,screenMid:ox+(r+l)*sc/2,screenSpan:(r-l)*sc};
}
function shape(points,c,w=0,bleed=0){
  ctx.beginPath();
  const A=points.reduce((s,p)=>[s[0]+p[0]/points.length,s[1]+p[1]/points.length],[0,0]);
  points.forEach(([x,y],i)=>{
    if(bleed){const u=x-A[0],v=y-A[1],r=bleed/max(.8,hypot(u,v));x+=u*r;y+=v*r}
    ctx[i?'lineTo':'moveTo'](x,y)
  });
  ctx.closePath();
  if(w){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}
}
function seam(a,b,c,w){
  ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.stroke()
}
function ellipseShade(p,x,y,alpha){
  ctx.save();ctx.translate(p[0],p[1]);ctx.scale(1,max(.022,y/x));
  const g=ctx.createRadialGradient(0,0,0,0,0,x);g.addColorStop(0,`rgba(53,31,20,${alpha})`);g.addColorStop(.61,`rgba(65,37,22,${alpha*.28})`);g.addColorStop(1,'rgba(64,36,21,0)');
  ctx.fillStyle=g;ctx.fillRect(-x,-x,x*2,x*2);ctx.restore()
}
function tri(im,A,B,C,ax,ay,bx,by,cx,cy,alpha=1){
  const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay, det=ux*vy-uy*vx;
  if(abs(det)<.000001)return;
  const u=((B[0]-A[0])*vy-(C[0]-A[0])*uy)/det,v=((B[1]-A[1])*vy-(C[1]-A[1])*uy)/det;
  const s=((C[0]-A[0])*ux-(B[0]-A[0])*vx)/det,t=((C[1]-A[1])*ux-(B[1]-A[1])*vx)/det;
  ctx.save();ctx.globalAlpha=alpha;
  shape([A,B,C],'#ffffff00',0,.45);ctx.clip();ctx.transform(u,v,s,t,A[0]-ax*u-ay*s,A[1]-ax*v-ay*t);
  ctx.drawImage(im,0,0,1,1);ctx.restore()
}
function sheetImage(im,map,nx=3,ny=4,alpha=1){
  const grid=Array.from({length:ny+1},(_,y)=>Array.from({length:nx+1},(_,x)=>map(x/nx,y/ny)));
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
    const a=x/nx,b=y/ny,c=(x+1)/nx,d=(y+1)/ny;
    const A=grid[y][x],B=grid[y][x+1],C=grid[y+1][x],D=grid[y+1][x+1];
    tri(im,A,B,C,a,b,c,b,a,d,alpha);tri(im,D,C,B,c,d,a,d,c,b,alpha)
  }
}
function paperLeaf(P,geo){
 const {leaf,project:z,sc}=geo,{side,inner}=P,L=inner?0:20;
 const q=(u,v,inset=L)=>z(leaf(side,u,v,inset));
 const outline=corners.map(([u,v])=>q(u,v)),p0=corners.map(([u,v])=>q(u,v,0)),p1=corners.map(([u,v])=>q(u,v,20));
 const art=inner?inside[side>0?1:0]:side<0?darkCover:brownBack;
 // The 20-unit paper edge shares the page hinge. No snapshot is swapped into the scene.
 for(let j=0;j<4;j++){
    const n=(j+1)%4;shape([p0[j],p0[n],p1[n],p1[j]],j===0?'#826456':'#493024');
 }
 shape(outline,inner?'#f2eae1':'#2d1e18');
 sheetImage(art,(u,v)=>q(inner&&side<0?(1-u)*HW:u*HW,(v*2-1)*D),8,7);
 for(let i=0;i<4;i++){
   const shade=inner?(i===3?'#5d3f2e':i===2?'#462a20':'#372118'):'#362319';
   seam(outline[i],outline[(i+1)%4],shade,max(.56,(i===3&&inner?8:9)*sc))
 }
 return outline;
}
function anchors(item,geo){
 // Both lower vertices of each tab are attached to the same places on their pages.
 // The upper cuts follow their slots in the moving lattice. No base is frozen on a world floor.
 return item.points.map((q,i)=>q[1]===0?geo.glue(q):geo.modelPoint(q))
}
function renderCutouts(geo,p){
  const {sc,project:z,modelPoint}=geo;
  const pack=[];
  for(const item of [...feet,...cells,...faces]){
    const q=(item.paint.hi===63?anchors(item,geo):item.points.map(modelPoint)).map(z),a=item.paint;
    const depth=q.reduce((t,o)=>t+o[2],0)/q.length;
    const fShade=p<1?sin((1-p)*PI)*.10:0;
    const normal=(a.dim===0?1-max(.0,abs(sin(yaw))*.49):a.dim===1?.89+max(.0,sin(yaw)*.16):.86)-fShade;
    pack.push({q,a,depth,col:rgb(a.col.map(c=>c*normal))})
  }
  // Split parts into the same depth order as the physical paper in front.
  const steamArt=[
    {x:-386,z:86,w:291,h:574,b:1082,k:1.01},
    {x:13,z:154,w:317,h:718,b:1066,k:1.02},
    {x:384,z:87,w:281,h:573,b:1074,k:.98}
  ];
  const tx=(u,v,d=0)=>z(modelPoint([741+u*565,1018-v*634,cz+167+9*v+d]));
  // Handle draws before the front material, so its edges slot into the bowl, not above it.
  const depth=z(modelPoint([1016,702,cz+111]))[2];
  const byDepth=pack.sort((a,b)=>a.depth-b.depth);
  let didHandle=false,didTop=false;
  const steamDepth=z(modelPoint([0,1260,cz+105]))[2];
  function paperStem(){
    for(let i=0;i<steamArt.length;i++){
      const o=steamArt[i];
      const q=(u,v,d=0)=>{
        const f=1-v,bend=steamWave?sin(PI*steamWave)**1.62*f**1.58:0;
        const h=bend*(39+i*3.7)*sin(steamWave*TAU*1.31+i*1.27-v*2.75);
        const drift=bend*18*cos(steamWave*TAU*.94+i*.72-f*2.5);
        return z(modelPoint([o.x+(u-.54)*o.w+f*(i===1?20:-10)+h,o.b+f*o.h+bend*7*sin(i+steamWave*TAU),cz+o.z+f*15+drift+d]));
      };
      sheetImage(steamEdge,(u,v)=>q(u+.009,v,7),3,4,.82);
      sheetImage(steam,(u,v)=>q(u,v),4,5)
    }
  }
  function grip(){sheetImage(handleEdge,(u,v)=>tx(u+.012,v,13),4,5);sheetImage(handle,(u,v)=>tx(u,v),5,6)}
  for(const o of byDepth){
    if(!didHandle&&o.depth>depth){grip();didHandle=true}
    if(!didTop&&o.depth>steamDepth){paperStem();didTop=true}
    shape(o.q,o.col,0,.37);
    if(o.a.edge&&o.a.step%2===0)seam(o.q[3],o.q[2],rgb(mix3(o.a.col,materialEdges,.12)),max(.42,3.8*sc));
  }
  if(!didHandle)grip();if(!didTop)paperStem();
}
function render(){
  if(!width||!height)return;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
  const geo=geometry(p),{project:z,sc,leaf,sides,screenBottom,screenMid,screenSpan}=geo;
  const cp=z([20,0,D*.74]),paperShadow=ease(p);
  ellipseShade([mix(screenMid,cp[0],paperShadow),mix(screenBottom+3,cp[1]+9,paperShadow)],min(width*.53,screenSpan*.58),
    mix(max(3,sc*68),min(height*.12,sc*447),paperShadow),mix(.257,.18,paperShadow));
  hitPaper=[];
  for(const P of sides)if(P.inner){
     const path=paperLeaf(P,geo);hitPaper.push(path);
     if(p>.07){
      ctx.save();shape(path,'#ffffff00');ctx.clip();
      const foot=z(leaf(P.side,24,cz+36)),behind=z(leaf(P.side,112,cz-270));
      ellipseShade(foot,sc*827,sc*278,.37*paperShadow);
      ellipseShade(behind,sc*1003,sc*355,.15*paperShadow);ctx.restore();
     }
  }
  if(p>0)renderCutouts(geo,p);
  for(const P of sides)if(!P.inner)hitPaper.push(paperLeaf(P,geo));
  let top=sides.find(q=>!q.inner)||sides[1];
  const ptr=z(leaf(top.side,HW*.52,D*.17,top.inner?0:20));
  stage.dataset.tapX=(ptr[0]/width).toFixed(4);stage.dataset.tapY=(ptr[1]/height).toFixed(4);
  if(p>.93){
    hitPaper.push([[-470,1730,cz],[-800,937,cz],[-535,165,cz],[570,170,cz],[1306,505,cz+167],[1298,1096,cz+167],[588,1744,cz],[137,1835,cz]].map(geo.modelPoint).map(z))
  }
}
function resize(){
  width=cv.clientWidth;height=cv.clientHeight;dpr=min(max(1.65,window.devicePixelRatio||1),2.5,1800/max(1,width,height));
  if(width&&height){
     cv.width=round(width*dpr);cv.height=round(height*dpr);render();
  }
}
function metadata(){
  const status=fold?'folding':drag?.move?'rotating':p===1?'open':'cover',view=p===0?'cover':(abs(yaw-ORIGIN_YAW)+abs(pitch-ORIGIN_PITCH)<.001?'front':'custom');
  stage.dataset.state=status;stage.dataset.fold=String(round(p*100));stage.dataset.view=view;
  stage.dataset.steam=heat?(heat.active?'moving':'waiting'):'still';
  stage.dataset.yaw=yaw.toFixed(4);stage.dataset.pitch=pitch.toFixed(4);
}
function updateWords(){
  const open=p>.95;
  cv.setAttribute('aria-pressed',String(open));
  cv.setAttribute('aria-label',open?'咖啡杯纸雕已展开，轻点或按回车合上；拖动查看侧面':'咖啡贺卡封面，轻点或按回车展开');
  hint.textContent=open?'轻点卡面合上 · 拖动看杯身纸格':'轻点卡面，展开咖啡纸雕。';
}
function heatCue(t){
   if(reduce.matches){
     heat=null;announce.textContent='纸卡已展开，纸裁蒸汽保持静止。';stage.dataset.response='static';return
   }
   heat={start:t+460,active:false};
}
function drawSoon(){
  if(!frame&&!document.hidden)frame=requestAnimationFrame(tick)
}
function tick(t){
  frame=0;
  if(fold){
    const a=fold,s=clamp((t-a.start)/a.duration);p=mix(a.from,a.to,s);
    if(s===1){
      p=a.to;fold=null;updateWords();
      if(p===1)heatCue(t);else announce.textContent='纸卡已合上。';
    }
  }
  if(heat){
    const a=(t-heat.start)/2440;
    if(a>=1){heat=null;steamWave=0;announce.textContent='纸裁蒸汽已归位。'}
    else if(a>=0){
      steamWave=a;
      if(!heat.active){heat.active=true;announce.textContent='杯口纸裁蒸汽轻摆。';stage.dataset.response='steam'}
    }
  }
  render();metadata();if(fold||heat)drawSoon()
}
function toggle(){
   const to=fold?1-fold.to:p>.5?0:1;
   heat=null;steamWave=0;announce.textContent='';delete stage.dataset.response;
   if(to===1&&p<.05){yaw=ORIGIN_YAW;pitch=ORIGIN_PITCH;}
   if(reduce.matches){
     fold=null;p=to;updateWords();
     if(p===1)heatCue(performance.now());else announce.textContent='纸卡已合上。';
     render();metadata();return
   }
   fold={from:p,to,start:performance.now(),duration:max(30,1320*abs(to-p))};metadata();drawSoon()
}
reduce.addEventListener?.('change',()=>{
   if(!reduce.matches)return;
   steamWave=0;heat=null;
   if(fold){p=fold.to;fold=null;updateWords()}
   if(p===1)heatCue(performance.now());
   render();metadata()
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(frame){cancelAnimationFrame(frame);frame=0}}
 else if(fold||heat)drawSoon()
});
window.addEventListener('pagehide',()=>{if(frame){cancelAnimationFrame(frame);frame=0}});
window.addEventListener('pageshow',()=>{if(fold||heat)drawSoon()});
cv.addEventListener('pointerdown',e=>{
  if(drag||e.button!==0||!hit(e))return;
  cv.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,move:false};
  cv.focus({preventScroll:true});stage.dataset.input='pointer';e.preventDefault()
});
cv.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(hypot(x,y)>6.5)drag.move=true;
  if(!drag.move||fold||p<.98)return;
  yaw=clamp(drag.yaw+x*1.17/max(1,width*.84),-.44,.78);
  pitch=clamp(drag.pitch+y*1.09/max(1,height*.79),.22,.87);
  drawSoon();metadata()
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(event,e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const tap=!drag.move&&event==='pointerup';drag=null;
  if(tap)toggle();else {metadata();drawSoon()}
});
cv.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)toggle()});
cv.addEventListener('keydown',e=>{
  stage.dataset.input='keyboard';
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)toggle();return}
  if(fold||p<.98)return;
  switch(e.key){
    case 'ArrowLeft':yaw=clamp(yaw-.09,-.44,.78);break;
    case 'ArrowRight':yaw=clamp(yaw+.09,-.44,.78);break;
    case 'ArrowUp':pitch=clamp(pitch-.07,.22,.87);break;
    case 'ArrowDown':pitch=clamp(pitch+.07,.22,.87);break;
    case 'Home':yaw=ORIGIN_YAW;pitch=ORIGIN_PITCH;break;
    default:return;
  }
  e.preventDefault();drawSoon()
});
function check(){
  const scrollable=note.scrollHeight>note.clientHeight+2;note.tabIndex=scrollable?0:-1;
  if(scrollable)note.title='滚动阅读完整寄语';else note.removeAttribute('title');
}
new ResizeObserver(check).observe(note);
new ResizeObserver(resize).observe(stage);
function card(d){
  d=d||{};$('to').textContent=(d.name||'披萨')+'，生日快乐';
  note.textContent=d.blessing||'愿你总有一点时间，喝一杯热的，做一件喜欢的事。';
  note.classList.toggle('long',note.textContent.length>53);
  $('signature').textContent=d.from?'— '+d.from:'';
  note.scrollTop=0;check();
}
updateWords();metadata();resize();card(location.hash?{}:{from:'汉堡包'});window.CardHost.start(card);
})();
