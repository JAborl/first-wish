// 贺卡加密：在用户手机上用 AES-GCM 加密后再上传。
// 钥匙只出现在链接 # 后面，这部分浏览器不会发给服务器，所以服务器上只有乱码。
window.CardCrypto = (() => {
  const VERSION = 1;

  function b64uEncode(bytes){
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64uDecode(str){
    const s = atob(str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4));
    return Uint8Array.from(s, c => c.charCodeAt(0));
  }

  async function seal(obj){
    const raw = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt']);
    const pt = new TextEncoder().encode(JSON.stringify(obj));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, pt));
    const out = new Uint8Array(1 + iv.length + ct.length);
    out[0] = VERSION; out.set(iv, 1); out.set(ct, 1 + iv.length);
    return { bytes: out, key: b64uEncode(raw) };
  }

  async function unseal(buf, keyStr){
    const u = new Uint8Array(buf);
    if (u[0] !== VERSION) throw Object.assign(new Error('bad version'), { code: 'broken' });
    const key = await crypto.subtle.importKey('raw', b64uDecode(keyStr), 'AES-GCM', false, ['decrypt']);
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(1, 13) }, key, u.slice(13));
    return JSON.parse(new TextDecoder().decode(pt));
  }

  // 上传，返回贺卡链接
  async function upload(obj, template){
    const { bytes, key } = await seal(obj);
    const r = await fetch('/api/card', { method: 'POST', body: bytes, headers: { 'Content-Type': 'application/octet-stream', 'X-Card-Template': template } });
    if (!r.ok){
      let code = 'upload_failed';
      try { code = (await r.json()).error || code; } catch (e) {}
      throw Object.assign(new Error(code), { code });
    }
    const { id } = await r.json();
    return `${location.origin}/${template}/#${id}.${key}`;
  }

  // 从链接 # 后面的内容读出贺卡
  async function load(hash){
    const m = /^([0-9a-zA-Z]{6,20})\.([A-Za-z0-9_-]{20,})$/.exec(hash);
    if (!m) throw Object.assign(new Error('bad link'), { code: 'broken' });
    const r = await fetch('/api/card/' + m[1]);
    if (r.status === 404) throw Object.assign(new Error('expired'), { code: 'expired' });
    if (!r.ok) throw Object.assign(new Error('network'), { code: 'network' });
    try { return await unseal(await r.arrayBuffer(), m[2]); }
    catch (e) { throw Object.assign(new Error('decrypt'), { code: 'broken' }); }
  }

  return { upload, load };
})();
