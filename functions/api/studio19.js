const defaults={size:100,height:0,azimuth:-18,elevation:11,closed:54,depth:100,period:36,duration:1.45,opening:134,brightness:1.75,lightX:-4,foil:'#be933e',paper:'#fffef8',background:'#ede9e0',ink:'#655027',sound:true,opened:false,rotate:false,title:'Grande Roue',font:100};
const bounds={size:[65,120],height:[-15,15],azimuth:[-180,180],elevation:[5,90],closed:[10,90],depth:[65,145],period:[10,120],duration:[.5,4],opening:[100,175],brightness:[.4,3],lightX:[-8,8],font:[65,120]};
const id='studio:ferris:v1';
export async function onRequest({request,env}){
 const send=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
 if(!env.CARD_KV)return send({error:'storage'},503);
 const method=request.method;
 if(method==='POST'){
  const token=request.headers.get('Authorization')||'';
  if(!/^Bearer [a-zA-Z0-9+/]{43}=$/.test(token))return send({error:'key'},403);
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token.slice(7)));
  if(Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('')!=='b03bad8349d50f4b923da6a090a5b29ba76ad03060f6b021ddc4dd117c5dae94')return send({error:'key'},403);
 }else if(method!=='GET')return send({},405);
 const live=await env.CARD_KV.get(id,'json')||{settings:defaults,version:0,history:[]};
 if(method==='GET')return send({...live,defaults,bounds});
 const body=await request.json().catch(()=>null);
 if(!body?.settings)return send({},400);
 if(body.version!==live.version)return send({error:'changed'},409);
 const settings={};
 for(const [k,d] of Object.entries(defaults)){
  const v=body.settings[k],r=bounds[k];
  if(typeof v!==typeof d||(r&&!(v>=r[0]&&v<=r[1]))||
    (typeof d==='string'&&!(k==='title'?v.trim()&&v.length<=24:/^#[0-9a-f]{6}$/i.test(v))))return send({error:k},400);
  settings[k]=v
 }
 const next={settings,version:Date.now(),history:[{settings:live.settings,version:live.version},...live.history.slice(0,4)]};
 await env.CARD_KV.put(id,JSON.stringify(next));return send(next)
}