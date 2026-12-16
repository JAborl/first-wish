// 34 · 潮汐拾贝. Everything in the shoreline illustration is drawn procedurally.
const $=id=>document.getElementById(id), main=document.querySelector('main'), stage=$('stage'), can=$('surf'), g=can.getContext('2d');
const {PI,sin,cos,abs,min,max,round}=Math, TAU=PI*2;
const W=1080,H=760, clamp=(v,a=0,b=1)=>max(a,min(b,v)), mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t), quiet=matchMedia('(prefers-reduced-motion: reduce)');
const Q=p=>typeof p==='string'?new Path2D(p):p;
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function surface(w,h,draw){
  const el=document.createElement('canvas');el.width=w;el.height=h;const cx=el.getContext('2d');
  cx.lineCap='round';cx.lineJoin='round';draw(cx);return el
}
function fill(cx,p,c){cx.fillStyle=c;cx.fill(Q(p))}
function stroke(cx,p,c,w=1){cx.lineWidth=w;cx.strokeStyle=c;cx.stroke(Q(p))}
function line(cx,x,y,u,v,c,w=1){cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.strokeStyle=c;cx.lineWidth=w;cx.stroke()}
function oval(cx,x,y,r,s,c,rot=0){cx.beginPath();cx.ellipse(x,y,r,s,rot,0,TAU);cx.fillStyle=c;cx.fill()}
function color(cx,x,y,a,b,stops){
  const r=cx.createLinearGradient(x,y,a,b);stops.forEach((c,i)=>r.addColorStop(i/(stops.length-1),c));return r
}
function pathRect(x,y,w,h,r){
  const p=new Path2D();p.roundRect(x,y,w,h,r);return p
}
function pol(cx,coords,c,s=null,w=1){
  const p=new Path2D();coords.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();
  if(c)fill(cx,p,c);if(s)stroke(cx,p,s,w);
}
function star(cx,x,y,r,c,rotation=0,spokes=4){
  const a=Array.from({length:spokes*2},(_,j)=>{const a=j*PI/spokes+rotation-PI/2,l=j%2?r*.28:r;return [x+l*cos(a),y+l*sin(a)]});
  pol(cx,a,c)
}
const fibers=surface(181,181,cx=>{
  const r=rng(8219);
  for(let i=0;i<11300;i++){
    const x=r()*181,y=r()*181,k=.025+r()*.17,v=r()>.44;
    cx.fillStyle=v?'rgba(65,68,52,'+k+')':'rgba(255,253,222,'+(k*1.6)+')';
    cx.fillRect(x,y,.35+r()*1.45,.42+r()*.95)
  }
});
function grain(cx,x,y,w,h,alpha=.65){
  cx.save();cx.globalAlpha*=alpha;cx.fillStyle=cx.createPattern(fibers,'repeat');cx.fillRect(x,y,w,h);cx.restore()
}
const edge=pathRect(33,15,W-66,H-32,30);
const sand=surface(W,H,cx=>{
  fill(cx,edge,color(cx,202,152,867,740,['#e4cb9b','#f3e2bc','#faedce','#ebd3a7','#e9d1a5']));
  cx.save();cx.clip(edge);grain(cx,20,12,W-40,H-24,.90);
  const r=rng(119233);for(let i=0;i<2550;i++){
    const x=r()*W,y=r()*H,a=r()*1.38+.15;
    const tint=['#c5a27271','#ab845661','#f9efdbd6','#fff6de9c','#9f92777b'][(r()*5)|0];
    oval(cx,x,y,a,a*(.35+r()*.45),tint,(r()-.5)*3)
  }
  const cur=['M52 574C187 563 327 588 409 649S659 749 810 723S952 620 1040 650',
  'M58 593C209 591 337 612 446 673S676 755 837 726',
  'M189 571C266 560 335 581 369 603','M569 650Q687 616 799 661','M833 633Q956 565 1047 598',
  'M157 698Q225 659 301 687','M121 713Q205 673 276 707'];
  cur.forEach((c,i)=>stroke(cx,c,i%2?'#c6a16c9c':'#fff2cfb5',i<2?2.2:1.15));
  for(let i=0;i<170;i++){
    const x=r()*W,y=r()*H,ss=.12+r()*.6,k=.16+r()*1.4;
    cx.save();cx.translate(x,y);cx.rotate(r()-.5);cx.scale(ss,ss);
    stroke(cx,'M-7 1Q0 -4 7 0',i%2?'#ad8d6178':'#fff4d4aa',k);cx.restore()
  }
  cx.restore();
});
function rp(a,r){return [sin(a)*r*1.22,63-cos(a)*r]}
const emit=([x,y])=>round(x*100)/100+' '+round(y*100)/100;
const angles=Array.from({length:13},(_,i)=>mix(-1.40,1.40,i/12));
let scallop='M-27 61 Q-61 50 '+emit(rp(angles[0],146));
for(let j=1;j<angles.length;j++){
  const a=angles[j-1],b=angles[j],m=(a+b)/2;
  const shin=153+cos(m*2)*10;
  scallop+=' Q'+emit(rp(m,shin+18))+' '+emit(rp(b,146));
}
scallop+=' Q66 51 28 62 Q1 82 -27 61Z';
const plate=Q(scallop);
const shell=surface(424,325,cx=>{
  cx.translate(212,189);
  const sw=cx.createRadialGradient(4,30,17,6,37,160);
  for(const [t,c] of [[0,'#ac8c80'],[.41,'#eee4d0'],[.77,'#fff2e2'],[1,'#d9b29a']])sw.addColorStop(t,c);
  oval(cx,13,42,166,55,'#6a4c2524',-.07);oval(cx,4,45,137,50,'#775e391e',-.07);
  cx.save();cx.translate(3,6);fill(cx,plate,'#ad8971');stroke(cx,plate,'#7f6857',1.3);cx.restore();
  cx.save();cx.translate(1,3);fill(cx,plate,'#e2c1a5');cx.restore();
  fill(cx,plate,sw);stroke(cx,plate,'#fff4dc',2.7);
  cx.save();cx.clip(plate);
  for(let i=0;i<angles.length-1;i++){
    const a=angles[i],b=angles[i+1],m=(a+b)/2;
    const left=rp(a,146),top=rp(m,168+cos(m*2)*5),right=rp(b,146);
    const r1=rp(a,73),r2=rp(b,73),mid=rp(m,177);
    const rib='M-8 62 Q'+emit(r1)+' '+emit(left)+' Q'+emit(top)+' '+emit(right)+' Q'+emit(r2)+' 9 62Z';
    fill(cx,rib,color(cx,left[0],left[1],right[0]+4,right[1]+9,[
      i%3===1?'#bba49a':'#bc9581',i%3===1?'#e7d9cc':'#e7c8b3','#fff8e1',i%3===1?'#d6caab':'#e7c3a3','#bf9c88']));
    stroke(cx,'M1 62Q'+emit(rp(m,75))+' '+emit(mid),'#fff8dfbd',1.6);
    stroke(cx,'M-7 61 Q'+emit(r1)+' '+emit(left),'#a48272c0',1.35);
  }
  for(const radius of [55,74,98,118,134]){
    const a=rp(-1.48,radius),b=rp(1.48,radius),m=rp(0,radius*1.63);
    const t='M'+emit(a)+'Q'+emit(m)+' '+emit(b);
    stroke(cx,t,'#a17f767f',1.55);cx.save();cx.translate(.7,2);stroke(cx,t,'#fff1db94',1.05);cx.restore()
  }
  grain(cx,-208,-127,416,253,.67);cx.restore();
  stroke(cx,plate,'#fcf0d6',1.65);
  // Pearlescent button: reflected shore blue below and a warm pinlight above.
  oval(cx,7,18,39,13,'#614a3370',.03);oval(cx,5,15,31,10,'#50362657');
  const orb=cx.createRadialGradient(-9,-20,3,8,-2,39);
  [[0,'#fffef3'],[.23,'#fff9e8'],[.48,'#edd8d2'],[.66,'#ddbec3'],[.79,'#c9b0b8'],[.92,'#b5c5ba'],[1,'#8e9093']].forEach(([a,c])=>orb.addColorStop(a,c));
  oval(cx,4,-2,33,32,orb);oval(cx,-7,-17,8.5,5,'#fffdf3bf',-.4);
  oval(cx,16,18,8,3,'#fffbed74',-.21);star(cx,-12,-22,9,'#fffdedcd',.02);
  fill(cx,'M-34 54Q0 46 34 55L23 68Q0 79 -22 68Z',color(cx,0,53,0,76,['#c6a58c','#f6e4c5','#b59982']));
  stroke(cx,'M-31 56 Q0 51 31 56M-20 64Q0 68 20 64','#fff0d2',1.7)
});
const smallFan=surface(208,169,cx=>{
  cx.translate(105,85);
  const p='M-78 26C-99 12 -91 -20 -70 -21C-66 -47 -34 -51 -23 -40C-11 -68 30 -59 39 -39C65 -53 88 -30 80 -12C110 5 94 36 73 39Q25 54 6 67Q-28 53 -78 26Z';
  cx.save();cx.translate(3,6);fill(cx,p,'#8e785e81');cx.restore();
  fill(cx,p,color(cx,-61,-25,37,48,['#fef0cb','#fcefdf','#d9bba2','#a0816f']));
  const ribs=[[-83,-8],[-63,-27],[-37,-41],[-10,-50],[20,-53],[45,-45],[69,-29],[82,-9],[89,11],[75,31]];
  for(const [u,v] of ribs){
    stroke(cx,'M-1 60Q'+(u*.42)+' '+(v*.31+26)+' '+u+' '+v,'#a88973de',1.35);
    stroke(cx,'M1 59Q'+(u*.42+1.5)+' '+(v*.31+27)+' '+(u+1.5)+' '+v,'#fff5dccc',1.35)
  }
  cx.save();cx.clip(Q(p));grain(cx,-100,-63,201,135,.62);cx.restore();stroke(cx,p,'#fce9cd',1.75)
});
const starFish=surface(163,165,cx=>{
  cx.translate(83,80);const p=new Path2D(),r=rng(7338);
  for(let j=0;j<5;j++){
    const a=j*TAU/5-.45,u=cos(a),v=sin(a),theta=a+TAU/5;
    if(j===0)p.moveTo(cos(a-.64)*26,sin(a-.64)*26);
    p.quadraticCurveTo(cos(a-.20)*39,sin(a-.20)*38,u*(64+r()*8),v*(64+r()*8));
    p.quadraticCurveTo(cos(a+.16)*44,sin(a+.16)*44,cos((a+theta)/2)*25,sin((a+theta)/2)*25);
  }
  p.closePath();cx.save();cx.translate(4,6);fill(cx,p,'#80523786');cx.restore();
  fill(cx,p,color(cx,-56,-57,46,57,['#e0aa8f','#f7d1b4','#d7a187','#b17b68']));
  cx.save();cx.clip(p);grain(cx,-71,-71,142,142,.60);
  for(let j=0;j<5;j++){
    const a=j*TAU/5-.45;
    for(let r=0;r<7;r++){
      const d=7+r*7.2,x=cos(a)*d,y=sin(a)*d;
      oval(cx,x+1,y+1.7,3-r*.31,2.5-r*.24,'#986553b0');
      oval(cx,x,y,3-r*.31,2.5-r*.24,'#f8d6ae')
    }
  }
  cx.restore();stroke(cx,p,'#f9d4b1',1.6)
});
const glass=['mint','marine','amber'].map((n,i)=>surface(114,82,cx=>{
  const p=Q('M18 36Q30 6 53 8Q73 7 91 16Q111 29 103 57Q90 74 51 72Q27 78 14 56Q9 46 18 36Z');
  const stops=[['#94b5a0','#dce3b8','#92b39c','#618e83'],['#5c8c9e','#b7d6d1','#77acb6','#47818b'],['#c1976b','#f5d9a5','#dfb884','#a58468']][i];
  cx.save();cx.translate(3,4);fill(cx,p,'#826b576b');cx.restore();
  fill(cx,p,color(cx,23,14,91,62,stops));stroke(cx,p,'#fff3ca9a',1.8);
  cx.save();cx.clip(p);grain(cx,13,6,93,68,.62);
  stroke(cx,'M19 42Q33 13 69 18','#fbf2cea0',2.8);
  stroke(cx,'M65 65Q90 63 99 49','#426f67a1',1.45);
  cx.restore()
}));

