// 29 · 星月秋千. All paper, ornaments and silhouettes are drawn locally.
import {createMotionMusic} from '/lib/motion-music.js?v=silent1';
const $=id=>document.getElementById(id), main=$('stage'), paper=$('paper'), ctx=paper.getContext('2d');
const music=createMotionMusic(main,$('music')), quiet=matchMedia('(prefers-reduced-motion: reduce)');
const {PI,sin,cos,abs,hypot,min,max}=Math, TAU=PI*2, clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const W=1260,D=1100,H=1040, GOLD='#edc578', PEARL='#fff7d7';
const ease=x=>x*x*(3-2*x);
const linear=(g,x,y,u,v,colors)=>{
  const m=g.createLinearGradient(x,y,u,v);
  colors.forEach((c,i)=>m.addColorStop(i/(colors.length-1),c));
  return m;
};
const gold=(g,x,y,w,h)=>linear(g,x,y,w,h,['#b77d3b','#ffe194','#fff5ca','#dba856','#fff0b3','#d59a4d','#fee69e']);
function random(seed){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
function surface(x,y,w,h,fn,scale=1){
  const c=document.createElement('canvas');
  c.width=Math.ceil(w*scale);c.height=Math.ceil(h*scale);
  const g=c.getContext('2d');g.scale(c.width/w,c.height/h);g.translate(-x,-y);
  g.lineJoin=g.lineCap='round';fn(g);return {c,x,y,w,h}
}
const path=p=>typeof p==='string'?new Path2D(p):p;
function fill(g,p,c){g.fillStyle=c;g.fill(path(p))}
function stroke(g,p,c,w=2){g.strokeStyle=c;g.lineWidth=w;g.stroke(path(p))}
function ray(g,x,y,a,b,c,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function ellipse(g,x,y,r,s,c,w=0,rot=0){
  g.beginPath();g.ellipse(x,y,r,s,rot,0,TAU);
  if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}
}
function gem(g,x,y,r,c,n=4,rot=0,inner=.32){
  g.beginPath();
  for(let i=0;i<n*2;i++){const a=rot+PI*i/n,R=i%2?r*inner:r;g.lineTo(x+R*sin(a),y-R*cos(a))}
  g.closePath();g.fillStyle=c;g.fill()
}
function jewel(g,x,y,r,n=5,rot=0){
  g.save();g.translate(x,y);g.rotate(rot);
  for(let i=0;i<n;i++){
    const a=TAU*i/n,b=a+PI/n;
    const v=[r*sin(a),-r*cos(a)],u=[.44*r*sin(b),-.44*r*cos(b)],w=[.44*r*sin(a-PI/n),-.44*r*cos(a-PI/n)];
    for(const [p,c] of [[u,'#d29647'],[w,'#fff1b9']]){
      g.beginPath();g.moveTo(0,0);g.lineTo(...p);g.lineTo(...v);g.closePath();g.fillStyle=c;g.fill();
    }
  }
  g.restore()
}
function constellation(g,points,c=GOLD){
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i-1],[u,v]=points[i];ray(g,x,y,u,v,c,1.7)
  }
  for(const [x,y,r] of points){ellipse(g,x,y,r,r,c);if(r>4)gem(g,x,y,r*2.3,c)}
}
function dust(g,x,y,w,h,n,seed,pal){
  const rand=random(seed);
  for(let i=0;i<n;i++){
    const X=x+rand()*w,Y=y+rand()*h,r=rand()**6*2.7+1,c=pal[i%pal.length];
    if(i%23===1)gem(g,X,Y,r*3.5+4,c,4,i*.1,.23);
    else ellipse(g,X,Y,r,r,c)
  }
}
const fibre=surface(0,0,128,128,g=>{
  const rand=random(1997);
  for(let i=0;i<3200;i++){
    g.fillStyle=i%2?'rgba(255,248,222,.1)':'rgba(33,20,49,.075)';
    g.fillRect(rand()*128,rand()*128,1+rand(),1+rand());
  }
}).c;
function grain(g,x,y,w,h){g.fillStyle=g.createPattern(fibre,'repeat');g.fillRect(x,y,w,h)}
function pageArt(face){
  return surface(-W/2,0,W,D,g=>{
    g.fillStyle=face==='cover'?linear(g,-560,0,410,1060,['#131d45','#282f62','#37346c','#171c42']):linear(g,-530,0,180,1060,['#2c2e69','#4b458c','#242858','#161a42']);
    g.fillRect(-W/2,0,W,D);
    const nebula=g.createRadialGradient(-62,face==='cover'?450:60,40,0,face==='cover'?450:70,750);
    nebula.addColorStop(0,'#ac8abb48');nebula.addColorStop(.57,'#8a79b719');nebula.addColorStop(1,'#8a79b700');
    g.fillStyle=nebula;g.fillRect(-W/2,0,W,D);
    dust(g,-620,10,1240,D-20,480,face==='cover'?61:face==='near'?751:132,['#e2e1ff88','#9dacf983','#fff1c1ad','#b2b9eb82']);
    const metal=gold(g,-590,65,540,870);
    if(face==='cover'){
      // Celestial atlas bound in navy paper.
      for(const off of [34,49]){
        g.strokeStyle=metal;g.lineWidth=off===34?3:1.7;g.strokeRect(-630+off,off,1260-2*off,1100-2*off)
      }
      for(const a of [-1,1])for(const b of [-1,1]){
        g.save();g.translate(a*581,b<0?49:1051);g.scale(-a,-b);
        fill(g,'M-9 -9H97Q59 -6 51 15Q29 27 16 52Q-2 79 -9 97Z','#1c234e');
        stroke(g,'M-14 109Q21 39 95 0M0 95Q39 21 109 -14',metal,2);
        gem(g,26,26,29,metal);ellipse(g,26,26,17,17,metal,2);
        g.restore()
      }
      g.save();g.translate(0,438);
      for(const [r,width] of [[292,3.2],[275,1.6],[223,1.4]])ellipse(g,0,0,r,r,metal,width);
      for(let i=0;i<96;i++){
        const a=TAU*i/96,s=sin(a),c=cos(a);
        if(i%12===0){gem(g,s*292,c*292,23,metal,4,-a);continue}
        ray(g,s*240,c*240,s*(i%4?251:262),c*(i%4?251:262),metal,2)
      }
      fill(g,'M67 -174A185 185 0 1 0 181 43C80 160 -97 95 -89 -39C-86 -129 -10 -171 67 -174Z',metal);
      stroke(g,'M-29 -163A168 168 0 0 0 104 125','#1d254c',2.1);
      constellation(g,[[-140,-34,5],[-119,13,3],[-140,49,6],[-87,108,4],[-57,91,3],[-5,144,5]],'#684776');
      jewel(g,80,-36,74,5,.11);
      gem(g,4,30,19,metal);gem(g,154,-106,15,PEARL);
      g.restore();
      g.fillStyle=PEARL;g.textBaseline='middle';g.textAlign='center';
      g.font='italic 102px Georgia, "Times New Roman", serif';
      g.fillText('A Wish Upon a Star',0,849,1060);
      g.font='29px Georgia, "Times New Roman", serif';g.fillStyle=metal;
      g.fillText('F O R    Y O U',0,964);
      ray(g,-284,964,-140,964,metal,1.6);ray(g,140,964,284,964,metal,1.6);
      gem(g,-297,964,10,metal);gem(g,297,964,10,metal);
    }else{
      for(const d of [39,52]){
        stroke(g,'M'+(-630+d)+' 0 V'+(D-d)+' H'+(630-d)+' V0',metal,d===39?2.8:1.3)
      }
      for(const side of [-1,1]){
        g.save();g.scale(side,1);g.translate(548,1009);gem(g,0,0,36,metal,4,PI/4,.24);
        ray(g,0,-98,0,-28,metal,1.6);ray(g,-98,0,-28,0,metal,1.6);g.restore()
      }
      g.save();g.globalAlpha=.74;
      for(const [r,w] of [[457,2],[476,1.5],[502,1.2]])ellipse(g,0,0,r,r,metal,w);
      for(let i=0;i<29;i++){
        const a=PI*i/28,x=cos(a),y=sin(a);
        if(i%7===0)gem(g,x*476,y*476,20,metal,4,a);
        else ellipse(g,x*476,y*476,i%2?3:4,i%2?3:4,metal);
      }
      constellation(g,[[-484,681,9],[-419,795,5],[-330,779,4],[-269,884,8],[-154,837,5],[-94,872,4]]);
      constellation(g,[[73,686,5],[183,756,9],[305,665,5],[422,716,6],[511,606,3]]);
      g.restore();
      gem(g,422,880,37,metal,4,.18,.24);gem(g,369,940,15,'#fff2da');gem(g,-74,630,30,PEARL);
      g.fillStyle=linear(g,0,0,0,104,['#090e2e91','#0c113600']);g.fillRect(-630,0,1260,104);
    }
    grain(g,-630,0,W,D)
  })
}
const cover=pageArt('cover'),near=pageArt('near'),far=pageArt('far');


