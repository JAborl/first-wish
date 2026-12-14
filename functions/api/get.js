// GET /api/get?id=xxx  ->  { tpl, blob }   |   404 {code:'expired'|'not_found'}
const ID_RE = /^[A-Za-z0-9_-]{6,64}$/;

export async function onRequestGet(context) {
  const { request, env } = context;
  const J = (o, st) => Response.json(o, { status: st || 200, headers: { 'Content-Type': 'application/json' } });
  if (!env.CARD_KV) return J({ code: 'storage_unavailable' }, 503);

  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ID_RE.test(id)) return J({ code: 'bad_request' }, 400);

  const raw = await env.CARD_KV.get(id);
  // KV 到期后 get 返回 null —— 即原站语义里的"7 天后自动删除/过期"
  if (raw === null) return J({ code: 'expired' }, 404);
  return J(JSON.parse(raw));
}
