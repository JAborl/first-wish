// Reader for the intentionally narrow subset emitted by the Blender paper-card exports:
// one embedded buffer, indexed or non-indexed triangles, solid PBR, skinning, linear TRS.
export function readFerrisGLB(T,bytes){
  const view=new DataView(bytes);
  if(view.getUint32(0,true)!==0x46546c67||view.getUint32(4,true)!==2)throw Error('Invalid GLB');
  const length=view.getUint32(12,true), bin=28+length;
  if(view.getUint32(16,true)!==0x4e4f534a||view.getUint32(bin-4,true)!==0x004e4942)throw Error('Invalid GLB chunks');
  const g=JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,20,length)));
  const items={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
  const arrays={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
  const accessor=i=>{
    const a=g.accessors[i],v=g.bufferViews[a.bufferView], A=arrays[a.componentType], n=items[a.type];
    if(!A||!n||a.sparse||v.byteStride||v.buffer!==0)throw Error('Unsupported Ferris data');
    return [new A(bytes,bin+(v.byteOffset||0)+(a.byteOffset||0),a.count*n),n,!!a.normalized];
  };
  const mats=g.materials.map(m=>{
    const p=m.pbrMetallicRoughness||{},c=p.baseColorFactor||[1,1,1,1];
    return new T.MeshStandardMaterial({color:new T.Color().setRGB(...c.slice(0,3)),roughness:p.roughnessFactor??1,metalness:p.metallicFactor??1,side:m.doubleSided?T.DoubleSide:T.FrontSide});
  });
  const meshData=g.meshes.map(m=>m.primitives.map(p=>{
    if((p.mode??4)!==4)throw Error('Expected triangles');
    const geo=new T.BufferGeometry();
    for(const [key,name] of [['POSITION','position'],['NORMAL','normal'],['JOINTS_0','skinIndex'],['WEIGHTS_0','skinWeight']]){
      if(key in p.attributes)geo.setAttribute(name,new T.BufferAttribute(...accessor(p.attributes[key])));
    }
    if(p.indices!==undefined)geo.setIndex(new T.BufferAttribute(...accessor(p.indices)));
    return [geo,mats[p.material]];
  }));
  const joints=new Set((g.skins||[]).flatMap(s=>s.joints));
  const nodes=g.nodes.map((data,i)=>{
    const node=joints.has(i)?new T.Bone():new T.Group();node.name='n'+i;node.userData.name=data.name;
    if(data.translation)node.position.fromArray(data.translation);
    if(data.rotation)node.quaternion.fromArray(data.rotation);
    if(data.scale)node.scale.fromArray(data.scale);
    if(data.matrix)new T.Matrix4().fromArray(data.matrix).decompose(node.position,node.quaternion,node.scale);
    if(data.mesh!==undefined)for(const [geom,mat] of meshData[data.mesh])node.add(data.skin===undefined?new T.Mesh(geom,mat):new T.SkinnedMesh(geom,mat));
    return node;
  });
  g.nodes.forEach((data,i)=>{for(const j of data.children||[])nodes[i].add(nodes[j]);});
  const scene=new T.Group();
  for(const i of g.scenes[g.scene||0].nodes)scene.add(nodes[i]);
  scene.updateMatrixWorld(true);
  const skins=(g.skins||[]).map(s=>{
    const data=s.inverseBindMatrices===undefined?null:accessor(s.inverseBindMatrices)[0];
    const inverses=s.joints.map((_,i)=>data?new T.Matrix4().fromArray(data,i*16):new T.Matrix4());
    return new T.Skeleton(s.joints.map(i=>nodes[i]),inverses);
  });
  for(let i=0;i<nodes.length;i++){
    const skin=g.nodes[i].skin;if(skin===undefined)continue;
    for(const m of nodes[i].children)if(m.isSkinnedMesh){
      m.bind(skins[skin],new T.Matrix4());m.frustumCulled=false;
    }
  }
  const lookup={translation:'position',rotation:'quaternion',scale:'scale'};
  const animations=g.animations.map(a=>new T.AnimationClip(a.name,-1,a.channels.map(c=>{
    const k=c.target.path,s=a.samplers[c.sampler];
    if(!lookup[k]||(s.interpolation&&!['LINEAR','STEP'].includes(s.interpolation)))throw Error('Unexpected motion track');
    const type=k==='rotation'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack;
    return new type('n'+c.target.node+'.'+lookup[k],accessor(s.input)[0],accessor(s.output)[0],s.interpolation==='STEP'?T.InterpolateDiscrete:T.InterpolateLinear);
  })));
  return {scene,animations};
}
export function makeOrbit(T,camera,canvas,target){
  const start=new T.Spherical().setFromVector3(camera.position.clone().sub(target));
  const position=start.clone();const fingers=new Map();
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const update=()=>{
    camera.position.copy(new T.Vector3().setFromSpherical(position).add(target));camera.lookAt(target);
  };
  const zoom=amount=>{position.radius=clamp(position.radius*amount,8,38);update();};
  const point=e=>[e.clientX,e.clientY];
  canvas.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    fingers.set(e.pointerId,point(e));canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    const last=fingers.get(e.pointerId);if(!last)return;
    const curr=point(e);
    if(fingers.size===2){
      const other=[...fingers].find(([i])=>i!==e.pointerId)[1];
      zoom(Math.max(1,Math.hypot(last[0]-other[0],last[1]-other[1]))/Math.max(1,Math.hypot(curr[0]-other[0],curr[1]-other[1])));
    }else{
      position.theta-=(curr[0]-last[0])*.008;
      position.phi=clamp(position.phi-(curr[1]-last[1])*.008,.11,Math.PI/2+.04);update();
    }
    fingers.set(e.pointerId,curr);
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>fingers.delete(e.pointerId));
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY,-100,100)*.0025));},{passive:false});
  update();
  return {update,reset(){position.copy(start);update();}};
}
