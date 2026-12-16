// 32 · 乘风寄愿 — all illustration is original procedural paper art.
const $=id=>document.getElementById(id), all=document.querySelector('main'), scene=$('stage'), can=$('sky'), g=can.getContext('2d');
const {PI,sin,cos,max,min,abs,hypot,round}=Math, TAU=2*PI;
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const W=1080,H=756, clamp=(v,a=0,b=1)=>max(a,min(b,v)), mix=(u,v,t)=>u+(v-u)*t;
const ease=t=>t*t*(3-2*t), easeOut=t=>1-(1-t)**3;
const HORIZONTAL=.91,VERTICAL=1.085;
const Q=d=>typeof d==='string'?new Path2D(d):d;
function rand(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function canvas(w,h,f){
  const c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d');cx.lineJoin='round';cx.lineCap='round';f(cx);return c
}
function fill(cx,p,c){cx.fillStyle=c;cx.fill(Q(p))}
function stroke(cx,p,c,w=1){cx.strokeStyle=c;cx.lineWidth=w;cx.stroke(Q(p))}
function line(cx,a,b,x,y,c,w=1){cx.beginPath();cx.moveTo(a,b);cx.lineTo(x,y);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()}
function oval(cx,x,y,a,b,c,angle=0){cx.beginPath();cx.ellipse(x,y,a,b,angle,0,TAU);cx.fillStyle=c;cx.fill()}
function axis(cx,x,y,a,b,stops){
  const col=cx.createLinearGradient(x,y,a,b);stops.forEach((c,i)=>col.addColorStop(i/(stops.length-1),c));return col
}
function patch(cx,x,y,w,h,r){
  const p=new Path2D();p.roundRect(x,y,w,h,r);return p
}
function star(cx,x,y,r,c,rotation=0,n=4){
  const p=new Path2D();
  for(let j=0;j<n*2;j++){
    const a=-PI/2+rotation+PI*j/n,d=j%2?r*.29:r;
    const u=x+cos(a)*d,v=y+sin(a)*d;
    if(j)p.lineTo(u,v);else p.moveTo(u,v)
  }p.closePath();fill(cx,p,c)
}
const texture=canvas(166,166,cx=>{
  const r=rand(18213);
  for(let i=0;i<8000;i++){
    const x=r()*166,y=r()*166,a=.02+.19*r();
    cx.fillStyle=r()<.53?'rgba(94,70,47,'+a+')':'rgba(255,252,231,'+a*1.35+')';
    cx.fillRect(x,y,.45+r(),.4+r()*.68)
  }
});
function fiber(cx,x,y,w,h,a=.60){
  cx.save();cx.globalAlpha*=a;cx.fillStyle=cx.createPattern(texture,'repeat');cx.fillRect(x,y,w,h);cx.restore()
}
const seam1='M0 -182C35 -183 59 -181 83 -175 C177 -155 224 -98 224 -30 C224 51 164 93 67 134 Q51 142 38 143 L-38 143 Q-51 142 -67 134 C-164 93 -224 51 -224 -30 C-224 -98 -177 -155 -83 -175 C-59 -181 -35 -183 0 -182Z';
function gore(r){
  return [[57*r,-178],[154*r,-180],[223*r,-106],[225*r,-35],[229*r,48],[160*r,97],[52*r,139]];
}
function sewn(lo,hi){
  const l=gore(lo),r=gore(hi),s=(i,j)=>i.slice(...j).map(v=>v.join(' ')).join(' ');
  return 'M'+l[0].join(' ')+' Q0 -187 '+r[0].join(' ')+' C'+s(r,[1,4])+' C'+s(r,[4,7])+' L'+l[6].join(' ')+' C'+l[5].join(' ')+' '+l[4].join(' ')+' '+l[3].join(' ')+' C'+l[2].join(' ')+' '+l[1].join(' ')+' '+l[0].join(' ')+' Z'
}
const palette=[
  {cap:'#986341',shadow:'#795446',ivory:['#ad8555','#fff0c0','#fae0a4','#bd8c54'],gold:['#ad6b38','#ffd184','#f8c469','#ae7846'],rose:['#9e694c','#efb88b','#db9b75','#9f664c'],edge:'#fce9af',rim:'#c89b5f',strap:'#9c5b39',badge:'#fee0a0',main:true},
  {cap:'#456961',shadow:'#3a5652',ivory:['#617d71','#eae4c3','#c5d9bf','#769784'],gold:['#345954','#91b4a0','#7ca697','#42665b'],rose:['#527876','#afbfab','#79a999','#426961'],edge:'#e7e4c7',rim:'#a5a889',strap:'#5d7d72',badge:'#e9e5bb'},
  {cap:'#7d4b45',shadow:'#6a4b45',ivory:['#997260','#f3dbc7','#efc4a1','#ae7763'],gold:['#9a5a50','#ecab91','#d38975','#a06150'],rose:['#955b59','#da9388','#be746b','#855250'],edge:'#fde2bf',rim:'#db9f87',strap:'#986950',badge:'#ffe4c3'}
];
const baskets=['#7d4b32','#654f33','#885f43'];
function badge(cx,x,y,p){
  cx.save();cx.translate(x,y);
  oval(cx,1,2,32,40,'#66452872');oval(cx,0,0,31,39,p.badge);
  const path=new Path2D();path.ellipse(0,0,25,32,0,0,TAU);
  stroke(cx,path,p.strap,1.5);
  cx.setLineDash([1.6,3]);stroke(cx,path,p.cap+'9b',.66);cx.setLineDash([]);
  star(cx,0,-6,16,p.strap);
  stroke(cx,'M-17 15Q0 11 17 15M-13 20Q0 16 13 20',p.strap,1.8);cx.restore()
}
const balloons=palette.map((p,k)=>canvas(558,511,cx=>{
  cx.translate(279,219);
  cx.save();cx.translate(8,12);fill(cx,seam1,p.shadow+'52');cx.restore();
  cx.save();cx.translate(4,6);fill(cx,seam1,p.cap);stroke(cx,seam1,p.shadow,2.0);cx.restore();
  fill(cx,seam1,axis(cx,-192,-69,188,49,p.gold));
  cx.save();cx.clip(Q(seam1));
  const cut=[-1.045,-.83,-.53,-.21,.18,.49,.77,1.04],cols=[p.rose,p.ivory,p.gold,p.ivory,p.gold,p.ivory,p.rose];
  for(let j=0;j<cut.length-1;j++){
    const f=cut[j],n=cut[j+1], leaf=Q(sewn(f,n));
    const x0=f*180,x1=n*188;
    fill(cx,leaf,axis(cx,x0,-19,x1,54,cols[j]));
    stroke(cx,leaf,p.cap+'83',2.3);
    cx.save();cx.clip(leaf);
    const hilo=Q(sewn(mix(f,n,.10),mix(f,n,.33)));
    fill(cx,hilo,'#fff0c335');
    const thin=Q(sewn(mix(f,n,.82),mix(f,n,.965)));
    fill(cx,thin,p.shadow+'24');
    if(j!==0&&j!==6){
      for(const cy of [-129,27,58]){
        const mid=(f+n)/2,x=mid*(cy>0?194:144);
        star(cx,x,cy,cy>0?5:3,p.cap+'93',.2);
        oval(cx,x+8.5,cy,1.65,1.75,p.cap+'93');
        oval(cx,x-8.5,cy,1.65,1.75,p.cap+'93')
      }
    }
    cx.restore()
  }
  fill(cx,'M-221 25 Q0 82 221 25 L221 48 Q0 116 -221 48Z',axis(cx,-200,54,191,84,[p.cap,p.rim,p.strap,p.rim,p.cap]));
  stroke(cx,'M-220 26 Q0 83 220 26 M-220 44Q0 111 220 44',p.edge,1.7);
  cx.setLineDash([2,4]);stroke(cx,'M-217 36Q0 97 217 36',p.edge+'d1',1.1);cx.setLineDash([]);
  fill(cx,'M-223 -94 Q0 -147 223 -94 L223 -86 Q0 -138 -223 -86Z',p.strap+'c0');
  stroke(cx,'M-223 -94 Q0 -147 223 -94',p.edge,1.5);
  if(p.main)badge(cx,0,-38,p);
  fiber(cx,-231,-190,462,340,.68);
  cx.restore();stroke(cx,seam1,p.cap,1.9);stroke(cx,'M-224 -31C-224 -115 -146 -179 0 -182C101 -184 189 -151 217 -73',p.edge,3.25);
  // The throat and every line meet at the exact basket rim; all move as a unit.
  fill(cx,patch(cx,-49,131,98,16,5),axis(cx,-48,140,49,140,[p.cap,p.rim,p.cap]));stroke(cx,patch(cx,-48,131,96,16,4),p.cap,1.4);
  for(const [x,y,u,v] of [[-41,145,-35,200],[-16,145,-20,199],[16,144,20,199],[41,144,35,200]]){
    line(cx,x+1,y,u+1,v,p.shadow+'95',4.6);line(cx,x,y,u,v,'#d8b886',2.5);
    oval(cx,x,y,3.1,3.0,p.edge)
  }
  oval(cx,0,197,39,11,p.shadow);oval(cx,0,195,36,8,'#59493c');
  const bin=Q('M-42 196Q0 207 42 196L36 238Q34 246 19 249H-20Q-34 245 -36 238Z');
  fill(cx,bin,axis(cx,-45,207,42,241,[baskets[k],'#bf8d5a','#e2b783','#a16f47',baskets[k]]));
  cx.save();cx.clip(bin);
  for(let y=201;y<256;y+=6)stroke(cx,'M-42 '+y+'Q0 '+(y+13)+' 42 '+y,p.shadow+'82',1.5);
  for(let x=-40;x<=40;x+=6.5){line(cx,x,195,x*.91,252,p.edge+'87',1.4);line(cx,x+1,197,x*.93+1,252,p.shadow+'69',1.1)}
  fiber(cx,-43,196,86,57,.54);cx.restore();stroke(cx,bin,baskets[k],1.6);
  stroke(cx,'M-43 195Q0 207 43 195M-36 239Q0 250 36 239',p.edge,3.2);
  if(p.main){
    fill(cx,'M-16 214L16 213L18 231L-17 232Z','#eee0b2');stroke(cx,'M-16 214L16 213L18 231L-17 232Z','#936946',1.0);
    star(cx,0,223,5.8,'#9b6242')
  }
}));

const frame=patch(g,34,18,W-68,H-35,31);
const CLOUD='#fff9e9',IRIS='#b6c8bd';
const cloudA='M7 143C-4 129 7 110 29 107C20 71 48 52 75 61C79 28 123 11 155 35C177 -9 239 -4 251 43C290 28 318 50 315 80C355 72 377 95 367 118C394 113 420 129 410 157L403 175L14 178Z';
const cloudB='M3 150C28 113 41 107 79 118C72 94 108 65 136 75C148 48 179 54 196 68C212 19 267 18 282 67C309 38 342 53 350 87C382 69 408 77 425 95C457 33 525 47 527 100C565 76 596 97 605 121C628 98 668 101 686 128C705 107 739 114 748 152L746 181L9 185Z';
const cloudC='M0 162C42 122 83 124 119 145C108 111 145 90 178 106C193 69 234 72 253 91C283 20 345 32 368 75C407 38 472 47 493 95C548 44 605 62 629 113C666 87 705 100 721 127C768 105 810 128 826 160L830 208L0 208Z';
function cloud(w,h,path,colors,f){
  return canvas(w+18,h+20,cx=>{
    const p=Q(path);cx.translate(7,7);
    cx.save();cx.translate(4,9);fill(cx,p,'#3e67645a');cx.restore();
    cx.save();cx.translate(3,5);fill(cx,p,colors[2]);cx.restore();
    fill(cx,p,axis(cx,w*.4,12,w*.58,h,colors));stroke(cx,p,'#fff8e2be',1.55);
    cx.save();cx.clip(p);fiber(cx,0,0,w,h,.48);f?.(cx);cx.restore()
  })
}
const vapor=cloud(428,177,cloudA,['#fff9e9','#efeadd','#9cb6ae'],cx=>{
  stroke(cx,'M14 151Q48 115 87 131C88 108 111 90 134 96C144 63 180 60 195 78C214 49 251 56 263 87Q302 75 317 102Q337 94 365 117','#b9c4b496',2.0);
});
const creamBank=cloud(753,185,cloudB,['#fffaf0','#eee8d7','#92b3ac'],cx=>{
  stroke(cx,'M74 146Q105 126 141 139Q173 100 214 124Q246 87 283 108Q330 100 351 130Q388 104 426 132Q449 90 495 117Q531 91 556 126Q599 121 610 142Q644 127 677 146','#a7b9a6a0',1.7);
  stroke(cx,'M210 157Q284 146 342 160M472 152Q551 140 600 153','#d0c3a6',1.4)
});
const aquaBank=cloud(834,208,cloudC,['#ecede0','#c6d9cc','#739890'],cx=>{
  stroke(cx,'M29 160Q87 145 121 158Q148 119 188 139Q217 107 254 129Q301 72 352 118Q404 76 461 126Q520 94 580 132Q628 116 675 153Q726 142 793 167','#6e9e9588',2.20);
  stroke(cx,'M92 181Q158 160 235 179M630 174Q685 159 754 182','#547d806d',1.6)
});
const skyBack=canvas(W,H,cx=>{
  fill(cx,frame,axis(cx,451,18,668,744,['#9fc9bf','#c9ddd0','#e8e6cd','#b8d2c2']));
  cx.save();cx.clip(frame);
  let halo=cx.createRadialGradient(776,203,31,776,203,405);halo.addColorStop(0,'#fff0c6b1');halo.addColorStop(.50,'#f9eac872');halo.addColorStop(1,'#e1d8ac00');
  cx.fillStyle=halo;cx.fillRect(34,18,W-68,H-35);
  fiber(cx,34,18,W-68,H-35,.87);
  const sun=new Path2D();sun.arc(773,223,129,0,TAU);
  cx.save();cx.translate(4,6);fill(cx,sun,'#928f6d42');cx.restore();
  fill(cx,sun,axis(cx,746,99,806,353,['#f9e1a8','#fff4cf','#f9e3ad']));stroke(cx,sun,'#fef2d3',2.5);
  cx.save();cx.clip(sun);
  for(let i=1;i<=5;i++){
    line(cx,637,281+i*12,915,281+i*12,'#dba97373',i%2?2:1);
  }
  fiber(cx,635,89,277,277,.57);cx.restore();
  cx.setLineDash([1.3,9]);
  stroke(cx,'M623 221C623 130 684 77 774 76C859 76 925 146 925 225', '#8aa98a9c',2.2);
  cx.setLineDash([]);
  // The thin little lines are printed, not foreground particles.
  for(const [d,c] of [
    ['M49 278Q131 261 206 274T378 272 M54 291Q163 280 236 287', '#fff5d9a1'],
    ['M68 451C183 426 320 435 369 444 M75 461Q165 448 209 448', '#5e938576'],
    ['M871 388Q948 371 1020 388 M927 398L1024 397', '#fff7ddd2'],
    ['M57 561Q162 520 241 542 M57 577Q118 560 169 565', '#698b827e']
  ])stroke(cx,d,c,1.9)
  cx.restore()
});
let fit=1, ox=0,oy=0,w=0,h=0,dpr=1;
function lead(t){return {x:528+sin(PI*t)*25-9*t,y:458-235*t,s:.93,rot:-.028+sin(PI*t)*.063}}
function drawBalloon(i,x,y,s,a){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s*HORIZONTAL,s*VERTICAL);g.drawImage(balloons[i],-279,-219);g.restore()
}
function paste(img,x,y,scale=1){
  g.drawImage(img,x,y,img.width*scale,img.height*scale)
}
function printedSky(p,complete){
  g.textAlign='left';g.fillStyle='#2d5d5a';g.font='bold 21px Georgia,serif';
  g.fillText('B A L L O O N    P O S T',70,85);
  g.font='17px Georgia,serif';g.fillStyle='#496b61';g.fillText('A  W I S H  F O R  Y O U',71,110);
  stroke(g,'M71 124H185', '#7f9a88',1.9);
  star(g,123,175,10,'#c99b65');star(g,106,186,5.5,'#56817a');
  stroke(g,'M96 231Q141 213 188 228M102 239Q131 230 157 233','#fff4d3d1',2.4);
  g.setLineDash([3,8]);stroke(g,'M935 193L935 569','#497469a0',2.1);g.setLineDash([]);
  for(let i=0;i<=8;i++){
    const y=196+45*i;line(g,935,y,i%2===0?948:943,y,'#3d6d5d',1.75)
  }
  g.fillStyle='#356359';g.font='16px Georgia,serif';g.fillText('↑',929,174);
  oval(g,935,556-360*p,8.3,8.3,'#fbecd2');oval(g,935,556-360*p,4.9,4.9,'#6f7856');
  if(complete){
    g.save();g.translate(915,113);g.rotate(.12);
    stroke(g,'M-100 -6H99M-99 40H99','#a4774c9f',1.15);
    g.textAlign='center';g.font='bold 18px Georgia,serif';g.fillStyle='#885e3f';g.fillText('W I S H   A L O F T',0,20);
    g.restore()
  }
}
function trail(p){
  const alpha=1-clamp(p*1.40);
  if(alpha<=0)return;
  g.save();g.globalAlpha=alpha;
  g.setLineDash([4,9]);stroke(g,'M681 475C728 429 739 360 701 294','#345d57',2.2);g.setLineDash([]);
  stroke(g,'M695 312L701 294L718 302','#345d57',2.9);g.restore()
}
function art(p,complete,state){
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  fit=min((w-1)/W,(h-1)/H);
  ox=(w-W*fit)/2;oy=(h-H*fit)/2;
  g.translate(ox,oy);g.scale(fit,fit);
  g.lineJoin='round';g.lineCap='round';g.imageSmoothingQuality='high';
  const edge=patch(g,34,18,W-68,H-35,31);g.save();
  g.translate(5,8);fill(g,edge,'#688b7b62');g.restore();g.drawImage(skyBack,0,0);
  g.save();g.clip(edge);
  const cut=ease(p);
  const footer=Q('M31 552C218 552 328 570 540 570C722 570 841 542 1050 549V767H31Z');
  fill(g,footer,axis(g,446,552,576,758,['#73a79a','#95bdad','#aacbbc']));
  stroke(g,'M31 553C218 553 328 571 540 571C722 571 841 543 1050 550','#d5e2c8',2);
  g.save();g.clip(footer);fiber(g,34,540,W-68,216,.42);
  for(let i=0;i<7;i++){
    const y=574+i*24, x=11*i;
    stroke(g,'M27 '+y+'C'+(221-x)+' '+(y-15)+' '+(388-x)+' '+(y+41)+' 592 '+(y+38)+'S879 '+(y-22)+' 1053 '+(y+4),i%2?'#61938671':'#ccdfc49b',1.65);
    stroke(g,'M61 '+(y+10)+'C187 '+(y-5)+' 365 '+(y+28)+' 468 '+(y+36),'#59877c60',.85)
  }
  g.restore();
  // Atmospheric parallax: the near cloud banks travel farther than the small rear cutouts.
  paste(vapor,30,255+cut*42,.74);
  paste(vapor,787,248+cut*29,.65);
  paste(creamBank,-118,438+cut*85,.70);
  paste(vapor,671,428+cut*74,.85);
  printedSky(p,complete);
  trail(p);
  drawBalloon(1,236+cut*9,403-cut*59,.377,-.125+cut*.062);
  drawBalloon(2,826-cut*8,415-cut*39,.348,.103-cut*.054);
  paste(aquaBank,-155,539+cut*77,.99);
  paste(creamBank,577,526+cut*73,.78);
  const leadPos=lead(p);
  // Height-dependent diffuse contact under the waiting gondola.
  const floorY=697+12*cut;
  g.save();g.globalAlpha*=1-cut*.78;
  for(let i=12;i>=1;i--){
    oval(g,531+i*.7,floorY,30+6*i,3+1.5*i,'#405c48'+(i<3?'1c':'0b'),-.045)
  }g.restore();
  drawBalloon(0,leadPos.x,leadPos.y,leadPos.s,leadPos.rot);
  if(state==='ready'){
    stroke(g,'M612 670Q634 659 648 635M635 639L648 635L647 648','#30564db0',2.9);
  }
  paste(creamBank,-200,634+cut*87,1.035);
  paste(vapor,763,622+cut*69,1.01);
  g.restore();
  stroke(g,edge,'#527c7094',1.9);stroke(g,patch(g,42,25,W-84,H-49,26),'#fffbdf9e',1.6)
}