const paperSlip=surface(325,184,cx=>{
  const shape='M8 16L56 11L117 10L170 7L233 10L307 9L314 76L319 153L267 165L187 163L132 173L62 171L5 172L9 125Z';
  cx.save();cx.translate(4,7);fill(cx,shape,'#7662417c');cx.restore();
  cx.save();cx.translate(1,4);fill(cx,shape,'#b2976e');cx.restore();
  fill(cx,shape,color(cx,83,14,267,158,['#f4e5b9','#fff3cf','#e7cfa0','#f9e8bf']));
  cx.save();cx.clip(Q(shape));grain(cx,0,0,325,185,.86);cx.restore();
  stroke(cx,shape,'#b09370',1.8);
  stroke(cx,'M25 28L292 23L302 148L22 158Z','#9d8460',1.2);
  cx.setLineDash([2,4]);stroke(cx,'M30 33L286 28L297 143L28 153Z','#ab916b',1);cx.setLineDash([]);
  line(cx,42,112,270,107,'#9b88667c');
  cx.textAlign='center';cx.fillStyle='#52675e';cx.font='bold 15px Georgia,serif';
  cx.fillText('A   L I T T L E   L U C K',159,56);
  cx.font='13px Georgia,serif';cx.fillStyle='#7b6648';cx.fillText('F O U N D   A T   L O W   T I D E',159,134);
  for(const a of [[45,45],[272,128],[271,46],[44,135]])star(cx,...a,5,'#9d835b');
});
let data={};
function nickname(){
  return typeof data.name==='string'&&data.name.trim()?Array.from(data.name.trim()).slice(0,12).join(''):'今天的你'
}
function ticket(x,y,scale,ang){
  g.save();g.translate(x,y);g.rotate(ang);g.scale(scale,scale);g.translate(-162,-92);
  g.drawImage(paperSlip,0,0);
  const name=nickname();
  g.textAlign='center';g.fillStyle='#365351';g.font='bold '+(Array.from(name).length>8?19:24)+'px "Songti SC","SimSun","Microsoft YaHei",serif';
  g.fillText('给'+name,159,92,245);
  g.restore()
}
function sprite(im,x,y,s,a=0){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.drawImage(im,-im.width/2,-im.height/2);g.restore()
}
function treasures(){
  sprite(glass[1],817,371,.62,.29);
  sprite(glass[0],767,414,.79,-.27);
  sprite(glass[2],872,408,.44,.65);
  sprite(glass[2],440,457,.48,.40);
  sprite(smallFan,356,390,.44,.57);
  ticket(320,517,.92,-.17);
  sprite(shell,649,495,1.10,-.18);
  sprite(starFish,842,564,.84,-.16);
  sprite(smallFan,502,647,.57,.38);
  sprite(glass[0],617,671,.42,-.27);
  sprite(glass[1],584,647,.32,.15);
  sprite(smallFan,829,659,.72,-.30);
  const r=rng(610);
  for(let i=0;i<27;i++){
    const a=(r()-.5)*145,b=(r()-.5)*55;
    const x=922+a,y=674+b;
    oval(g,x+1,y+2,2.2+r()*3,1.35+r()*1.16,'#a58a63af',-.31);
    oval(g,x,y,2+r()*3,1.25+r()*1.16,'#f3ddae',-.31)
  }
}
function boundary(x,p){
  const shift=568-369*p;
  const f=x/W;
  return shift+135*f+33*sin(f*TAU*1.14-.22+p*.45)+16*sin(f*TAU*2.4+.67+p*.3)+8*cos(f*TAU*4.3+.7);
}
function wave(p,delta=0,amp=0){
  const edge=new Path2D(),face=new Path2D();
  const start=-30,last=W+32;
  face.moveTo(start,-12);face.lineTo(last,-12);
  for(let x=start;x<=last;x+=7){
    const y=boundary(x,p)+delta+amp*sin(x*.047);
    if(x===start)edge.moveTo(x,y);else edge.lineTo(x,y)
  }
  for(let x=last;x>=start;x-=7)face.lineTo(x,boundary(x,p)+delta+amp*sin(x*.047));
  face.closePath();return [face,edge]
}
function stripe(p,a,b,c){
  const f=new Path2D(wave(p,a,1.2)[0]);f.addPath(wave(p,b,1.2)[0]);g.fillStyle=c;g.fill(f,'evenodd');
}
function water(p){
  // Shadows only occupy the narrow raised paper edges, keeping the shallow water translucent.
  stripe(p,57,44,'#b8935b25');
  stripe(p,45,27,'#bd9b6b31');
  stripe(p,28,5,'#b395653f');
  const [front,l]=wave(p,0,0);
  stripe(p,5,0,'#557c696e');stroke(g,wave(p,5,1.1)[1],'#637659a3',2.8);
  g.save();g.clip(front);
  fill(g,front,color(g,409,24,651,129+boundary(600,p)*.82,['#185967ed','#2b7781ed','#5ba6a0eb','#8dc7afdb','#d9e3bed4']));
  grain(g,24,16,W-48,H-32,.73);
  const sheen=g.createRadialGradient(790,103,8,777,155,512);
  sheen.addColorStop(0,'#f1efcb73');sheen.addColorStop(.65,'#e3e1bb10');sheen.addColorStop(1,'#f5e7d300');
  g.fillStyle=sheen;g.fillRect(17,12,W-34,H-24);
  const prints=[
    ['M46 138C137 102 250 127 324 125S464 79 564 106S711 135 833 103S963 82 1046 95','#ecf2d956'],
    ['M48 156C182 115 236 150 328 147S493 112 587 126S727 158 820 128S969 100 1040 120','#edf1d94c'],
    ['M67 183Q209 151 269 170T435 166T612 151T768 162T986 151','#d4ecd384'],
    ['M54 229C133 193 284 222 366 221S528 180 641 212S782 244 907 192S985 185 1047 190','#d8f0d982'],
    ['M60 253C162 215 270 250 377 246S537 217 592 231S782 261 901 220S978 208 1043 219','#e3edd574'],
    ['M46 286Q167 249 244 274T387 277T570 247T737 267T925 245T1051 253','#bfdaca83'],
    ['M34 359Q170 332 255 348T419 352T593 328T756 346T917 331T1051 321','#f8eed290'],
    ['M40 404Q115 367 253 395T453 385T628 367T787 399T924 366T1040 372','#d9edcef1']
  ];
  for(const [path,c] of prints)stroke(g,path,c,1.9);
  for(const o of [-101,-82,-60,-37]){
    const [_,path]=wave(p,o,4.4);stroke(g,path,o%2?'#d4edd592':'#e1efcf87',o===-37?2.3:1.35)
  }
  const [surfTop,lit]=wave(p,-15,3.2);
  stroke(g,lit,'#e6f1d4e1',1.55);stroke(g,wave(p,-24,4.4)[1],'#356f7683',3.7);
  stroke(g,l,'#ecf2d7',5.7);
  g.restore();
  stroke(g,wave(p,4,1.1)[1],'#f7efd3',3.9);
  stroke(g,wave(p,9,1.8)[1],'#f6e5bb',1.85);
  stroke(g,wave(p,18,.7)[1],'#dac797af',1.45);
  const r=rng(1489);
  for(let i=0;i<160;i++){
    const x=35+r()*(W-70),y=boundary(x,p)+(r()-.55)*37,z=.65+r()*2.55;
    oval(g,x,y,z,z*(.39+r()*.38),i%3?'#f8f3d9b2':'#c9dfbfa8',-.14)
  }
}
function chart(p){
  g.textAlign='left';g.fillStyle='#fff4db';g.font='bold 20px Georgia,serif';
  g.fillText('T I D E   L E T T E R',72,72);
  g.font='16px Georgia,serif';g.fillStyle='#ecf0d5';
  g.fillText('S H O R E   3 4',72,98);
  line(g,72,111,233,111,'#d3e9c982',1.5);
  const cx=970,cy=88;
  oval(g,cx,cy,35,35,'#3c77797b');
  const r=new Path2D();r.arc(cx,cy,33,0,TAU);stroke(g,r,'#e3f0d4bf',1.2);
  star(g,cx,cy,25,'#e7eed5',.46);star(g,cx,cy,14,'#99c4ad',.46);
  if(p<.69){
    const x=858,y=boundary(x,p)-34,k=1-clamp(p*1.45);
    g.save();g.globalAlpha=k;g.setLineDash([2,6]);stroke(g,'M'+x+' '+y+'Q'+(x-36)+' '+(y-33)+' '+(x-69)+' '+(y-52),'#164b56',2.3);
    g.setLineDash([]);stroke(g,'M'+(x-54)+' '+(y-51)+'L'+(x-69)+' '+(y-52)+'L'+(x-68)+' '+(y-36),'#164b56',2.4);g.restore()
  }
  g.textAlign='left';g.font='14px Georgia,serif';
  g.fillStyle='#927855';
  g.fillText('N O T E S   A T   T H E   S H O R E',67,724);
}
let w=0,h=0,dpr=1,fit=1,ox=0,oy=0;
function art(p){
  if(!w||!h)return;
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  fit=min((w-1)/W,(h-1)/H);ox=(w-W*fit)/2;oy=(h-H*fit)/2;
  g.translate(ox,oy);g.scale(fit,fit);g.lineJoin='round';g.lineCap='round';g.imageSmoothingQuality='high';
  g.save();g.translate(5,7.4);fill(g,edge,'#53746d4d');g.restore();
  g.save();g.clip(edge);
  g.drawImage(sand,0,0);treasures();water(p);
  const gleam=clamp((boundary(650,p)-529)/83)*.76;
  if(gleam>.02){
    g.save();g.globalAlpha=gleam;
    oval(g,650,522,20,7,'#eaf1ce57',-.20);
    star(g,647,522,11,'#fff7d7');star(g,669,516,4.6,'#f5efc8',.12);
    g.restore()
  }
  chart(p);
  g.restore();stroke(g,edge,'#789b87b0',1.8);stroke(g,pathRect(40,22,W-80,H-46,25),'#fcf5dab3',1.55)
}