// Cutout moon; the doubled backing creates a visible paper edge at oblique angles.
const crescent='M278 102 C95 4 -145 40 -284 182 C-445 337 -453 586 -314 755 C-158 946 137 942 309 760 C380 686 422 586 424 494 C368 646 217 742 58 706 C-132 661 -227 456 -145 277 C-58 105 96 83 278 102Z';
const moonBacking=surface(-424,25,870,1020,g=>{
  const foil=gold(g,-402,106,197,828);
  fill(g,'M-154 765H65L130 1040H-216Z','#857ba1');
  fill(g,crescent,foil);stroke(g,crescent,'#b1783b',5);
  stroke(g,'M278 102 C95 4 -145 40 -284 182 C-445 337 -453 586 -314 755 C-158 946 137 942 309 760','#fff3cb',3);
});
function sprig(g,x,y,rot,k,c){
  g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);
  stroke(g,'M0 0 Q9 -26 0 -71',c,2.6);
  for(let i=0;i<5;i++){
    const o=i%2?-1:1;
    g.save();g.translate(i===4?1:4,-9-i*12);g.scale(o,1);g.rotate(i===4?0:.54);
    fill(g,'M0 0Q-9 -14 0 -27Q9 -14 0 0Z',c);
    g.restore();
  }
  g.restore()
}
const moon=surface(-418,20,868,1025,g=>{
  const foil=gold(g,-403,80,274,890);
  fill(g,'M-154 765H65L130 1040H-216Z','#bbb6d8');
  stroke(g,'M-154 765L-216 1040M65 765L130 1040','#e6d7bd',5);
  g.save();g.shadowColor='#3c244f8f';g.shadowBlur=8;g.shadowOffsetX=6;g.shadowOffsetY=8;
  fill(g,crescent,linear(g,-330,82,289,828,['#ffedb3','#fff6d6','#fffce6','#ffdfa4','#ffedc7']));g.restore();
  g.save();g.clip(path(crescent));
  grain(g,-415,20,868,933);
  stroke(g,'M203 82 C49 29 -143 75 -270 202 C-421 358 -424 570 -294 737 C-138 920 126 916 290 744 Q376 644 391 577','#d6a160',4.5);
  stroke(g,'M208 85 C36 79 -94 115 -167 260 C-259 457 -148 677 55 723 Q265 763 384 584','#f2c077',4);
  for(let i=0;i<58;i++){
    const a=.15+i*.064;
    ellipse(g,8-385*sin(a),473-380*cos(a),3.5,3.5,'#cc964e');
  }
  const punch=[[-206,223,24,5],[-310,335,34,4],[-283,466,54,5],[-343,533,13,4],[-285,650,27,5],[-154,716,43,4],[-49,783,30,5],[122,808,24,4],[211,781,12,4],[-128,141,12,4]];
  for(const [x,y,r,n] of punch){
    gem(g,x+2,y+4,r+4,'#fffcee',n,.2,n===4?.24:.45);
    gem(g,x,y,r+1.8,'#c9914a',n,.2,n===4?.24:.45);
    g.globalCompositeOperation='destination-out';
    gem(g,x,y,r-2,'#000',n,.2,n===4?.24:.45);
    g.globalCompositeOperation='source-over';
  }
  sprig(g,-289,598,-.54,1.03,'#c88940');sprig(g,-210,702,.12,.84,'#c88940');
  sprig(g,-260,405,.39,.82,'#c88940');sprig(g,-195,254,-.81,.65,'#c88940');
  sprig(g,2,803,1.4,.9,'#c88940');sprig(g,232,759,.73,.73,'#c88940');
  constellation(g,[[-345,475,5],[-316,392,4],[-255,370,6],[-231,281,4],[-178,194,7],[-124,185,4]],'#cf9444');
  constellation(g,[[-248,654,5],[-205,749,5],[-106,800,6],[-32,846,4],[63,829,6]],'#cf9444');
  dust(g,-380,87,710,793,183,89,['#ca8b4480','#fff8e7','#b87d4266']);
  g.restore();stroke(g,crescent,foil,4.1);
  // The little mobile hangs by a pinned thread, never by a disconnected star.
  ray(g,230,98,230,237,'#3c265d',6);ray(g,230,98,230,237,PEARL,3.5);
  for(const y of [102,185,202,221])ellipse(g,230,y,5,5,GOLD);
  jewel(g,230,267,45,5,.08);
  for(const x of [10,162]){
    ellipse(g,x,86,10,10,'#8d612f');ellipse(g,x,86,6,6,'#fff0bd');
  }
},1.15);
// Patinated brass links and the original paper rabbit silhouette.
const bunny=surface(-125,-267,242,293,g=>{
  const coat=linear(g,-30,-212,40,2,['#665fb3','#293573','#1c2555']);
  const rim='#ffda8f';
  function outlined(d,c,w=3){stroke(g,d,rim,w);fill(g,d,c)}
  g.save();g.shadowColor='#100d39a1';g.shadowBlur=8;g.shadowOffsetY=4;
  outlined('M-23 -128Q-57 -170 -53 -232Q-51 -249 -40 -242Q-20 -228 -9 -186L4 -153Q3 -202 18 -240C31 -277 47 -254 44 -211Q40 -173 32 -151C55 -141 59 -122 68 -115Q88 -93 48 -78L28 -75C45 -50 32 -28 39 -22L67 -16Q86 -1 57 0H-43Q-72 -5 -64 -44Q-60 -69 -32 -92Q-54 -113 -23 -128Z',coat,5);
  g.restore();
  stroke(g,'M-22 -130Q-55 -176 -51 -230M6 -157Q5 -205 20 -237 M-31 -94Q-57 -71 -62 -49','#b1c1fe',4);
  fill(g,'M-24 -178Q-42 -205 -43 -231Q-30 -224 -19 -179ZM17 -175Q21 -219 33 -240Q41 -218 24 -175Z','#988ccd');
  ellipse(g,44,-120,4.6,5.9,'#fff0bd');ellipse(g,70,-108,4.7,4.7,'#f5b396');
  ellipse(g,35,-101,9,5,'#a67faa');ellipse(g,-63,-37,22,21,'#fff6dc');
  stroke(g,'M-50 -27Q-40 -55 -19 -46Q2 -38 -8 -13','#7d75b2',3.2);
  fill(g,'M-28 -92 C-72 -103 -63 -50 -121 -59 L-104 -77 L-115 -82 C-76 -69 -76 -103 -56 -106 Q-43 -106 -28 -92Z','#cf88a2');
  fill(g,'M-31 -91Q-50 -83 -71 -102L-82 -122C-56 -103 -52 -125 -29 -101Z','#ecaaa6');
  stroke(g,'M-39 -88Q-10 -73 26 -82','#913c67',15);
  stroke(g,'M-39 -91Q-7 -77 24 -86','#ffbb9c',12);
  gem(g,9,-54,8,'#eed28a');
  stroke(g,'M17 -56Q43 -49 62 -65','#d7c7dd',4.2);
  stroke(g,'M15 -60Q43 -54 62 -70','#37306d',12);
  fill(g,'M-100 0 H100 L86 18H-87Z',gold(g,-100,0,100,24));
  ray(g,-97,0,98,0,PEARL,4);
  ray(g,-87,18,86,18,'#704768',4);
},2);
const tether=surface(-9,0,18,474,g=>{
  for(let i=0;i<30;i++){
    const y=i*15.1+8;
    ellipse(g,0,y,5.2,9.2,'#482c55',5.5);
    ellipse(g,0,y,5.2,9.2,i%2?'#efb65a':'#fff1c7',3.2);
    ellipse(g,-1,y-4,2,3,PEARL);
  }
  ray(g,0,450,0,466,GOLD,4);
  ellipse(g,0,466,6,6,'#fff6d7')
},2);


