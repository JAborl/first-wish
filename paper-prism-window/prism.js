// #36 · 花窗流光. Original cut-paper rose window and a folded keepsake letter.
(() => {
'use strict';
const $=id=>document.getElementById(id), scene=$('scene'), stage=$('stage');
const {PI,sin,cos,atan2,hypot,abs,min,max,round}=Math, TAU=2*PI;
const ns='http://www.w3.org/2000/svg';
const cx=399,cy=219;
const node=(tag,attrs,head=scene)=>{
  const el=document.createElementNS(ns,tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,String(v));
  head.append(el);return el;
};
const paneTone=[
  {main:'#478a83',lit:'#9bd2ba',deep:'#275b55',shade:'#306b67'},
  {main:'#c2786e',lit:'#f6bba8',deep:'#7e4146',shade:'#9a4d55'},
  {main:'#c08a44',lit:'#f5d68d',deep:'#82612e',shade:'#9d723a'},
  {main:'#7f75a5',lit:'#c7badf',deep:'#494370',shade:'#625688'},
  {main:'#55829d',lit:'#acd1d9',deep:'#31566d',shade:'#396881'},
  {main:'#a1a867',lit:'#d6df9b',deep:'#5f6b41',shade:'#79864d'},
  {main:'#aa7860',lit:'#e2a37d',deep:'#6e4b3b',shade:'#866249'},
  {main:'#94739a',lit:'#ddbbd2',deep:'#624667',shade:'#7e5483'}
];
const surf='M241 417 L555 417 L656 565 Q661 573 653 580 L145 580 Q138 573 144 563 Z';
const leaf='M159 560 L640 560 L654 575 L146 575 Z';
const arch='M208 421 V204 C208 124 281 83 399 24 C517 83 590 124 590 204 V421 Z';
const trim='M224 412 V205 C224 133 289 98 399 41 C509 98 574 133 574 205 V412 Z';
const stroke='#4b3c25';
const markup=`
<defs>
 <linearGradient id="board" x1=".2" y1="0" x2=".85" y2="1">
   <stop stop-color="#fdf9e8"/><stop offset=".49" stop-color="#f7f0db"/><stop offset="1" stop-color="#d4c4a6"/>
 </linearGradient>
 <linearGradient id="wood" x1="0" y1="0" x2=".92" y2=".7">
   <stop stop-color="#80684d"/><stop offset=".45" stop-color="#4d4433"/><stop offset=".71" stop-color="#9c8462"/><stop offset="1" stop-color="#786348"/>
 </linearGradient>
 <linearGradient id="bevel" x1="0" y1="0" x2=".96" y2=".93">
   <stop stop-color="#7e6034"/><stop offset=".17" stop-color="#e4c78b"/><stop offset=".36" stop-color="#b79054"/><stop offset=".56" stop-color="#5b4528"/><stop offset=".73" stop-color="#d7b77a"/><stop offset="1" stop-color="#70512c"/>
 </linearGradient>
 <linearGradient id="rail" x1="0" y1="0" x2="0" y2="1">
   <stop stop-color="#fffdf0"/><stop offset=".38" stop-color="#f5e8c6"/><stop offset=".95" stop-color="#b9a17a"/>
 </linearGradient>
 <linearGradient id="leaf" x1=".72" y1="0" x2=".5" y2="1">
   <stop stop-color="#d7c8a8"/><stop offset=".24" stop-color="#fffaf0"/><stop offset="1" stop-color="#fefbf1"/>
 </linearGradient>
 <linearGradient id="cuff" x1="0" y1="0" x2="0" y2="1">
   <stop stop-color="#d6c8ad"/><stop offset=".39" stop-color="#f4eddc"/><stop offset="1" stop-color="#fffaf0"/>
 </linearGradient>
 <linearGradient id="wing" x1="0" y1="0" x2="1" y2=".52">
   <stop stop-color="#fffdef"/><stop offset=".84" stop-color="#e4d8b8"/><stop offset="1" stop-color="#cdbd9e"/>
 </linearGradient>
 <radialGradient id="deskshadow">
   <stop stop-color="#6d5c43" stop-opacity=".31"/><stop offset="1" stop-color="#685536" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="standshadow">
   <stop stop-color="#47321c" stop-opacity=".33"/><stop offset="1" stop-color="#6e502b" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="glassBack" cx=".39" cy=".32" r=".8">
   <stop stop-color="#fff8d3"/><stop offset=".61" stop-color="#bd9260"/><stop offset="1" stop-color="#6b4f37"/>
 </radialGradient>
 <linearGradient id="foil" x1="0" y1="0" x2="1" y2=".85">
   <stop stop-color="#aa8549"/><stop offset=".27" stop-color="#ecd6a1"/><stop offset=".61" stop-color="#ac894b"/><stop offset="1" stop-color="#90703e"/>
 </linearGradient>
 <filter id="paperlight" x="-.05" y="-.05" width="1.1" height="1.1"><feGaussianBlur stdDeviation=".65"/></filter>
 <clipPath id="paperClip"><path d="${surf}"/></clipPath>
 <clipPath id="glassClip"><circle r="137"/></clipPath>
 <pattern id="stock" width="9" height="11" patternUnits="userSpaceOnUse">
   <path d="M0 1l1-.2m4 7 1-.2M8 4l1 .4M3 9h1" fill="none" stroke="#5e4833" stroke-opacity=".08" stroke-width=".38"/>
 </pattern>
 <pattern id="glassGrain" width="6.8" height="8.2" patternUnits="userSpaceOnUse">
   <path d="M.2 1l1.2 .4M2.9 4l1-.45M5.2 7.5l1 .3" fill="none" stroke="#fffbdd" stroke-opacity=".23" stroke-width=".59" stroke-linecap="round"/>
 </pattern>
</defs>
<ellipse cx="405" cy="568" rx="302" ry="55" fill="url(#deskshadow)" aria-hidden="true"/>
<ellipse cx="412" cy="443" rx="205" ry="25" fill="url(#standshadow)" aria-hidden="true"/>
<path d="${surf}" transform="translate(2 5)" fill="#a89575" opacity=".66"/>
<path d="${surf}" fill="url(#leaf)" stroke="#ab9977" stroke-width="1.2"/>
<path d="M242 417H268L226 545L157 572L144 564Z" fill="url(#wing)" stroke="#c2ab87" stroke-width=".74"/>
<path d="M555 417H533L574 545L643 572L656 564Z" fill="url(#wing)" stroke="#bda781" stroke-width=".74"/>
<path d="${leaf}" fill="url(#cuff)" stroke="#c1ae8c" stroke-width=".95"/>
<g id="rays" clip-path="url(#paperClip)"></g>
<path d="${surf}" fill="url(#stock)"/>
<path d="M257 433H539L620 551H179Z" fill="none" stroke="#a98546" stroke-width="1" opacity=".63"/>
<path d="M263 438H533L605 546H194Z" fill="none" stroke="#b78e4b" stroke-width=".75" opacity=".61"/>
<path d="M172 558Q395 564 626 558" fill="none" stroke="#b9a489" stroke-width="1.1"/>
<path d="M157 574H643M179 567H619" fill="none" stroke="#fdf8e7" stroke-width="1.6" opacity=".85"/>
<path d="M214 540q22-9 31-29m-19 20q25-8 27-16M586 540q-22-9-31-29m19 20q-25-8-27-16" fill="none" stroke="#b3945e" stroke-width="1"/>
<path d="M224 536l-6-2 2 4ZM576 536l6-2-2 4Z" fill="#b3945e"/>
<text x="400" y="503" text-anchor="middle" fill="#5b5036" font-family="Georgia,serif" font-size="40" font-style="italic" opacity=".81">Pour toi</text>
<text x="400" y="528" text-anchor="middle" fill="#746749" font-family="Georgia,serif" font-size="9.2" letter-spacing="3.5">L A  L U M I È R E</text>
<path d="M383 541h34m-17-4 3.6 4-3.6 4-3.6-4Z" fill="none" stroke="#8c7247" stroke-width=".67"/>
<path d="${arch}" transform="translate(13 6)" fill="url(#wood)" stroke="#8e7b60" stroke-width="1.2"/>
<path d="${arch}" fill="url(#board)" stroke="#88704d" stroke-width="1.3"/>
<path d="${arch}" fill="url(#stock)" opacity=".86"/>
<path d="${trim}" fill="none" stroke="#c0a578" stroke-width="5"/>
<path d="${trim}" fill="none" stroke="#fffae8" stroke-width="1.25" transform="translate(0 -2)"/>
<path d="M239 398V216c0-67 61-98 160-151c99 53 160 84 160 151v182" fill="none" stroke="#ae8c51" stroke-width="1.2"/>
<path d="M246 397V216c0-66 62-96 153-144c91 48 153 78 153 144v181" fill="none" stroke="#93754c" stroke-width=".69" stroke-dasharray="1.6 4.3"/>
<path d="M231 402q19-9 39-42m-39 41q23-1 40-24m-22-12q9-2 18-21m301 58q-19-9-39-42m39 41q-23-1-40-24m22-12q-9-2-18-21" fill="none" stroke="#a38249" stroke-width="1.28"/>
<path d="M224 363c13-34 12-78 11-103m339 103c-13-34-12-78-11-103m-224-202q36-9 60-27q25 18 60 27" fill="none" stroke="#c4a677" stroke-width="1.2"/>
<path d="M399 46l8 10-8 10-8-10Z" fill="url(#foil)" stroke="#927444" stroke-width=".84"/>
<path d="M399 50v12m-5-6h10" stroke="#fff1c8" stroke-width=".84"/>
<ellipse cx="403" cy="431" rx="214" ry="14" fill="url(#standshadow)" opacity=".78"/>
<path d="M190 407h418l13 11-6 18H186l-7-18Z" fill="url(#rail)" stroke="#a0895e" stroke-width="1.05"/>
<path d="M179 418h442l-6 12H186Z" fill="url(#cuff)" stroke="#a78d61" stroke-width=".95"/>
<path d="M192 423h417M194 431h412m-396-14h384" stroke="#fff6dc" stroke-width="1.18"/>
<path d="M192 429h416" stroke="#a68750" stroke-width="1"/>
<rect x="350" y="411" width="98" height="20" rx="3" fill="url(#bevel)" stroke="#94703b" stroke-width=".8"/>
<rect x="354" y="412.5" width="90" height="16" rx="2" fill="#f2dba7" stroke="#a18248" stroke-width=".8"/>
<text x="399.5" y="423" text-anchor="middle" fill="#6d532b" font-family="Georgia,serif" font-size="9.3" letter-spacing="1.9">R O S E T T E</text>
<g transform="translate(${cx} ${cy})">
  <circle cx="2.7" cy="4" r="158" fill="#6a5639" opacity=".36"/>
  <circle r="157" fill="url(#bevel)" stroke="#604b31" stroke-width="1.5"/>
  <circle r="153" fill="none" stroke="#fbecbd" stroke-width="1.25"/>
  <circle r="148.5" fill="#392e22" stroke="#795d38" stroke-width="2.2"/>
  <circle r="144.5" fill="url(#bevel)" stroke="#af8b54" stroke-width="1"/>
  <circle r="138.2" fill="url(#glassBack)" stroke="#4b3825" stroke-width="3.35"/>
  <g id="turn"><g id="panes" clip-path="url(#glassClip)"></g><g id="notches"></g></g>
  <circle r="140" fill="none" stroke="#422f20" stroke-width="1.25" opacity=".74"/>
  <path d="M-3-154h6l-3 5Z" fill="#f1dfad"/>
</g>
<circle id="prism-grip" cx="${cx}" cy="${cy}" r="158" tabindex="0" role="slider" aria-label="花窗旋角" aria-valuemin="0" aria-valuemax="359" aria-valuenow="0" aria-valuetext="晨金，0 度" aria-describedby="hint" fill="transparent" style="touch-action:none;pointer-events:all"/>
<circle id="focusring" cx="${cx}" cy="${cy}" r="162" fill="none" stroke="#846334" stroke-width="1.5" stroke-dasharray="3 3" pointer-events="none" aria-hidden="true"/>
`;
scene.innerHTML=markup;
const defs=scene.querySelector('defs'),panes=$('panes'),turn=$('turn'),notches=$('notches'),rays=$('rays'),grip=$('prism-grip');
const path=(d,fill='none',attrs={},group=panes)=>node('path',{d,fill,...attrs},group);
const circle=(r,fill,attrs={},group=panes)=>node('circle',{r,fill,...attrs},group);
for(const [i,p] of paneTone.entries()){
  const grad=node('linearGradient',{id:'glass'+i,x1:'0',y1:'0',x2:'.99',y2:'1'},defs);
  for(const [offset,col] of [[0,p.lit],[.28,p.main],[.62,p.main],[1,p.deep]])node('stop',{offset,'stop-color':col},grad)
}
// The large floral windows have hand-cut local facets and keep their leading at every angle.
const glass=i=>'url(#glass'+(i%8+8)%8+')';
const lineStyle={stroke, 'stroke-width':2.1,'stroke-linecap':'round','stroke-linejoin':'round'};
const surround=['M0-137H52L39-128L0-117L-39-128L-52-137Z','M0-31C-10-43-12-61 0-69C12-61 10-43 0-31Z'];
for(let i=0;i<8;i++){
  const sl=node('g',{transform:'rotate('+45*i+')'},panes);
  path(surround[0],glass(i+2),lineStyle,sl);
  path('M0-137Q33-136 52-130L49-121L30-120L12-124Z','#fff3ba',{opacity:.24},sl);
  const sp=node('g',{transform:'rotate(22.5)'},sl);
  path('M0-30C-20-42-20-77-14-101Q-8-118 0-139Q8-118 14-101C20-77 20-42 0-30Z',glass(i+5),lineStyle,sp);
  path('M0-131C-5-113-3-105 0-94Q7-117 0-131Z','#fdf2cc',{opacity:.49},sp);
  path('M-5-103Q-16-78 0-48Q11-67 6-87Q2-89-5-103Z','#fff9e9',{opacity:.34},sp);
  path('M0-50L0-34M0-97V-119', 'none',{stroke:'#725a3c','stroke-width':'.78',opacity:.67},sp);
  const petal='M0-28 C-20-42-30-67-28-88 C-26-105-14-119 0-132 C14-119 26-105 28-88 C30-67 20-42 0-28Z';
  path(petal,glass(i),lineStyle,sl);
  path('M0-132 Q31-106 28-82 Q26-62 19-56 C13-72-7-68-18-84 Q-26-100 0-132Z',paneTone[i].deep,{opacity:.18},sl);
  path('M0-132 Q13-117 17-105 Q-4-108-15-89L-25-85Q-28-105 0-132Z',paneTone[i].lit,{opacity:.49},sl);
  path('M0-128 C13-109 -5-104-13-90C-23-73-14-66-7-61Q0-58 3-51C16-61 21-71 19-88C18-100 4-107 0-128Z','none',{stroke:'#f6e6ba','stroke-width':.95,opacity:.63},sl);
  path('M-18-83q-3 15 4 23m29-26q9 17-7 31','none',{stroke:'#fffbea','stroke-width':1.3,opacity:.73},sl);
  path('M-27-81Q-15-86-7-77Q6-65 26-73','none',{stroke:'#4f3e28','stroke-width':1.4,opacity:.72},sl);
  path(surround[1],glass(i+6),{stroke,'stroke-width':1.22},sl);
  path('M0-63Q2-58 0-54Q-2-58 0-63Z','#fff0bd',{opacity:.77},sl);
  const pnt=node('g',{transform:'rotate('+45*i+')'},notches);
  path('M0-148v5M-2-146h4','none',{stroke:'#edd4a4','stroke-width':.96,opacity:.87},pnt);
  circle(2.4,'#e9cd99',{cy:-145.7,opacity:.78},pnt);
}
circle(135,'url(#glassGrain)',{opacity:.58});
circle(135,'none',{stroke:'#d4b17a','stroke-width':1.25, opacity:.68});
circle(27.7,'#463420',{stroke:'#cca567','stroke-width':1.35});
for(let i=0;i<8;i++){
  const g=node('g',{transform:'rotate('+45*i+')'},panes);
  path('M0-2Q-14-11-12-22Q-6-25 0-33Q6-25 12-22Q14-11 0-2Z',glass(i+2),{stroke:'#533c26','stroke-width':1.1},g);
  path('M0-28L0-15','none',{stroke:'#f8e5b9','stroke-width':1.3,opacity:.8},g);
}
circle(12.5,'url(#bevel)',{stroke:'#5b4126','stroke-width':1});
circle(8.3,'#f2d69c',{stroke:'#8b693a','stroke-width':1.1});
circle(3.4,'#fff8cf',{cx:-1.8,cy:-1.5,opacity:.91});
path('M-126-22A128 128 0 0 1-38-122M25 123A126 126 0 0 0 112 55','none',{stroke:'#fff9db','stroke-width':2.1,'stroke-linecap':'round',opacity:.29});


// Chromatic fans are projected onto the folded letter, not painted on the page UI.
const H=[
 {id:'dawn',label:'晨金',swatch:'#ba8a4e',t:['#e6ac5f','#d48d64','#d2a1ad','#e5c27a','#aabe83']},
 {id:'garden',label:'苔青',swatch:'#689487',t:['#83bc98','#71aba9','#9dc984','#d7bd75','#83a9ba']},
 {id:'dusk',label:'晚霞',swatch:'#bb7881',t:['#c9829a','#de9a79','#a487bf','#e3ae8b','#e5bf83']},
 {id:'moon',label:'月蓝',swatch:'#6b85ac',t:['#779fc5','#7eb9c2','#a48dce','#adc4d6','#d7a7be']}
];
const rgba=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const color=(a,b,f)=>{
  const x=rgba(a),y=rgba(b);
  return '#'+x.map((v,i)=>round(v+(y[i]-v)*f).toString(16).padStart(2,'0')).join('');
};
const mod=(v,n)=>((v%n)+n)%n;
const beamSheets=Array.from({length:5},(_,i)=>{
  const g=node('linearGradient',{id:'beam'+i,gradientUnits:'userSpaceOnUse',x1:389,y1:416,x2:407,y2:573},defs);
  const stops=[node('stop',{offset:0,'stop-opacity':.11},g),node('stop',{offset:.29,'stop-opacity':.60},g),
    node('stop',{offset:.79,'stop-opacity':.46},g),node('stop',{offset:1,'stop-opacity':.24},g)];
  const pane=path('', 'url(#beam'+i+')',{filter:'url(#paperlight)',opacity:i===4?.80:1},rays);
  const edge=path('', 'none',{'stroke-width':.95,opacity:.46},rays);
  return {g,stops,pane,edge};
});
const shade=node('path',{d:'M215 438Q400 450 589 438L615 461Q400 466 196 457Z',fill:'#82735b',opacity:.083},rays);
rays.prepend(shade);
let angle=0, destination=0, animation=0, drag=null, lastIndex=-1;
const reducer=matchMedia('(prefers-reduced-motion: reduce)');
const note=$('note'),reset=$('reset');
function draw(a, announce=false){
  angle=a;
  const d=mod(a,360),p=d/90,i=Math.floor(p),t=p-i,theta=d*PI/180;
  const id=round(p)%4,row=H[i],next=H[(i+1)%4],selected=H[id];
  turn.setAttribute('transform','rotate('+d.toFixed(4)+')');
  stage.dataset.angle=d.toFixed(2);
  stage.dataset.harmony=selected.id;
  const q=sin(theta)*66-27*cos(theta)+.5;
  for(let k=0;k<beamSheets.length;k++){
    const z=beamSheets[k],hue=color(row.t[k],next.t[k],t);
    z.stops.forEach(s=>s.setAttribute('stop-color',hue));
    const v=k-2,shift=14*sin(theta+v*.52);
    const x1=397+v*19+shift*.22,
          x2=400+v*(72+13*cos(theta))+q+shift,
          x3=401+v*(97+14*cos(theta))+q*1.32+shift*.87,
          width=42+11*cos(theta+k*.85)+k*1.5;
    const d1=`M${x1-7} 417 L${x2-width*.38} 501 L${x3-width*.56} 589 L${x3+width*.56} 589 L${x2+width*.38} 501 L${x1+7} 417Z`;
    z.pane.setAttribute('d',d1);
    z.edge.setAttribute('d',`M${x1-7.7} 420 L${x2-width*.38-1.3} 501 L${x3-width*.56-.5} 583`);
    z.edge.setAttribute('stroke',hue);
    z.g.setAttribute('x2',x3*.82+x1*.18);
  }
  if(announce||id!==lastIndex&&stage.dataset.state!=='dragging'){
    lastIndex=id;
    const n=round(d)%360;
    $('harmony').textContent=selected.label;
    $('swatch').style.backgroundColor=selected.swatch;
    grip.setAttribute('aria-valuenow',n);
    grip.setAttribute('aria-valuetext',selected.label+'，'+n+' 度');
    reset.disabled=min(d,360-d)<.035;
  }
}
function stop(){
  cancelAnimationFrame(animation);animation=0;destination=angle
}
function moveTo(goal){
  stop();destination=goal;
  const from=angle,diff=goal-from;
  if(reducer.matches||abs(diff)<.035){stage.dataset.state='resting';draw(goal,true);return}
  const duration=min(490,160+abs(diff)*2.32);
  stage.dataset.state='turning';
  let start;
  function tick(ts){
    if(start===undefined)start=ts;
    const x=min(1,(ts-start)/duration);
    const eased=1-(1-x)**3;
    if(x===1){animation=0;stage.dataset.state='resting';draw(goal,true)}
    else{draw(from+diff*eased);animation=requestAnimationFrame(tick)}
  }
  animation=requestAnimationFrame(tick)
}
function advance(steps){
  const current=animation?destination:angle;
  const near=round(current/90);
  const frame=abs(current-near*90)<.05?near:steps>=0?Math.floor(current/90):Math.ceil(current/90);
  moveTo((frame+steps)*90)
}
function resetView(){moveTo(round(angle/360)*360)}
$('step').addEventListener('click',()=>advance(1));
reset.addEventListener('click',resetView);
function point(e){
  const m=scene.getScreenCTM();
  if(!m)return [0,0];
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
  return [p.x-cx,p.y-cy]
}
grip.addEventListener('pointerdown',e=>{
  if(drag||e.pointerType==='mouse'&&e.button!==0)return;
  stop();
  const [x,y]=point(e);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,last:atan2(y,x),near:hypot(x,y)<31,moved:false,sum:0,initial:angle};
  stage.dataset.state='dragging';
  grip.focus({preventScroll:true});grip.setPointerCapture(e.pointerId);e.preventDefault()
});
grip.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moved&&hypot(dx,dy)<4.2)return;
  drag.moved=true;
  if(drag.near){draw(drag.initial+dx*1.84);return}
  const [x,y]=point(e),next=atan2(y,x);
  if(hypot(x,y)<17){drag.last=next;return}
  const delta=atan2(sin(next-drag.last),cos(next-drag.last));
  drag.last=next;drag.sum+=delta*180/PI;
  draw(drag.initial+drag.sum)
});
function release(e){
  if(!drag||e.pointerId!==drag.id)return;
  const tap=!drag.moved&&e.type==='pointerup';drag=null;stage.dataset.state='resting';
  if(tap){advance(1);return}
  const settle=round(angle/90)*90;
  if(e.type==='pointerup'&&abs(angle-settle)<9.5)moveTo(settle);
  else draw(angle,true)
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])grip.addEventListener(ev,release);
grip.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)advance(1)});
grip.addEventListener('keydown',e=>{
  const d=animation?destination:angle;
  switch(e.key){
    case 'ArrowUp':case 'ArrowRight': moveTo(d+15);break;
    case 'ArrowDown':case 'ArrowLeft': moveTo(d-15);break;
    case 'PageUp':advance(1);break;
    case 'PageDown':advance(-1);break;
    case 'Home':resetView();break;
    case 'End':moveTo(359+(round((angle-359)/360)*360));break;
    case ' ':case 'Enter':if(!e.repeat)advance(1);break;
    default:return;
  }
  e.preventDefault()
});
reducer.addEventListener?.('change',()=>{if(animation&&reducer.matches)moveTo(destination)});
function checkNote(){
  const canScroll=note.scrollHeight>note.clientHeight+2;
  note.tabIndex=canScroll?0:-1;
  if(canScroll)note.title='滚动阅读完整寄语';else note.removeAttribute('title')
}
new ResizeObserver(checkNote).observe(note);
function apply(data){
  data=data||{};
  $('to').textContent=(data.name||'披萨')+'，生日快乐';
  note.textContent=data.blessing||'愿你年年有光，也能把光留给自己。';
  note.classList.toggle('long',note.textContent.length>52);
  $('signature').textContent=data.from?'— '+data.from:'';
  note.scrollTop=0;checkNote()
}
draw(0,true);apply(location.hash?{}:{from:'汉堡包'});window.CardHost.start(apply);
})();