let p=0,phase='ready',gesture=null,tween=null,raf=0,dirty=true;
const ASCENT=1480,RESET=640,THRESHOLD=.21,DISTANCE=256;
function clampText(value){
  return typeof value==='string'?value:'';
}
function apply(data={}){
  const n=clampText(data.name),b=clampText(data.blessing),s=clampText(data.from);
  $('to').textContent=(n||'给今天的你')+'，生日快乐';
  $('note').textContent=b||'愿接下来的每一程，都有风把好事送到你身边。';
  $('signature').textContent=s?'— '+s:'';
}
function UI(next){
  phase=next;scene.dataset.state=next;
  all.dataset.delivered=next==='arrived'?'true':'false';
  const button=$('launch');
  const busy=next==='ascending'||next==='returning'||next==='dragging';
  button.setAttribute('aria-disabled',String(busy));
  button.querySelector('.glyph').textContent=next==='arrived'?'↻':'↑';
  $('cta').textContent=next==='arrived'?'再飞一次':next==='ascending'?'正在乘风…':next==='returning'?'慢慢落回…':'放飞愿望';
  $('guide').textContent=next==='arrived'?'飞到云朵上啦，愿望交给好风。':next==='dragging'?'向上轻拉一点，松手就能乘风起飞。':next==='ascending'?'你的愿望正飞向云端。':'向上拖动金色气球，也可以直接点按钮。';
  $('postmark').textContent=next==='arrived'?'生日明信片 · 飞抵云端':'生日明信片';
}
function queue(){if(!raf)raf=requestAnimationFrame(tick)}
function redraw(){dirty=true;queue()}
function finish(to){
  p=to;tween=null;UI(to?'arrived':'ready');$('announce').textContent=to?'气球飞抵云端。生日祝福始终在下方。':'气球已回到起点。';
  dirty=true
}
function move(to){
  gesture=null;
  if(quiet.matches||abs(to-p)<.0005){finish(to);redraw();return}
  UI(to?'ascending':'returning');
  const d=to?ASCENT*(.55+(1-p)*.45):RESET*(.60+p*.4);
  tween={from:p,to,start:performance.now(),time:d};
  redraw()
}
function tick(now){
  raf=0;
  if(tween){
    const t=clamp((now-tween.start)/tween.time);
    if(t>=1||quiet.matches)finish(tween.to);
    else{p=mix(tween.from,tween.to,tween.to?easeOut(t):ease(t));dirty=true}
  }
  if(dirty&&w&&h){
    art(p,phase==='arrived',phase);dirty=false;scene.dataset.flight=String(round(p*100));
  }
  if(tween)queue()
}
function resized(){
  w=can.clientWidth;h=can.clientHeight;
  if(!w||!h)return;
  dpr=min(2.5,max(1.7,devicePixelRatio||1),1950/max(w,h));
  const a=round(w*dpr),b=round(h*dpr);
  if(a!==can.width||b!==can.height){can.width=a;can.height=b}
  redraw()
}
function coordinate(e){
  const b=can.getBoundingClientRect();
  return {x:(e.clientX-b.left-ox)/fit,y:(e.clientY-b.top-oy)/fit};
}
function touchesFlag(e){
  const b=coordinate(e),a=lead(p);
  const x=(b.x-a.x)/(a.s*HORIZONTAL),y=(b.y-a.y)/(a.s*VERTICAL);
  return (x/235)**2+((y+14)/177)**2<=1.12 || (abs(x)<73&&y>=105&&y<=267)
}
can.addEventListener('pointerdown',e=>{
  if(phase!=='ready'||gesture||e.pointerType==='mouse'&&e.button!==0||!touchesFlag(e))return;
  const xy=coordinate(e);
  gesture={id:e.pointerId,begin:xy.y};UI('dragging');
  can.setPointerCapture(e.pointerId);redraw()
});
can.addEventListener('pointermove',e=>{
  if(gesture?.id!==e.pointerId)return;
  p=clamp((gesture.begin-coordinate(e).y)/DISTANCE,0,.985);
  redraw()
});
can.addEventListener('pointerup',e=>{
  if(gesture?.id!==e.pointerId)return;
  const lift=Math.max(p,(gesture.begin-coordinate(e).y)/DISTANCE);
  move(lift>=THRESHOLD?1:0)
});
function cancel(e){if(gesture?.id===e.pointerId)move(0)}
can.addEventListener('pointercancel',cancel);can.addEventListener('lostpointercapture',cancel);
$('launch').onclick=()=>{
  if(phase==='ready')move(1);else if(phase==='arrived')move(0)
};
quiet.addEventListener?.('change',()=>{if(tween&&quiet.matches){finish(tween.to);redraw()}});
new ResizeObserver(resized).observe(can);
apply(location.hash?{}:{from:'汉堡包'});
UI('ready');resized();window.CardHost.start(apply);
