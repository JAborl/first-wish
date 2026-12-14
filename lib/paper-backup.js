(()=>{
const $=id=>document.getElementById(id), kind=document.body.className;
const [edition,prompt,copy,action]={
 bloom:['FLEUR','为你种下了一整个春天','愿你永远有勇气，按自己的花期开。','让花盛开'],
 orbit:['LUNA','距离地球 384,400 公里的一封信','宇宙这么大，能和你在同一颗星球上过生日，真好。','点亮月球'],
 vinyl:['SIDE A','为你压制的唯一一张唱片','有你在的日子，每一面都值得循环播放。','播放这一面'],
 cake:['WISH','三支蜡烛，三个愿望','一愿你健康，二愿你自在，三愿明年还能陪你吹蜡烛。','吹灭蜡烛'],
 shell:['TIDAL','海浪把一件礼物送到了岸边','那些无人看见的努力，都在慢慢变成珍珠。','打开贝壳']
}[kind];
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const defs='<defs><radialGradient id="gold" cx=".32" cy=".27" r=".75"><stop stop-color="#fff"/><stop offset=".55" stop-color="#fff0b9"/><stop offset="1" stop-color="#ef9b65"/></radialGradient><linearGradient id="pink" x2=".7" y2="1"><stop stop-color="#fff4dc"/><stop offset=".6" stop-color="#ff9a94"/><stop offset="1" stop-color="#b93865"/></linearGradient></defs>';
const sparkle=many(19,i=>`<path class="twinkle" d="M0 -5 Q0 0 4 0 Q0 0 0 5 Q0 0 -4 0 Q0 0 0 -5" transform="translate(${13+i*131%273} ${13+i*83%198})" style="animation-delay:-${i*.3}s" fill="currentColor"/>`);
const illustrations={
 bloom:[[85,112],[205,101],[107,61],[164,49],[150,119]].map(([x,y],i)=>`<path d="M150 213 Q${x} 158 ${x} ${y}" stroke="#477057" stroke-width="4" fill="none"/><g transform="translate(${x} ${y})"><g class="petal" style="transition-delay:${i*.09}s">${many(10,j=>`<ellipse ry="21" rx="12" cy="-21" transform="rotate(${j*36})" fill="${i%2?'#fff2cd':'url(#pink)'}" stroke="#d7626926"/>`)}${circle(0,0,13,'url(#gold)')}</g></g>`).join('')+'<path d="M150 184Q98 133 55 165Q94 201 150 184Q197 130 244 154Q216 193 150 184" fill="#538265"/><path d="M150 189q-58 -28 -39 7q8 11 39 -7q63 -34 39 6q-12 10 -39 -6l-23 32m23 -32l22 32" fill="#da4361" stroke="#da4361" stroke-width="5"/>',
 orbit:circle(150,115,89,'#ffe4a318')+circle(150,115,73,'url(#gold)')+many(9,i=>circle(112+i*37%75,65+i*63%98,4+i,'#bb6b4826'))+'<ellipse cx="150" cy="115" rx="137" ry="41" transform="rotate(-23 150 115)" stroke="#fff7cc" fill="none"/><g class="sat"><path d="M58 124L99 98L82 144L72 126Z" fill="#fff"/><path d="M72 126L99 98L77 130L72 143Z" fill="#f89191"/></g>',
 vinyl:'<rect x="21" y="12" width="258" height="206" rx="17" fill="#aa3938"/><g class="spin">'+circle(132,115,95,'#271f30')+many(22,i=>`<circle cx="132" cy="115" r="${34+i*2.7}" fill="none" stroke="#fff2da30"/>`)+'<path d="M132 115L53 67L88 33Z M132 115L186 192L221 145Z" fill="#ffffff28"/>'+circle(132,115,37,'#ffb668')+circle(132,115,6,'#4a1421')+'</g><path d="M249 51V130L206 173" stroke="#ffddb5" stroke-width="8" fill="none"/>'+circle(249,51,14,'url(#gold)'),
 cake:'<ellipse cx="150" cy="192" rx="126" ry="23" fill="#fff4e5"/><rect x="55" y="92" width="190" height="104" rx="24" fill="url(#pink)"/><path d="M55 150H245" stroke="#fff6d5" stroke-width="11"/><path d="M55 104 Q54 72 150 75 Q246 72 245 104 Q240 149 211 112 Q190 164 166 112 Q149 147 123 111 Q95 161 80 113 Q54 140 55 104" fill="#fffaf0"/>'+many(3,i=>`<g transform="translate(${103+i*47} ${i===1?-10:0})"><rect x="-6" y="43" width="12" height="53" rx="4" fill="${['#ed6892','#7f87df','#68bfa8'][i]}"/><path class="flame" d="M0 12Q-21 39 0 43Q20 39 0 12" fill="url(#gold)" stroke="#ff9760"/></g>`),
 shell:many(12,i=>`<circle cx="${22+i*71%262}" cy="${10+i*49%192}" r="${3+i%6}" fill="#fff1" stroke="#fff7"/>`)+'<g class="lid">'+many(11,i=>`<ellipse cx="150" cy="108" rx="29" ry="88" transform="rotate(${i*13-65} 150 168)" fill="url(#pink)" stroke="#ffeddb" stroke-width="2"/>`)+'</g><g class="pearl">'+circle(150,134,36,'url(#gold)')+'</g><path d="M40 142Q150 196 260 142Q229 222 150 210Q68 220 40 142" fill="url(#pink)" stroke="#ffe7c1" stroke-width="3"/>'
};
$('edition').textContent=edition;
const main=document.querySelector('main'), art=$('art');
const stage=document.createElement('div');stage.id='stage';
stage.innerHTML=`<div id="book">
 <div class="paper wall"><div class="sky"><svg viewBox="0 0 300 230">${sparkle}</svg></div>
 <div class="reverse">✦<small>${edition} · FOR YOU</small><strong id="backName"></strong></div></div>
 <div class="hinge"><div class="paper cover"><div class="reverse">Happy<br>Birthday<small>✦　${edition}　✦</small></div></div></div>
 <div class="portrait stand"><div class="photo"><img id="portrait" alt="生日照片" hidden draggable="false"><div class="placeholder">✦<br>Make<br>a wish</div><small>Happy Birthday</small></div><div class="photo back">♡</div></div>
 <div class="trim stand">✦</div><div class="trim stand second">✧</div>
</div>`;
main.prepend(stage);
const book=$('book'),wall=book.querySelector('.wall');
wall.append(document.querySelector('header'),$('to'));
book.querySelector('.cover').append($('signature'));
art.classList.add('stand');book.append(art);
const hint=document.createElement('div');hint.className='hint';hint.textContent='上下左右拖动旋转 · 轻点卡片互动';
main.insertBefore(hint,main.querySelector('section'));
const nav=document.createElement('nav');
nav.innerHTML='<button id="fold">合上</button>';nav.append($('action'));main.append(nav);

// 把插画拆成不同深度的纸片，保留各自的动画。
const src=document.createElementNS('http://www.w3.org/2000/svg','svg');
src.innerHTML=illustrations[kind];
const pieces=[...src.children];
const groups={
 bloom:[2,4,6,8], orbit:[11,12], vinyl:[1,2], cake:[4,5], shell:[12,13,14]
}[kind];
let start=0;
[...groups,pieces.length].forEach((end,i)=>{
 const cut=document.createElement('span');cut.className='cut';
 cut.style.transform='translateZ('+i*9+'px)';
 const layer=pieces.slice(start,end).map(el=>el.outerHTML).join('');start=end;
 cut.innerHTML=('<svg viewBox="0 0 300 230" aria-hidden="true">'+defs+'<g class="float">'+layer+'</g></svg>').replaceAll('gold','gold'+i).replaceAll('pink','pink'+i);
 art.append(cut);
});
let pitch=-22,yaw=-17,scale=1,drag=null,moved=false,closed=false;
function draw(){
 book.style.transform='scale3d('+[scale,scale,scale].join(',')+') rotateX('+pitch+'deg) rotateY('+yaw+'deg) translateZ('+(closed?0:-145)+'px)';
}
new ResizeObserver(()=>{
 scale=Math.min(stage.clientWidth/466,stage.clientHeight/465,1.32);draw()
}).observe(stage);
function ease(){
 book.style.transition='transform .55s cubic-bezier(.22,.7,.25,1)';
 draw();
}
window.resetCard=()=>{const nearest=(a,target)=>target+360*Math.round((a-target)/360);
 pitch=nearest(pitch,closed?-6:-22);yaw=nearest(yaw,closed?-8:-17);ease()};
function fold(){
 closed=!closed;book.classList.toggle('closed',closed);
 $('fold').textContent=closed?'翻开':'合上';$('action').hidden=closed;
 window.resetCard();cardTone(closed?330:660);
}
$('fold').onclick=fold;
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,pitch,yaw};moved=false;
 stage.setPointerCapture(e.pointerId);book.style.transition='none';
};
stage.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!moved&&Math.hypot(dx,dy)<6)return;
 moved=true;
 yaw=drag.yaw+dx*360/Math.min(375,stage.clientWidth*.84);
 pitch=drag.pitch-dy*360/Math.min(375,stage.clientHeight*.84);
 draw();
};
stage.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 drag=null;
 if(!moved){if(closed)fold();else play()}
};
stage.onlostpointercapture=stage.onpointercancel=()=>{drag=null};
art.onclick=e=>{if(!e.detail){if(closed)fold();else play()}};
function portrait(){
 const img=$('portrait'),has=typeof data.photo==='string'&&/^data:image\/(jpeg|png|webp);base64,/.test(data.photo);
 if(has&&img.getAttribute('src')!==data.photo)img.src=data.photo;
 img.hidden=!has;
 book.querySelector('.placeholder').hidden=has;
 $('backName').textContent='To '+(data.name||'披萨');
 $('to').style.fontSize=(data.name||'').length>5?'19px':'26px';
 $('signature').style.fontSize=(data.from||'').length>8?'16px':'22px';
}
let data={},step=0;
function paint(){
 portrait();
 const open=step===(kind==='cake'?3:1);
 document.body.classList.toggle('open',open);
 $('to').textContent=(data.name||'披萨')+'，生日快乐';
 $('note').textContent=open?data.blessing||copy:prompt;
 $('signature').textContent='From  '+(data.from??'汉堡包');
 $('action').textContent=open?'再玩一次':action+(kind==='cake'?' · '+(3-step):'');
 document.querySelectorAll('.flame').forEach((el,i)=>el.classList.toggle('out',i<step));
}
function play(){
 if(document.body.classList.contains('open')){step=0;paint();return}
 step++;paint();
 const notes=kind==='vinyl'?[0,0,2,0,5,4,null,0,0,2,0,7,5,null,0,0,12,9,5,4,2,null,10,10,9,5,7,5]:({shell:[12,9,7,4,12],bloom:[0,4,7,11,12],orbit:[0,7,14,19],cake:[step*3,step*3+7]})[kind];
 notes.forEach((n,i)=>{if(n!=null)cardTone(329.63*2**(n/12),i*(kind==='vinyl'?.23:.12),.52)});
 if(document.body.classList.contains('open'))for(let i=0;i<24;i++){
 const dot=document.createElement('i');dot.style.cssText='position:fixed;top:48%;left:50%;color:inherit;pointer-events:none';dot.textContent=i%2?'✦':'·';document.body.append(dot);
 dot.animate([{transform:'scale(.1)'},{transform:'translate('+Math.cos(i)*44+'vw,'+Math.sin(i)*38+'vh) rotate(180deg)',opacity:0}],{duration:1050+i*21,easing:'ease-out'}).onfinish=()=>dot.remove()
 }
}
$('action').onclick=play;paint();
CardHost.start(d=>{data=d;paint()});
})();
