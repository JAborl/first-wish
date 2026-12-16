// #60 蜂鸟花信 · 折叠版. Linked book fold with independent paper wing hinges and anchored tabs.
(() => {
'use strict';
const $=id=>document.getElementById(id);
const {PI,sin,cos,abs,min,max,hypot}=Math,TAU=2*PI;
const clamp=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,p)=>a+(b-a)*p;
const W=3600,D=2470,SX=3.42,SY=3.63,OX=-935,AX=468,AY=900, BIRD=.79;
function art(x,y,w,h,fn,s=1.72){
  const c=document.createElement('canvas');
  c.width=round(w*s);c.height=round(h*s);
  const g=c.getContext('2d');g.scale(c.width/w,c.height/h);g.translate(-x,-y);g.lineCap=g.lineJoin='round';fn(g,w,h);
  return {c,x,y,w,h};
}
const round=Math.round;
const paint=(g,p,c)=>{g.fillStyle=c;g.fill(typeof p==='string'?new Path2D(p):p)};
const line=(g,p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(typeof p==='string'?new Path2D(p):p)};
function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function ellipse(g,x,y,w,h,r,c){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,r,0,TAU);g.fill();
}
function grad(g,a,b,c,d,stops){
  const m=g.createLinearGradient(a,b,c,d);stops.forEach((e,i)=>Array.isArray(e)?m.addColorStop(...e):m.addColorStop(i/(stops.length-1),e));return m;
}
function tint(im,c,a){
  const n=document.createElement('canvas');n.width=im.c.width;n.height=im.c.height;const g=n.getContext('2d');
  g.drawImage(im.c,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,n.width,n.height);
  return {...im,c:n};
}
function seeded(s){return ()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;}
function strokeCut(g,x,y,phi,len,w){
  // Actual transparency through the paper, shaped like a thin teardrop.
  g.save();g.translate(x,y);g.rotate(phi);g.globalCompositeOperation='destination-out';
  paint(g,`M${-len*.52} 0Q${-len*.25} ${-w} ${len*.51} 0Q${-len*.31} ${w} ${-len*.52} 0Z`,'#000');
  g.restore();
}
function bez(A,B,C,D,t){
  const u=1-t;
  return [u**3*A[0]+3*u*u*t*B[0]+3*u*t*t*C[0]+t**3*D[0],u**3*A[1]+3*u*u*t*B[1]+3*u*t*t*C[1]+t**3*D[1]]
}
const board=art(0,0,1550,2200,(g,w,h)=>{
  g.fillStyle=grad(g,0,0,w,h,['#a0c2b0','#bcd1b9','#91afa5','#a5c4b2']);g.fillRect(0,0,w,h);
  const petals=[
    ['#b94275','#c96982','#d9ad96'],['#be537c','#cd7b89','#dcae9a'],['#cb6f80','#d69091','#dcbaa5'],
    ['#b34e77','#c7728a','#d2a6ab'],['#cb6f80','#d9959a','#d9bbad'],['#ad4779','#bf6780','#dca095']
  ];
  g.save();g.translate(w*.46,h*.505);
  for(const [layer,n,r,off] of [[0,10,1300,.19],[1,12,1020,.04],[2,10,670,.31],[3,7,343,.15]]){
    for(let i=0;i<n;i++){
      g.save();g.rotate(TAU*(i+.07*sin(i*2.68))/n+off);
      const L=r*(.88+.13*cos(i*1.52+.9)),q=L*(layer===0?.38:.33);
      const h=petals[(i*3+layer*2+(i%3))%petals.length];
      g.fillStyle=grad(g,0,-16,q*.64,-L,[[0,layer>1?'#ad4075':h[0]],[.45,h[1]],[1,h[2]]]);
      g.globalAlpha=layer===0?.72:layer===1?.67:layer===2?.72:.71;
      const d=`M0 10 C${-q*.33} ${-L*.19} ${-q*1.24} ${-L*.65} ${-q*.65} ${-L*.9} Q${-q*.22} ${-L*1.05} 0 ${-L} C${q*.58} ${-L*.97} ${q*.98} ${-L*.8} ${q*.75} ${-L*.61} C${q*.46} ${-L*.38} ${q*.13} ${-L*.18} 0 10Z`;
      paint(g,d,g.fillStyle);
      line(g,`M0-5 C${q*.08} ${-L*.25} ${q*.32} ${-L*.67} 0 ${-L*.92}`,layer===0?4.7:3.3,'#f4c3b7a0');
      line(g,d,layer===0?6:3,'#dcc2ad84');
      g.restore();
    }
  }
  const heart=g.createRadialGradient(0,0,3,0,0,457);
  heart.addColorStop(0,'#9c36749e');heart.addColorStop(.62,'#bd5c8097');heart.addColorStop(1,'#d096a200');
  dot(g,0,0,457,heart);
  g.restore();
  const t=seeded(41);g.fillStyle='#5b533221';
  for(let i=0;i<37800;i++)g.fillRect(t()*w,t()*h,1+t()*2,1+t()*2);
  g.strokeStyle='#c4dbc8';g.lineWidth=10;g.strokeRect(10,10,w-20,h-20);
  g.strokeStyle='#889f92';g.lineWidth=2.1;g.strokeRect(5,5,w-10,h-10);
  line(g,`M6 ${h*.5}H${w-6}`,4.5,'#c7e1cd');
},.93);
const inside=[-1,1].map(side=>art(0,0,1550,1100,(g,w,h)=>{
  g.drawImage(board.c,0,side<0?0:board.c.height/2,board.c.width,board.c.height/2,0,0,w,h);
},1));
const backShape='M301 293Q318 251 361 243Q403 237 433 261Q459 286 466 331C475 379 498 410 519 449C539 487 553 525 559 568Q571 625 593 691C609 730 616 772 628 816C591 799 563 777 523 744C457 706 423 681 388 614C356 564 335 525 330 466Q334 414 334 332Z';
const bodyShape='M300 286 C314 265 343 252 379 255 C417 256 440 274 450 313 Q467 366 470 394 C483 441 502 482 522 521 Q542 564 559 612 C576 656 582 707 569 732 C553 761 522 753 490 735 C440 714 403 665 374 612 C348 567 337 524 340 467 C343 393 333 369 315 343 C296 324 292 309 300 286Z';
const cheek='M301 288 C313 262 360 252 397 263 Q437 278 444 310 C451 334 449 359 460 391 Q438 398 415 390 Q375 401 340 378 C318 360 305 346 299 329 Q290 310 301 288Z';
const bodyCore=art(266,229,380,617,(g)=>{
  const c=grad(g,343,234,571,741,[[0,'#163f45'],[.19,'#236b73'],[.41,'#42968d'],[.63,'#337b75'],[1,'#123b43']]);
  paint(g,backShape,c);
  line(g,backShape,1.7,'#244f51');
  line(g,'M337 256Q407 236 446 301C467 344 456 379 481 420C521 491 548 539 560 619Q576 711 608 785',2.25,'#8db5aa8e');
  g.save();g.clip(new Path2D(backShape));
  for(let i=0;i<22;i++){
    const y=270+i*24,x=438+154*clamp((y-289)/483);
    strokeCut(g,x,y,PI*.29,9+(i%4)*3,1.47);
    if(i%3===0)strokeCut(g,x+11,y+3,PI*.38,10,1.13)
  }
  g.restore()
});
const bodyFront=art(270,246,337,532,(g)=>{
  const skin=grad(g,316,285,504,731,[[0,'#dfc8b9'],[.15,'#f4e4d1'],[.24,'#f7d3b8'],[.32,'#f3916d'],[.44,'#eb6e9e'],[.53,'#dc5b88'],[.64,'#de8ea0'],[.78,'#f8e6db'],[1,'#e6cfc5']]);
  paint(g,bodyShape,skin);line(g,bodyShape,1.31,'#be9889');
  g.save();g.clip(new Path2D(bodyShape));
  paint(g,'M409 258Q449 266 462 321Q466 359 483 393Q521 467 550 556Q577 619 590 707Q552 680 524 634 C501 602 487 562 469 523 Q438 475 433 429 Q422 401 430 375 Q442 334 409 258Z',
    grad(g,430,301,545,611,[[0,'#1c6269'],[.30,'#2f9f8f'],[.60,'#489e88'],[.84,'#6e9b8e'],[1,'#d2c1a500']]));
  paint(g,'M344 467 Q356 479 369 518 C395 552 415 572 460 633 Q501 684 550 729 L565 770 L429 737 L341 610Z',
    grad(g,366,514,473,699,['#bd9e9d82','#fbe7dfa1','#f9ebdc1a']));
  paint(g,'M335 366 C354 379 378 380 397 382 Q426 380 457 371 Q472 399 477 413 Q453 392 435 415 Q421 409 409 428 Q389 407 367 421 Q347 397 335 366Z',
    grad(g,325,357,437,421,['#f5ad8b','#f09772','#ef8a77']));
  paint(g,cheek,grad(g,318,264,401,396,['#dabbae','#f8e7d8','#f4c9ac']));
  const R=seeded(54);
  for(let j=0;j<69;j++){
    const a=R(),b=R(),x=333+a*214,y=275+b*459;
    if((x<402&&y<327)||(x<361&&y>439)||(x>485&&y<398))continue;
    strokeCut(g,x,y,1.04+.56*R(),4+13*R(),1.25+1.56*R());
    if(y<420||R()>.53)line(g,`M${x-3} ${y-7}q2.9 3.8 4 6`,.76,'#997b73b5');
  }
  for(const [x,y,a] of [[350,279,.3],[384,278,.54],[392,291,.43],[412,282,.9],[427,310,.8],[414,343,.9],[400,354,1.1],[338,332,.68],[350,350,1.2],[379,356,1.3],[391,370,1.03]]){
    line(g,`M${x} ${y}l${7*cos(a)} ${7*sin(a)}`,1.15,'#937e76');
  }
  // Narrow deep-teal eye and tiny paired paper highlights.
  const eye='M343 281Q352 272 367 276Q380 280 391 294Q380 304 366 300Q352 299 343 281Z';
  paint(g,eye,'#1e4a4b');line(g,eye,1.2,'#496163');
  paint(g,'M351 291Q362 302 379 297Q367 307 350 296Z','#75a9a1a5');
  ellipse(g,357,281,4.3,5,-.45,'#fff6e6');
  ellipse(g,370,284,2.6,3.5,-.46,'#f5f1d9');
  line(g,'M337 279Q357 261 379 273Q390 279 395 291 M344 310Q361 303 377 308Q391 311 397 317',1.6,'#997d71af');
  g.restore();
});
const breast=art(318,368,288,437,(g)=>{
  const shape='M367 388 C382 415 382 438 375 464 C376 515 397 560 422 602 C444 638 468 668 493 693C520 719 547 737 576 756 Q542 760 518 747 C481 727 460 701 434 675 C409 649 384 611 367 577 Q347 527 345 477 C344 439 354 415 367 388Z';
  const shades=grad(g,335,423,505,736,[[0,'#d7618d'],[.31,'#f292ac'],[.44,'#f4b2bd'],[.59,'#fae0d6'],[.81,'#fff3e7'],[1,'#d8b7aa']]);
  paint(g,shape,shades);line(g,shape,1.1,'#ae7c7d8f');
  g.save();g.clip(new Path2D(shape));
  const r=seeded(891);
  for(let i=0;i<115;i++){
    const u=r(),j=r(),x=344+210*u,y=429+j*324,phi=1.26+.5*j-.33*u;
    if(y>498)ellipse(g,x+.94,y,1.11,3.5,phi-PI*.5,'#9b76748f');
    strokeCut(g,x,y,phi,6.2+r()*12,1.36+r()*1.17);
    if(i%6===0)line(g,`M${x-3} ${y-4}l${i%3+2} 9`,.9,'#af7d76a4')
  }
  g.restore();
  line(g,'M367 399Q356 465 370 513C382 561 411 618 442 653Q481 706 532 737',1.7,'#ffe9e6bc');
});
const bellySide=art(346,389,248,416,(g)=>{
 const p='M411 409 C425 424 425 475 435 511 Q466 562 485 619 C505 672 528 714 572 760 Q545 751 519 732C482 702 456 679 432 642 Q394 587 383 535C370 489 382 451 411 409Z';
 paint(g,p,grad(g,392,441,529,715,[[0,'#dd668e'],[.27,'#f098ae'],[.5,'#ead2c9'],[.65,'#fff0e4'],[1,'#d1b6a7']]));
 line(g,p,1.13,'#bb8c88a6');g.save();g.clip(new Path2D(p));
 for(let i=0;i<15;i++){
   const t=i/14,y=434+303*t,x=404+157*t*t;
   for(let q=-2;q<=3;q++){
     const a=x+q*8.5+4.8*sin(i*1.2+q*.97),b=y+q*5.3;
     const ang=1.47-.55*t+.1*q;
     if(i>4)ellipse(g,a+.7,b,1.03,3.3,ang-PI*.5,'#a8827986');
     strokeCut(g,a,b,ang,7+3.9*sin(i*.7+q*.91)+3.5*t,1.84)
   }
 }
 g.restore();
});
const beak=art(130,253,207,85,(g)=>{
  const d='M136 274Q154 266 189 268Q265 270 308 279Q323 285 324 300Q319 317 306 318 C260 294 185 280 136 274Z';
  paint(g,d,grad(g,196,267,261,316,['#e9ceb2','#e6c1a5','#c1987d','#b38a70']));
  line(g,d,.9,'#b0957b');
  paint(g,'M136 274Q188 278 234 286C276 298 291 311 306 318Q290 315 275 306C220 286 176 280 136 274Z','#a77d62');
  line(g,'M146 274Q237 269 306 285Q318 288 320 293',1.35,'#f4ddc8');
});
const tail=art(438,538,198,313,(g)=>{
  const d='M460 563Q499 541 535 609C571 667 608 766 626 816Q602 808 594 793 Q584 802 579 807C534 776 506 713 483 647Q470 609 460 563Z';
  paint(g,d,grad(g,489,575,603,812,['#397f7b','#2b645f','#194a48','#193a40']));
  line(g,d,1.25,'#437774');
  for(let i=0;i<18;i++){
    const y=584+i*13,x=495+i*5.1+5*sin(i*.34);
    strokeCut(g,x,y,1.22,9+i%5*3,1.38)
  }
  line(g,'M487 566Q514 612 536 666Q565 749 618 805',1.25,'#aac4ad91');
});


