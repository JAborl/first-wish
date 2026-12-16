export async function onRequestPost({request,env}) {
  const fail = (error,status) => Response.json({error},{status});
  if (!env.CARD_KV) return fail('storage_unavailable',503);
  const limit = 8 * 1024 * 1024;
  if (+request.headers.get('Content-Length') > limit) return fail('too_large',413);
  if (!/^(popup|wish|puppy|hollow|star|bloom|orbit|vinyl|cake|shell|bouquet|turntable|gatsby|daisy|rose|poppy|instant|butterfly|ferris|capsule|carousel|paperfold|paperwheel|ferris-v5|ferris-v6|ferris-canvas|ferris-anniversary|paper-sailship|starry-swing|paper-life-tree|paper-peacock|paper-balloon|paper-fireflies|paper-tidal-shells|paper-flower-press|paper-prism-window|paper-platform-letter|paper-layer-cake|paper-koi-pond|paper-lantern-scroll|paper-snow-cottage|paper-hummingbird-reference|paper-monarch-reference|paper-new-chapter-reference|paper-coffee-reference|paper-camping-reference|paper-lighthouse-reference|paper-hummingbird-motion|paper-too-many-candles|paper-camping-fold|paper-new-chapter-motion|paper-monarch-motion|paper-new-chapter-fold|paper-lighthouse-relief|paper-coffee-fold|paper-hummingbird-fold|paper-snow-cottage-fold)$/.test(request.headers.get('X-Card-Template'))) return fail('invalid',400);
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength > limit) return fail('too_large',413);
  if (bytes.byteLength < 29 || new Uint8Array(bytes)[0] !== 1) return fail('invalid',400);
  const id = crypto.randomUUID().replaceAll('-','').slice(0,20);
  try {
    await env.CARD_KV.put('card:'+id,bytes,{expirationTtl:604800});
    return Response.json({id});
  } catch { return fail('storage_unavailable',503); }
}
