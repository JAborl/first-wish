/* 包装纸花纹引擎（自研等价实现）：11 款 tile 花纹 + 照片/Happy Birthday 交错铺满 + A4/A3 + 内置 PDF 导出。
 * 无第三方依赖：PDF 用最小 JPEG(DCTDecode) 单页写入。 */
(function (global) {
  const PAPERS = { A4: [210, 297], A3: [297, 420] };
  function mix(a, b, t) {
    const pa = hx(a), pb = hx(b);
    return `rgb(${Math.round(pa[0] + (pb[0] - pa[0]) * t)},${Math.round(pa[1] + (pb[1] - pa[1]) * t)},${Math.round(pa[2] + (pb[2] - pa[2]) * t)})`;
  }
  function hx(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
  function star(ctx, cx, cy, R, r) { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); }
  function heart(ctx, cx, cy, r) { ctx.beginPath(); ctx.moveTo(cx, cy + r * .8); ctx.bezierCurveTo(cx - r * 1.3, cy - r * .3, cx - r * .5, cy - r * 1.1, cx, cy - r * .4); ctx.bezierCurveTo(cx + r * .5, cy - r * 1.1, cx + r * 1.3, cy - r * .3, cx, cy + r * .8); ctx.closePath(); }
  function bow(ctx, cx, cy, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.quadraticCurveTo(cx - r, cy - r * .8, cx - r * 1.1, cy); ctx.quadraticCurveTo(cx - r, cy + r * .8, cx, cy); ctx.quadraticCurveTo(cx + r, cy - r * .8, cx + r * 1.1, cy); ctx.quadraticCurveTo(cx + r, cy + r * .8, cx, cy); ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy, r * .28, 0, 7); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = r * .16; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * .5, cy + r * .9); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * .5, cy + r * .9); ctx.stroke(); }

  // 每款：name 名称，bg 底色，cell 单元(mm)，draw(ctx, x, y, s, R) 在 [x,y] 起点、边长 s 的单元里画
  const STYLES = {
    dots: { name: '经典波点', bg: '#1e1d1f', cell: 16, draw(g, x, y, s) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .16, 0, 7); g.fill(); } },
    polka: { name: '奶茶波点', bg: '#fdeee7', cell: 18, draw(g, x, y, s) { g.fillStyle = '#1e1d1f'; g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .14, 0, 7); g.fill(); g.fillStyle = '#f5c1ad'; g.beginPath(); g.arc(x, y, s * .1, 0, 7); g.fill(); } },
    stars: { name: '蓝星', bg: '#0f1630', cell: 22, draw(g, x, y, s) { g.fillStyle = '#e8f0fa'; star(g, x + s / 2, y + s / 2, s * .28, s * .12); g.fill(); } },
    hearts: { name: '粉心', bg: '#fff0f3', cell: 20, draw(g, x, y, s) { g.fillStyle = '#ff8fab'; heart(g, x + s / 2, y + s / 2, s * .3); g.fill(); } },
    stripes: { name: '薄荷条纹', bg: '#e9f7f5', cell: 14, draw(g, x, y, s) { g.fillStyle = '#5fbfb5'; g.fillRect(x, y, s * .5, s); } },
    gingham: { name: '红白格', bg: '#fff7f6', cell: 16, draw(g, x, y, s) { g.fillStyle = 'rgba(214,58,88,.5)'; g.fillRect(x, y, s / 2, s); g.fillRect(x, y, s, s / 2); } },
    funfetti: { name: '彩色碎屑', bg: '#fbf7ef', cell: 26, draw(g, x, y, s, R) { const cols = ['#ff8fab', '#ffd166', '#7bdcb5', '#8ecae6', '#c3a6ff']; for (let i = 0; i < 5; i++) { g.save(); g.translate(x + R() * s, y + R() * s); g.rotate(R() * 6.28); g.fillStyle = cols[(i + Math.floor(R() * 5)) % cols.length]; g.fillRect(-s * .06, -s * .02, s * .12, s * .04); g.restore(); } } },
    cherries: { name: '樱桃', bg: '#fbf2e4', cell: 24, draw(g, x, y, s) { const cx = x + s / 2, cy = y + s * .62; g.strokeStyle = '#6fa04a'; g.lineWidth = s * .05; g.beginPath(); g.moveTo(cx, cy - s * .1); g.quadraticCurveTo(cx - s * .1, cy - s * .34, cx - s * .16, cy - s * .1); g.moveTo(cx, cy - s * .1); g.quadraticCurveTo(cx + s * .12, cy - s * .32, cx + s * .16, cy - s * .12); g.stroke(); g.fillStyle = '#c8202d'; g.beginPath(); g.arc(cx - s * .16, cy, s * .14, 0, 7); g.arc(cx + s * .16, cy + s * .04, s * .14, 0, 7); g.fill(); } },
    bows: { name: '蝴蝶结', bg: '#e4f7ef', cell: 26, draw(g, x, y, s) { bow(g, x + s / 2, y + s / 2, s * .3, '#5cbc98'); } },
    santa: { name: '圣诞红', bg: '#f9cfd3', cell: 22, draw(g, x, y, s, R) { g.fillStyle = '#d82a36'; g.beginPath(); g.arc(x + s / 2, y + s / 2, s * .16, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, s * .08, 0, 7); g.fill(); } },
    numbers: { name: '生日数字', bg: '#1e1e20', cell: 30, draw(g, x, y, s, R) { g.fillStyle = '#ffcf2e'; g.font = `700 ${s * .5}px "SF Mono",monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(1 + Math.floor(R() * 9)), x + s / 2, y + s / 2); } },
    pearl: { name: '珍珠白', bg: '#eef4f3', cell: 18, draw(g, x, y, s) { const cx = x + s / 2, cy = y + s / 2, r = s * .16; const gr = g.createRadialGradient(cx - r * .3, cy - r * .3, r * .1, cx, cy, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#cfd8d6'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); } }
  };
  const KEYS = Object.keys(STYLES);

  // 铺满一张 wmm×hmm 的纸（pxmm = 每毫米像素），可选照片与文字交错
  function toCanvas(opts, pxmm, wmm, hmm, offx, offy) {
    offx = offx || 0; offy = offy || 0;
    const st = STYLES[opts.style] || STYLES.dots;
    const W = Math.max(1, Math.round(wmm * pxmm)), H = Math.max(1, Math.round(hmm * pxmm));
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = st.bg; g.fillRect(0, 0, W, H);
    const cell = st.cell * pxmm;
    const R = rng(1234);
    for (let y = -cell + offy * pxmm; y < H; y += cell)
      for (let x = -cell + offx * pxmm; x < W; x += cell) st.draw(g, x, y, cell, R);
    // 照片 + Happy Birthday 交错
    const photos = (opts.photos || []).filter(Boolean);
    if (photos.length) {
      const mod = 46 * pxmm;
      let k = 0;
      for (let y = mod / 2; y < H; y += mod) for (let x = mod / 2; x < W; x += mod) {
        if ((Math.round(x / mod) + Math.round(y / mod)) % 2 === 0) {
          const ph = photos[k % photos.length]; k++;
          const r = mod * .28;
          g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
          const s = Math.max(r * 2 / ph.width, r * 2 / ph.height);
          g.drawImage(ph, x - ph.width * s / 2, y - ph.height * s / 2, ph.width * s, ph.height * s);
          g.restore();
          g.lineWidth = r * .1; g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke();
        } else {
          g.fillStyle = st.bg === '#1e1e20' || st.bg === '#1e1d1f' ? '#ffffff' : '#121314';
          g.font = `700 ${mod * .1}px "Chalkboard SE","PingFang SC",cursive`; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText((opts.text || 'Happy Birthday').slice(0, 20), x, y);
        }
      }
    }
    return c;
  }

  // 最小 PDF：单页 A4/A3，整幅 JPEG 铺满
  function pdf(opts, paper, onProgress) {
    return new Promise((resolve, reject) => {
      try {
        const [wmm, hmm] = PAPERS[paper] || PAPERS.A4;
        const pxmm = 300 / 25.4; // 300dpi
        if (onProgress) onProgress(.3);
        const canvas = toCanvas(opts, pxmm, wmm, hmm, 0, 0);
        if (onProgress) onProgress(.6);
        const dataURL = canvas.toDataURL('image/jpeg', 0.92);
        const jpeg = Uint8Array.from(atob(dataURL.split(',')[1]), ch => ch.charCodeAt(0));
        if (onProgress) onProgress(.8);
        const W = canvas.width, H = canvas.height;
        const pw = (wmm / 25.4 * 72).toFixed(2), ph = (hmm / 25.4 * 72).toFixed(2);
        const enc = new TextEncoder();
        const objs = [];
        objs.push(`<< /Type /Catalog /Pages 2 0 R >>`);
        objs.push(`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`);
        objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`);
        const content = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
        objs.push(`<< /Length ${enc.encode(content).length} >>\nstream\n${content}\nendstream`);
        objs.push(`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream`);
        const parts = [];
        let pos = 0;
        const push = (u8) => { parts.push(u8); pos += u8.length; };
        const header = enc.encode(`%PDF-1.4\n`); push(header);
        const offsets = [];
        for (let i = 0; i < objs.length; i++) {
          offsets[i] = pos;
          const before = i === 4 ? enc.encode(`${i + 1} 0 obj\n`) : enc.encode(`${i + 1} 0 obj\n`);
          push(before);
          push(enc.encode(objs[i]));
          if (i === 4) { push(new Uint8Array([10])); push(jpeg); push(enc.encode(`\nendstream\nendobj\n`)); }
          else push(enc.encode(`\nendobj\n`));
        }
        const xrefPos = pos;
        let xref = `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
        for (let i = 0; i < objs.length; i++) xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
        const trailer = `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
        push(enc.encode(xref + trailer));
        const total = new Uint8Array(pos); let o = 0; for (const p of parts) { total.set(p, o); o += p.length; }
        if (onProgress) onProgress(1);
        resolve(new Blob([total], { type: 'application/pdf' }));
      } catch (e) { reject(e); }
    });
  }

  global.WrapPattern = { STYLES, KEYS, PAPERS, toCanvas, pdf, mix };
})(window);