// Several individually pinned folded layers, not a single printed backdrop.
function clouds(x,y,w,contour,colors,decor){
  return surface(x,y,w,H-y+1,g=>{
    const shape=path(contour);
    const paperTone=linear(g,0,y,0,H,colors);
    fill(g,shape,paperTone);
    g.save();g.clip(shape);
    g.save();g.translate(0,13);stroke(g,shape,'#fff7e6a6',4);g.restore();
    grain(g,x,y,w,H-y);decor(g);
    g.restore();stroke(g,shape,'#fff0c2',3.5);
    ray(g,x+8,H-3,x+w-8,H-3,'#260e5059',4);
  })
}
const distant=clouds(-568,430,1140,'M-555 1040V768 C-598 690 -537 596 -462 615 C-498 490 -328 441 -286 562 C-199 486 -103 612 -174 690L292 810Q253 685 346 688C307 551 515 525 507 663Q610 703 545 805L510 1040Z',['#c8bde9','#8a86c4','#50498d'],g=>{
  constellation(g,[[-533,719,4],[-511,675,4],[-453,680,9],[-416,593,4],[-357,575,5]],'#fff0c8');
  constellation(g,[[338,774,6],[408,730,5],[444,649,10],[504,730,5]],'#fff0c8');
  gem(g,-392,534,23,PEARL);gem(g,495,660,15,PEARL)
});
const behind=clouds(-494,588,1004,'M-454 1040L-450 820C-484 695 -336 664 -294 751C-266 698 -154 712 -163 798L244 777C272 646 399 701 399 781C475 746 519 830 483 901L445 1040Z',['#8d88d6','#6256a0','#2c2a65'],g=>{
  dust(g,-454,590,934,446,84,61,['#ffecbb','#b8b7f0']);jewel(g,395,844,34,5,.11)
});
const front=clouds(-487,702,987,'M-435 1040C-535 935 -430 837 -348 865C-369 755 -227 701 -170 835C-100 803 -30 852 -24 911Q15 879 71 919C70 816 186 780 221 839C263 746 376 767 376 858C482 822 533 984 425 1040Z',['#fff9ee','#e5ddf3','#adaddd'],g=>{
  stroke(g,'M-471 934Q-423 896 -360 928C-354 869 -298 868 -263 890 M234 911C262 833 329 849 339 891Q405 871 463 942','#a49bcf',5);
  gem(g,-290,816,22,'#a497c6',4,.05,.22);gem(g,-219,864,12,'#aca3d7');
  gem(g,304,836,16,'#e6b466');gem(g,344,857,9,'#e6b466');
  jewel(g,-392,941,31,5,-.2);jewel(g,148,881,27,5,.3)
});
const bank=clouds(-358,804,716,'M-317 1040Q-409 888 -238 909 C-192 856 -124 888 -110 930 C-111 875 -27 850 -3 897 C83 864 128 899 121 948 Q171 910 223 934 C285 882 391 962 321 1040Z',['#abb2ed','#7678c0','#49468d'],g=>{
  constellation(g,[[-245,953,5],[-164,982,4],[-58,951,4],[31,998,6],[102,962,4],[228,989,5]],'#fff2c6');
  gem(g,278,976,16,'#fff4d5');gem(g,-304,978,16,'#fff4d5');
});
const foam=clouds(-211,895,425,'M-187 1040Q-230 959 -132 970C-93 888 -5 942 -1 972C50 881 135 936 132 980Q221 939 188 1040Z',['#fffaf7','#f0dff4','#c2bedf'],g=>{
  sprig(g,101,1029,.85,.73,'#bb8a4b');sprig(g,-93,1029,-.8,.65,'#bb8a4b')
});
const starTrim=surface(-66,896,132,145,g=>{
  fill(g,'M-32 1040H32L8 970H-8Z','#efc285');jewel(g,0,971,64,5,.04);
  gem(g,0,971,16,PEARL)
},1.35);
const mobile=surface(-540,323,162,430,g=>{
  stroke(g,'M-457 714Q-419 540 -450 404','#51477d',8);
  stroke(g,'M-457 714Q-419 540 -450 404','#f7d581',4);
  jewel(g,-450,402,69,5,-.12);
  gem(g,-450,402,21,'#fffbe9')
});
const rising=surface(315,345,206,459,g=>{
  stroke(g,'M443 744Q491 579 433 483Q400 420 376 414','#2f3561',7);
  stroke(g,'M443 744Q491 579 433 483Q400 420 376 414','#eed38e',3.7);
  jewel(g,376,408,52,5,.15);
  gem(g,456,534,28,PEARL,4,.2)
});
const sheets=[
  {b:-176, as:[mobile, rising, distant],width:970},
  {b:-104, as:[behind],width:887},
  {b:-42, as:[moonBacking],width:347},
  {b:0, as:[moon],width:328},
  {b:88, as:[front],width:836},
  {b:153, as:[bank],width:614},
  {b:217, as:[foam],width:361},
  {b:234, as:[starTrim],width:58}
];


