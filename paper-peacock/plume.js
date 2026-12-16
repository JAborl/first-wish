// Peacock paper theatre. All pieces are drawn here, including each cut feather.
// Shared local hinge: the ivory board never folds, only the feather joints move.
const $=id=>document.getElementById(id),paper=$('paper'),stage=$('stage'),fan=$('fan');
const ctx=paper.getContext('2d',{alpha:true}),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const {cos,sin,abs,min,max,PI,pow,round,hypot}=Math,TAU=2*PI,clamp=(v,l=0,h=1)=>max(l,min(h,v));
let c=ctx;
const path=(d,f,s,w=1)=>{const p=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}return p};
function ellipse(x,y,rx,ry,f,s,w=1,angle=0){const p=new Path2D();p.ellipse(x,y,rx,ry,angle,0,TAU);return path(p,f,s,w)}
const dot=(x,y,r,f,s,w)=>ellipse(x,y,r,r,f,s,w);
function ramp(g,colors){colors.forEach((item,i)=>Array.isArray(item)?g.addColorStop(...item):g.addColorStop(i/(colors.length-1),item));return g}
const grad=(x,y,u,v,...colors)=>ramp(c.createLinearGradient(x,y,u,v),colors);
const gold=(x,y,u,v)=>grad(x,y,u,v,'#8a5522','#e4b553','#fff1b5','#b87b29','#fff0b2','#b87932');
function shadow(b=0,x=0,y=0,color='rgba(20,53,45,.28)'){let s=c.getTransform().a||1;s=Math.abs(s);c.shadowBlur=b*s;c.shadowOffsetX=x*s;c.shadowOffsetY=y*s;c.shadowColor=b||x||y?color:'transparent'}
function at(x,y,a,fn,sx=1,sy=sx){c.save();c.translate(x,y);c.rotate(a);c.scale(sx,sy);fn();c.restore()}
function layer(x,y,w,h,scale,draw){
 const el=document.createElement('canvas');el.width=Math.ceil(w*scale);el.height=Math.ceil(h*scale);
 const prev=c;c=el.getContext('2d');c.setTransform(scale,0,0,scale,-x*scale,-y*scale);
 c.lineJoin='round';c.lineCap='round';draw();c=prev;
 return ()=>c.drawImage(el,x,y,w,h)
}
function seed(n){return()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296)}
function grain(p,x,y,w,h,num,randomSeed){const rand=seed(randomSeed);c.save();c.clip(p);
 for(let i=0;i<num;i++){c.fillStyle=rand()>.55?'#fff7cd36':'#2f39251b';c.fillRect(x+w*rand(),y+h*rand(),.65+rand(),.45+rand()*.56)}
 c.restore()
}
function star(x,y,r,f){at(x,y,0,()=>path('M0 -1Q.08 -.05 .7 0Q.08 .05 0 1Q-.08 .05 -.7 0Q-.08 -.05 0 -1Z',f),r)}
const foil='#dcc17b',dark='#133751';
const palettes=[
 ['#197159','#50a775','#89bc5d','#c3ce66','#5f9145','#145f4d'],
 ['#075949','#208772','#2b9a70','#9dbf50','#387e47','#125952'],
 ['#04434c','#0a6968','#24957d','#78a84b','#197558','#063d46'],
 ['#062e45','#08595d','#0f7d77','#2a9166','#186554','#052f45']
];
function feather(index,variant){
 const pal=palettes[index],glow=gold(-50,-370,39,-418),rand=seed(91+index*11+variant);
 const silhouette=new Path2D('M0 0Q-10 -91 -22 -188Q-27 -245 -41 -313Q-51 -351 -41 -384C-35 -409 -11 -430 0 -438C13 -427 34 -410 42 -381Q51 -356 40 -312Q27 -244 23 -184Q12 -92 0 0Z');
 const body=grad(-48,-350,49,-356,...pal);
 c.save();shadow(5,3.2,4,'#042f2e66');path(silhouette,body,glow,2.35);c.restore();
 c.save();c.clip(silhouette);
 path('M0 0L0 -441H64V4Z',grad(0,-427,27,-229,'#ddeb7548','#063c392e','#063c395e'));
 path('M-52 -397L0 -429L54 -394V-447H-51Z','#f9d57888');
 for(let sign of [-1,1]){
  c.save();c.scale(sign,1);
  for(let k=0;k<27;k++){
   const y=-81-k*9.3,w=(abs(y)/335)**.9*34+4;
   path('M1 '+y+' Q'+w*.7+' '+(y-15)+' '+(w+8)+' '+(y-55),null,k%4===0?'#fff6aaad':k%2?'#173d345c':'#d0ea996b',k%4===0?1.6:1);
  }
  for(let k=0;k<14;k++){
   const ang=-.13+k*.105;
   const xx=37*cos(ang),yy=-356-63*sin(ang);
   path('M'+xx+' '+yy+' l'+(cos(ang)*14)+' '+(-sin(ang)*21-12),null,k%2?'#6c722974':'#ffe9a98c',1.75);
  }
  path('M5 -162Q10 -238 34 -319M8 -230Q34 -286 37 -325',null,'#ffe395b5',1.15);
  c.restore();
 }
 c.restore();
 const e='M0 -303C-37 -319 -45 -353 -28 -387Q-17 -406 0 -420Q17 -406 28 -387C45 -353 37 -319 0 -303Z';
 path(e,grad(-32,-364,37,-356,'#9d631a','#f7c962','#fee9a3','#ca8636','#9c691f'),glow,1.7);
 path('M0 -308C-27 -322 -38 -353 -24 -384Q-15 -399 0 -412Q15 -399 24 -384C38 -353 27 -322 0 -308Z',grad(-27,-351,28,-369,'#184f49','#359263','#9bd372','#1b6c51'),'#fff1ae',1.55);
 path('M0 -316C-18 -326 -33 -348 -21 -375Q-15 -387 0 -398Q15 -387 21 -375C33 -348 18 -326 0 -316Z',grad(0,-389,8,-319,'#39acac','#077588','#053454'),'#c8cf6a',2);
 ellipse(0,-356,18,24,grad(-15,-360,9,-321,'#0d3449','#062441','#0f5980'),glow,1.7);
 path('M-13 -348Q-7 -325 10 -340Q-1 -328 -13 -348Z','#accc7b');
 ellipse(-6,-363,4,5.3,'#ddf5dfaa');dot(0,-392,1.9,'#fff3b7');
 for(const side of [-1,1])for(let j=0;j<8;j++)dot(side*(14+23*sin(.5+j*.29)),-399+j*10,1.1,'#fff5ba');
 path('M0 0Q-2 -154 0 -304',null,'#524a246b',4.2);path('M1 0Q-1 -154 1 -305',null,glow,2.25);
 for(let j=0;j<4;j++){let y=-289+j*20;dot(0,y,3-j*.31,'#ffe8ab','#896629',.55)}
 grain(silhouette,-46,-435,92,370,460,42+index*9+variant);
 if(variant===1)path(silhouette,'#193d2913');if(variant===2)path(silhouette,'#ffda6110')
}
function flower(x,y,r,color,angle=0){
 at(x,y,angle,()=>{
  for(let j=0;j<6;j++)at(0,0,j*PI/3,()=>{
   c.save();shadow(.11,.03,.05,'#172b234a');
   path('M0 0Q-.49 -.46 -.28 -.85Q-.09 -1.14 .08 -.99Q.49 -.83 .27 -.43Q.13 -.16 0 0',grad(0,-1,0,0,color[0],color[1],color[2]),'#f7e7ba',.025);
   c.restore();path('M-.01 0L-.12 -.77Q.12 -.44 0 0','#fff9da6a')
  });
  dot(0,0,.25,'#af632d');dot(0,-.05,.18,'#fbd06a');for(let i=0;i<8;i++)dot(cos(i*PI/4)*.21,sin(i*PI/4)*.21,.041,'#f9ed9e')
 },r)
}
const bloom=[['#fffef5','#f7f1d2','#ce945a'],['#fff2d3','#ecb698','#b36452'],['#fffdf7','#e1cce1','#9b7b99']];
function leaf(x,y,len,angle,shade=0){
 at(x,y,angle,()=>{
  path('M0 0C-22 -22 -23 -61 0 -100C18 -58 24 -31 0 0',shade?grad(-18,-48,18,-52,'#396b54','#89a85d','#49693d'):grad(-18,-44,19,-47,'#154e46','#448c64','#125841'),foil,.8);
  path('M0 0C18 -21 21 -59 0 -100V0','#243a2740');path('M0 0L0 -91',null,'#eef1a6',1.1)
 },len/100)
}
function flora(x,y,s,side){
 at(x,y,0,()=>{
  const foliage=[[-28,4,71,-1.37],[-21,1,84,-1.02],[-20,2,60,-.54],[13,5,89,.92],[15,6,89,1.25],[30,8,59,1.49],[20,6,66,.45],[-2,2,48,-.1]];
  foliage.forEach(([x,y,l,a],i)=>leaf(x,y,l,a,i%2));
  flower(-29,-16,18,bloom[2],-.21);flower(26,-10,17,bloom[1],.13);flower(-2,-20,24,bloom[0],-.09);
  flower(-50,-8,9,bloom[0],.34);flower(47,-5,10,bloom[2],.18)
 },s*side,s)
}
function board(){
 const p=new Path2D('M-468 -291H468V291H-468Z');
 c.save();c.transform(.934,.043,-.213,.36,0,107);
 c.save();c.translate(0,13);shadow(32,2,29,'#1c472a43');path(p,'#c8c2a5');c.restore();
 c.save();c.translate(0,7);path(p,'#fbf8e9','#b7b998',2);c.restore();
 path(p,grad(-252,-283,140,322,'#d6e5c7','#ebefd6','#f7f5dc','#e3ebcf'),'#b3bc91',2);
 c.save();c.clip(p);
 path('M-468 0H468V291H-468Z','#fff9e970');
 path('M-468 -42H468V53H-468Z',grad(0,-41,0,53,'#f9ffef00','#64714325','#fffdee70','#fffde800'));
 path('M-467 0H467',null,'#9d9d78',2);
 const line=gold(-410,-260,430,279);
 for(let u of [0,7]){const g=new Path2D();g.roundRect(-451+u,-273+u,902-u*2,546-u*2,10);path(g,null,line,u?1.5:3.4)}
 for(let sx of [-1,1])for(let sy of [-1,1])at(418*sx,231*sy,0,()=>{
  path('M-103 3Q-35 0 -39 -39Q-34 -62 -13 -55Q8 -45 -5 -28Q-19 -15 -25 -31Q-23 -45 -14 -39M-8 -108Q-1 -73 -29 -86Q-43 -97 -37 -107M-36 -42Q-59 -16 -78 -44Q-90 -70 -65 -73Q-46 -72 -51 -54Q-57 -41 -66 -54',null,'#b48c4b',2.5);
  star(0,0,12,'#bb8b3b')
 },sx,sy);
 for(let r of [192,213,218])ellipse(0,0,r*1.27,r*.78,null,'#c7aa6c',1.9);
 for(let k=0;k<36;k++){
  const a=k*PI/18;dot(258*cos(a),159*sin(a),2.6,'#b59456');
 }
 c.restore();grain(p,-465,-287,934,578,9800,28);
 c.restore();
 flora(-303,153,1,-1);flora(299,176,1,1)
}
function portrait(){
 // Two gold feet cut from the same card, staying on the plinth.
 c.save();shadow(5,1,4,'#0f291d5e');
 for(let side of [-1,1])at(side*20-3,0,0,()=>{
  path('M0 42L3 81L-1 107L13 116M-1 107L-20 116M-1 107L-4 119',null,'#735028',7.7);
  path('M0 42L3 81L-1 107L13 116M-1 107L-20 116M-1 107L-4 119',null,gold(-13,61,15,90),5.2)
 });c.restore();
 for(let i=-2;i<=2;i++)at(-43,-175,-.22+i*.32,()=>{
  const y=-58+abs(i)*2;
  path('M0 0L0 '+y,null,'#203f50',2.8);path('M1 0L1 '+y,null,'#d7bc70',.8);
  ellipse(0,y,7.9,11,'#0d7581','#ffd37e',1.9);ellipse(-1,y,4,6,'#06305b');dot(-3,y-3,1.4,'#fff5bf')
 });
 const outline='M-47 -193C-68 -193 -83 -176 -79 -152C-72 -121 -46 -106 -56 -79C-63 -57 -95 -12 -78 26Q-66 61 -19 71Q17 79 54 51L104 11Q90 -31 49 -53Q1 -73 -20 -104C-33 -126 -10 -147 -17 -169Q-22 -192 -47 -193Z';
 c.save();shadow(12,8,12,'#06282199');
 path(outline,grad(-92,-32,66,-33,'#0a284a','#135384','#167193','#073c69','#04273b'),gold(-61,-175,74,67),3.8);c.restore();
 c.save();c.clip(new Path2D(outline));
 path('M-76 -159Q-56 -140 -44 -120T-48 -64Q-92 -10 -56 33Q-36 57 -14 76L-96 50L-96 -160Z',grad(-68,-160,-66,49,'#327bac','#409db1','#114981','#102857'));
 path('M-56 -136Q-31 -121 -33 -98Q-34 -42 -59 -14Q-20 -37 -26 -96Q-27 -126 -56 -136','#a3eacf4d');
 for(let j=0;j<14;j++){
  const y=-125+j*13.6;
  for(let i=-5;i<=4;i++){
   const x=(i+(j%2)*.5)*17-9;
   path('M'+x+' '+y+'q9 19 18 0',null,j%2?'#5ac3b493':'#a2d8bb70',1.45)
  }
 }
 c.restore();grain(new Path2D(outline),-88,-190,191,264,1400,9);
 const wing='M-21 -13Q-7 -72 56 -46Q91 -30 125 19Q88 17 49 42Q-2 71 -21 26Q-29 9 -21 -13Z';
 c.save();shadow(5,3,4,'#06282177');path(wing,grad(4,-51,9,54,'#1a6353','#1b9785','#07737a','#073951'),gold(0,-47,96,24),3.4);c.restore();
 c.save();c.clip(new Path2D(wing));
 for(let k=0;k<8;k++){
  const y=-30+k*10;
  at(1,y,-.38+.076*k,()=>{
   path('M0 0Q30 -28 116 -2Q28 16 0 0',grad(0,-8,100,-5,'#f0bf70','#c8783a','#93412e'),gold(0,-13,100,10),2);
   path('M5 0L97 -3',null,'#f1c57a',1.2)
  })
 }
 for(let j=0;j<5;j++)for(let i=3;i>=0;i--){
  at(-21+i*12+(j%2)*7,-40+j*18,.02,()=>{
    path('M0 0Q11 -18 24 -4Q22 11 9 12Q1 8 0 0',grad(0,-8,14,12,'#6cc0a1','#107775','#114552'),foil,1.3)
  })
 }
 c.restore();path(wing,null,gold(0,-47,96,24),3);
 // Forehead crescent, eye mask and angular beak.
 path('M-76 -169C-66 -190 -36 -190 -22 -171C-38 -173 -47 -171 -58 -163Z','#fff8df');
 path('M-80 -154Q-65 -147 -42 -163Q-30 -167 -18 -163Q-32 -144 -65 -138Z','#fbf9dd');
 path('M-78 -167Q-58 -176 -40 -168L-25 -167Q-51 -163 -61 -155L-79 -155Z','#061d36');
 dot(-58,-164,7.9,'#052036','#f6d583',1.9);dot(-60,-166,2.15,'#fffdf2');
 path('M-79 -165Q-89 -161 -105 -143Q-94 -147 -76 -146Z',gold(-94,-165,-90,-143),'#9e6a34',1.1);
 path('M-102 -145L-75 -153L-76 -146Z','#a45c2c');
 path('M-72 -134Q-39 -129 -22 -143',null,'#92dbc9',2.6);
 path('M-66 -125Q-38 -115 -23 -133',null,foil,1.55)
}
function base(){
 board();
 c.save();c.translate(0,113);c.scale(1,.27);
 const g=ramp(c.createRadialGradient(0,0,3,0,0,301),['#0d302770','#36543938','#182d2000']);
 ellipse(0,0,302,304,g);c.restore();
 ellipse(0,112,143,26,'#99a36e','#c7aa63',2);
 ellipse(0,104,143,26,grad(-151,121,121,78,'#4e8763','#a6bf7b','#dfe5b3'),foil,2);
 ellipse(0,104,130,20,null,'#f7e6ae',2)
}
function foreground(){
 for(const s of [-1,1]){
  at(0,0,0,()=>{leaf(70,101,144,1.33);leaf(76,101,107,1.08,1);leaf(92,103,112,1.62,1)},s,1);
 }
 c.save();shadow(6,1,3,'#142e2647');portrait();c.restore();
 for(const s of [-1,1]){
  flora(122*s,113,.75,s);
  leaf(41*s,121,69,s*1.42,1);
  flower(72*s,109,s<0?15:12,bloom[s<0?1:2],s*.6);
  flower(55*s,116,8.2,bloom[0],s*.71)
 }
}
let pieces,stageW=0,stageH=0;
function prepare(){
 const variants=palettes.map((_,i)=>[0,1,2].map(v=>layer(-58,-450,116,458,1.8,()=>feather(i,v))));
 const rows=[
  {count:19,radius:446,angle:1.575,width:1.01},
  {count:16,radius:354,angle:1.595,width:.95},
  {count:13,radius:272,angle:1.632,width:.91},
  {count:10,radius:190,angle:1.684,width:.80}
 ];
 let blades=[];rows.forEach(({count,radius,angle,width},row)=>{
  const order=Array.from({length:count},(_,i)=>i).sort((i,j)=>abs(j-(count-1)/2)-abs(i-(count-1)/2));
  for(const i of order){
   const u=2*i/(count-1)-1,scale=1-.045*u*u;
   blades.push({sprite:variants[row][(i+row)%3],u,a:angle*u,w:width,h:radius/438*scale,row})
  }
 });
 pieces={base:layer(-540,-48,1080,335,1.6,base),body:layer(-247,-264,494,419,2.3,foreground),blades}
}
function draw(p,glint=-2){
 c=ctx;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,paper.width,paper.height);
 const scale=min(paper.width/1080,paper.height/707);
 c.setTransform(scale,0,0,scale,paper.width/2,paper.height/2+scale*90);
 c.imageSmoothingEnabled=true;
 pieces.base();
 // Contact shadow under the hinge becomes wider as each layer fans out.
 c.save();c.translate(12,69);c.scale(.74+p*.42,.18);
 const g=ramp(c.createRadialGradient(0,0,1,0,0,371),['#0f472f5c','#103f2d32','#07322200']);
 ellipse(0,0,370,371,g);c.restore();
 c.save();c.translate(10,29);c.transform(.992,-.009,.022,.984,0,0);
 for(const b of pieces.blades){
  const opening=.465+.03*b.row+(1-.465-.03*b.row)*p;
  const angle=b.a*opening;
  c.save();c.rotate(angle);c.scale(b.w,b.h);b.sprite();
  if(glint>-1.13){
   const wave=clamp(1-abs(b.u-glint+.07*b.row)*5);
   if(wave>.03){
    c.globalAlpha=.81*wave;
    star(-9,-370,9+wave*6,'#fffbca');star(19,-324,7,'#fffce5')
   }
  }
  c.restore()
 }
 c.restore();pieces.body()
}
let progress=0,done=false,pointer=null,animation=null,frame=0,visible=true,changed=true,greeting={};
const wording=()=>{
 const name=String(greeting.name||'').trim(),from=String(greeting.from||'').trim();
 $('to').textContent=name?name+'，生日快乐':'生日快乐';
 $('signature').textContent=from?'— '+from:'';
 $('note').textContent=done?(String(greeting.blessing||'').trim()||'愿你自在舒展，光彩如初。'):'左右轻拖尾羽，展开祝福。';
 fan.querySelector('span').textContent=done?'再展一次':'一键展屏'
};
function metadata(){
 const value=round(progress*100);
 stage.dataset.state=pointer?'dragging':animation?'fanning':progress>=.999?'spread':progress?'partial':'ready';
 stage.dataset.motion=animation||pointer?.moved?'moving':'still';
 paper.setAttribute('aria-valuenow',String(value));
 paper.setAttribute('aria-valuetext','雀屏展开 '+value+'%')
}
function request(){
 changed=true;
 if(!frame&&visible&&!document.hidden&&stageW&&stageH)frame=requestAnimationFrame(tick)
}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
function settle(to){
 progress=to;
 if(progress>.999){progress=1;done=true}
 metadata();wording();request()
}
function glide(to,replay=false){
 if(pointer)return;
 if(reduced.matches){animation=null;settle(to);return}
 animation={start:null,from:progress,to,replay,duration:replay?2050:Math.max(365,1350*abs(to-progress))};
 metadata();request()
}
const ease=t=>t*t*(3-2*t);
function tick(t){
 frame=0;let gleam=-2;
 if(!visible||document.hidden||!stageW||!stageH)return;
 if(animation){
  const a=animation;
  if(a.start===null)a.start=t;
  const f=clamp((t-a.start)/a.duration);
  if(a.replay){
   progress=f<.37?a.from*(1-ease(f/.37)):ease((f-.37)/.63)
  }else progress=a.from+(a.to-a.from)*ease(f);
  if(a.to===1&&f>.56)gleam=-1.15+2.5*(f-.56)/.44;
  changed=true;
  if(f===1){
   animation=null;settle(a.to)
  }else request();
 }
 if(changed){draw(progress,gleam);metadata();changed=false}
}
function resize(){
 stageW=paper.clientWidth;stageH=paper.clientHeight;
 if(!stageW||!stageH){stop();return}
 const ratio=min(2.75,max(1.75,devicePixelRatio||1),1850/max(stageW,stageH));
 const w=round(stageW*ratio),h=round(stageH*ratio);
 if(paper.width!==w||paper.height!==h){paper.width=w;paper.height=h}
 request()
}
paper.addEventListener('pointerdown',e=>{
 if(pointer||e.button!==0)return;
 animation=null;paper.setPointerCapture(e.pointerId);
 const b=paper.getBoundingClientRect();
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,side:e.clientX<b.left+b.width/2?-1:1,from:progress,moved:false,dir:0};
 paper.classList.add('drag');metadata()
});
paper.addEventListener('pointermove',e=>{
 const q=pointer;if(!q||e.pointerId!==q.id)return;
 const dx=e.clientX-q.x,dy=e.clientY-q.y;
 if(!q.moved&&abs(dx)<3)return;
 if(!q.moved){
  q.dir=progress<.15?Math.sign(dx)||q.side:progress>.85?-Math.sign(dx)||q.side:q.side;
  q.moved=true
 }
 progress=clamp(q.from+dx*q.dir/max(52,min(stageW,stageH*1.5)*.28));
 request()
});
function finish(e,cancel=false){
 if(!pointer||e.pointerId!==pointer.id)return;
 const q=pointer;pointer=null;paper.classList.remove('drag');
 if(!q.moved&&!cancel)glide(1,progress>=.999);
 else if(!cancel&&progress>.962&&progress<1)glide(1);
 else settle(progress<.014?0:progress)
}
paper.addEventListener('pointerup',e=>finish(e));
for(const type of ['pointercancel','lostpointercapture'])paper.addEventListener(type,e=>finish(e,true));
function show(){glide(1,progress>.999)}
fan.onclick=show;
paper.addEventListener('keydown',e=>{
 if(e.key==='End'){e.preventDefault();if(!e.repeat&&progress<1)glide(1);return}
 if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)show();return}
 const d={ArrowLeft:-.1,ArrowDown:-.1,ArrowRight:.1,ArrowUp:.1,PageUp:.25,PageDown:-.25,Home:-1}[e.key];
 if(typeof d==='number'){e.preventDefault();animation=null;settle(clamp(round((progress+d)*100)/100))}
});
new ResizeObserver(resize).observe(paper);
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();else stop()}).observe(stage);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else request()});
addEventListener('pagehide',stop);addEventListener('pageshow',request);
reduced.addEventListener?.('change',()=>{if(reduced.matches&&animation){const end=animation.to;animation=null;settle(end)}});
function apply(d){greeting=d||{};wording();request()}
prepare();apply(location.hash?{}:{name:'披萨',from:'汉堡包'});resize();window.CardHost.start(apply);
