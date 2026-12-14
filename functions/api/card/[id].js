export async function onRequestGet({params,env}) {
  if (!env.CARD_KV) return new Response(null,{status:503});
  if (!/^[a-zA-Z0-9]{6,20}$/.test(params.id)) return new Response(null,{status:400});
  const bytes = await env.CARD_KV.get('card:'+params.id,'arrayBuffer');
  return new Response(bytes,{status:bytes ? 200 : 404,headers:{
    'Cache-Control':'no-store','Content-Type':'application/octet-stream'
  }});
}