const edge=[
 [797,67],[796,100],[789,131],[782,161],[777,192],[766,221],[756,252],[746,279],
 [730,306],[718,334],[701,354],[690,376],[676,398],[661,420],[643,441],[629,461],
 [611,481],[592,500],[571,523],[551,542],[534,547],[520,538]
];
let scallops='M456 437 C473 402 491 371 512 336 C539 284 552 250 577 219 C637 132 710 69 797 67';
for(let i=1;i<edge.length;i++){
  const p=edge[i-1],q=edge[i],x=q[0]-p[0],y=q[1]-p[1],bulge=i<6?.53:.62;
  const k=(i%3===0?2:0),c1=[p[0]+x*.24+y*bulge,p[1]+y*.24-x*(.36-k*.044)],
        c2=[q[0]-x*.30+y*bulge*.76,q[1]-y*.13-x*.39];
  scallops+=` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${q[0]} ${q[1]}`;
}
scallops+=' C506 514 486 498 475 477 Q460 457 456 437Z';
const wing=art(440,55,396,516,(g)=>{
  const broad=grad(g,461,392,804,153,[[0,'#278c82'],[.18,'#499c90'],[.28,'#b2a792'],[.43,'#d89783'],[.70,'#e8b4a8'],[.90,'#edc3b9'],[1,'#f0d1c6']]);
  paint(g,scallops,broad);line(g,scallops,.94,'#bb9a90');
  g.save();g.clip(new Path2D(scallops));
  paint(g,'M449 436C465 379 492 359 526 324C548 299 571 232 609 190C660 132 713 77 801 61C735 97 688 136 645 199C625 225 611 270 573 304Q547 316 537 355Q527 403 491 462Z',
    grad(g,450,433,800,78,['#0e7777','#2b9d99','#3ea5a1','#67b2a5']));
  const shadow=g.createRadialGradient(514,444,7,514,444,175);
  shadow.addColorStop(0,'#147c7dae');shadow.addColorStop(.65,'#278c819d');shadow.addColorStop(1,'#40998f00');
  dot(g,517,443,177,shadow);
  for(let i=0;i<20;i++){
    const start=[459+i*3.49,420+i*5.31],tip=edge[i];
    const guide=[start,[start[0]+(66-i*1.43),start[1]-86+i*4.5],[tip[0]-42+i*.79,tip[1]+12+i*.66],[tip[0]-6,tip[1]+(i%3-1)*2]];
    const d='M'+start.join(' ')+'C'+guide.slice(1).map(q=>q.join(' ')).join(' ');
    line(g,d,i===0?2.3:1.51,i<11?'#f9e5dae3':'#f2e2c9dc');
    const n=19-Math.floor(i/2.2);const rng=seeded(894+3*i);
    for(let j=0;j<n;j++){
      const t=.36+j*(.60/(n-1));
      const A=bez(...guide,t),B=bez(...guide,min(1,t+.012));
      const angle=Math.atan2(B[1]-A[1],B[0]-A[0]),s=10+6*(1-t)+4*rng();
      strokeCut(g,A[0]+sin(angle)*(s*.20+3),A[1]-cos(angle)*(s*.20+3),angle-.62,s,1.74+rng()*1.05);
      if(i<12&&j%3===1)strokeCut(g,A[0]-sin(angle)*5,A[1]+cos(angle)*4,angle+.47,s*.84,1.31+rng()*1.13)
    }
  }
  for(let j=0;j<14;j++){
    const y=351+j*9.7,x=519+j*1.51-19*sin(j*.29);
    strokeCut(g,x,y,-.57+j*.11,8+3*(j%3),1.04)
  }
  g.restore();
  line(g,'M496 381 C534 338 549 283 582 234 C650 130 725 81 787 70',2.9,'#a5c9b28b');
});
const shoulder=art(430,280,221,281,(g)=>{
  const d='M448 432 C462 385 501 359 535 306 Q565 277 599 289 C623 299 610 321 593 334Q620 339 600 356Q628 363 601 380Q616 394 590 406Q606 422 584 432Q592 449 568 457Q578 475 548 482Q557 497 531 507Q534 522 512 532Q483 539 465 517C445 497 441 461 448 432Z';
  const p=grad(g,443,482,594,329,['#307d76','#47968b','#499e91','#408f82']);
  paint(g,d,p);line(g,d,1.04,'#4a867b');
  g.save();g.clip(new Path2D(d));
  for(let row=0;row<15;row++){
    const y=313+row*14,mid=573-row*5.53+7*sin(row*.48);
    for(let k=-3;k<=3;k++){
      const x=mid+k*14.2,phi=-1.03+(y-301)/229*1.60+(k/9);
      if(k>0&&row%4===0&&k%2===1)continue;
      strokeCut(g,x,y+sin(k*.35)*9.2,phi,7.7+(k+3)*.94,1.81)
    }
  }
  g.restore();
  line(g,'M458 433Q485 395 543 342',1.3,'#a3c7a679');
});
const foldFront=art(471,704,174,223,(g)=>{
  const d='M476 726 Q508 717 538 736 C565 785 601 844 631 878 L548 912 Q549 852 522 792Z';
  paint(g,d,grad(g,477,738,605,905,[[0,'#885d5b'],[.31,'#c17b63'],[.55,'#e3a483'],[.80,'#d98b89'],[1,'#c7517c']]));
  line(g,d,.85,'#a66f61');
  for(let i=0;i<13;i++)line(g,`M${480+i*4.5} ${739+i%3*8}Q${510+i*3.9} 794 ${552+i*3.82} ${900-i*1.6}`,.84,i%2?'#f6acaaa2':'#ad738995');
});
const foldRear=art(431,703,126,224,(g)=>{
  const d='M477 724 Q499 719 539 742Q512 794 507 878L429 890 Q453 825 460 784Z';
  paint(g,d,grad(g,449,724,531,883,['#7b4a4c','#af6059','#ce6b76','#ae4873']));line(g,d,1.1,'#a25b60');
  for(let i=0;i<9;i++)line(g,`M${470+i*6} 742Q${462+i*6} 816 ${442+i*7} 883`,.89,'#f8aa9ba3')
});
const wingBack=tint(wing,'#e4bca7',.38), wingEdge=tint(wing,'#6b6958',.64);
const wingDark=tint(wing,'#59766b',.19),shEdge=tint(shoulder,'#2e5958',.44);
const bodyEdge=tint(bodyFront,'#6b5752',.43),bodyBack=tint(bodyFront,'#9e8279',.39);
const breastBack=tint(breast,'#947a6d',.27),sideBack=tint(bellySide,'#9b8170',.23);



