/* 生日帽（自研等价实现）：5 顶矢量帽子，画在「帽底中心」为原点、帽底宽 100 单位、向上为负 y 的坐标里。 */
(function (global) {
  const lin = (ctx, x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
  const star = (ctx, cx, cy, R, r) => { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); };
  const cone = (tipY) => { const p = new Path2D(); p.moveTo(-46, 0); p.lineTo(-4, tipY + 4); p.quadraticCurveTo(0, tipY - 2, 4, tipY + 4); p.lineTo(46, 0); p.quadraticCurveTo(0, 11, -46, 0); p.closePath(); return p; };
  const soft = (ctx, fn) => { ctx.save(); ctx.shadowColor = 'rgba(60,30,40,.22)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; fn(); ctx.restore(); };
  const rng = (seed) => () => (seed = seed * 16807 % 2147483647) / 2147483647;

  const HATS = {
    party: { name: '波点派对帽', bw: .62, tilt: 14, sink: .1, dx: .08, top: 1.5, below: .12, draw(ctx) {
      const b = cone(-128); soft(ctx, () => { ctx.fillStyle = '#f7a3ba'; ctx.fill(b); });
      ctx.save(); ctx.clip(b); ctx.fillStyle = '#f9aec2'; ctx.fillRect(-50, -140, 100, 150);
      ctx.fillStyle = 'rgba(255,255,255,.92)'; for (let r = 0; r < 9; r++) for (let c = -4; c <= 4; c++) { const x = c * 17 + (r % 2) * 8.5, y = -12 - r * 15; ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 7); ctx.fill(); } ctx.restore();
      ctx.strokeStyle = '#e07c9b'; ctx.lineWidth = 1.4; ctx.stroke(b);
      soft(ctx, () => { ctx.fillStyle = '#fffaf6'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; ctx.beginPath(); ctx.arc(Math.cos(a) * 8, -134 + Math.sin(a) * 8, 8, 0, 7); ctx.fill(); } ctx.beginPath(); ctx.arc(0, -134, 10, 0, 7); ctx.fill(); });
    } },
    stripe: { name: '薄荷星星帽', bw: .6, tilt: -13, sink: .1, dx: -.06, top: 1.62, below: .1, draw(ctx) {
      const b = cone(-132); soft(ctx, () => { ctx.fillStyle = '#9fdcc8'; ctx.fill(b); });
      ctx.save(); ctx.clip(b); ctx.fillStyle = '#fdf6e7'; ctx.fillRect(-50, -140, 100, 150);
      ctx.save(); ctx.rotate(-.5); ctx.fillStyle = '#8fd3bd'; for (let i = -12; i < 12; i++) ctx.fillRect(i * 22, -200, 11, 400); ctx.restore(); ctx.restore();
      ctx.strokeStyle = '#6fbfa6'; ctx.lineWidth = 1.4; ctx.stroke(b);
      soft(ctx, () => { star(ctx, 0, -140, 19, 8.5); ctx.fillStyle = lin(ctx, 0, -160, 0, -122, [[0, '#ffe9a6'], [1, '#e9b544']]); ctx.fill(); });
    } },
    crown: { name: '小金冠', bw: .8, tilt: -5, sink: .16, dx: 0, top: .8, below: .1, draw(ctx) {
      const p = new Path2D(); const pts = [[-50, -38], [-25, -56], [0, -70], [25, -56], [50, -38]];
      p.moveTo(-48, 2); pts.forEach(([x, y]) => p.lineTo(x, y)); p.lineTo(48, 2); p.quadraticCurveTo(0, 9, -48, 2); p.closePath();
      soft(ctx, () => { ctx.fillStyle = '#f0c55a'; ctx.fill(p); });
      ctx.lineJoin = 'round'; ctx.strokeStyle = '#b8852a'; ctx.lineWidth = 1.8; ctx.stroke(p);
      [[-28, '#ff9ab3'], [0, '#86d9c4'], [28, '#9cc0ff']].forEach(([x, c]) => { ctx.beginPath(); ctx.arc(x, -4, 6.5, 0, 7); ctx.fillStyle = c; ctx.fill(); });
    } },
    glitter: { name: '银色亮片帽', bw: .72, tilt: 16, sink: .12, dx: .1, top: 1.5, below: .16, draw(ctx) {
      const R = rng(7); const b = cone(-120); soft(ctx, () => { ctx.fillStyle = '#c9ccd3'; ctx.fill(b); });
      ctx.save(); ctx.clip(b); ctx.fillStyle = lin(ctx, -34, 0, 34, 0, [[0, '#eef0f4'], [1, '#9a9ea9']]); ctx.fillRect(-40, -125, 80, 135);
      for (let i = 0; i < 900; i++) { const px = -36 + R() * 72, py = -122 + R() * 128; ctx.fillStyle = R() < .5 ? 'rgba(255,255,255,.95)' : 'rgba(130,134,145,.7)'; ctx.beginPath(); ctx.arc(px, py, .35 + R() * .8, 0, 7); ctx.fill(); } ctx.restore();
      ctx.strokeStyle = 'rgba(120,124,135,.7)'; ctx.lineWidth = 1.2; ctx.stroke(b);
      soft(ctx, () => { star(ctx, 0, -126, 17, 8); ctx.fillStyle = '#d7dae1'; ctx.fill(); });
    } },
    gingham: { name: '格子球球帽', bw: .62, tilt: -8, sink: .1, dx: -.03, top: 1.55, below: .08, draw(ctx) {
      const b = cone(-128); soft(ctx, () => { ctx.fillStyle = '#fbe9ec'; ctx.fill(b); });
      ctx.save(); ctx.clip(b); ctx.fillStyle = '#fff7f6'; ctx.fillRect(-50, -140, 100, 150);
      const sq = 8.5; ctx.fillStyle = 'rgba(214,58,88,.5)'; for (let x = -50; x < 50; x += sq * 2) ctx.fillRect(x, -140, sq, 150); for (let y = 6; y > -140; y -= sq * 2) ctx.fillRect(-50, y - sq, 100, sq); ctx.restore();
      ctx.strokeStyle = '#c44b63'; ctx.lineWidth = 1.3; ctx.stroke(b);
      soft(ctx, () => { ctx.beginPath(); ctx.arc(0, -135, 14, 0, 7); ctx.fillStyle = '#b98b64'; ctx.fill(); });
    } }
  };

  let S = 1;
  function draw(ctx, id, bw) { const h = HATS[id]; if (!h) return; S = bw / 100; ctx.save(); ctx.scale(S, S); h.draw(ctx); ctx.restore(); }
  function thumb(id, size) {
    const c = document.createElement('canvas'), dpr = Math.min(3, devicePixelRatio || 1);
    c.width = c.height = size * dpr; c.style.width = c.style.height = size + 'px';
    const h = HATS[id], ctx = c.getContext('2d');
    const extent = Math.max(1, h.top + h.below), s = Math.min(size * dpr * .78, size * dpr * .82 / extent);
    ctx.translate(size * dpr / 2, size * dpr / 2 + (h.top - h.below) / 2 * s); draw(ctx, id, s);
    return c;
  }
  global.WrapHats = { HATS, draw, thumb };
})(window);
