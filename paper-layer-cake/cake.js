// 38 · 层层甜意. Original paper patisserie art, drawn with no external assets.
const $=id=>document.getElementById(id), main=document.querySelector('main'), stage=$('stage'), can=$('worktop'), g=can.getContext('2d');
const {PI,sin,cos,min,max,abs,hypot,round}=Math, TAU=2*PI, W=1080,H=756;
const quiet=matchMedia('(prefers-reduced-motion: reduce)'), clamp=(x,a=0,b=1)=>max(a,min(x,b)), mix=(a,b,t)=>a+(b-a)*t;
const soft=t=>t*t*(3-2*t);
const Q=d=>typeof d==='string'?new Path2D(d):d;
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}}
function surf(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const cx=c.getContext('2d');cx.lineJoin='round';cx.lineCap='round';draw(cx);return c}
function fill(cx,p,c){cx.fillStyle=c;cx.fill(Q(p))}
function stroke(cx,p,c,w=1){cx.lineWidth=w;cx.strokeStyle=c;cx.stroke(Q(p))}
function oval(cx,x,y,a,b,c,r=0){cx.beginPath();cx.ellipse(x,y,a,b,r,0,TAU);cx.fillStyle=c;cx.fill()}
function line(cx,x,y,u,v,c,w=1){cx.beginPath();cx.moveTo(x,y);cx.lineTo(u,v);cx.lineWidth=w;cx.strokeStyle=c;cx.stroke()}
function rect(x,y,w,h,r){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function grad(cx,x,y,u,v,colors){const gr=cx.createLinearGradient(x,y,u,v);colors.forEach((c,i)=>gr.addColorStop(i/(colors.length-1),c));return gr}
const dust=surf(129,129,cx=>{
  const r=rng(9927);
  for(let i=0;i<6000;i++){
    const x=r()*129,y=r()*129,a=.025+r()*.18,v=r()>.44;
    cx.fillStyle=v?'rgba(82,53,46,'+a+')':'rgba(255,246,221,'+(a*1.5)+')';
    cx.fillRect(x,y,.30+r()*1.35,.39+r()*.9)
  }
});
function texture(cx,x,y,w,h,a=.63){cx.save();cx.globalAlpha*=a;cx.fillStyle=cx.createPattern(dust,'repeat');cx.fillRect(x,y,w,h);cx.restore()}
function cross(cx,x,y,r,c){
  fill(cx,'M'+x+' '+(y-r)+'Q'+x+' '+y+' '+(x+r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y+r)+'Q'+x+' '+y+' '+(x-r)+' '+y+'Q'+x+' '+y+' '+x+' '+(y-r)+'Z',c)
}
const sponge=surf(460,255,cx=>{
  cx.translate(230,58);
  const body=Q('M-200 -4 C-201 10 -197 100 -194 125 C-186 190 184 187 194 126 L200 -1 Q5 27 -200 -4Z');
  const baseRim='M-201 122C-200 181 192 189 200 126L200 141C198 196 -200 188 -201 142Z';
  fill(cx,baseRim,grad(cx,-195,100,195,159,['#663b36','#b48558','#f3d098','#a87c55','#63463c']));
  fill(cx,body,grad(cx,-199,26,200,128,['#8e523b','#d08c56','#f3c47c','#efb77b','#b4764f']));
  cx.save();cx.clip(body);
  const bands=[
    [4,20,['#b47b59','#f6d5a2','#fff4d5','#e4bc92','#b97e63']],
    [41,20,['#7f4050','#ac5559','#c77273','#b85b62','#924e59']],
    [62,16,['#d19d69','#f9dca9','#fff2d4','#f2d0a6','#ad795d']],
    [103,17,['#b07752','#e5b586','#fff0ce','#f2cb9a','#9c624e']]
  ];
  for(const [y,d,colors] of bands){
    fill(cx,'M-207 '+y+'Q-1 '+(y+77)+' 207 '+(y+1)+'L207 '+(y+d)+'Q0 '+(y+d+79)+' -206 '+(y+d)+'Z',grad(cx,-208,y+23,210,y+33,colors));
    stroke(cx,'M-205 '+(y+d)+'Q0 '+(y+d+77)+' 205 '+(y+d+1),'#81524278',1.5);
    stroke(cx,'M-199 '+(y+2)+'Q0 '+(y+74)+' 199 '+(y+3),'#fff3d68f',1.15)
  }
  const r=rng(7964);
  for(let j=0;j<1080;j++){
    const x=(r()-.5)*408,y=10+r()*145,size=.44+r()*1.75;
    oval(cx,x,y,size,size*(.43+r()*.4),j%3?'#784b3548':'#fff7c893',-.31);
    if(j%6===0)oval(cx,x+.9,y+.8,size*.64,size*.45,'#f4d099aa',-.31)
  }
  const grainLines=['M-177 23Q-182 58 -170 120','M-111 37Q-118 89 -106 151','M38 52Q30 104 40 159','M127 29Q123 85 132 143'];
  for(const l of grainLines)stroke(cx,l,'#ac795c38',3.5);
  texture(cx,-211,-17,423,188,.74);cx.restore();
  stroke(cx,body,'#81513b',1.8);
  const rim=new Path2D();rim.ellipse(0,0,200,52,0,0,TAU);fill(cx,rim,grad(cx,-139,-41,136,36,['#e1ab76','#f8d59a','#fff1c9','#edbd80','#d79a68']));
  stroke(cx,rim,'#b6845b',1.7);
  cx.save();cx.clip(rim);texture(cx,-204,-59,410,119,.84);cx.restore();
  stroke(cx,'M-194 2C-165 65 157 62 197 -2','#fff0c7',3.2);
  stroke(cx,'M-147 -4C-127 -28 45 -44 145 -25','#b78659ad',1.65);
  stroke(cx,'M-127 17C-95 31 47 40 124 22','#fff4d0ac',2.2)
});
function berry(cx,x,y,s,a,p){
  cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(s,s);
  const silhouette='M-24 -16C-17 -27 -4 -25 0 -22C13 -28 27 -22 29 -7C34 8 16 29 4 41C-3 43 -31 11 -31 -4Q-31 -12 -24 -16Z';
  cx.save();cx.translate(2,5);fill(cx,silhouette,'#68373c73');cx.restore();
  const pal=p?['#c65a60','#efb7a1','#d16f74','#883a47']:['#703245','#e68c85','#be4b63','#813347'];
  fill(cx,silhouette,grad(cx,-25,-13,22,25,pal));stroke(cx,silhouette,'#823f4a',1.0);
  const right='M0 -21Q14 -3 4 40Q30 17 29 -6Q25 -29 0 -21Z';fill(cx,right,'#8c355334');
  stroke(cx,'M-19 -13Q-27 -3 -20 10','#f4bea1a8',2);
  cx.save();cx.clip(Q(silhouette));
  texture(cx,-32,-26,65,71,.57);
  for(let j=0;j<5;j++){
    const row=[-12,-4,6,15,24][j],n=j>=3?3:5;
    for(let k=0;k<n;k++){
      const u=(k-(n-1)/2)*8+(j%2?3:-1),v=row+abs(u)*.12;
      oval(cx,u+.4,v+.6,1.9,1.15,'#713a486e',.80);oval(cx,u,v,1.34,.83,'#fee0ae',.80)
    }
  }cx.restore();
  fill(cx,'M0 -18L-19 -21Q-11 -25 -2 -24L-9 -35Q-1 -33 3 -25L9 -39Q13 -30 8 -24L23 -29Q19 -20 11 -18L18 -14Q5 -12 0 -18Z',grad(cx,-11,-30,17,-20,['#d3c392','#8d986c','#52664f']));
  stroke(cx,'M-5 -23L9 -33','#ded0a2',1.45);cx.restore()
}
function pipe(cx,x,y,s,a=0){
  cx.save();cx.translate(x,y);cx.scale(s,s);cx.rotate(a);
  const p='M-30 21Q-43 13 -32 2Q-34 -12 -20 -15Q-17 -29 -5 -27Q2 -38 12 -27Q28 -29 31 -15Q42 -6 38 8Q39 24 26 27Q-15 35 -30 21Z';
  cx.save();cx.translate(2,4);fill(cx,p,'#8a614753');cx.restore();
  fill(cx,p,grad(cx,-25,-26,26,28,['#fff5dc','#fff6e3','#e5c6a2','#bf9578']));
  for(const d of ['M-26 17Q-6 19 5 -22','M-16 26Q12 18 13 -22','M7 27Q28 17 26 -12','M-33 8Q-13 8 -12 -23'])stroke(cx,d,'#ae7f687c',1.65);
  stroke(cx,'M-28 -6Q-20 -14 -14 -16 M2 -23L11 -25','#fff7e6',1.8);cx.restore()
}
const cream=surf(456,204,cx=>{
  cx.translate(228,120);
  // The frosting skirt overlaps the cake's top edge without floating.
  const disk='M-202 20Q-198 -31 -6 -37Q164 -39 201 6L203 24Q199 41 185 46L179 39Q167 50 152 51L145 44Q129 54 113 54L105 51Q88 60 74 60L66 53Q50 63 35 63L27 57Q7 66 -8 64L-20 58Q-36 64 -52 58L-65 55Q-77 60 -93 55L-107 49Q-122 54 -135 47L-147 43Q-159 45 -172 38L-184 34Q-195 42 -201 29Z';
  cx.save();cx.translate(2,6);fill(cx,disk,'#80563f78');cx.restore();
  fill(cx,disk,grad(cx,-150,-39,178,57,['#eac4a2','#fff4d8','#fff7e1','#f3d6af','#c58e72']));
  cx.save();cx.clip(Q(disk));texture(cx,-207,-43,415,119,.59);cx.restore();
  stroke(cx,disk,'#b98e74',1.6);
  stroke(cx,'M-200 22Q-143 40 -79 44Q36 70 137 40Q190 29 200 14','#fff3db',2.1);
  const r=rng(8772);
  for(let j=0;j<13;j++){
    const a=PI*.08+j*PI*1.86/13;
    const x=168*cos(a),y=30*sin(a)+5;
    if(y<4)pipe(cx,x,y,.76+r()*.20,.10*cos(a))
  }
  for(const [x,y,sc,ang,k] of [[-129,-34,.79,-.66,0],[-86,-54,.94,.38,0],[-45,-37,.82,-.22,1],[12,-68,.94,.24,0],[58,-44,.74,-.11,0],[108,-45,.91,.63,1],[140,-26,.70,.60,0]])berry(cx,x,y,sc,ang,k);
  for(let j=0;j<13;j++){
    const a=PI*.08+j*PI*1.86/13,x=168*cos(a),y=30*sin(a)+5;
    if(y>=4)pipe(cx,x,y,.76+r()*.18,.1*cos(a))
  }
  for(const [x,y,s,a,k] of [[-124,-3,.72,-.40,1],[-64,-7,.85,.27,0],[6,-4,.83,-.28,1],[71,-9,.82,.24,0],[134,-4,.68,.49,1]])berry(cx,x,y,s,a,k);
  for(const [x,y] of [[-162,13],[-30,30],[46,26],[103,18],[171,9]])oval(cx,x,y,4.9,2.6,'#af7980');
});
const flag=surf(329,239,cx=>{
  cx.translate(164,209);
  for(const x of [-89,87]){
    line(cx,x+1,-167,x+4,9,'#603b3280',5);
    line(cx,x,-167,x+3,1,'#ae805b',4.7);
    line(cx,x-.8,-167,x+2.2,1,'#edc793',1.5);
    oval(cx,x,-167,5.6,5.6,'#8f5f43');oval(cx,x-.7,-168,3.9,3.9,'#e0b376')
  }
  const p=Q('M-139 -162Q0 -139 139 -162L121 -128L142 -107L85 -107Q0 -89 -89 -106L-140 -108L-119 -130Z');
  cx.save();cx.translate(1,5);fill(cx,p,'#78453d6a');cx.restore();
  fill(cx,p,grad(cx,-119,-155,121,-115,['#a86163','#e7a391','#ffe2b7','#d78a7d','#9c575c']));
  cx.save();cx.clip(p);texture(cx,-144,-167,288,78,.68);cx.restore();
  stroke(cx,p,'#90544e',1.8);
  stroke(cx,'M-128 -157Q0 -134 131 -158M-130 -112Q0 -86 133 -110','#ffe4b3',2.4);
  stroke(cx,'M-117 -149Q0 -129 120 -151M-117 -117Q0 -96 119 -116','#814d4b70',1.1);
  cross(cx,-102,-132,6,'#804442');cross(cx,103,-131,6,'#804442');
});

const sceneBox=rect(30,13,1020,725,28);
const paper=surf(W,H,cx=>{
  fill(cx,sceneBox,grad(cx,187,39,817,738,['#f4d1c2','#f8e7d1','#f6dfc9','#ebc8b7']));
  cx.save();cx.clip(sceneBox);
  fill(cx,'M58 600V257C58 121 163 65 320 59L513 57C629 56 697 144 697 255V601Z',grad(cx,198,114,615,604,['#f7e4cc','#fff0d6','#f4d9c4','#d8a990']));
  stroke(cx,'M58 599V257C58 121 163 65 320 59L513 57C629 56 697 144 697 255V601M67 601V257C67 133 163 77 320 71L513 69C621 68 686 147 686 255V601','#b27a686b',2.2);
  for(let i=0;i<10;i++){
    const x=61+i*70;
    line(cx,x,243,x,671,'#bb887539',2.2);
    line(cx,x+4,241,x+4,672,'#fff4d7b7',1.15)
  }
  const floor=Q('M27 515L1053 531L1056 744L23 744Z');
  fill(cx,floor,grad(cx,277,512,824,741,['#e1ad9a','#efcab0','#f4dac0','#e7b9a8']));
  cx.save();cx.clip(floor);
  for(let j=0;j<11;j++){
    const x=j*101;line(cx,542+(x-542)*.53,514,x-54,752,'#ad7c643f',2.4);
    line(cx,546+(x-542)*.53,514,x-50,752,'#fff6d2a5',1.25)
  }
  for(const y of [555,602,660,726])line(cx,32,y,1048,y+14,'#ab7a6138',2);
  cx.restore();
  texture(cx,0,0,W,H,.72);
  cx.font='bold 17px Georgia,serif';cx.fillStyle='#875751';cx.textAlign='center';
  cx.fillText('M A I S O N    D E    F Ê T E',419,111);
  cx.font='15px Georgia,serif';cx.fillStyle='#a27262';cx.fillText('P A P E R    P A T I S S E R I E',419,135);
  line(cx,312,149,407,149,'#ba85716b',1.15);line(cx,431,149,526,149,'#ba85716b',1.15);cross(cx,419,149,6,'#aa7262');
  cx.restore();
});
function pedestal(){
  g.save();
  const cx=425, cy=517;g.translate(cx,cy);
  for(let k=9;k>0;k--)oval(g,18+k*2,154+k*.83,96+k*10,15+k*4,'#7b4d4b0c',-.054);
  oval(g,0,151,135,37,'#915d56ad');oval(g,-1,147,132,34,grad(g,-133,132,131,154,['#955e5b','#d89b8f','#f7cfaa','#a26562']));
  const stand='M-86 35Q-64 69 -62 93Q-62 115 -95 132Q-123 147 -112 160Q-97 180 0 184Q96 183 111 160Q122 147 95 132Q62 115 62 93Q64 70 86 35Z';
  fill(g,stand,grad(g,-113,119,113,137,['#8a4d54','#ba7274','#efbbae','#f6d5b7','#bc7b79','#8f5258']));
  g.save();g.clip(Q(stand));texture(g,-133,14,266,184,.60);g.restore();
  for(let i=-4;i<=4;i++){
    const x=i*13;
    stroke(g,'M'+x+' 55Q'+(x*.64)+' 102 '+(x*1.35)+' 125Q'+(x*1.27)+' 143 '+(x*1.47)+' 166',i%2?'#eec6ada2':'#a75e628b',i%2?1.65:1.2)
  }
  stroke(g,'M-113 159Q-77 184 0 184Q76 182 113 158','#845155',2.2);
  stroke(g,'M-108 151Q-77 174 0 175Q75 172 108 152','#ffdfb0',3.35);
  stroke(g,'M-61 91Q-4 114 62 93M-65 77Q-6 100 64 78','#eac299c2',1.8);
  fill(g,'M-236 0Q-230 71 0 73Q230 71 236 -1Z',grad(g,-235,2,225,49,['#855254','#d59b89','#f4c6a9','#e0a796','#955b5b']));
  stroke(g,'M-235 4Q-204 74 0 74Q208 74 236 4','#a36762',2.4);
  stroke(g,'M-234 5Q-202 58 0 60Q209 58 233 5','#fbd1a2',4);
  oval(g,0,0,237,58,grad(g,-128,-48,157,49,['#fff1d7','#f9e0bf','#d7af9c','#f9dbc1']));
  const r=new Path2D();r.ellipse(0,0,224,50,0,0,TAU);stroke(g,r,'#a77b61',1.6);
  oval(g,0,-1,206,45,grad(g,-156,-33,145,34,['#e5bea6','#ffedcd','#f6dac0','#d5ac98']));
  const inlay=new Path2D();inlay.ellipse(0,-1,203,45,0,0,TAU);stroke(g,inlay,'#fef1cf',2.6);
  stroke(g,'M-225 0C-198 55 164 70 234 5','#f9d6a6',3.4);
  g.restore()
}
const parts=[
  {name:'杏桃戚风',src:[861,215,.43],dest:[425,374,1],sprite:sponge,origin:[230,58],y:165},
  {name:'莓果奶油',src:[862,421,.475],dest:[425,361,1],sprite:cream,origin:[228,120],y:343},
  {name:'生日旗',src:[863,619,.54],dest:[425,343,1],sprite:flag,origin:[164,209],y:521},
];
let data={};
function cardName(){
  const v=typeof data.name==='string'?data.name.trim():'';
  return v?Array.from(v).slice(0,12).join(''):'生日快乐'
}
function ingredient(i,x,y,s,opacity=1,tilt=0){
  const m=parts[i];g.save();g.translate(x,y);g.rotate(tilt);g.scale(s,s);g.globalAlpha*=opacity;
  g.drawImage(m.sprite,-m.origin[0],-m.origin[1]);
  if(i===2){
    const name=cardName(), len=Array.from(name).length;
    g.font='bold '+(len>9?17:len>7?20:26)+'px "Songti SC","SimSun","Microsoft YaHei",serif';
    g.textAlign='center';g.fillStyle='#6d3c45';g.fillText(name,0,-114,182);
  }
  g.restore()
}
function trays(n){
  const x=715,y=109,box=rect(x,y,307,584,17);
  g.save();g.translate(5,6);fill(g,box,'#936d5b3d');g.restore();
  fill(g,box,grad(g,x,y,1007,690,['#fdf0d8','#f6dfc3','#f7e5c9']));stroke(g,box,'#b47f69b8',1.7);
  stroke(g,rect(x+6,y+6,295,571,13),'#fff2d4',1.15);
  g.textAlign='center';g.fillStyle='#8b5c54';g.font='bold 17px Georgia,serif';
  g.fillText(n===3?'F Ê T E   D U   J O U R':'M I S E   E N   P L A C E',868,145);
  if(n===3){
    const chit=Q('M744 168H995V645L983 655L970 644L956 655L942 644L928 655L914 644L901 655L887 644L872 655L857 644L842 655L828 644L814 655L799 644L784 655L770 644L756 654L744 644Z');
    g.save();g.translate(2,5);fill(g,chit,'#ae82697a');g.restore();
    fill(g,chit,grad(g,777,202,949,657,['#fff3d6','#fae7cf','#f1d1b7']));
    g.save();g.clip(chit);texture(g,737,154,265,507,.55);g.restore();stroke(g,chit,'#b18068',1.35);
    g.textAlign='center';g.fillStyle='#7a4e50';g.font='bold 28px "Songti SC","SimSun","Microsoft YaHei",serif';
    g.fillText('今日甜点',868,226);
    g.font='16px Georgia,serif';g.fillText('M E N U   D ’ A N N I V E R S A I R E',868,253,216);
    g.setLineDash([2,5]);line(g,768,277,968,277,'#ad7d67',1.6);line(g,768,482,968,482,'#ad7d67',1.6);g.setLineDash([]);
    for(let i=0;i<3;i++){
      const y=320+i*61;
      g.textAlign='left';g.fillStyle='#845c51';g.font='bold 16px Georgia,serif';g.fillText('0'+(i+1),773,y);
      g.font='bold 19px "Songti SC","SimSun","Microsoft YaHei",serif';g.fillStyle='#68464a';g.fillText(parts[i].name,814,y);
      g.fillStyle='#966556';g.font='18px Georgia,serif';g.fillText('✓',942,y)
    }
    g.save();g.translate(866,549);g.rotate(-.17);
    const seal=new Path2D();seal.ellipse(0,0,53,39,0,0,TAU);stroke(g,seal,'#aa6c65',1.7);
    const seal2=new Path2D();seal2.ellipse(0,0,46,32,0,0,TAU);stroke(g,seal2,'#b88672',1.15);
    cross(g,0,-11,7,'#aa7067');g.textAlign='center';g.fillStyle='#9a595a';g.font='bold 17px "Songti SC","SimSun",serif';g.fillText('为你手作',0,13);g.restore();
    g.textAlign='center';g.fillStyle='#8e6055';g.font='14px Georgia,serif';g.fillText('P O U R   T O I',868,624);
    return
  }
  for(let i=0;i<3;i++){
    const p=parts[i],active=n===i,done=n>i;
    const panel=rect(730,p.y,276,161,12);
    fill(g,panel,active?'#f1cbb7':done?'#f5e1c8':'#f7e5c8');
    stroke(g,panel,active?'#a4615e':'#b9917d70',active?2:1.25);
    g.textAlign='left';g.font='bold 16px Georgia,serif';
    g.fillStyle=active?'#8a4e52':'#895f53';
    g.fillText('0'+(i+1),748,p.y+27);
    if(done){g.textAlign='center';g.font='23px Georgia,serif';
      g.fillStyle='#906755';g.fillText('✓',866,p.y+87);
      g.font='16px "Songti SC","SimSun",serif';g.fillText('已经放上了',866,p.y+111);
    } else {
      g.textAlign='center';g.font='bold 20px "Songti SC","SimSun","Microsoft YaHei",serif';
      g.fillStyle=active?'#834956':'#77594d';
      g.fillText(p.name,867,p.y+141);
      if(active){cross(g,976,p.y+25,8,'#a16862');}
    }
  }
}
function tableMarks(n){
  if(n===0){
    const rim=new Path2D();rim.ellipse(425,516,139,31,0,0,TAU);
    g.setLineDash([3,7]);stroke(g,rim,'#9f685b',2);g.setLineDash([]);
    g.textAlign='center';g.fillStyle='#a4715f';g.font='bold 17px Georgia,serif';g.fillText('P O U R   T O I',425,521);
  }
  if(n===3){
    cross(g,216,211,15,'#bd786c');cross(g,629,243,12,'#b67d62');cross(g,648,271,6,'#ad7765');cross(g,248,242,7,'#be7c67');
    g.textAlign='center';g.fillStyle='#9c5c5a';g.font='bold 16px Georgia,serif';g.fillText('F A I T   A V E C   A M O U R',425,718)
  }
}
let w=0,h=0,fx=0,fy=0,fit=1,dpr=1;
function render(n,drag,anim){
  g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
  fit=min((w-1)/W,(h-1)/H);
  fx=(w-W*fit)/2;fy=(h-H*fit)/2;
  g.translate(fx,fy);g.scale(fit,fit);
  g.lineCap='round';g.lineJoin='round';g.imageSmoothingQuality='high';
  g.save();g.translate(4,6);fill(g,sceneBox,'#9e706c50');g.restore();
  g.save();g.clip(sceneBox);
  g.drawImage(paper,0,0);pedestal();trays(n);tableMarks(n);
  for(let k=0;k<n;k++)ingredient(k,...parts[k].dest);
  for(let k=n;k<3;k++)if(k!==drag?.i&&k!==anim?.i)ingredient(k,...parts[k].src,k===n?1:.74);
  if(anim)ingredient(anim.i,anim.x,anim.y,anim.s,1,anim.angle||0);
  if(drag)ingredient(drag.i,drag.x,drag.y,drag.s,1,drag.angle);
  g.restore();stroke(g,sceneBox,'#ab82759a',1.65);stroke(g,rect(37,20,1006,711,23),'#fff2d4bb',1.5)
}

let n=0,drag=null,anim=null,raf=0,dirty=true;
function ui(){
  const served=n===3,busy=!!(drag||anim);
  stage.dataset.steps=n;
  stage.dataset.state=drag?'dragging':anim?'placing':served?'served':'ready';
  main.dataset.served=String(served);
  $('place').setAttribute('aria-disabled',String(busy));
  $('cta').textContent=served?'再做一份':anim?'正在放上甜点…':'放上'+parts[n].name;
  $('place').querySelector('.glyph').textContent=served?'↻':'＋';
  $('guide').textContent=served?'三层甜意都备好啦，今天的甜点是你的。'
    :drag?'松手就能摆上蛋糕台。'
    :anim?'再一点点，甜意就摆好啦。'
    :n?'已完成 '+n+' / 3 · 接着放上'+parts[n].name+'。'
    :'轻点右边的纸甜点，或拖到蛋糕台上。';
  $('postmark').textContent=served?'今日甜点 · 已为你备好':'今日甜点 · 订给你';
}
function say(s){$('announce').textContent=s}
function draw(){dirty=true;if(!raf)raf=requestAnimationFrame(tick)}
function finish(){
  const k=n;n++;anim=null;ui();
  say(n===3?'三件甜点都已摆好。下方是生日祝福。':parts[k].name+'已经放好了。接下来是'+parts[n].name+'。');
  dirty=true
}
function tick(now){
  raf=0;
  if(anim){
    const t=clamp((now-anim.start)/anim.duration);
    if(t>=1||quiet.matches)finish();
    else{
      const p=soft(t),d=parts[anim.i].dest;
      anim.x=mix(anim.from.x,d[0],p);
      anim.y=mix(anim.from.y,d[1],p)-(sin(t*PI)*anim.lift);
      anim.s=mix(anim.from.s,d[2],p);
      anim.angle=(1-p)*anim.from.angle+sin(t*PI)*-.022;
      dirty=true
    }
  }
  if(dirty&&w&&h){render(n,drag,anim);dirty=false}
  if(anim)draw()
}
function place(from=null){
  if(anim||n>=3)return;
  if(quiet.matches){drag=null;finish();draw();return}
  const [x,y,s]=parts[n].src, a=from||{x,y,s,angle:0};
  anim={i:n,start:performance.now(),duration:from?490:690,from:{x:a.x,y:a.y,s:a.s,angle:a.angle||0},x:a.x,y:a.y,s:a.s,angle:a.angle||0,lift:from?19:56};
  drag=null;ui();draw()
}
function reset(){
  n=0;drag=null;anim=null;ui();say('蛋糕台已清空，可以再做一份。');draw()
}
$('place').onclick=()=>{
  if(anim||drag)return;
  if(n===3)reset();else place()
};
function where(ev){
  const r=can.getBoundingClientRect();return [(ev.clientX-r.left-fx)/fit,(ev.clientY-r.top-fy)/fit]
}
can.addEventListener('pointerdown',ev=>{
  if(anim||drag||n>=3||ev.pointerType==='mouse'&&ev.button!==0)return;
  const m=parts[n], [x,y]=where(ev);
  if(x<719||x>1018||y<m.y-8||y>m.y+167)return;
  drag={id:ev.pointerId,i:n,x:m.src[0],y:m.src[1],s:m.src[2],xo:x,yo:y,angle:0,dist:0};
  can.setPointerCapture(ev.pointerId);ui();draw()
});
can.addEventListener('pointermove',ev=>{
  if(drag?.id!==ev.pointerId)return;
  const m=parts[drag.i],[x,y]=where(ev),dx=x-drag.xo,dy=y-drag.yo;
  drag.x=clamp(m.src[0]+dx,108,1043);
  drag.y=clamp(m.src[1]+dy,106,650);
  drag.s=mix(m.src[2],.9,clamp(-dx/422));
  drag.angle=clamp(dx/640,-.16,.12);drag.dist=hypot(dx,dy);
  draw()
});
can.addEventListener('pointerup',ev=>{
  if(drag?.id!==ev.pointerId)return;
  if(drag.dist<18){drag=null;place();return}
  place(drag)
});
function cancel(ev){if(drag?.id===ev.pointerId){drag=null;ui();draw()}}
can.addEventListener('lostpointercapture',cancel);
can.addEventListener('pointercancel',cancel);
quiet.addEventListener?.('change',()=>{if(quiet.matches&&anim){finish();draw()}});
function resized(){
  w=can.clientWidth;h=can.clientHeight;
  if(!w||!h)return;
  dpr=min(2.5,max(1.7,devicePixelRatio||1),1950/max(w,h));
  const a=round(w*dpr),b=round(h*dpr);
  if(can.width!==a||can.height!==b){can.width=a;can.height=b}
  draw()
}
new ResizeObserver(resized).observe(can);
function apply(next={}){
  data=next||{};$('to').textContent=(data.name||'给今天的你')+'，生日快乐';
  $('note').textContent=data.blessing||'愿你的新一岁，一层是欢喜，一层是安心，再添一点自己的甜。';
  $('signature').textContent=data.from?'— '+data.from:'';draw();
}
ui();apply(location.hash?{}:{from:'汉堡包'});resized();window.CardHost.start(apply);
