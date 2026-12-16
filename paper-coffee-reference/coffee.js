// #45 · 一杯暖意. Cut-paper grid, art and cover drawn here; no source photos.
(() => {
'use strict';
const $=id=>document.getElementById(id),{PI,sin,cos,max,min,abs,hypot,round}=Math,TAU=2*PI;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)), mix=(a,b,p)=>a+(b-a)*p;
const W=4970,D=1753,cz=-111, CUP=.925;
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
const V=[['front',.265,.376,'正面'],['rim',.444,.672,'杯口'],['side',.459,.278,'杯侧']];
let yaw=V[0][1],pitch=V[0][2],key='front',menu=0,width=0,height=0,dpr=1,drag=null,raf=0,cover=false;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const materialEdges=[92,66,47];
function geometry(){
  const c=cos(yaw),s=sin(yaw),a=cos(pitch),b=sin(pitch),f=9900;
  function project([x,y,z]){
    const d=-x*s+z*c,dep=d*a+y*b,k=f/(f-dep);
    return[(x*c+z*s)*k,-(y*a-d*b)*k,dep]
  }
  const frame=[[-W/2,0,-D],[W/2,0,-D],[W/2,0,D],[-W/2,0,D]];
  const bounds=frame.concat([[-W/2,-23,D],[W/2,-23,D],...[[-493,1662,cz+81],[122,1810,cz+84],[571,1658,cz+25],[1310,1000,cz]].map(cup)]);
  const cm=bounds.map(project),X=cm.map(q=>q[0]),Y=cm.map(q=>q[1]),left=min(...X),right=max(...X),top=min(...Y),bottom=max(...Y);
  const sc=min((width-16)/(right-left),(height-16)/(bottom-top))*.952,ox=(width-(left+right)*sc)/2,oy=(height-(top+bottom)*sc)/2;
  return {sc,frame,z:(v)=>{const q=project(v);return [ox+q[0]*sc,oy+q[1]*sc,q[2]]}};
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
function coverPage(){
  const w=2485,h=3480,scale=min((width-30)/(w*1.19),(height-21)/h)*.94;
  const ox=width*.498,oy=height*.505;
  function vp(x,y,z=0){
    const sy=y-h*.50,xx=x-w*.5;
    return [ox+scale*(xx*(1+.022*sy/h)+z*.41),oy+scale*(sy+.029*xx-z*.13)];
  }
  ellipseShade(vp(w*.55,h-42),w*scale*.76,68*scale,.28);
  function tail(x,y){return vp(x+7,y-(1-y/h)*(22+145*x/w),-77)}
  const rear=[tail(0,0),tail(w,0),tail(w,h),tail(0,h)];
  shape(rear,'#3b251b');
  const trim=[tail(20,32),tail(w-38,24),tail(w-33,h-19),tail(25,h-19)];
  shape(trim,'#fcf8ee');
  sheetImage(darkCover,(u,v)=>vp(u*w,v*h),9,10);
  shape([vp(0,0),vp(w,0),vp(w,h),vp(0,h)],'#3c271c',.65);
}
function openCup(){
  const {sc,frame,z}=geometry(),fp=frame.map(z),bottom=frame.map(([x,y,z])=>[x,-20,z]);
  const cp=z([20,0,D*.74]);
  ellipseShade([cp[0],cp[1]+9],min(width*.515,sc*2900),min(height*.12,sc*447),.18);
  shape(bottom.map(z),'#3a251c');
  shape([fp[2],fp[3],z(bottom[3]),z(bottom[2])],'#463025');
  sheetImage(board,(v,u)=>z([(v-.5)*W,0,(u*2-1)*D]),12,9);
  for(let i=0;i<4;i++)seam(fp[i],fp[(i+1)%4],i===2?'#462a20':'#372118',max(.65,9*sc));
  ctx.save();shape(fp,'#ffffff00');ctx.clip();
  const foot=z([0,0,cz+36]),behind=z([-130,0,cz-270]);
  ellipseShade(foot,sc*827,sc*278,.38);
  ellipseShade(behind,sc*1003,sc*355,.17);ctx.restore();
  const pack=[];
  for(const item of [...feet,...cells,...faces]){
    const q=item.points.map(q=>z(cup(q))),a=item.paint;
    const depth=q.reduce((t,o)=>t+o[2],0)/q.length;
    const normal=a.dim===0?1-max(.0,abs(sin(yaw))*.49):a.dim===1?.89+max(.0,sin(yaw)*.16):.86;
    pack.push({q,a,depth,col:rgb(a.col.map(c=>c*normal))})
  }
  // Split parts into the same depth order as the physical paper in front.
  const steamArt=[
    {x:-386,z:86,w:291,h:574,b:1082,k:1.01},
    {x:13,z:154,w:317,h:718,b:1066,k:1.02},
    {x:384,z:87,w:281,h:573,b:1074,k:.98}
  ];
  const tx=(u,v,d=0)=>z(cup([741+u*565,1018-v*634,cz+167+9*v+d]));
  // Handle draws before the front material, so its edges slot into the bowl, not above it.
  const depth=z(cup([1016,702,cz+111]))[2];
  const byDepth=pack.sort((a,b)=>a.depth-b.depth);
  let didHandle=false,didTop=false;
  const steamDepth=z(cup([0,1260,cz+105]))[2];
  function paperStem(){
    for(let i=0;i<steamArt.length;i++){
      const o=steamArt[i];
      const q=(u,v,d=0)=>{
        const f=1-v,bend=steamWave?sin(PI*steamWave)**1.62*f**1.58:0;
        const h=bend*(39+i*3.7)*sin(steamWave*TAU*1.31+i*1.27-v*2.75);
        const drift=bend*18*cos(steamWave*TAU*.94+i*.72-f*2.5);
        return z(cup([o.x+(u-.54)*o.w+f*(i===1?20:-10)+h,o.b+f*o.h+bend*7*sin(i+steamWave*TAU),cz+o.z+f*15+drift+d]));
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
  if(cover)coverPage();else openCup();
}
function resize(){
  width=cv.clientWidth;height=cv.clientHeight;dpr=min(max(1.65,window.devicePixelRatio||1),2.5,1800/max(1,width,height));
  if(width&&height){cv.width=round(width*dpr);cv.height=round(height*dpr);render()}
}


const reset=$('reset'),coverButton=$('cover'),view=$('view');
function state(s){
  stage.dataset.state=s;stage.dataset.view=cover?'cover':key;
  stage.dataset.yaw=yaw.toFixed(4);stage.dataset.pitch=pitch.toFixed(4);
  reset.disabled=cover||abs(yaw-V[0][1])+abs(pitch-V[0][2])<.001;
}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0}
let steamWave=0,steamFrame=0;
const steamButton=$('warm');
function settleSteam(){
  cancelAnimationFrame(steamFrame);steamFrame=0;steamWave=0;
  stage.dataset.steam='still';
}
function swaySteam(){
  if(cover)return;
  if(reduce.matches){$('announce').textContent='杯上有三道纸裁热气';return}
  settleSteam();stage.dataset.steam='moving';
  let start,prior=-Infinity;
  function step(t){
    if(start===undefined)start=t;
    const a=clamp((t-start)/2450);
    if(a>=1){settleSteam();render();return}
    if(t-prior>29){steamWave=a;prior=t;render()}
    steamFrame=requestAnimationFrame(step)
  }
  steamFrame=requestAnimationFrame(step);
  $('announce').textContent='热气在杯口轻轻摆动'
}
steamButton.addEventListener('click',swaySteam);
reduce.addEventListener?.('change',()=>{if(reduce.matches&&steamFrame){settleSteam();render()}});
window.addEventListener('pagehide',settleSteam);
function move(i){
  if(cover)return;
  stop();menu=i;
  const [t,n,m,label]=V[i],u=yaw,w=pitch;
  function end(){yaw=n;pitch=m;key=t;state('still');render();$('announce').textContent=label+'视角'}
  if(reduce.matches||abs(n-u)+abs(m-w)<.005){end();return}
  let start;key=t;state('turning');
  function frame(time){
    if(start===undefined)start=time;
    const f=min(1,(time-start)/460),k=f*f*(3-2*f);
    yaw=mix(u,n,k);pitch=mix(w,m,k);
    if(f===1){raf=0;end()}else{render();raf=requestAnimationFrame(frame)}
  }
  raf=requestAnimationFrame(frame)
}
function next(){if(cover)toggleCover();else move((menu+1)%V.length)}
function toggleCover(){
  stop();settleSteam();cover=!cover;
  view.disabled=cover;steamButton.hidden=cover;coverButton.setAttribute('aria-pressed',String(cover));
  coverButton.textContent=cover?'看杯身':'看封面';
  cv.setAttribute('aria-label',cover?'咖啡杯贺卡封面；按 Enter 返回杯身':'咖啡杯纸雕；拖动或按方向键查看，按 Enter 让热气轻摆');
  $('hint').textContent=cover?'深咖纸封，白色咖啡杯剪影':'轻点杯身看热气，拖动可换视角';
  $('announce').textContent=cover?'封面':'杯身';
  state('still');render()
}
coverButton.addEventListener('click',toggleCover);
view.addEventListener('click',next);reset.addEventListener('click',()=>move(0));
cv.addEventListener('pointerdown',e=>{
  if(drag||e.pointerType==='mouse'&&e.button!==0)return;
  stop();cv.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,move:false};
  cv.focus({preventScroll:true});stage.dataset.input='pointer';e.preventDefault()
});
cv.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(hypot(x,y)>5.5)drag.move=true;
  if(!drag.move||cover)return;
  yaw=clamp(drag.yaw+x*1.17/max(1,width*.84),-.44,.78);
  pitch=clamp(drag.pitch+y*1.09/max(1,height*.79),.22,.87);
  key='custom';state('dragging');render();
});
for(const t of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(t,e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const tap=!drag.move&&t==='pointerup';drag=null;
  if(tap){if(cover)toggleCover();else swaySteam()}else state('still')
});
cv.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType){if(cover)toggleCover();else swaySteam()}});
cv.addEventListener('keydown',e=>{
  stage.dataset.input='keyboard';
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat){if(cover)toggleCover();else swaySteam()}return}
  if(cover){
    if(e.key==='Escape'||e.key==='Home'){e.preventDefault();toggleCover()}
    return;
  }
  switch(e.key){
    case 'ArrowLeft':yaw=clamp(yaw-.09,-.44,.78);break;
    case 'ArrowRight':yaw=clamp(yaw+.09,-.44,.78);break;
    case 'ArrowUp':pitch=clamp(pitch-.07,.22,.87);break;
    case 'ArrowDown':pitch=clamp(pitch+.07,.22,.87);break;
    case 'Home':e.preventDefault();move(0);return;
    default:return;
  }
  e.preventDefault();stop();key='custom';state('still');render()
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
stage.dataset.steam='still';state('still');resize();card(location.hash?{}:{from:'汉堡包'});window.CardHost.start(card);
})();