// Front-face print, independently drawn from the public cover view.
const mintCover=art(0,0,665,890,(g,w,h)=>{
  const mint=grad(g,0,h,w,35,[[0,'#cbded1'],[.29,'#d1e8da'],[.59,'#def5e7'],[1,'#e8fbee']]);
  g.fillStyle=mint;g.fillRect(0,0,w,h);
  const rn=seeded(17);g.fillStyle='#4f8c7021';
  for(let i=0;i<8500;i++)g.fillRect(rn()*w,rn()*h,.16+rn()*.33,.16+rn()*.26);
  g.save();g.translate(-166,-59);
  // A right-facing print with the near wing pink and the far wing teal, not the 3D cutout.
  const jade=grad(g,498,222,594,355,['#67baa7','#3fa89e','#3ba99d','#3a9d91']);
  const far='M580 306 Q579 290 588 273 C594 257 603 251 614 230 C621 219 630 205 635 204 Q637 214 635 225 C630 249 622 268 613 281 C606 292 594 297 580 306Z';
  paint(g,far,jade);line(g,far,.56,'#4b9e8e');
  paint(g,'M589 283 Q600 252 622 224 L630 212 Q622 248 607 269Z','#52b6a5a1');
  const shade=grad(g,499,228,579,323,[[0,'#f1d2ca'],[.32,'#efbeb0'],[.56,'#d4a694'],[.82,'#64ad9f'],[1,'#3da69b']]);
  const broad='M489 202 C519 209 542 229 559 254 C566 265 570 283 575 294 Q589 316 584 333 Q574 347 558 347 C545 344 535 335 529 325 Q519 322 520 313 Q510 309 514 300 Q505 295 507 289 Q499 284 502 278 Q496 273 498 267 Q490 262 493 255 Q491 251 493 243 Q488 237 491 229 Q488 219 489 202Z';
  paint(g,broad,shade);line(g,broad,.53,'#c09789');
  paint(g,'M489 202 C515 208 543 229 557 253 C567 270 570 285 576 296 Q588 321 582 336 Q572 347 554 346Q563 332 562 316 C553 270 532 232 489 202Z',jade);
  g.save();g.clip(new Path2D(broad));
  for(let i=0;i<13;i++){
    const x=489+i*1.96,y=217+i*8.43;
    line(g,`M${x} ${y}Q${x+20} ${y+5} ${536+i*1.82} ${294+i*2.94}`,.75,'#f3d2bea1')
  }
  g.restore();
  paint(g,'M538 385 C525 398 519 414 505 424 Q486 443 494 456 Q499 462 507 443 L522 430 L540 424 Q544 415 546 401Z','#6bb6a2');
  paint(g,'M530 396Q548 393 547 415L541 445Q538 454 528 446L516 441 L521 429Z',
    grad(g,526,399,541,449,['#cb965f','#e6be9e','#e8c9a5']));
  const back='M510 397C529 375 542 355 565 347 Q582 339 586 327 C592 308 601 296 618 291Q639 288 649 304Q653 311 651 320Q647 334 632 341C613 356 610 380 586 393C564 406 534 399 510 397Z';
  paint(g,back,grad(g,513,400,637,299,['#368d84','#3ba597','#3aafa3','#339f97']));
  const skin='M532 390 C524 379 533 364 542 354 C558 340 576 346 587 328 C593 315 600 305 612 302 C625 298 638 305 642 315Q645 330 632 338C620 345 617 355 611 367C604 383 593 390 579 395Q550 407 532 390Z';
  paint(g,skin,grad(g,616,312,561,390,[[0,'#fee5d2'],[.25,'#e8a185'],[.42,'#e37a91'],[.62,'#e78aac'],[.82,'#fcebe0'],[1,'#faeed9']]));
  paint(g,'M613 301 Q634 299 644 316 L635 329Q622 332 612 325Q604 318 613 301Z','#fee6d1');
  paint(g,'M635 328 Q641 319 649 322 Q673 332 688 349 Q663 336 642 335Z',grad(g,635,326,689,348,['#ba8f70','#c69c7e','#b48265']));
  paint(g,'M618 312 Q623 309 630 314 Q628 321 622 320Q619 318 618 312Z','#31665d');
  ellipse(g,623.7,313.1,1.35,1.28,-.18,'#fff8e7');
  line(g,'M617 310Q624 307 631 313 M550 386q9-6 18-6m-4 7 10-8',.89,'#805f50b0');
  // The source shows a pink infinity leading into the handwritten word love.
  const pink=grad(g,312,346,508,419,['#e68da9','#ef99b4','#dd7da0']);
  const inf='M507 389C515 368 502 349 481 347C451 343 423 365 402 384C382 402 355 416 333 412C306 408 305 386 319 369C336 346 365 345 389 360C408 371 429 391 442 402C459 416 475 416 487 409Q501 401 507 389Z';
  line(g,inf,4.2,pink);
  line(g,'M404 385C378 408 343 421 322 407Q307 398 311 383',6.6,pink);
  line(g,'M400 378Q421 392 436 404',4.25,pink);
  const script='M432 406C440 396 451 377 449 377C444 376 438 394 434 408Q430 420 439 416Q444 412 447 406C449 397 457 395 459 399C460 405 452 418 448 416C442 413 448 404 456 398Q458 397 462 401C466 402 467 398 469 394C465 404 463 417 469 415C481 411 482 398 481 395C477 393 477 403 482 403 Q487 402 489 398C492 392 497 393 495 399Q490 405 486 406C484 414 489 416 494 412L505 405';
  line(g,script,3.1,pink);
  g.restore();
},2.32);