const half=PI/2, SWING_LENGTH=466, PLAY=24, PERIOD=4, FOLD=1.9;
const orbit={yaw:0,tilt:0};
let cssW=0,cssH=0,dpr=1,stamp=0,progress=0,target=0,swingTime=0,dirty=true,inView=true,armed=false;
const project=(yaw,elev)=>{
  const cy=cos(yaw),sy=sin(yaw),ce=cos(elev),se=sin(elev);
  return (x,y,z)=>[x*cy+z*sy,(z*cy-x*sy)*se-y*ce]
};
// Every base is glued to either the stationary or turning leaf. All sheet tops
// track the bisector of those leaves, keeping them inside the closing wedge.
function rig(p){
  const a=p*half,s=sin(a),c=cos(a),rr=sin(2*a),rz=cos(2*a);
  const foot=(x,b)=>b>=0?[x,0,b]:[x,-b*rr,-b*rz];
  const upright=(x,y,b)=>{
    const [,Y,Z]=foot(x,b);
    return [x,Y+(H-y)*s,Z+(H-y)*c]
  };
  return {s,c,rr,rz,foot,upright}
}
function pendulum(t){
  if(t>=PLAY||t<=0)return 0;
  const amplitude=ease(clamp(t/1.08))*(1-ease(clamp((t-14)/10)));
  return .136*amplitude*sin(TAU*t/PERIOD)
}
function render(){
  const p=ease(progress),{s,c,rr,rz,foot,upright}=rig(p);
  const elev=0.245+.785*(1-p)**7+orbit.tilt*ease(p);
  const yaw=-.15+.295*ease(p)+.315*sin(PI*p)+orbit.yaw*ease(p);
  const frontFace=s*cos(elev)*cos(yaw)-c*sin(elev);
  const lidFront=rz*sin(elev)-rr*cos(elev)*cos(yaw)>0;
  const projectPoint=project(yaw,elev);
  const bounds=[];
  for(const sign of [-1,1]){
    for(const b of [0,D,-D])bounds.push(projectPoint(...foot(sign*W/2,b)));
    for(const [w,y,b] of [[320,24,0],[320,24,-42],[421,472,0],[512,340,-176],[558,602,-176],[414,793,88]]){
      bounds.push(projectPoint(...upright(sign*w,y,b)))
    }
  }
  const xx=bounds.map(t=>t[0]),yy=bounds.map(t=>t[1]);
  const x0=min(...xx),x1=max(...xx),y0=min(...yy),y1=max(...yy);
  const mag=min(.947*cssW/(x1-x0),.906*cssH/(y1-y0));
  const dx=cssW/2-mag*(x0+x1)/2,dy=cssH/2-mag*(y0+y1)/2;
  const map=pt=>{const [x,y]=projectPoint(...pt);return [x*mag+dx,y*mag+dy]};
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.clearRect(0,0,cssW,cssH);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
  const polygon=(points,fill,stroke,w=1)=>{
    ctx.beginPath();points.forEach(v=>ctx.lineTo(v[0],v[1]));ctx.closePath();
    if(fill){ctx.fillStyle=fill;ctx.fill()}
    if(stroke){ctx.lineWidth=w;ctx.strokeStyle=stroke;ctx.stroke()}
  };
  const a=map(foot(-630,0)),b=map(foot(630,0)),u=map(foot(-630,D)),v=map(foot(630,D));
  const f=map(foot(-630,-D)),h=map(foot(630,-D));
  const th=max(1.1,mag*6);
  // Cardstock thickness, engraved edge and contact shadow.
  function page(q,art,raised){
    const off=raised?th*.7:th,down=q.map(([x,y])=>[x,y+off]);
    ctx.save();
    if(!raised){ctx.shadowColor='#080921bf';ctx.shadowOffsetY=10*dpr;ctx.shadowBlur=min(30,cssW*.038)*dpr}
    polygon(down,'#201932','#0c1129',.7);ctx.restore();
    const [o,m,n,t]=q;
    for(let i=0;i<4;i++){
      const j=(i+1)%4;
      if((q[j][0]-q[i][0])*(raised?-1:1)<0||i===2)
        polygon([q[i],q[j],down[j],down[i]],i%2?'#696291':'#aa8769')
    }
    ctx.save();
    ctx.transform((m[0]-o[0])/W,(m[1]-o[1])/W,(t[0]-o[0])/D,(t[1]-o[1])/D,o[0],o[1]);
    ctx.drawImage(art.c,0,0,W,D);ctx.restore();
    polygon(q,null,'#a492c7aa',max(.52,mag*2.6))
  }
  if(!lidFront)page([a,b,h,f],far,false);
  page([a,b,v,u],near,false);
  if(p>.0001){
    const floor=(x,z)=>map(foot(x,z));
    for(const sign of [-1,1]){
      ctx.save();
      const o=floor(0,0),i=floor(100,0),j=floor(0,sign*100);
      ctx.transform((i[0]-o[0])/100,(i[1]-o[1])/100,(j[0]-o[0])/100,(j[1]-o[1])/100,o[0],o[1]);
      ctx.beginPath();ctx.rect(-630,0,W,D);ctx.clip();
      const dark=ctx.createRadialGradient(0,50,0,0,50,550);
      dark.addColorStop(0,'#070928dd');dark.addColorStop(.67,'#0e113d67');dark.addColorStop(1,'#05051d00');
      ctx.scale(1,.83);ctx.fillStyle=dark;ctx.fillRect(-630,0,W,D);ctx.restore();
    }
    ray(ctx,...a,...b,'#b1a6f982',max(.7,mag*2));
    // The layers reverse their draw order when viewed from their backs.
    const list=frontFace<0?[...sheets].reverse():sheets;
    for(const sh of list){
      const z=sh.b,root=(x,y)=>map(upright(x,y,z)),o=root(0,0),i=root(100,0),j=root(0,100);
      const edge=z<0?-1:1;
      const seatZ=z+edge*15;
      polygon([floor(-sh.width/2,z),floor(sh.width/2,z),floor(sh.width/2,seatZ),floor(-sh.width/2,seatZ)],z<0?'#625c98':'#433b7b',null);
      const [l,r]=[floor(-sh.width/2,z),floor(sh.width/2,z)];
      const off=clamp(mag*3,.5,2);
      ray(ctx,...l,...r,'#141532a6',off*2.1);
      if(!z){
        for(const xx of [-151,82]){
          polygon([root(xx,1026),map(upright(xx,1026,-42)),map(upright(xx,815,-42)),root(xx,815)],'#9d8fc1');
        }
      }
      ctx.save();
      ctx.transform((i[0]-o[0])/100,(i[1]-o[1])/100,(j[0]-o[0])/100,(j[1]-o[1])/100,o[0],o[1]);
      const sprite=({c,x,y,w,h},offsetX=0,offsetY=0)=>ctx.drawImage(c,x+offsetX,y+offsetY,w,h);
      for(const art of sh.as)sprite(art);
      if(!z){
        const swing=pendulum(swingTime)*ease(p),sway=sin(swing)*SWING_LENGTH;
        const baseY=86+cos(swing)*SWING_LENGTH;
        for(const x of [10,162]){
          ctx.save();ctx.translate(x,86);ctx.rotate(-swing);sprite(tether);ctx.restore();
          ellipse(ctx,x,85,8.5,8.5,'#714c31');ellipse(ctx,x,85,5,5,PEARL);
        }
        sprite(bunny,86+sway,baseY);
      }
      ctx.restore()
    }
  }
  if(lidFront){
    const shift=1.82*th*(1-p),q=[a,b,h,f].map(([x,y])=>[x,y-shift]);
    page(q,cover,true)
  }
}


