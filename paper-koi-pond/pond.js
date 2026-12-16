// #39 · 纸荷游鲤. Original layered calligraphic paper and embodied koi.
(() => {
'use strict';
const $=id=>document.getElementById(id),svg=$('scene'),stage=$('stage');
const {PI,abs,cos,sin,hypot,atan2,max,min}=Math,TAU=2*PI;
const N='http://www.w3.org/2000/svg', X=382,Y=250,K=.66;
const clamp=(a,l=0,h=1)=>max(l,min(h,a));
function el(n,a,p=svg){
  const q=document.createElementNS(N,n);
  for(const [k,v] of Object.entries(a))q.setAttribute(k,String(v));p.append(q);return q
}
function path(d,fill,p,a={}){return el('path',{d,fill,...a},p)}
function circle(r,fill,p,a={}){return el('circle',{r,fill,...a},p)}
function contour(r,seed=0){
  const pts=[];
  for(let i=0;i<96;i++){
    const a=i*TAU/96,q=r*(1+.038*cos(3*a+seed)+.019*sin(5*a+.4+seed)+.008*cos(7*a+1.9));
    pts.push((q*cos(a)).toFixed(2)+' '+(q*sin(a)).toFixed(2));
  }
  return 'M'+pts.join(' L')+'Z'
}
const pool=contour(240,.39),border=contour(293,.48),lowerP=contour(301,.58);
const toneDefs=`
<defs>
 <pattern id="papergrain" width="9" height="10" patternUnits="userSpaceOnUse">
  <path d="M.2 1.3 l1.2 .12m6.5 3.5 1 .37M2.2 7.3l1.1-.17m3.1 2.4 1.1 0" fill="none" stroke="#6e5a3f" stroke-width=".42" stroke-opacity=".18"/>
 </pattern>
 <pattern id="watergrain" width="7.4" height="9.2" patternUnits="userSpaceOnUse">
  <path d="M.8 1.4h1.3m2.9 3.8h1.2m-3 2.4.8.3" fill="none" stroke="#eaf5e6" stroke-opacity=".128" stroke-width=".49"/>
 </pattern>
 <linearGradient id="stock" x1=".1" y1="0" x2=".78" y2="1">
  <stop stop-color="#faf9ec"/><stop offset=".66" stop-color="#f1ecd9"/><stop offset="1" stop-color="#d3c9aa"/>
 </linearGradient>
 <linearGradient id="brim" x1=".32" y1=".02" x2=".66" y2="1">
  <stop stop-color="#faf7e9"/><stop offset=".38" stop-color="#fffef2"/><stop offset=".73" stop-color="#f2eed7"/><stop offset="1" stop-color="#e2d5b2"/>
 </linearGradient>
 <linearGradient id="sides" x1="0" x2=".98" y1="0" y2=".92">
  <stop stop-color="#ded9c6"/><stop offset=".4" stop-color="#b6ad91"/><stop offset=".81" stop-color="#95876b"/><stop offset="1" stop-color="#c5b690"/>
 </linearGradient>
 <linearGradient id="gold" x1=".1" y1=".18" x2=".9" y2=".81">
  <stop stop-color="#997344"/><stop offset=".27" stop-color="#d9bc79"/><stop offset=".55" stop-color="#b0854f"/><stop offset=".84" stop-color="#ead6a5"/><stop offset="1" stop-color="#9e7c48"/>
 </linearGradient>
 <linearGradient id="sheet" x1=".11" y1=".16" x2=".86" y2=".89">
  <stop stop-color="#6d9e84"/><stop offset=".33" stop-color="#568d7b"/><stop offset=".7" stop-color="#2f645f"/><stop offset="1" stop-color="#244958"/>
 </linearGradient>
 <radialGradient id="water" cx=".30" cy=".26" r=".85">
  <stop stop-color="#648f81"/><stop offset=".43" stop-color="#3d7773"/><stop offset=".78" stop-color="#265863"/><stop offset="1" stop-color="#203e5b"/>
 </radialGradient>
 <radialGradient id="shade">
  <stop stop-color="#53604b" stop-opacity=".34"/><stop offset="1" stop-color="#53604b" stop-opacity="0"/>
 </radialGradient>
 <radialGradient id="under">
  <stop stop-color="#112d36" stop-opacity=".53"/><stop offset="1" stop-color="#19343a" stop-opacity="0"/>
 </radialGradient>
 <linearGradient id="lily" x1="0" y1="0" x2=".93" y2=".84">
  <stop stop-color="#497961"/><stop offset=".52" stop-color="#66865b"/><stop offset="1" stop-color="#345d4d"/>
 </linearGradient>
 <linearGradient id="whitepetal" x1=".46" y1="0" x2=".65" y2=".94">
  <stop stop-color="#fffdf4"/><stop offset=".62" stop-color="#f0e5cc"/><stop offset="1" stop-color="#cd9e75"/>
 </linearGradient>
 <linearGradient id="creamfold" x1="0" y1="0" x2=".87" y2=".92">
  <stop stop-color="#fffbee"/><stop offset=".51" stop-color="#fdeed9"/><stop offset="1" stop-color="#bc8c6d"/>
 </linearGradient>
 <linearGradient id="pinkpetal" x1=".62" y1="0" x2=".31" y2=".98">
  <stop stop-color="#fce4d4"/><stop offset=".56" stop-color="#eab6a2"/><stop offset="1" stop-color="#b77b71"/>
 </linearGradient>
 <linearGradient id="shell1" x1=".04" y1=".15" x2=".13" y2=".90">
  <stop stop-color="#fff6df"/><stop offset=".47" stop-color="#fffaf0"/><stop offset=".82" stop-color="#f3e7c6"/><stop offset="1" stop-color="#bba182"/>
 </linearGradient>
 <linearGradient id="shell2" x1="0" y1="0" x2=".28" y2=".98">
  <stop stop-color="#edd8b0"/><stop offset=".44" stop-color="#fff5d7"/><stop offset=".79" stop-color="#e3bd8b"/><stop offset="1" stop-color="#b59166"/>
 </linearGradient>
 <linearGradient id="vermilion" x1=".2" y1="0" x2=".34" y2="1">
  <stop stop-color="#ed986e"/><stop offset=".48" stop-color="#d87556"/><stop offset="1" stop-color="#a34d45"/>
 </linearGradient>
 <linearGradient id="fin" x1="0" y1="0" x2=".3" y2="1">
  <stop stop-color="#fff9df" stop-opacity=".73"/><stop offset=".56" stop-color="#e8d2a9" stop-opacity=".84"/><stop offset="1" stop-color="#b38365" stop-opacity=".87"/>
 </linearGradient>
 <clipPath id="pondclip"><path d="${pool}"/></clipPath>
 <clipPath id="bodyclip"><path d="M62 0Q64-19 37-26C18-31-12-23-45-8Q-54-5-49 0Q-54 5-45 8C-12 23 18 31 37 26Q64 19 62 0Z"/></clipPath>
</defs>`;
svg.innerHTML=toneDefs;
el('ellipse',{cx:X+11,cy:430,rx:316,ry:50,fill:'url(#shade)'});
el('ellipse',{cx:X-16,cy:113,rx:224,ry:28,fill:'url(#shade)',opacity:.17});
const pl=el('g',{transform:'translate('+X+' '+Y+') scale(1 '+K+')','aria-hidden':'true'});
// Layered walls reveal their thickness at the foreground and tuck under the base.
path(lowerP,'url(#sides)',pl,{transform:'translate(6 27)',stroke:'#9c8c6e','stroke-width':1.05});
path(lowerP,'#eee5cd',pl,{transform:'translate(5 22)',stroke:'#b9a884','stroke-width':.8});
path(border,'url(#sides)',pl,{transform:'translate(4 18)',stroke:'#a69a7f','stroke-width':.8});
path(border,'url(#stock)',pl,{transform:'translate(3 13)',stroke:'#baa787','stroke-width':.8});
path(border,'url(#brim)',pl,{stroke:'#a99776','stroke-width':1.42});
path(border,'url(#papergrain)',pl,{opacity:.8});
path(contour(285,.44),'none',pl,{stroke:'url(#gold)','stroke-width':1.6});
path(contour(279,.44),'none',pl,{stroke:'#b89660','stroke-width':.86,'stroke-dasharray':'2 6',opacity:.69});
path(contour(267,.43),'url(#gold)',pl,{stroke:'#937454','stroke-width':1.4});
path(contour(263,.43),'#c7caab',pl);
path(contour(256,.41),'#91a988',pl,{stroke:'#9e875b','stroke-width':1});
path(contour(250,.41),'url(#sheet)',pl,{stroke:'#bdad83','stroke-width':1.5});
path(contour(244,.40),'#4a7e72',pl,{stroke:'#93a27a','stroke-width':1});
path(pool,'url(#water)',pl,{stroke:'#a5b89c','stroke-width':1.15});
const sceneWater=el('g',{'clip-path':'url(#pondclip)'},pl);
path(pool,'url(#watergrain)',sceneWater,{opacity:.82});
const waterLines=[
 'M-198-150Q-158-167-122-148T-48-146T26-144M-207-142Q-167-156-123-138T-49-135',
 'M43-179Q83-190 126-174T211-169M101-162Q140-147 171-154T238-154',
 'M-258 17Q-201-6-176 12T-119 23M-240 29Q-211 18-187 25T-125 33',
 'M116-4Q155-17 191-1T258-1M136 11Q170 3 203 17T264 13',
 'M-182 111Q-128 90-92 108T2 110M-156 129Q-110 118-69 132T10 137',
 'M36 179Q80 156 134 177T225 170M112 199Q152 185 175 190T230 185',
 'M-236 176Q-189 156-158 174T-76 173M-212 189Q-177 176-147 187T-87 187'
];
for(let j=0;j<waterLines.length;j++)path(waterLines[j],'none',sceneWater,{stroke:j%2?'#c3c89b':'#abbe9b','stroke-width':1.1,opacity:.42,'stroke-linecap':'round'});
for(const [x,y,k] of [[-153,-63,1],[65,-159,.8],[197,83,.7],[-225,80,.64],[-74,201,.81],[105,133,.41]]){
  const g=el('g',{transform:`translate(${x} ${y}) scale(${k})`},sceneWater);
  path('M-30 0Q-6-8 21 0M-23 6Q2 1 32 6M-10 13Q7 10 18 11','none',g,{stroke:'#dee8c5','stroke-width':.9,opacity:.43});
  circle(2,'#e0eac8',g,{cx:29,cy:-8,opacity:.58});
}
const wakes=el('g',{},sceneWater);
const shadow=el('g',{},sceneWater);
const fishLayer=el('g',{},sceneWater);
const flowers=el('g',{},pl);

function pad(where,size,angle,hue){
  const [x,y]=where,g=el('g',{transform:`translate(${x} ${y}) rotate(${angle}) scale(${size})`},flowers);
  el('ellipse',{cx:2,cy:13,rx:52,ry:44,fill:'url(#under)'},g);
  const leaf='M2-2L52-15C52-38 27-58-2-57C-34-56-58-32-58-4C-59 24-40 50-12 56C19 60 51 47 58 19Q61 4 52-15Z';
  path(leaf,'#304d43',g,{transform:'translate(3 6)',stroke:'#4f6547','stroke-width':1.2});
  path(leaf,hue||'url(#lily)',g,{stroke:'#b6a379','stroke-width':1.7});
  path('M2-2L52-15Q57-7 58 13Q28 10 2-2Z','#9ca37b',g,{opacity:.53,stroke:'#b9ba83','stroke-width':.88});
  for(let i=0;i<11;i++){
    const a=(i*TAU/11)+.21,r=52,xx=r*cos(a),yy=r*sin(a);
    path(`M2-2Q${xx*.38+4} ${yy*.63-3} ${xx} ${yy}`,'none',g,{stroke:i%2?'#b5b77c':'#e2d394','stroke-width':i%2?.84:1.13,opacity:i===0?.26:.55})
  }
  circle(3,'#c0bb8e',g);
  for(const [a,b,r] of [[-31,-19,3.6],[-23,-24,1.65],[10,29,1.9],[34,-32,2.9]]){
    circle(r+1.2,'#28483d',g,{cx:a,cy:b,opacity:.29});
    circle(r,'#e1e7b4',g,{cx:a-1,cy:b-1,opacity:.66})
  }
}
function flower(where,size,tone,rotation){
  const [x,y]=where,j=el('g',{transform:`translate(${x} ${y}) rotate(${rotation}) scale(${size} ${1.16*size})`},flowers);
  el('ellipse',{cx:1,cy:10,rx:67,ry:37,fill:'url(#under)'},j);
  const blade='M0 13C-31 10-40-15-24-42Q-9-65 0-72Q9-65 24-42C40-15 31 10 0 13Z';
  const rim={stroke:'#b69063','stroke-width':.91,'stroke-linecap':'round','stroke-linejoin':'round'};
  for(const [i,a] of [218,262,310,349,32,75,126,171].entries()){
    const g=el('g',{transform:`rotate(${a}) scale(${i%3===0?.84:.93} ${i>3?.83:1})`},j);
    path(blade,tone==='pink'?'url(#pinkpetal)':'url(#whitepetal)',g,rim);
    path('M0-70Q-22-44-17-29Q-10-3 0 11Q2-12 7-32Q11-49 0-70Z','#fffbed',g,{opacity:.49});
    path('M0-66Q-4-35 0 12M-20-33Q-8-21 0-5M21-31Q10-17 2-8','none',g,{stroke:'#d8bc91','stroke-width':.86,opacity:.72});
  }
  for(const [i,a] of [211,266,316,10,61,121,169].entries()){
    const g=el('g',{transform:`translate(0 -1) rotate(${a}) scale(${i%2?.63:.68} .67)`},j);
    path(blade,'url(#creamfold)',g,rim);
    path('M0-62Q2-39 2-28T0 10','none',g,{stroke:'#fff6db','stroke-width':2.1,opacity:.89});
    path('M1-59Q14-37 6-17T0 8','none',g,{stroke:'#bd966a','stroke-width':.75,opacity:.75})
  }
  circle(11,'#a98047',j,{stroke:'#987346','stroke-width':1.1});
  circle(8.3,'#e9c976',j);circle(4.2,'#f4df95',j);
  for(let i=0;i<9;i++)circle(1.24,'#886344',j,{cx:6.5*cos(i*TAU/9),cy:6.5*sin(i*TAU/9)});
}
pad([-184,-124],.77,27);pad([-191,-79],.50,-36);pad([-102,-171],.50,112);
pad([169,-130],.62,-21);pad([194,-55],.47,55,'#61826d');pad([181,113],.66,-37);
pad([113,165],.45,140);pad([-188,112],.48,-24);
flower([-155,-126],.79,'cream',-15);flower([158,105],.63,'pink',10);
flower([173,-134],.43,'cream',-4);
for(const [x,y,a,b] of [[-233,-34,-11,4],[-219,8,-18,-4],[-231,46,-12,-6],[202,80,15,-2],[204,100,18,1],[-121,-182,2,-12],[144,-171,9,-11],[165,133,8,3],[-118,153,-5,5]]){
  path(`M${x} ${y}q${a*.4} ${b-2} ${a} ${b}q${-a*.7} 5 ${-a} ${-b}Z`,'#d0ac73',flowers,{opacity:.52});
}
// An inlaid card seal on the rim, separate from the water.
const tab=el('g',{transform:'translate(4 280)'},pl);
path('M-62-15H60L70-6L60 14H-64L-73-5Z','#ae9c74',tab,{transform:'translate(2 5)'});
path('M-63-16H61L70-7L61 14H-64L-73-7Z','#f6ecd0',tab,{stroke:'#af8f58','stroke-width':1.1});
path('M-58-11H56L64-5L57 9H-58L-66-5Z','none',tab,{stroke:'#a58a55','stroke-width':.51});
const label=el('text',{x:0,y:3.4,'text-anchor':'middle',fill:'#78603c','font-family':'Georgia,serif','font-size':11.5,'letter-spacing':2.4},tab);label.textContent='L O T U S';

const KOI_BODY='M62 0Q64-19 37-26C18-31-12-23-45-8Q-54-5-49 0Q-54 5-45 8C-12 23 18 31 37 26Q64 19 62 0Z';
function koi(i,x,y,h){
  const sh=el('ellipse',{cx:0,cy:0,rx:65,ry:30,fill:'url(#under)',opacity:.74},shadow);
  const g=el('g',{id:'koi-'+(i+1),'data-x':x,'data-y':y},fishLayer);
  const tail=el('g',{},g);
  const tailForm='M4 0C-11-4-22-17-42-19Q-51-17-48-13Q-40-7-41-2Q-51 2-46 10Q-48 16-44 17Q-31 18-20 10Q-10 6 4 0Z';
  path(tailForm,'url(#fin)',tail,{stroke:'#b17d58','stroke-width':1.05});
  path('M0 0Q-15-4-33-12Q-39-14-45-16M0 0Q-17 6-29 9Q-39 12-45 15M-8 0Q-30 0-39-3','none',tail,{stroke:'#faefcf','stroke-width':1.1,opacity:.78});
  const flippers=[];
  for(const s of [-1,1]){
    const t=el('g',{},g);flippers.push(t);
    const d='M4 0Q-26 9-35 30Q-39 39-29 37Q-8 35 3 15Q8 5 4 0Z';
    path(d,'url(#fin)',t,{stroke:'#b78d68','stroke-width':.94});
    path('M-2 2Q-15 10-27 29M-4 4Q-18 16-31 32M1 4Q-11 24-17 28','none',t,{stroke:'#fff6d8','stroke-width':.95,opacity:.73})
  }
  path(KOI_BODY,i?'url(#shell2)':'url(#shell1)',g,{stroke:'#8f7257','stroke-width':1.55});
  const motif=el('g',{'clip-path':'url(#bodyclip)'},g);
  const spots=i?[
    'M63-23Q41-34 34-21C30-13 41-8 47 5Q51 13 58 12L70 7Z',
    'M25-32C7-29 9-14 15-9Q16-4 7 2C-11 14-5 28 12 34Q34 38 32 26C32 16 21 8 30-2Q40-10 40-27Z',
    'M-28-39C-43-31-43-21-31-12Q-21-4-28 6Q-35 14-24 22C-7 24-15 13-11 5Q1-4-8-17Q-15-25-9-37Z'
  ]:[
    'M46-32C41-28 43-20 35-12C29-5 29-1 38 5Q44 9 49 7C55 4 55-4 63-8L69-16Z',
    'M23-31C15-27 8-30 3-22C-4-13 15-14 10-6Q9-1-1 3C-15 9-23 24-9 29C7 33 22 26 18 20C14 11 22 8 24 1Q26-6 18-14Q16-19 30-22Z',
    'M-42-14C-31-16-26-14-28-4Q-35 6-26 10Q-21 14-26 20L-42 10L-50 8L-51-2Z'
  ];
  for(const d of spots)path(d,'url(#vermilion)',motif,{stroke:'#b9624b','stroke-width':.63});
  for(let row=-2;row<=2;row++)for(let j=-3;j<=2;j++){
    const xx=j*9+(row%2)*4.4, yy=row*6.2*(1+j*.055);
    path(`M${xx} ${yy-3.4}q4.4 3.25 0 6.8`,'none',motif,{stroke:j%2?'#fff2cf':'#b58762','stroke-width':.66,opacity:.54})
  }
  path('M-39 1Q-14 3 7-1Q21-2 38 1','none',g,{stroke:'#fff8e3','stroke-width':1.77,opacity:.60});
  path('M37-18q-8 7-5 13m5 24q-8-7-5-13','none',g,{stroke:'#ad8d67','stroke-width':1.03,opacity:.74});
  path('M57-4q4 2 4 4q-1 2-5 4m-2-7 6-7m-6 13 6 7','none',g,{stroke:'#b59a74','stroke-width':.86});
  for(const yy of [-12.3,12.3]){
    circle(3.42,'#815e42',g,{cx:49,cy:yy});circle(2.6,'#383127',g,{cx:49.3,cy:yy});
    circle(.9,'#ffefc9',g,{cx:50,cy:yy-.6})
  }
  return {x,y,h,g,t:tail,f:flippers,sh,normal:i===0?1:.91,index:i,path:null};
}
const school=[koi(0,-84,48,-.72),koi(1,75,-58,2.69)];
const interactive=el('g',{transform:`translate(${X} ${Y}) scale(1 ${K})`});
const grip=path(pool,'transparent',interactive,{id:'pond-grip',tabindex:0,role:'button','aria-label':'泛起水纹，让锦鲤游来','aria-describedby':'hint',style:'pointer-events:all;touch-action:none'});
path(contour(244,.38),'none',interactive,{id:'focusring',stroke:'#efdeb3','stroke-width':2.45,'stroke-dasharray':'5 5','pointer-events':'none','aria-hidden':'true'});


// Calmer than a timer: a touch bends a short swim path, then both fish come to rest.
const quiet=matchMedia('(prefers-reduced-motion: reduce)'), note=$('note');
const length=v=>hypot(v.x,v.y), sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y});
const bounded=(x,y,r)=>{const m=hypot(x,y),k=m>r?r/m:1;return {x:x*k,y:y*k}};
const shift=(p,a,d)=>({x:p.x+cos(a)*d,y:p.y+sin(a)*d});
let ripples=[],raf=0,gesture=null,preset=0,removeTimer=0,lastNotice='';
const tugs=[[20,32],[-87,-64],[113,58],[31,-133],[-63,105]];
function showFish(o,flex=0,roll=0){
  const d=o.h*180/PI,scale=o.normal;
  o.g.setAttribute('transform',`translate(${o.x.toFixed(3)} ${o.y.toFixed(3)}) rotate(${d.toFixed(3)}) scale(${scale})`);
  o.g.dataset.x=o.x.toFixed(2);o.g.dataset.y=o.y.toFixed(2);o.g.dataset.heading=o.h.toFixed(5);
  o.sh.setAttribute('transform',`translate(${o.x-7} ${o.y+9}) rotate(${d}) scale(${scale})`);
  o.t.setAttribute('transform',`translate(-46 0) rotate(${flex.toFixed(2)})`);
  o.f.forEach((f,i)=>{
    const s=i?1:-1;
    f.setAttribute('transform',`translate(15 ${s*16}) rotate(${s*(6+roll)}) scale(1 ${s})`)
  })
}
school.forEach(o=>showFish(o));
function signals(text){
  if(lastNotice===text)return;
  lastNotice=text;$('notice').textContent=text
}
function band(at,n){
  return el('circle',{cx:at.x,cy:at.y,r:5+n*7,fill:'none',stroke:n%2?'#e5ecd1':'#ebd4a1','stroke-width':n?1.15:1.68,opacity:.78},wakes)
}
function removeRipple(g){g.b.forEach(x=>x.remove())}
function ripple(pos,t,staticOnly=false){
  const rec={b:[band(pos,0),band(pos,1),band(pos,2)],at:t,d:staticOnly?520:1660};
  if(staticOnly)rec.b.forEach((x,i)=>{x.setAttribute('r',19+i*14);x.setAttribute('opacity',.78-i*.15)});
  ripples.push(rec);
  if(ripples.length>5)removeRipple(ripples.shift());
  stage.dataset.ripples=ripples.length;
  return rec
}
function curves(goal,t){
  const spread=atan2(goal.y,goal.x)+PI*.5;
  const [A,B]=school, pair=a=>{
    const t=[bounded(goal.x+72*cos(a),goal.y+72*sin(a),149),
             bounded(goal.x-72*cos(a),goal.y-72*sin(a),149)];
    if(length(sub(A,t[1]))+length(sub(B,t[0]))<length(sub(A,t[0]))+length(sub(B,t[1])))t.reverse();
    return t
  };
  let ends=pair(spread);
  if(length(sub(A,ends[0]))+length(sub(B,ends[1]))<55)ends=pair(spread+.49);
  school.forEach((o,j)=>{
    const f={x:o.x,y:o.y}, e=ends[j], distance=length(sub(e,f));
    const aim=atan2(goal.y-e.y,goal.x-e.x)+(j?-.39:.44);
    const u=shift(f,o.h,clamp(distance*.44+17,34,87));
    const v=shift(e,aim+PI,clamp(distance*.29+14,31,75));
    if(quiet.matches){
      Object.assign(o,{x:e.x,y:e.y,h:aim,path:null});showFish(o);return
    }
    o.path={f,u:bounded(u.x,u.y,151),v:bounded(v.x,v.y,153),e,aim,start:t,d:2400+distance*2.1+j*75};
  });
}
function renderCurve(o,t){
  const P=o.path;
  if(!P)return false;
  const s=clamp((t-P.start)/P.d), j=s*s*(3-2*s), k=1-j;
  const {f,u,v,e}=P;
  o.x=k**3*f.x+3*k*k*j*u.x+3*k*j*j*v.x+j**3*e.x;
  o.y=k**3*f.y+3*k*k*j*u.y+3*k*j*j*v.y+j**3*e.y;
  const dx=k*k*(u.x-f.x)+2*k*j*(v.x-u.x)+j*j*(e.x-v.x),
        dy=k*k*(u.y-f.y)+2*k*j*(v.y-u.y)+j*j*(e.y-v.y);
  if(hypot(dx,dy)>.0005)o.h=atan2(dy,dx);
  const fin=sin(PI*s)*cos(s*TAU*4.8+o.index*.8),tail=sin(PI*s)*sin(s*TAU*4.8+o.index*.8);
  o.flex=tail*22;o.roll=fin*9;
  if(s>=1){o.path=null;o.flex=o.roll=0}
  return s<1
}
// Project the actual outer fins, nose and tail onto the line between the koi.
// Elbows and tail tips never pass through the other fish, even after a sharp trace.
const silhouette=[[-98,-24],[-98,24],[-64,-30],[-64,30],[-23,-58],[-23,58],[19,-30],[19,30],[47,-23],[47,23],[64,0]];
function reach(o,x,y){
  const c=cos(o.h),s=sin(o.h),u=x*c+y*s,v=y*c-x*s;
  return max(...silhouette.map(([a,b])=>a*u+b*v))*o.normal
}
function guard(){
  const [a,b]=school,dx=b.x-a.x,dy=b.y-a.y,d=max(.001,hypot(dx,dy));
  const e={x:dx/d,y:dy/d};
  if(d<.003){e.x=1;e.y=0}
  const r=reach(a,e.x,e.y)+reach(b,-e.x,-e.y)+6;
  if(d<r){
    const push=(r-d)/2;
    let p=bounded(a.x-e.x*push,a.y-e.y*push,153);
    let q=bounded(b.x+e.x*push,b.y+e.y*push,153);
    const k=max(0,r-length(sub(q,p)));
    if(k){
      p=bounded(p.x-e.x*k,p.y-e.y*k,153);
      q=bounded(q.x+e.x*k,q.y+e.y*k,153)
    }
    a.x=p.x;a.y=p.y;b.x=q.x;b.y=q.y
  }
}
function draw(t){
  raf=0;
  let active=false;
  for(const o of school)active=renderCurve(o,t)||active;
  guard();
  for(const o of school)showFish(o,o.flex||0,o.roll||0);
  ripples=ripples.filter(i=>{
    let dt=(t-i.at)/i.d;
    if(dt>=1){removeRipple(i);return false}
    i.b.forEach((b,j)=>{
      const z=clamp(dt*1.32-j*.13);
      b.setAttribute('r',6+z*(116-j*18));
      b.setAttribute('opacity',z>0?(1-z)*(.89-j*.12):0);
      b.setAttribute('stroke-width',.85+(1-z)*(.99-j*.17))
    });return true
  });
  stage.dataset.ripples=ripples.length;
  stage.dataset.state=active||ripples.length?'moving':'still';
  if(active||ripples.length)raf=requestAnimationFrame(draw)
}
function invoke(where,notify=true){
  const t=performance.now();
  curves(bounded(where.x,where.y,119),t);
  const rec=ripple(where,t,quiet.matches);
  if(!notify&&!quiet.matches)rec.d=1120;
  if(notify){
    lastNotice='';signals('水纹漾开，锦鲤游来了。')
  }
  if(quiet.matches){
    guard();school.forEach(o=>showFish(o));
    stage.dataset.state='still';clearTimeout(removeTimer);
    removeTimer=setTimeout(()=>{
      ripples.forEach(removeRipple);ripples=[];stage.dataset.ripples=0
    },rec.d)
  }else{
    stage.dataset.state='moving';if(!raf)raf=requestAnimationFrame(draw)
  }
}
function next(){
  const [x,y]=tugs[preset++%tugs.length];invoke({x,y})
}
function local(e){
  const m=svg.getScreenCTM();
  if(!m)return {x:0,y:0};
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());
  return bounded(p.x-X,(p.y-Y)/K,233)
}
grip.addEventListener('pointerdown',e=>{
  if(gesture||e.pointerType==='mouse'&&e.button!==0)return;
  stage.dataset.input='pointer';const pt=local(e);invoke(pt);
  gesture={id:e.pointerId,point:pt,t:performance.now()};
  grip.focus({preventScroll:true});grip.setPointerCapture(e.pointerId);e.preventDefault()
});
grip.addEventListener('pointermove',e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const p=local(e),t=performance.now();
  if(t-gesture.t>60&&length(sub(p,gesture.point))>24){
    gesture.point=p;gesture.t=t;invoke(p,false)
  }
});
for(const event of ['pointerup','pointercancel','lostpointercapture']){
  grip.addEventListener(event,e=>{if(gesture?.id===e.pointerId)gesture=null})
}
grip.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)next()});
grip.addEventListener('keydown',e=>{
  if(!e.repeat&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}
});
$('summon').addEventListener('click',next);
document.addEventListener('keydown',e=>{if(e.key==='Tab'||e.target===grip)stage.dataset.input='keyboard'});
quiet.addEventListener?.('change',()=>{
  if(!quiet.matches)return;
  cancelAnimationFrame(raf);raf=0;
  school.forEach(o=>{if(o.path){Object.assign(o,{x:o.path.e.x,y:o.path.e.y,h:o.path.aim,path:null});showFish(o)}});
  ripples.forEach(removeRipple);ripples=[];stage.dataset.ripples=0;stage.dataset.state='still';
});
window.addEventListener('pagehide',()=>{
  cancelAnimationFrame(raf);raf=0;
  school.forEach(o=>o.path=null);
  ripples.forEach(removeRipple);ripples=[];stage.dataset.ripples=0;stage.dataset.state='still';
});
function check(){
  const overflow=note.scrollHeight>note.clientHeight+2;
  note.tabIndex=overflow?0:-1;
  if(overflow)note.title='滚动阅读完整寄语';else note.removeAttribute('title')
}
new ResizeObserver(check).observe(note);
function apply(data){
  data=data||{};
  $('to').textContent=(data.name||'披萨')+'，生日快乐';
  note.textContent=data.blessing||'愿好运追着你游，也愿你慢慢享受每一寸光阴。';
  note.classList.toggle('long',note.textContent.length>53);
  $('signature').textContent=data.from?'— '+data.from:'';
  note.scrollTop=0;check()
}
apply(location.hash?{}:{from:'汉堡包'});window.CardHost.start(apply);
})();
