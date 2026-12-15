function makeWheel(host){
 const T=THREE,pi=Math.PI,world=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,80);
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFSoftShadowMap;
 const orbit=new T.OrbitControls(camera,renderer.domElement);
 orbit.enablePan=false;orbit.maxPolarAngle=pi/2-.09;orbit.minPolarAngle=.13;
 host.append(renderer.domElement);
 function material(color,metalness=0){return new T.MeshStandardMaterial({color,metalness,roughness:.64,side:T.DoubleSide})}
 const paper=material(0xfaf7f2),cream=material(0xefdfc4),gold=material(0xc5a059,.28);
 function group(parent,x=0,y=0,z=0){
  const obj=new T.Group();parent.add(obj);obj.position.set(x,y,z);return obj
 }
 function mesh(parent,geometry,mat,x,y,z){
  const obj=new T.Mesh(geometry,mat);obj.position.set(x,y,z);parent.add(obj);obj.castShadow=obj.receiveShadow=true;return obj
 }
 const cube=new T.BoxGeometry();
 function box(parent,w,h,d,x,y,z,m=paper){
  const obj=mesh(parent,cube,m,x,y,z);obj.scale.set(w,h,d);return obj
 }
 function rail(parent,x,y,u,v,z,width,m,depth=.035){
  const obj=box(parent,width,Math.hypot(u-x,v-y),depth,(x+u)/2,(y+v)/2,z,m);
  obj.rotation.z=Math.atan2(x-u,v-y)
 }
 world.add(new T.HemisphereLight(0xfffaff,0xe8ded3,2.16));
 const light=new T.DirectionalLight(0xfffbf5,1.51);light.position.set(-4,8,5);light.castShadow=true;
 Object.assign(light.shadow.camera,{left:-7,right:7,top:7,bottom:-7,far:26});light.shadow.mapSize.set(1024,1024);
 light.shadow.normalBias=.012;light.shadow.bias=-.0004;world.add(light);
 const floor=mesh(world,new T.PlaneGeometry(60,60),new T.ShadowMaterial({opacity:.18}),0,-.05,0);
 floor.rotation.x=-pi/2;floor.castShadow=false;
 const lid=group(world,0,.045),base=group(world);
 for(const page of [lid,base]){
  box(page,5.8,.04,5.3,0,0,2.65);
  for(const side of [-1,1]){
   box(page,.016,.045,5,side*2.75,0,2.65,gold);
   box(page,5.51,.045,.016,0,0,2.65+side*2.5,gold)
  }
 }
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;
 const label=new T.CanvasTexture(canvas);label.colorSpace=T.SRGBColorSpace;
 const cover=mesh(lid,new T.PlaneGeometry(5,2.5),new T.MeshBasicMaterial({map:label,transparent:true}),0,.025,2.65);
 cover.rotation.x=-pi/2;cover.castShadow=false;
 const assembly=group(world,0,.023,.78),foot=group(assembly),wheel=group(assembly,0,2.45),cars=[];
 box(foot,3.7,.18,1.05,0,.09,0);
 for(let j=0;j<4;j++)box(foot,1.18,.045*(4-j),.14,0,.0225*(4-j),.59+j*.14,cream);
 for(const side of [-1,1]){
  const z=side*.31;
  for(const r of [1.83,1.78,1.46,1.22,.94,.48,.22]){
   mesh(wheel,new T.RingGeometry(r-.032,r,144),r===1.78||r===.22?gold:paper,0,0,z)
  }
  for(const dir of [-1,1]){
   for(let i of [-1,1])rail(foot,.07*i,2.45,dir*.92+i*.11,.17,side*.39,.048,paper);
   for(let j=0;j<10;j++){
    const x=k=>dir*.092*k+(k%2?1:-1)*(.07+k*.004);
    rail(foot,x(j),2.45-j*.228,x(j+1),2.45-(j+1)*.228,side*.39,.025,gold)
   }
  }
  rail(foot,-.8,.65,.8,.65,side*.39,.055,paper)
 }
 const axle=mesh(wheel,new T.CylinderGeometry(.145,.145,.86,40),gold,0,0,0);axle.rotation.x=pi/2;
 const roof=new T.CylinderGeometry(.056,.178,.08,8);
 for(let i=0;i<24;i++){
  const a=i*pi/12,x=1.79*Math.sin(a),y=1.79*Math.cos(a);
  for(const side of [-1,1]){
   rail(wheel,0,0,x,y,.31*side,.042,side===1?gold:cream);
   const leaf=mesh(wheel,new T.RingGeometry(.132,.145,28),paper,x*.747,y*.747,.32*side);
   leaf.scale.y=1.48;leaf.rotation.z=-a
  }
  box(wheel,.034,.034,.68,x,y,0,gold);
  const car=group(wheel,x,y);cars.push(car);
  mesh(car,roof,gold,0,-.06,0);
  box(car,.26,.1,.25,0,-.30,0,cream);
  box(car,.27,.018,.26,0,-.35,0,gold);
  for(let k of [-1,1])for(let h of [-1,1])box(car,.018,.18,.018,k*.115,-.17,h*.11,gold)
 }
 const print=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,alphaTest:.15});
 const face=mesh(assembly,new T.PlaneGeometry(),print,0,2.255,.447);face.visible=false;face.castShadow=false;
 let enabled=false,angle=105,dist=11,azimuth=0;
 function paint(){if(enabled)renderer.render(world,camera)}
 function frame(){
  const p=Math.min(angle/105,1);
  orbit.target.set(0,.06+1.87*p,2.65-1.48*p);
  const elev=1.08-.85*p;
  camera.position.setFromSphericalCoords(dist,pi/2-elev,azimuth).add(orbit.target);
  orbit.update();paint()
 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
  dist=Math.max(12.3,(azimuth?14.6:12.85)/camera.aspect);orbit.minDistance=6.1;orbit.maxDistance=dist*2;frame()
 }
 orbit.addEventListener('change',paint);
 return {
  resize,active(v){enabled=v;if(v)resize()},
  reset(style){azimuth=style===22?-.47:0;resize()},
  title(s){
   const g=canvas.getContext('2d');g.clearRect(0,0,1024,512);g.textAlign='center';g.fillStyle=g.strokeStyle='#ae8242';
   for(let r of [205,214]){g.beginPath();g.arc(512,256,r,0,pi*2);g.stroke()}
   g.font='58px serif';g.fillText(s,512,252,910);g.font='24px Georgia';g.fillText('H A P P Y    B I R T H D A Y',512,326);label.needsUpdate=true;paint()
  },
  art(c,style,custom){
   print.map?.dispose();print.map=new T.CanvasTexture(c);print.map.colorSpace=T.SRGBColorSpace;print.needsUpdate=true;
   const h=Math.min(4.55,4.85*c.height/c.width);
   face.scale.set(h*c.width/c.height,h,1);face.position.y=h/2;face.visible=true;
   face.rotation.y=0;
   face.position.z=.447;
   print.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
   paint()
  },
  fold(a){
   const changed=a!==angle;angle=a;const p=Math.min(1,a/105);
   lid.rotation.x=-a*pi/180;assembly.visible=a>2;
   assembly.rotation.x=pi/2*(1-p);assembly.scale.z=.001+.999*p*p;
   assembly.position.z=.48+.3*p;
   wheel.rotation.z=.52*(1-p);
   for(const car of cars){car.rotation.order='ZXY';car.rotation.z=-wheel.rotation.z;car.rotation.x=-Math.atan2(assembly.scale.z*Math.sin(assembly.rotation.x),Math.cos(assembly.rotation.x))}
   if(changed)frame();else paint()
  }
 }
}