// Idle cards do not render or schedule any sound. A new opening gives the
// pendulum a gentle push; the last oscillations coast naturally to rest.
let data={},raf=0,drag=null;
function sync(){
  const state=target===progress?target?'open':'closed':target?'opening':'closing';
  main.dataset.state=state;
  paper.setAttribute('aria-expanded',String(!!target));
  paper.setAttribute('aria-label',target?'合上贺卡，拖动可换视角':'展开星月秋千贺卡');
  $('to').textContent=(data.name||'披萨')+'，生日快乐';
  $('note').textContent=target?(data.blessing||'愿你一抬头，就有满天星光。'):'今夜，有一颗星为你亮起。';
  $('signature').textContent=data.from?'— '+data.from:'';
  $('tip').textContent=state==='open'?'轻点合上  ·  拖动换个角度':state==='closed'?'轻点展开':'';
  $('reset').hidden=state!=='open'||!(orbit.yaw||orbit.tilt)
}
function schedule(){if(!raf)raf=requestAnimationFrame(frame)}
function redraw(){dirty=true;schedule()}
function stop(){stamp=0;music.setMotion(false);if(raf)cancelAnimationFrame(raf);raf=0}
function toggle(){
  target=1-target;
  if(!quiet.matches){music.arm();armed=true}
  if(quiet.matches)progress=target;
  if(!target&&!progress){orbit.yaw=orbit.tilt=swingTime=0}
  stamp=0;sync();redraw()
}
function frame(t){
  raf=0;
  if(!cssW||!cssH||!inView||document.hidden){stop();return}
  const dt=stamp?clamp((t-stamp)/1000,0,.125):0;stamp=t;
  if(progress!==target){
    progress=quiet.matches?target:clamp(progress+(target?1:-1)*dt/FOLD);
    if(progress===target){if(!target)orbit.yaw=orbit.tilt=swingTime=0;sync()}
    dirty=true
  }
  if(progress===1&&target&&swingTime<PLAY&&!quiet.matches){swingTime=min(PLAY,swingTime+dt);dirty=true}
  if(dirty){render();dirty=false}
  const moving=progress!==target||!!(target&&swingTime<PLAY&&!quiet.matches);
  main.dataset.motion=moving?'moving':'still';
  music.setMotion(armed&&moving);
  if(moving)schedule();else stamp=0
}
function resize(){
  cssW=paper.clientWidth;cssH=paper.clientHeight;
  if(!cssW||!cssH){stop();return}
  dpr=min(2.6,max(1.8,devicePixelRatio||1),1800/max(cssW,cssH));
  const w=Math.round(cssW*dpr),h=Math.round(cssH*dpr);
  if(paper.width!==w||paper.height!==h){paper.width=w;paper.height=h}
  redraw()
}
paper.addEventListener('pointerdown',e=>{
  if(drag||e.pointerType==='mouse'&&e.button!==0&&e.button!==1)return;
  if(e.button===1)e.preventDefault();
  paper.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,u:orbit.yaw,v:orbit.tilt,move:false,canTurn:progress===1&&target}
});
paper.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(hypot(x,y)>7)drag.move=true;
  if(drag.canTurn&&drag.move){
    orbit.yaw=clamp(drag.u+x*2.8/max(1,cssW),-1.2,.91);
    orbit.tilt=clamp(drag.v+y*1.8/max(1,cssH),-.19,.94);
    paper.classList.add('drag');$('reset').hidden=false;redraw()
  }
});
paper.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const tap=!drag.move&&e.button!==1;drag=null;paper.classList.remove('drag');
  if(tap)toggle()
});
for(const type of ['pointercancel','lostpointercapture'])paper.addEventListener(type,()=>{drag=null;paper.classList.remove('drag')});
paper.addEventListener('click',e=>{if(!e.detail&&!e.pointerType)toggle()});
paper.addEventListener('keydown',e=>{if(!e.repeat&&(e.key===' '||e.key==='Enter')){e.preventDefault();toggle()}});
$('reset').onclick=()=>{orbit.yaw=orbit.tilt=0;sync();redraw()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else redraw()});
window.addEventListener('pagehide',stop);window.addEventListener('pageshow',redraw);
quiet.addEventListener?.('change',()=>{if(quiet.matches)swingTime=PLAY;redraw()});
new ResizeObserver(resize).observe(paper);
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;if(inView)redraw();else stop()}).observe(main);
function apply(next){data=next||{};sync();redraw()}
const sky=random(9083),stars=[];
for(let i=0;i<112;i++){
  const x=sky()*100,y=sky()*100;
  if((y<18||y>78)&&x>20&&x<80)continue;
  stars.push(x.toFixed(2)+'vw '+y.toFixed(2)+'vh '+(sky()>.66?'1':'0')+'px '+(sky()*.9-.7).toFixed(2)+'px rgba(248,234,255,'+(sky()*.47+.1).toFixed(2)+')')
}
document.documentElement.style.setProperty('--stars',stars.join(','));
apply(location.hash?{}:{from:'汉堡包'});resize();window.CardHost.start(apply);
