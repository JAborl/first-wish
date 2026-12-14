/* 生日帽：5 款矢量画的帽子，打印也清楚。
   每款都画在「帽底中心」为原点、往上长的坐标里，帽底宽 100 个单位。
   bw：帽底宽是头宽的几倍；tilt：额外歪的角度；sink：往头里压多少（头宽的倍数）；dx：往旁边挪多少；
   top / below：帽子往上、往下伸出去多少（帽底宽的倍数，用来算排版占的位置） */
(function () {
  const lin = (ctx, x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([o, c]) => g.addColorStop(o, c));
    return g;
  };
  const star = (ctx, cx, cy, R, r) => {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R;
      ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    ctx.closePath();
  };
  const conePath = (tipY) => {
    const p = new Path2D();
    p.moveTo(-46, 0); p.lineTo(-4, tipY + 4); p.quadraticCurveTo(0, tipY - 2, 4, tipY + 4);
    p.lineTo(46, 0); p.quadraticCurveTo(0, 11, -46, 0); p.closePath();
    return p;
  };
  // 固定种子的随机数：同一顶帽子每次画出来的闪粉一样，预览和打印一致
  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // 闪粉：亮点、暗点、少量高光十字
  const glitter = (ctx, R, x, y, w, h, n) => {
    for (let i = 0; i < n; i++) {
      const px = x + R() * w, py = y + R() * h, r = .35 + R() * .8, t = R();
      ctx.fillStyle = t < .45 ? 'rgba(255,255,255,.95)' : t < .8 ? 'rgba(130,134,145,.7)' : 'rgba(235,238,246,.9)';
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = .5;
    for (let i = 0; i < n / 160; i++) {
      const px = x + R() * w, py = y + R() * h, l = 2 + R() * 2.5;
      ctx.beginPath(); ctx.moveTo(px - l, py); ctx.lineTo(px + l, py); ctx.moveTo(px, py - l); ctx.lineTo(px, py + l); ctx.stroke();
    }
  };
  // 纱裙边：很多团半透明的白纱叠在一起，蓬松一点；front=true 画前半圈，false 画后半圈（藏在帽身后）
  const ruffle = (ctx, R, lift, front) => {
    const rows = front ? [[0, 15, 10.5], [5, 13, 9]] : [[-3, 11, 8.5]];
    rows.forEach(([dy, n, base]) => {
      for (let i = 0; i < n; i++) {
        const t = (i + R() * .4) / (n - 1);
        const ang = front ? Math.PI * (1 - t) : Math.PI * (1 + t);
        const rx = 46 - dy * .6, cx = Math.cos(ang) * rx, cy = Math.sin(ang) * (front ? 10 : 8) + lift + dy;
        const r = base + R() * 4;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(R() * Math.PI);
        const p = new Path2D();                       // 边缘不规则的一团纱
        for (let k = 0; k <= 12; k++) {
          const a = k / 12 * Math.PI * 2, rr = r * (.82 + R() * .3);
          k ? p.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * .8) : p.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * .8);
        }
        p.closePath();
        const g = ctx.createRadialGradient(-r * .3, -r * .3, 1, 0, 0, r * 1.1);
        g.addColorStop(0, 'rgba(255,255,255,.96)'); g.addColorStop(.7, 'rgba(246,247,251,.88)'); g.addColorStop(1, front ? 'rgba(214,216,226,.85)' : 'rgba(200,203,214,.9)');
        if (front && dy) soft(ctx, () => { ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(p); });
        ctx.fillStyle = g; ctx.lineJoin = 'round'; ctx.fill(p);
        ctx.strokeStyle = 'rgba(175,178,192,.35)'; ctx.lineWidth = .7; ctx.stroke(p);
        ctx.strokeStyle = 'rgba(180,183,198,.4)'; ctx.lineWidth = .6;   // 纱的褶子
        for (let k = 0; k < 3; k++) {
          const a = R() * Math.PI * 2;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * .2, Math.sin(a) * r * .2);
          ctx.quadraticCurveTo(Math.cos(a + .5) * r * .6, Math.sin(a + .5) * r * .5, Math.cos(a) * r * .85, Math.sin(a) * r * .7); ctx.stroke();
        }
        ctx.restore();
      }
    });
  };

  let S = 1;                    // 当前帽子的缩放（投影的模糊半径不跟着坐标缩放，要自己乘）
  const soft = (ctx, fn) => {   // 主体加一层很淡的投影，让帽子「立」在头上
    ctx.save(); ctx.shadowColor = 'rgba(60,30,40,.22)'; ctx.shadowBlur = 6 * S; ctx.shadowOffsetY = 2 * S; fn(); ctx.restore();
  };

  const HATS = {
    /* 1. 粉色波点派对帽：最经典的派对锥帽，白波点 + 花边 + 绒球 */
    party: {
      name: '波点派对帽', bw: .62, tilt: 14, sink: .1, dx: .08, top: 1.5, below: .12,
      draw(ctx) {
        const body = conePath(-128);
        soft(ctx, () => { ctx.fillStyle = '#f7a3ba'; ctx.fill(body); });
        ctx.save(); ctx.clip(body);
        ctx.fillStyle = lin(ctx, -46, 0, 46, 0, [[0, '#ffd6e1'], [.45, '#f9aec2'], [1, '#ec88a6']]); ctx.fillRect(-50, -140, 100, 150);
        ctx.fillStyle = 'rgba(255,255,255,.92)';
        for (let row = 0; row < 9; row++) for (let col = -4; col <= 4; col++) {
          const x = col * 17 + (row % 2) * 8.5, y = -12 - row * 15;
          ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = 'rgba(255,255,255,.28)';                       // 左侧高光
        ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-4, -120); ctx.lineTo(-18, 0); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = '#e07c9b'; ctx.lineWidth = 1.4; ctx.stroke(body);
        // 底边花边
        for (let i = 0; i <= 8; i++) {
          const x = -44 + i * 11, y = 4 - Math.pow(x / 46, 2) * 4 + 1;
          ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#fffaf6'; ctx.fill(); ctx.strokeStyle = '#f2c3d0'; ctx.lineWidth = 1.2; ctx.stroke();
        }
        // 顶上的绒球
        soft(ctx, () => {
          ctx.fillStyle = '#fffaf6';
          for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(a) * 8, -134 + Math.sin(a) * 8, 8, 0, Math.PI * 2); ctx.fill(); }
          ctx.beginPath(); ctx.arc(0, -134, 10, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = 'rgba(240,170,190,.45)';
        ctx.beginPath(); ctx.arc(4, -130, 6, 0, Math.PI * 2); ctx.fill();
      }
    },

    /* 2. 薄荷星星帽：斜条纹锥帽，顶上一颗金星，底边金色缎带 */
    stripe: {
      name: '薄荷星星帽', bw: .6, tilt: -13, sink: .1, dx: -.06, top: 1.62, below: .1,
      draw(ctx) {
        const body = conePath(-132);
        soft(ctx, () => { ctx.fillStyle = '#9fdcc8'; ctx.fill(body); });
        ctx.save(); ctx.clip(body);
        ctx.fillStyle = '#fdf6e7'; ctx.fillRect(-50, -140, 100, 150);
        ctx.save(); ctx.rotate(-0.5); ctx.fillStyle = '#8fd3bd';
        for (let i = -12; i < 12; i++) ctx.fillRect(i * 22, -200, 11, 400);
        ctx.restore();
        ctx.fillStyle = lin(ctx, -46, 0, 46, 0, [[0, 'rgba(255,255,255,.25)'], [.5, 'rgba(255,255,255,0)'], [1, 'rgba(20,70,60,.18)']]);
        ctx.fillRect(-50, -140, 100, 150);
        ctx.restore();
        ctx.strokeStyle = '#6fbfa6'; ctx.lineWidth = 1.4; ctx.stroke(body);
        // 金色缎带
        ctx.beginPath(); ctx.moveTo(-46, -1); ctx.quadraticCurveTo(0, 10, 46, -1);
        ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = lin(ctx, -46, 0, 46, 0, [[0, '#f8dc8a'], [.5, '#f0c55a'], [1, '#d6a03c']]); ctx.stroke();
        ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(255,255,255,.6)';
        ctx.beginPath(); ctx.moveTo(-40, -3); ctx.quadraticCurveTo(0, 6, 40, -3); ctx.stroke();
        // 金星
        soft(ctx, () => { star(ctx, 0, -140, 19, 8.5); ctx.fillStyle = lin(ctx, 0, -160, 0, -122, [[0, '#ffe9a6'], [1, '#e9b544']]); ctx.fill(); });
        star(ctx, 0, -140, 19, 8.5); ctx.strokeStyle = '#c9902f'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.arc(-4, -146, 3, 0, Math.PI * 2); ctx.fill();
      }
    },

    /* 3. 小金冠：五个尖，尖上珍珠，冠带上三颗糖果色宝石 */
    crown: {
      name: '小金冠', bw: .8, tilt: -5, sink: .16, dx: 0, top: .8, below: .1,
      draw(ctx) {
        const p = new Path2D();
        const pts = [[-50, -38], [-37, -22], [-25, -56], [-12, -30], [0, -70], [12, -30], [25, -56], [37, -22], [50, -38]];
        p.moveTo(-48, 2); pts.forEach(([x, y]) => p.lineTo(x, y)); p.lineTo(48, 2); p.quadraticCurveTo(0, 9, -48, 2); p.closePath();
        soft(ctx, () => { ctx.fillStyle = '#f0c55a'; ctx.fill(p); });
        ctx.save(); ctx.clip(p);
        ctx.fillStyle = lin(ctx, 0, -70, 0, 6, [[0, '#fff3c2'], [.45, '#f5cf67'], [1, '#d59e37']]); ctx.fillRect(-55, -75, 110, 90);
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        ctx.beginPath(); ctx.moveTo(-44, -30); ctx.lineTo(-25, -50); ctx.lineTo(-22, -20); ctx.closePath(); ctx.fill();
        ctx.restore();
        ctx.lineJoin = 'round'; ctx.strokeStyle = '#b8852a'; ctx.lineWidth = 1.8; ctx.stroke(p);
        // 冠带
        ctx.beginPath(); ctx.moveTo(-48, -14); ctx.quadraticCurveTo(0, -7, 48, -14); ctx.strokeStyle = 'rgba(184,133,42,.7)'; ctx.lineWidth = 1.4; ctx.stroke();
        [[-28, '#ff9ab3'], [0, '#86d9c4'], [28, '#9cc0ff']].forEach(([x, c]) => {
          ctx.beginPath(); ctx.arc(x, -4, 6.5, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill();
          ctx.strokeStyle = 'rgba(120,80,30,.5)'; ctx.lineWidth = 1; ctx.stroke();
          ctx.beginPath(); ctx.arc(x - 2, -6, 2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
        });
        // 珍珠
        [[-50, -38], [-25, -56], [0, -70], [25, -56], [50, -38]].forEach(([x, y]) => {
          soft(ctx, () => { ctx.beginPath(); ctx.arc(x, y - 3, 5, 0, Math.PI * 2); ctx.fillStyle = '#fffdf8'; ctx.fill(); });
          ctx.beginPath(); ctx.arc(x - 1.5, y - 4.5, 1.6, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
        });
      }
    },

    /* 4. 银色亮片帽：银色闪粉锥帽，帽底一圈白色纱裙边，顶上一颗闪粉星星 */
    tulle: {
      name: '银色亮片帽', bw: .72, tilt: 16, sink: .12, dx: .1, top: 1.5, below: .16,
      draw(ctx) {
        const R = rng(7);
        // 后面那半圈纱（从帽子两边和后面探出来）
        ruffle(ctx, R, -7, false);
        // 帽身
        const body = new Path2D();
        body.moveTo(-34, -4); body.lineTo(-3, -118); body.quadraticCurveTo(0, -122, 3, -118); body.lineTo(34, -4);
        body.quadraticCurveTo(0, 6, -34, -4); body.closePath();
        soft(ctx, () => { ctx.fillStyle = '#c9ccd3'; ctx.fill(body); });
        ctx.save(); ctx.clip(body);
        ctx.fillStyle = lin(ctx, -34, 0, 34, 0, [[0, '#eef0f4'], [.35, '#d4d7de'], [.7, '#b4b8c2'], [1, '#9a9ea9']]); ctx.fillRect(-40, -125, 80, 135);
        glitter(ctx, R, -36, -122, 72, 128, 1500);
        ctx.fillStyle = 'rgba(255,255,255,.35)';
        ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(-3, -110); ctx.lineTo(-12, -4); ctx.fill();
        ctx.restore();
        ctx.strokeStyle = 'rgba(120,124,135,.7)'; ctx.lineWidth = 1.2; ctx.stroke(body);
        // 前面这半圈纱
        ruffle(ctx, R, 0, true);
        // 顶上的星星
        soft(ctx, () => { star(ctx, 0, -126, 17, 8); ctx.fillStyle = '#d7dae1'; ctx.fill(); });
        ctx.save(); star(ctx, 0, -126, 17, 8); ctx.clip();
        ctx.fillStyle = lin(ctx, -14, -140, 14, -112, [[0, '#ffffff'], [.5, '#d2d5dc'], [1, '#a4a8b2']]); ctx.fillRect(-20, -145, 40, 40);
        glitter(ctx, R, -18, -144, 36, 36, 220);
        ctx.restore();
        star(ctx, 0, -126, 17, 8); ctx.strokeStyle = 'rgba(140,144,156,.55)'; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.stroke();
      }
    },

    /* 5. 格子球球帽：红白格子锥帽，顶上一颗奶茶色毛线球 */
    gingham: {
      name: '格子球球帽', bw: .62, tilt: -8, sink: .1, dx: -.03, top: 1.55, below: .08,
      draw(ctx) {
        const body = conePath(-128);
        soft(ctx, () => { ctx.fillStyle = '#fbe9ec'; ctx.fill(body); });
        ctx.save(); ctx.clip(body);
        ctx.fillStyle = '#fff7f6'; ctx.fillRect(-50, -140, 100, 150);
        const sq = 8.5;
        ctx.fillStyle = 'rgba(214,58,88,.5)';
        for (let x = -50; x < 50; x += sq * 2) ctx.fillRect(x, -140, sq, 150);       // 竖条
        for (let y = 6; y > -140; y -= sq * 2) ctx.fillRect(-50, y - sq, 100, sq);  // 横条，交叉处自然变深
        // 一点布纹
        ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = .6;
        for (let y = 6; y > -140; y -= 2.2) { ctx.beginPath(); ctx.moveTo(-50, y); ctx.lineTo(50, y); ctx.stroke(); }
        // 立体：左亮右暗
        ctx.fillStyle = lin(ctx, -46, 0, 46, 0, [[0, 'rgba(255,255,255,.3)'], [.45, 'rgba(255,255,255,0)'], [1, 'rgba(90,20,35,.25)']]);
        ctx.fillRect(-50, -140, 100, 150);
        ctx.restore();
        ctx.strokeStyle = '#c44b63'; ctx.lineWidth = 1.3; ctx.stroke(body);
        // 毛线球
        soft(ctx, () => { ctx.beginPath(); ctx.arc(0, -135, 14, 0, Math.PI * 2); ctx.fillStyle = '#b98b64'; ctx.fill(); });
        const g = ctx.createRadialGradient(-5, -141, 2, 0, -135, 15);
        g.addColorStop(0, '#e6c7a4'); g.addColorStop(.5, '#c4986f'); g.addColorStop(1, '#8f6547');
        ctx.beginPath(); ctx.arc(0, -135, 14, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
        const R = rng(3);
        ctx.lineCap = 'round'; ctx.lineWidth = .9;
        for (let i = 0; i < 26; i++) {                    // 毡球表面一点细绒
          const a = R() * Math.PI * 2, r = 4 + R() * 11, x = Math.cos(a) * r, y = -135 + Math.sin(a) * r, l = .8 + R() * 1.4, b = R() * Math.PI;
          ctx.strokeStyle = R() < .5 ? 'rgba(255,235,210,.35)' : 'rgba(110,70,45,.25)';
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l); ctx.stroke();
        }
      }
    }
  };

  // 在当前坐标里画一顶帽子：原点 = 帽底中心，bw = 帽底宽（像素）
  function draw(ctx, id, bw) {
    const h = HATS[id]; if (!h) return;
    S = bw / 100;
    ctx.save(); ctx.scale(S, S); h.draw(ctx); ctx.restore();
  }
  // 选择按钮上的小图
  function thumb(id, size) {
    const c = document.createElement('canvas'), dpr = Math.min(3, devicePixelRatio || 1);
    c.width = c.height = size * dpr; c.style.width = c.style.height = size + 'px';
    const h = HATS[id], ctx = c.getContext('2d');
    const extent = Math.max(1, h.top + h.below), s = Math.min(size * dpr * .78, size * dpr * .82 / extent);
    ctx.translate(size * dpr / 2 - 0, size * dpr / 2 + (h.top - h.below) / 2 * s);
    draw(ctx, id, s);
    return c;
  }
  window.WrapHats = { HATS, draw, thumb };
})();