const stage=$('stage'),canvas=$('paper'),ctx=canvas.getContext('2d',{alpha:true});
const ORIGIN_YAW=.416,ORIGIN_PITCH=.170;
let width=0,height=0,dpr=1,frame=0,yaw=ORIGIN_YAW,pitch=ORIGIN_PITCH,fold=null,heat=null,pop=0,flight=0,drag=null,regions=[];
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),announce=$('announce'),hint=$('hint'),note=$('note');
const ease=t=>t*t*(3-2*t);
const corners=[[-W/2,0],[W/2,0],[W/2,D],[-W/2,D]];
const bird=(x,y,z)=>[OX+x*BIRD,y*BIRD,z*BIRD];
const mx=(a,b,q)=>a.map((x,i)=>mix(x,b[i],q));
const sub3=(a,b)=>a.map((x,i)=>x-b[i]);
function RX([x,y,z],a){return [x,y*cos(a)-z*sin(a),y*sin(a)+z*cos(a)]}
function RY([x,y,z],a){return [x*cos(a)-z*sin(a),y,x*sin(a)+z*cos(a)]}
function rawBody(x,y,z,dx=0,dy=0){
 return bird((x-AX)*SX+dx,(AY-y)*SY+dy,z+(y-480)*.045)
}
function rawNear(x,y,n=0){
 const u=x-455,v=max(0,436-y);
 return bird((x-AX)*SX,(AY-y)*SY,151+u*.80+v*.37-33*sin(v/445*PI)+n)
}
function rawFar(x,y,n=0){
 const u=x-455,v=max(0,438-y),q=1-.06*sin(v/440*PI);
 return bird((451-AX)*SX+u*SX*.641*q-v*.099,(AY-y)*SY-42,-154-u*SX*.766-v*.018+n)
}
function rawFoot(x,y,dir){
 const down=clamp((y-722)/178);
 const z=dir*(60+(dir<0?155:211)*down),bottom=dir>0?mix(916,878,clamp((x-548)/82)):mix(889,878,clamp((x-427)/82));
 const h=max(0,bottom-y)*SY,twist=dir<0?34*down:-8*down;
 return bird((x-AX+twist)*SX,h,z)
}
function hingeFit(wing,y){
  const root=wing(455,y),l=sub3(wing(555,y),root),h=sub3(wing(455,y-130),root);
  const a=-Math.atan2(h[2],h[1]),v=RX(l,a),b=-Math.atan2(v[2],v[0]);
  return {root,a,b};
}
const baseNear=hingeFit(rawNear,436),baseFar=hingeFit(rawFar,438);
function foldedPanel(q,basis,pop,slide){
  if(pop===1)return q;
  const {root,a,b}=basis;
  const xx=pop**1.12,r=RY(RX(sub3(q,root),a),b);
  // Rotate each separately hinged sheet; only millimetric paper bend is laid flat.
  const w=RX(RY([r[0],r[1],r[2]*xx],-b*xx),-a*xx);
  return [root[0]+w[0]+slide,root[1]+w[1],root[2]*pop+w[2]];
}
function aroundWing(q,p,side){
 if(!flight)return q;
 const [x,y,z]=q.map((v,i)=>v-p[i]);
 const a=sin(PI*flight)**1.81,phase=TAU*flight*2.09-(side===1?0:.79);
 const t=sin(phase)*a*(side===1?.067:-.056),u=cos(phase+.24)*a*(side===1?.085:-.071);
 const xx=x*cos(t)-y*sin(t),yy=x*sin(t)+y*cos(t);
 return [p[0]+xx,p[1]+yy*cos(u)-z*sin(u),p[2]+yy*sin(u)+z*cos(u)]
}
function enclosed(x,y,points){
 let hit=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
   const [a,b]=points[i],[c,d]=points[j];
   if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit
 }
 return hit
}
function pointHits(e){
 const box=canvas.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
 return regions.some(poly=>enclosed(x,y,poly))
}
function render(){
 if(!width||!height)return;
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
 const angle=(1-pop)*(PI*.5-.004),F=cos(angle),S=sin(angle),gap=(1-pop)*17,slide=86*(1-pop)**1.18;
 const slideLeaf=(side,x,z,out=0)=>[x,z*S-out*F,side*(gap+z*F+out*S)];
 const look=ease(clamp(pop*2.22)),earlier=ease(clamp(pop*1.82)),rise=sin(PI*pop)**2.45,roll0=ease(clamp(pop*1.08));
 const ay=mix(.037,yaw,look)+.48*rise,ap=mix(.081,pitch,earlier)+.56*rise,rr=mix(1.562,0,roll0);
 const cy=cos(ay),sy=sin(ay),ct=cos(ap),st=sin(ap),rc=cos(rr),rs=sin(rr),distant=14200;
 function viewPoint([x,y,z]){
   const zz=-x*sy+z*cy,b=y*ct-zz*st,d=zz*ct+y*st,k=distant/(distant-d);
   const u=(x*cy+z*sy)*k,v=-b*k;
   return [u*rc-v*rs,u*rs+v*rc,d];
 }
 const innerSides=[-1,1].map(side=>{
   const inner=F*st-side*S*ct*cy>=0;
   return {side,inner,depth:viewPoint(slideLeaf(side,0,D*.52,inner?0:21))[2]};
 }).sort((a,b)=>a.depth-b.depth);
 const core=([x,y,z])=>[x+slide,y,z*pop];
 const body=(x,y,z,dx=0,dy=0)=>core(rawBody(x,y,z,dx,dy));
 const nearStill=(x,y,n=0)=>foldedPanel(rawNear(x,y,n),baseNear,pop,slide);
 const farStill=(x,y,n=0)=>foldedPanel(rawFar(x,y,n),baseFar,pop,slide);
 const tipN=nearStill(455,436),tipF=farStill(455,438);
 const near=(x,y,n=0)=>aroundWing(nearStill(x,y,n),tipN,1);
 const far=(x,y,n=0)=>aroundWing(farStill(x,y,n),tipF,-1);
 function foot(x,y,dir){
   const q=rawFoot(x,y,dir),s=slideLeaf(dir,q[0],abs(q[2]),-.6*(1-pop));
   const low=[s[0],s[1]+q[1],s[2]];
   return mx(low,core(q),ease(clamp(q[1]/425)))
 }
 const outline=innerSides.flatMap(({side})=>corners.flatMap(([x,z])=>[slideLeaf(side,x,z),slideLeaf(side,x,z,21)]));
 const bounds=outline.concat([nearStill(797,67),nearStill(708,98),nearStill(782,195),farStill(794,65),farStill(748,96),body(136,274,144),body(363,242,145),body(385,250,-136),foot(547,914,1)]).map(viewPoint);
 const X=bounds.map(a=>a[0]),Y=bounds.map(a=>a[1]);
 const x0=min(...X),x1=max(...X),y0=min(...Y),y1=max(...Y);
 const scale=min((width-18)/(x1-x0),(height-16)/(y1-y0))*.955,ox=(width-(x0+x1)*scale)/2,oy=(height-(y0+y1)*scale)/2;
 const vp=q=>{const a=viewPoint(q);return [ox+a[0]*scale,oy+a[1]*scale,a[2]]};
  function path2(ps,c,thick=0){
    ctx.beginPath();ps.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
    if(thick){ctx.strokeStyle=c;ctx.lineWidth=thick;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}
  }
  function line2(A,B,c,th){
    ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.strokeStyle=c;ctx.lineWidth=th;ctx.lineCap='round';ctx.stroke()
  }
  // Local affine triangles gently subdivide the card's perspective and curved paper planes.
  function tri(im,a,b,c,u,v,s,t,q,r,alpha){
    const ux=s-u,uy=t-v,vx=q-u,vy=r-v,det=ux*vy-uy*vx;
    if(abs(det)<.000001)return;
    const bary=[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3];
    const A=((b[0]-a[0])*vy-(c[0]-a[0])*uy)/det,B=((b[1]-a[1])*vy-(c[1]-a[1])*uy)/det;
    const C=((c[0]-a[0])*ux-(b[0]-a[0])*vx)/det,D=((c[1]-a[1])*ux-(b[1]-a[1])*vx)/det;
    ctx.save();ctx.globalAlpha=alpha;
    ctx.beginPath();
    [a,b,c].forEach((p,i)=>{
      const dx=p[0]-bary[0],dy=p[1]-bary[1],f=.49/max(1,hypot(dx,dy));
      ctx[i?'lineTo':'moveTo'](p[0]+dx*f,p[1]+dy*f);
    });
    ctx.closePath();ctx.clip();
    ctx.transform(A,B,C,D,a[0]-u*A-v*C,a[1]-u*B-v*D);
    ctx.drawImage(im,0,0,1,1);ctx.restore()
  }
  function plane(im,at,cols=3,rows=4,alpha=1){
    const tile=(u,v)=>vp(at(im.x+u*im.w,im.y+v*im.h));
    const grid=Array.from({length:rows+1},(_,j)=>Array.from({length:cols+1},(_,i)=>tile(i/cols,j/rows)));
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const u=i/cols,v=j/rows,x=(i+1)/cols,y=(j+1)/rows;
      const A=grid[j][i],B=grid[j][i+1],C=grid[j+1][i],D=grid[j+1][i+1];
      tri(im.c,A,B,C,u,v,x,v,u,y,alpha);
      tri(im.c,D,C,B,x,y,u,y,x,v,alpha)
    }
  }
  function smudge(o,r1,r2,dark){
    ctx.save();ctx.translate(o[0],o[1]);ctx.scale(1,max(.02,r2/r1));
    const x=ctx.createRadialGradient(0,0,0,0,0,r1);
    x.addColorStop(0,'#403626'+dark);x.addColorStop(1,'#44362600');
    ctx.fillStyle=x;ctx.fillRect(-r1,-r1,r1*2,r1*2);ctx.restore()
  }
  regions=[];
  const screenBottom=oy+y1*scale,screenMid=ox+(x0+x1)*scale/2,screenSpan=(x1-x0)*scale,k=ease(pop);
  const shade=vp([-175,0,D*.54]);
  const contactY=min(screenBottom+4,mix(screenBottom+2,shade[1]+12,k));
  smudge([mix(screenMid,shade[0]-3,k),contactY],
    min(width*.48,mix(screenSpan*.54,scale*2790,k)),mix(10,min(height*.104,scale*324),k),'34');
  function paperLeaf({side,inner}){
    const pos=(x,z,out=inner?0:21)=>vp(slideLeaf(side,x,z,out));
    const front=corners.map(([x,z])=>pos(x,z,0)),back=corners.map(([x,z])=>pos(x,z,21)),sideFace=inner?front:back;
    for(let i=0;i<4;i++){
      const j=(i+1)%4;path2([front[i],front[j],back[j],back[i]],i===1?'#a2b9a8':'#7d9a8a')
    }
    path2(sideFace,inner?'#e4ead7':side>0?'#dff2e3':'#cee7d8');
    if(inner){
      plane(inside[side>0?1:0],(x,y)=>slideLeaf(side,W*(x/1550-.5),side>0?D*y/1100:D*(1-y/1100)),10,7);
    }else if(side>0){
      plane(mintCover,(x,y)=>slideLeaf(side,W*(y/890-.5),D*x/665,21),8,11)
    }else{
      const [a,b,c,d]=sideFace,g=ctx.createLinearGradient(a[0],a[1],c[0],c[1]);
      g.addColorStop(0,'#ddefe2');g.addColorStop(1,'#bedfca');path2([a,b,c,d],g)
    }
    for(let i=0;i<4;i++)line2(sideFace[i],sideFace[(i+1)%4],inner?(i===0?'#d1ddc0':'#aac5ad'):'#9db5a06f',max(.55,inner&&i===0?7.1*scale:7.5*scale));
    regions.push(sideFace);
    if(inner&&pop>.07){
      ctx.save();path2(sideFace,'#ffffff00');ctx.clip();
      const o=vp(slideLeaf(side,OX-20,54)),q=vp(slideLeaf(side,OX+140,272));
      smudge([o[0]+2,o[1]+1],546*scale,max(1,236*st*scale),'54');
      smudge([q[0]+3,q[1]+1],727*scale,max(1,327*st*scale),'27');ctx.restore();
    }
  }
  for(const P of innerSides)if(P.inner)paperLeaf(P);
  if(pop>0){
  // Back-facing stock, intersecting visible support blades, and front torso fins.
  plane(foldRear,(x,y)=>foot(x,y,-1),3,7);
  plane(foldFront,(x,y)=>foot(x,y,1),4,9);
  const footL=vp(foot(548,913,1)),footR=vp(foot(629,878,1));
  line2(footL,footR,'#f4bc9dab',max(.67,4*scale));
  plane(wingEdge,(x,y)=>far(x+.43,y-.5,-13),5,6);
  plane(wingBack,(x,y)=>far(x,y),5,6);
  plane(tail,(x,y)=>body(x+13+max(0,y-592)*.06,y+max(0,y-593)*.11,-55),3,5);
  plane(tail,(x,y)=>body(x+4+max(0,y-592)*.07,y+max(0,y-593)*.11,72),3,5);
  plane(bodyBack,(x,y)=>body(x-1,y, -93),4,6);
  plane(bodyCore,(x,y)=>body(x,y,-16),4,6);
  plane(breastBack,(x,y)=>body(x-9,y,55+(478-x)*.235),4,6);
  plane(wingDark,(x,y)=>near(x+1,y+.68,-28),5,7);
  plane(wing,(x,y)=>near(x,y),6,7);
  plane(shEdge,(x,y)=>near(448+(x-448)*.74+1.6,y+.52,-1),4,5);
  plane(shoulder,(x,y)=>near(448+(x-448)*.74,y,14),4,5);
  plane(bodyEdge,(x,y)=>body(x+.75,y+.7,131),4,6);
  plane(bodyFront,(x,y)=>body(x,y,145),4,6);
  plane(sideBack,(x,y)=>body(x+1,y,151+(514-x)*.50),4,6);
  plane(bellySide,(x,y)=>body(x,y,174+(518-x)*.56),5,6);
  plane(breast,(x,y)=>body(x-2,y,152+(478-x)*.82),5,7);
  plane(beak,(x,y)=>body(x,y,166+(x-243)*.07),5,3);
  }
  for(const P of innerSides)if(!P.inner)paperLeaf(P);
  if(pop>.91){
    regions.push([[134,270],[332,247],[401,248],[450,297],[477,405],[566,569],[589,714],[634,828],[598,830],[520,773],[413,685],[350,529],[332,393],[293,330],[217,303],[134,279]].map(([x,y])=>vp(body(x,y,149))));
    regions.push([[457,438],[511,335],[580,209],[641,124],[711,76],[807,59],[825,97],[786,226],[744,304],[689,403],[617,478],[550,552],[491,527]].map(([x,y])=>vp(near(x,y))));
    regions.push([[452,439],[511,340],[572,215],[676,117],[807,56],[814,94],[799,159],[757,269],[714,339],[645,442],[559,527],[495,521]].map(([x,y])=>vp(far(x,y))));
  }
  const target=innerSides.find(q=>!q.inner)||innerSides[1],loc=vp(slideLeaf(target.side,W*.085,D*.58,target.inner?0:21));
  stage.dataset.tapX=(loc[0]/width).toFixed(4);stage.dataset.tapY=(loc[1]/height).toFixed(4);
}
function size(){
  width=canvas.clientWidth;height=canvas.clientHeight;
  dpr=min(max(window.devicePixelRatio||1,1.65),2.55,2000/max(1,width,height));
  if(width&&height){canvas.width=round(width*dpr);canvas.height=round(height*dpr);render()}
}


