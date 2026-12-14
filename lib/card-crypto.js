/* 端到端加密：内容在浏览器本地用 AES-GCM 加密后上传，密钥只存在于分享链接的 # 之后。
 * 服务器永远只见到密文。 */
(function (global) {
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function b64urlFromBytes(bytes) {
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function bytesFromB64url(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    const bin = atob(str);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function makeKey() {
    return crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  }

  async function upload(data, tpl) {
    if (!location.protocol.startsWith('http')) {
      // 本地 file:// 下 Web Crypto 可能不可用，给出友好错误
    }
    const key = await makeKey();
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const plain = enc.encode(JSON.stringify(data));
    const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
    const rawKey = new Uint8Array(await crypto.subtle.exportKey('raw', key));
    const blob = b64urlFromBytes(iv) + '.' + b64urlFromBytes(cipher);

    let r;
    try {
      r = await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tpl, blob })
      });
    } catch (e) { throw { code: 'network' }; }
    if (!r.ok) {
      let code = 'network';
      try { code = (await r.json()).code || code; } catch (e) {}
      throw { code };
    }
    const { id } = await r.json();
    const origin = location.origin;
    return `${origin}/${tpl}?v=${id}#${b64urlFromBytes(rawKey)}`;
  }

  async function download(link) {
    const u = new URL(link, location.href);
    const id = u.searchParams.get('v');
    const keyB64 = (u.hash || '').replace(/^#/, '');
    if (!id || !keyB64) throw { code: 'bad_link' };

    let r;
    try {
      r = await fetch('/api/get?id=' + encodeURIComponent(id));
    } catch (e) { throw { code: 'network' }; }
    if (!r.ok) {
      let code = 'not_found';
      try { code = (await r.json()).code || code; } catch (e) {}
      throw { code };
    }
    const { blob } = await r.json();
    const dot = blob.indexOf('.');
    const iv = bytesFromB64url(blob.slice(0, dot));
    const cipher = bytesFromB64url(blob.slice(dot + 1));
    const key = await crypto.subtle.importKey('raw', bytesFromB64url(keyB64), { name: 'AES-GCM' }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
    return JSON.parse(dec.decode(plain));
  }

  global.CardCrypto = { upload, download, b64urlFromBytes, bytesFromB64url };
})(window);