let p=0,phase='high',drag=null,tween=null,raf=0,dirty=true;
const LIMIT=100;
function still(){return p<=.005?'high':p>=.995?'low':'partial'}
function say(s){$('announce').textContent=s}
function mode(s){
  phase=s;stage.dataset.state=s;
  const found=s==='low',busy=s==='dragging'||s==='lowering'||s==='rising';
  main.dataset.found=String(found);
  $('tide').setAttribute('aria-disabled',String(busy));
  $('tide').querySelector('.glyph').textContent=found?'↘':'↖';
  $('cta').textContent=found?'让潮水回来':s==='lowering'?'潮水退去了…':s==='rising'?'潮水回来啦…':'退潮寻宝';
  $('postmark').textContent=found?'岸边留言 · 拾获一份好运':'岸边留言';
  $('guide').textContent=found?'贝壳、海玻璃和一份好运，都在岸边。'
    :s==='dragging'?'松手后，潮水就停在你选的位置。'
    :s==='partial'?'你可以继续拨动，也可以直接点「退潮寻宝」。'
    :s==='lowering'?'潮水退去，海滩慢慢露出来。'
    :s==='rising'?'潮水正回到岸边。'
    :'把潮水往上或往左拨，看看沙滩留下了什么。';
}
function normalized(){
  p=clamp(p);
  if(p>=.995)p=1;else if(p<=.005)p=0
}
function draw(){dirty=true;if(!raf)raf=requestAnimationFrame(tick)}
function settled(to,announce=true){
  p=to;normalized();tween=null;mode(still());
  if(announce)say(p===1?'潮水完全退去。沙滩露出了珍珠贝、海玻璃和一份好运。':p===0?'潮水已回到岸边。':'潮水已停在这个位置。');
  dirty=true
}
function animate(to){
  if(quiet.matches||abs(p-to)<.006){settled(to);draw();return}
  mode(to>p?'lowering':'rising');
  tween={from:p,to,start:performance.now(),ms:520+600*abs(to-p)};
  draw()
}
function tick(now){
  raf=0;
  if(tween){
    const t=clamp((now-tween.start)/tween.ms);
    if(t===1||quiet.matches)settled(tween.to);
    else{p=mix(tween.from,tween.to,ease(t));dirty=true}
  }
  if(dirty&&w&&h){
    art(p);dirty=false;
    const value=round(p*LIMIT);stage.dataset.tide=value;
    can.setAttribute('aria-valuenow',String(value));
    can.setAttribute('aria-valuetext',value===0?'涨潮':value===LIMIT?'完全退潮':'退潮 '+value+'%');
  }
  if(tween)draw()
}
function resized(){
  w=can.clientWidth;h=can.clientHeight;
  if(!w||!h)return;
  dpr=min(2.5,max(1.7,devicePixelRatio||1),1960/max(w,h));
  const a=round(w*dpr),b=round(h*dpr);
  if(can.width!==a||can.height!==b){can.width=a;can.height=b}
  draw()
}
function inside(e){
  const r=can.getBoundingClientRect(),a=(e.clientX-r.left-ox)/fit,b=(e.clientY-r.top-oy)/fit;
  return a>=27&&a<=W-26&&b>=12&&b<=H-14
}
function requested(e){
  return clamp(drag.base+((drag.x-e.clientX)*.86+(drag.y-e.clientY)*1.16)/(fit*440))
}
can.addEventListener('pointerdown',e=>{
  if(drag||tween||e.pointerType==='mouse'&&e.button!==0||!inside(e))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,base:p};
  can.setPointerCapture(e.pointerId);mode('dragging');draw()
});
can.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  p=requested(e);draw()
});
can.addEventListener('pointerup',e=>{
  if(drag?.id!==e.pointerId)return;
  const t=requested(e),same=abs(t-drag.base)<.007;drag=null;settled(t,!same);draw()
});
function cancel(e){
  if(drag?.id!==e.pointerId)return;
  const t=drag.base;drag=null;settled(t,false);draw()
}
can.addEventListener('pointercancel',cancel);can.addEventListener('lostpointercapture',cancel);
can.addEventListener('keydown',e=>{
  if(drag||tween)return;
  const t=({ArrowLeft:p-.10,ArrowDown:p-.10,ArrowRight:p+.10,ArrowUp:p+.10,Home:0,End:1})[e.key];
  if(t==null)return;
  e.preventDefault();settled(t,e.key==='End'||e.key==='Home');draw()
});
$('tide').onclick=()=>{if(!tween&&!drag)animate(p>=.995?0:1)};
quiet.addEventListener?.('change',()=>{if(tween&&quiet.matches){settled(tween.to);draw()}});
new ResizeObserver(resized).observe(can);
function apply(next={}){
  data=next||{};
  $('to').textContent=(data.name||'给今天的你')+'，生日快乐';
  $('note').textContent=data.blessing||'愿潮水为你带来一份好运，也把心事轻轻带走。';
  $('signature').textContent=data.from?'— '+data.from:'';
  draw()
}
mode('high');apply(location.hash?{}:{from:'汉堡包'});resized();window.CardHost.start(apply);