function metadata(){
  const status=fold?'folding':drag?.move?'rotating':pop===1?'open':'cover',view=pop===0?'cover':(abs(yaw-ORIGIN_YAW)+abs(pitch-ORIGIN_PITCH)<.001?'front':'custom');
  stage.dataset.state=status;stage.dataset.fold=String(round(pop*100));stage.dataset.view=view;
  stage.dataset.flight=heat?(heat.active?'moving':'waiting'):'still';
  stage.dataset.yaw=yaw.toFixed(4);stage.dataset.pitch=pitch.toFixed(4);
}
function updateWords(){
  const open=pop>.95;
  canvas.setAttribute('aria-pressed',String(open));
  canvas.setAttribute('aria-label',open?'蜂鸟纸雕已展开，轻点或按回车合上；左右拖动查看侧面':'薄荷色蜂鸟贺卡封面，轻点或按回车展开');
  hint.textContent=open?'轻点卡面合上 · 左右拖动看羽翼':'轻点卡面，展开蜂鸟纸雕。';
}
function heatCue(t){
   if(reduce.matches){
     heat=null;announce.textContent='纸卡已展开，纸雕蜂鸟保持静止。';stage.dataset.response='static';return
   }
   heat={start:t+490,active:false};
}
function drawSoon(){
  if(!frame&&!document.hidden)frame=requestAnimationFrame(tick)
}
function tick(t){
  frame=0;
  if(fold){
    const a=fold,s=clamp((t-a.start)/a.duration);pop=mix(a.from,a.to,s);
    if(s===1){
      pop=a.to;fold=null;updateWords();
      if(pop===1)heatCue(t);else announce.textContent='纸卡已合上。';
    }
  }
  if(heat){
    const a=(t-heat.start)/2400;
    if(a>=1){heat=null;flight=0;announce.textContent='蜂鸟翅膀已回到原位。'}
    else if(a>=0){
      flight=a;
      if(!heat.active){heat.active=true;announce.textContent='纸雕蜂鸟轻轻振翅。';stage.dataset.response='flight'}
    }
  }
  render();metadata();if(fold||heat)drawSoon()
}
function toggle(){
   const to=fold?1-fold.to:pop>.5?0:1;
   heat=null;flight=0;announce.textContent='';delete stage.dataset.response;
   if(to===1&&pop<.05){yaw=ORIGIN_YAW;pitch=ORIGIN_PITCH;}
   if(reduce.matches){
     fold=null;pop=to;updateWords();
     if(pop===1)heatCue(performance.now());else announce.textContent='纸卡已合上。';
     render();metadata();return
   }
   fold={from:pop,to,start:performance.now(),duration:max(30,1320*abs(to-pop))};metadata();drawSoon()
}
reduce.addEventListener?.('change',()=>{
   if(!reduce.matches)return;
   flight=0;heat=null;
   if(fold){pop=fold.to;fold=null;updateWords()}
   if(pop===1)heatCue(performance.now());
   render();metadata()
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(frame){cancelAnimationFrame(frame);frame=0}}
 else if(fold||heat)drawSoon()
});
window.addEventListener('pagehide',()=>{if(frame){cancelAnimationFrame(frame);frame=0}});
window.addEventListener('pageshow',()=>{if(fold||heat)drawSoon()});
canvas.addEventListener('pointerdown',e=>{
  if(drag||e.button!==0||!pointHits(e))return;
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,move:false};
  canvas.focus({preventScroll:true});stage.dataset.input='pointer';e.preventDefault()
});
canvas.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(hypot(x,y)>6.5)drag.move=true;
  if(!drag.move||fold||pop<.98)return;
  yaw=clamp(drag.yaw+x*1.17/max(1,width*.84),.06,.92);
  pitch=clamp(drag.pitch+y*1.09/max(1,height*.79),.11,.67);
  drawSoon();metadata()
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const tap=!drag.move&&event==='pointerup';drag=null;
  if(tap)toggle();else {metadata();drawSoon()}
});
canvas.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)toggle()});
canvas.addEventListener('keydown',e=>{
  stage.dataset.input='keyboard';
  if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)toggle();return}
  if(fold||pop<.98)return;
  switch(e.key){
    case 'ArrowLeft':yaw=clamp(yaw-.09,.06,.92);break;
    case 'ArrowRight':yaw=clamp(yaw+.09,.06,.92);break;
    case 'ArrowUp':pitch=clamp(pitch-.07,.11,.67);break;
    case 'ArrowDown':pitch=clamp(pitch+.07,.11,.67);break;
    case 'Home':yaw=ORIGIN_YAW;pitch=ORIGIN_PITCH;break;
    default:return;
  }
  e.preventDefault();drawSoon()
});

function checkNote(){
  const overflow=note.scrollHeight>note.clientHeight+2;
  note.tabIndex=overflow?0:-1;
  if(overflow)note.title='滚动阅读完整寄语';else note.removeAttribute('title')
}
new ResizeObserver(checkNote).observe(note);
new ResizeObserver(size).observe(stage);
function setCard(v){
  v=v||{};$('to').textContent=(v.name||'披萨')+'，生日快乐';
  note.textContent=v.blessing||'愿你心向喜欢的花，今年也自由而明亮。';
  note.classList.toggle('long',note.textContent.length>53);
  $('signature').textContent=v.from?'— '+v.from:'';
  note.scrollTop=0;checkNote()
}
updateWords();size();metadata();setCard(location.hash?{}:{from:'汉堡包'});window.CardHost.start(setCard);
})();
