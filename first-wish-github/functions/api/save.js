// POST /api/save  { tpl, blob }  ->  { id }
// blob 是浏览器端已 AES-GCM 加密的密文；服务器只存密文，KV 原生 7 天自动过期。
const TEMPLATES = ['popup', 'wish', 'puppy', 'hollow', 'star'];
const MAX_BLOB = 1_600_000;
const TTL = 7 * 24 * 3600; // 秒，7 天

function b64url(bytes) {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const J = (o, st) => Response.json(o, { status: st || 200, headers: { 'Content-Type': 'application/json' } });
  if (!env.CARD_KV) return J({ code: 'storage_unavailable' }, 503);

  let data;
  try { data = await request.json(); }
  catch (e) { return J({ code: 'bad_request' }, 400); }

  const blob = typeof data.blob === 'string' ? data.blob : '';
  if (!blob) return J({ code: 'bad_request' }, 400);
  if (blob.length > MAX_BLOB) return J({ code: 'too_large' }, 413);
  const tpl = TEMPLATES.includes(data.tpl) ? data.tpl : 'popup';

  const id = b64url(crypto.getRandomValues(new Uint8Array(9)));
  try {
    await env.CARD_KV.put(id, JSON.stringify({ tpl, blob }), { expirationTtl: TTL });
  } catch (e) {
    return J({ code: 'storage_unavailable' }, 502);
  }
  return J({ id });
}
