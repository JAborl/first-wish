/* 包装纸花纹：按真实尺寸（毫米）画，屏幕预览和 300dpi 打印用同一套代码。
   花纹是一块可以无缝重复的「单元」，单元里每个位置放一个图案，部分位置换成照片。 */
(function () {
  const STYLES = {
    dots: {
      name: '灰色波点', bg: '#ede7dd', ink: '#77726d', ribbon: '#34312e',
      cols: 4, rows: 4, cx: 46, cy: 40, size: 23, jitter: 4, photo: 30, rotate: 0
    },
    bows: {
      name: '薄荷蝴蝶结', bg: '#b4e6d1', ink: '#4fa98a', ribbon: '#ffffff',
      cols: 4, rows: 4, cx: 64, cy: 52, size: 44, jitter: 5, photo: 30, rotate: 22
    },
    santa: {
      name: '粉色拐棍糖', bg: '#f7d6d8', ink: '#d6232f', ribbon: '#ffffff', seed: 31,
      cols: 4, rows: 4, cx: 41, cy: 34, size: 23, jitter: 2.5, photo: 30, rotate: 14, fade: .45, textInk: '#c51f2c'
    },
    polka: {
      name: '白底黑波点', bg: '#fbfaf6', ink: '#1e1d1f', ribbon: '#f4b8a6', seed: 41,
      cols: 8, rows: 8, cx: 10, cy: 9, size: 2.5, jitter: 0, photo: 30, rotate: 0, fade: .6, textInk: '#1e1d1f'
    },
    news: {
      name: '复古报纸', bg: '#f1ece0', ink: '#211e1b', ribbon: '#a5161f', seed: 51,
      cols: 1, rows: 1, cx: 150, cy: 118, size: 10, jitter: 0, photo: 30, rotate: 0, fade: .32, textInk: '#1a1715',
      mono: true, font: 'Georgia,"Times New Roman","Songti SC",serif'
    },
    stars: {
      name: '蓝色星星', bg: '#fdfdfb', ink: '#78a5db', ribbon: '#9cc0ea', seed: 61,
      cols: 5, rows: 4, cx: 26, cy: 23, size: 12, jitter: 3, photo: 30, rotate: 12, fade: .75, textInk: '#3f6fa8'
    },
    film: {
      name: '胶片底片', bg: '#f4f0e8', ink: '#1d1b1a', ribbon: '#1d1b1a', seed: 81,
      cols: 1, rows: 1, cx: 50, cy: 50, size: 10, jitter: 0, photo: 30, rotate: 0, textInk: '#c0392b', scene: true
    },
    cherry: {
      name: '樱桃', bg: '#fbf2e4', ink: '#c8202d', ribbon: '#c8202d', seed: 91,
      cols: 5, rows: 5, cx: 22, cy: 19, size: 9, jitter: 4, photo: 30, rotate: 28, fade: 1, gap: true, textInk: '#b5202b'
    },
    funfetti: {
      name: '彩糖', bg: '#fffdf9', ink: '#ff8fab', ribbon: '#ffb3c6', seed: 101,
      cols: 12, rows: 12, cx: 5.4, cy: 5.2, size: 2, jitter: 2.4, photo: 30, rotate: 90, fade: 1, halo: true, rainbow: true, textInk: '#ff6f91'
    },
    numbers: {
      name: '黑白数字', bg: '#ffffff', ink: '#161616', ribbon: '#161616', seed: 121,
      cols: 4, rows: 8, cx: 23, cy: 13.5, size: 8, jitter: 1.6, photo: 30, rotate: 9, fade: .38, halo: true, textInk: '#161616'
    },
    pearl: {
      name: 'Tiffany 蓝珍珠', bg: '#86d6ce', ink: '#ffffff', ribbon: '#ffffff', seed: 71,
      cols: 3, rows: 4, cx: 54, cy: 44, size: 34, jitter: 4, photo: 30, rotate: 14, fade: .5, textInk: '#1d6a64'
    }
  };

  /* ---------- 随机数：固定种子，每次画出来都一样 ---------- */
  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function hash(x, y, s) {
    let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 2147483647);
    h = Math.imul(h ^ h >>> 13, 1274126177);
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  function smoothNoise(x, y, s) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mix(a, b, t) { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; }

  /* ---------- 单元里的位置：错位网格 + 轻微抖动 ---------- */
  function layout(st) {
    const r = rng(st.seed || (st === STYLES.dots ? 11 : 23)), items = [];
    for (let row = 0; row < st.rows; row++) {
      for (let col = 0; col < st.cols; col++) {
        const photoSlot = row % 2 === 0 && col % 2 === (row / 2) % 2;
        items.push({
          x: (col + (row % 2) * 0.5 + 0.25) * st.cx + (r() - .5) * 2 * st.jitter,
          y: (row + 0.5) * st.cy + (r() - .5) * 2 * st.jitter,
          rot: (r() - .5) * 2 * st.rotate * Math.PI / 180,
          variant: Math.floor(r() * 4), row, col,
          photo: photoSlot ? ((row >> 1) + (col >> 1)) % 2 : -1   // 第几张照片（-1 = 不放照片）
        });
      }
    }
    return { items, W: st.cols * st.cx, H: st.rows * st.cy };
  }
  const LAYOUT = {};
  for (const k in STYLES) LAYOUT[k] = layout(STYLES[k]);

  /* ---------- 图案：波点（毛毡印章质感） ---------- */
  const spriteCache = new Map();
  function dotSprite(st, pxmm, variant) {
    const key = `dot:${pxmm.toFixed(3)}:${variant}`;
    if (spriteCache.has(key)) return spriteCache.get(key);
    const R = st.size / 2 * pxmm, S = Math.ceil(R * 2.3), c = document.createElement('canvas');
    c.width = c.height = S;
    const ctx = c.getContext('2d'), img = ctx.createImageData(S, S), d = img.data;
    const ink = rgb(st.ink), cx = S / 2, cy = S / 2;
    const p1 = variant * 1.7, p2 = variant * 2.9 + 1;
    const grain = Math.max(1, pxmm * 0.22);     // 颗粒大约 0.22 毫米
    const blotch = pxmm * 2.2;                  // 深浅斑块大约 2 毫米
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const dx = x - cx, dy = y - cy, th = Math.atan2(dy, dx);
        const rr = R * (1 + 0.035 * Math.sin(3 * th + p1) + 0.022 * Math.sin(5 * th + p2) + 0.012 * Math.sin(9 * th + p1));
        const q = Math.sqrt(dx * dx + dy * dy) / rr;
        if (q > 1.12) continue;
        const g = hash(Math.floor(x / grain), Math.floor(y / grain), variant + 7);
        const b = smoothNoise(x / blotch, y / blotch, variant + 3);
        let a = (1 - q) / 0.06 + (g - .5) * 1.6;           // 边缘毛茸茸
        a = Math.max(0, Math.min(1, a));
        if (a <= 0) continue;
        let k = 1 + (b - .5) * 0.22 + (g - .5) * 0.2;
        if (g > 0.9) k += 0.28;                                // 零星浅色毛点
        if (g < 0.05) k -= 0.18;
        const i = (y * S + x) * 4;
        d[i] = Math.min(255, ink[0] * k); d[i + 1] = Math.min(255, ink[1] * k); d[i + 2] = Math.min(255, ink[2] * k);
        d[i + 3] = a * 255 * (0.9 + b * 0.1);
      }
    }
    ctx.putImageData(img, 0, 0);
    spriteCache.set(key, c);
    return c;
  }

  /* ---------- 图案：手绘蝴蝶结（缎带 + 中间一道虚线缝线） ---------- */
  const BOW = (() => {
    const loops = new Path2D(
      'M -0.03 -0.02 C -0.13 -0.33 -0.47 -0.41 -0.48 -0.14 C -0.49 0.07 -0.21 0.10 -0.03 0.02 Z ' +
      'M 0.03 -0.02 C 0.14 -0.31 0.47 -0.38 0.48 -0.12 C 0.49 0.08 0.22 0.10 0.03 0.02 Z');
    const tails = new Path2D(
      'M -0.04 0.05 C -0.10 0.18 -0.19 0.31 -0.31 0.47 ' +
      'M 0.04 0.05 C 0.09 0.19 0.16 0.33 0.27 0.49');
    return { loops, tails };
  })();
  function drawBow(ctx, st, pxmm, x, y, rot, variant) {
    const s = st.size * pxmm;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot); ctx.scale(variant % 2 ? -s : s, s);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = st.ink;
    ctx.lineWidth = 0.085; ctx.stroke(BOW.loops); ctx.stroke(BOW.tails);
    // 手绘感：再描一遍细一点、错一点点
    ctx.globalAlpha = 0.55; ctx.lineWidth = 0.06;
    ctx.translate(0.006, -0.004); ctx.stroke(BOW.loops); ctx.stroke(BOW.tails); ctx.translate(-0.006, 0.004);
    ctx.globalAlpha = 1;
    // 缝线
    ctx.strokeStyle = mix(st.bg, '#ffffff', 0.35);
    ctx.lineWidth = 0.013; ctx.setLineDash([0.032, 0.026]);
    ctx.stroke(BOW.loops); ctx.stroke(BOW.tails);
    ctx.setLineDash([]);
    // 结
    ctx.fillStyle = st.ink;
    ctx.beginPath(); ctx.ellipse(0, 0.015, 0.062, 0.072, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /* ---------- 新花纹：圣诞老人 / 黑波点 / 星星 / 珍珠蝴蝶结 ---------- */
  const HEART = new Path2D('M 0 0.32 C -0.55 -0.05 -0.5 -0.5 -0.22 -0.5 C -0.08 -0.5 0 -0.38 0 -0.3 C 0 -0.38 0.08 -0.5 0.22 -0.5 C 0.5 -0.5 0.55 -0.05 0 0.32 Z');
  const RIBBON = {
    loops: new Path2D('M -0.03 -0.01 C -0.14 -0.3 -0.46 -0.36 -0.46 -0.13 C -0.46 0.05 -0.2 0.07 -0.03 0.01 ' +
                      'M 0.03 -0.01 C 0.15 -0.28 0.46 -0.33 0.46 -0.11 C 0.46 0.06 0.21 0.07 0.03 0.01'),
    tails: new Path2D('M -0.03 0.03 C -0.16 0.2 0.02 0.36 -0.14 0.56 ' +
                      'M 0.03 0.03 C 0.17 0.2 0.04 0.4 0.2 0.55')
  };
  // 红白拐棍糖：沿着「J」形路线画一条粗白杆，再沿路线一段段贴斜着的红条纹（单位：高 ≈ 1）
  const CANE = (() => {
    const pts = [], R = .17, cx = -.05, top = -.24, w = .13;
    for (let y = .5; y > top; y -= .01) pts.push([.12, y]);
    for (let a = 0; a <= Math.PI; a += .04) pts.push([cx + Math.cos(a) * R, top - Math.sin(a) * R]);
    for (let y = top; y < top + .14; y += .01) pts.push([cx - R, y]);
    const path = new Path2D(); pts.forEach(([x, y], i) => i ? path.lineTo(x, y) : path.moveTo(x, y));
    // 按长度每隔一段取一条条纹
    const stripes = []; let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], d = Math.hypot(x1 - x0, y1 - y0); acc += d;
      if (acc >= .085) { acc = 0; const tx = (x1 - x0) / d, ty = (y1 - y0) / d; stripes.push([x1, y1, tx, ty]); }
    }
    return { path, stripes, w };
  })();
  function drawCane(ctx) {
    const { path, stripes, w } = CANE;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(170,60,75,.35)'; ctx.lineWidth = w + .022; ctx.stroke(path);   // 一圈淡淡的轮廓
    ctx.strokeStyle = '#fffaf8'; ctx.lineWidth = w; ctx.stroke(path);
    // 斜条纹：每条是个平行四边形，四个角正好落在杆子两边
    ctx.fillStyle = '#d6232f';
    for (const [x, y, tx, ty] of stripes) {
      const nx = -ty, ny = tx, h = w * .49, sl = w * .42, len = w * .34;
      ctx.beginPath();
      ctx.moveTo(x + nx * h - tx * sl, y + ny * h - ty * sl);
      ctx.lineTo(x + nx * h - tx * sl + tx * len, y + ny * h - ty * sl + ty * len);
      ctx.lineTo(x - nx * h + tx * sl + tx * len, y - ny * h + ty * sl + ty * len);
      ctx.lineTo(x - nx * h + tx * sl, y - ny * h + ty * sl);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = w * .18; ctx.save(); ctx.translate(-w * .18, 0); ctx.stroke(path); ctx.restore();   // 一道高光
  }
  function drawRibbon(ctx, color) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = color;
    ctx.lineWidth = 0.055; ctx.stroke(RIBBON.loops); ctx.stroke(RIBBON.tails);
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 0.01, 0.055, 0.05, 0, 0, 7); ctx.fill();
  }
  function starPath(R, r) {
    const p = new Path2D();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; i ? p.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : p.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    p.closePath(); return p;
  }
  const STAR = starPath(0.5, 0.24);
  const STAR_INK = ['#78a5db', '#bcd3ee', '#dde1e8', '#9fbfe6'];

  // 珍珠：一颗一颗画成立体小球，打印也是实心的
  const pearlCache = new Map();
  function pearlSprite(d) {                        // d：直径（像素）
    const key = Math.round(d * 4);
    if (pearlCache.has(key)) return pearlCache.get(key);
    const pad = Math.ceil(d * .45), S = Math.ceil(d + pad * 2), c = document.createElement('canvas');
    c.width = c.height = S;
    const g = c.getContext('2d'), cx = S / 2, cy = S / 2, r = d / 2;
    g.save(); g.shadowColor = 'rgba(20,90,85,.45)'; g.shadowBlur = r * .7; g.shadowOffsetX = r * .18; g.shadowOffsetY = r * .32;
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = '#e9e7e1'; g.fill(); g.restore();
    const gr = g.createRadialGradient(cx - r * .35, cy - r * .4, r * .05, cx, cy, r);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(.35, '#fbf9f4'); gr.addColorStop(.75, '#e4e0d8'); gr.addColorStop(1, '#c9c6bf');
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = gr; g.fill();
    const ir = g.createRadialGradient(cx + r * .3, cy + r * .35, 0, cx + r * .3, cy + r * .35, r * .7);   // 一点点粉色珠光
    ir.addColorStop(0, 'rgba(250,210,215,.35)'); ir.addColorStop(1, 'rgba(250,210,215,0)');
    g.fillStyle = ir; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
    g.beginPath(); g.ellipse(cx - r * .33, cy - r * .38, r * .22, r * .14, -.6, 0, 7); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill();
    pearlCache.set(key, c);
    return c;
  }
  // 蝴蝶结的「线」：每段是三次贝塞尔，单位坐标（蝴蝶结宽 ≈ 1）
  const PEARL_BOW = [
    [[-0.03, -0.01], [-0.14, -0.32], [-0.5, -0.38], [-0.48, -0.12]], [[-0.48, -0.12], [-0.46, 0.08], [-0.17, 0.07], [-0.05, 0.02]],
    [[0.03, -0.01], [0.15, -0.3], [0.5, -0.35], [0.48, -0.1]], [[0.48, -0.1], [0.46, 0.09], [0.18, 0.07], [0.05, 0.02]],
    [[-0.05, 0.06], [-0.15, 0.22], [0.0, 0.36], [-0.16, 0.56]],
    [[0.05, 0.06], [0.18, 0.21], [0.04, 0.4], [0.22, 0.55]]
  ];
  const bez = (p, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]); };
  const pearlPts = new Map();
  function pearlPoints(step) {                     // 沿着线每隔 step（单位长度）放一颗
    const key = step.toFixed(4);
    if (pearlPts.has(key)) return pearlPts.get(key);
    const pts = [];
    for (const seg of PEARL_BOW) {
      let prev = bez(seg, 0), acc = step;          // 每段起点也放一颗
      for (let i = 0; i <= 400; i++) {
        const q = bez(seg, i / 400); acc += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q;
        if (acc >= step) { pts.push(q); acc = 0; }
      }
    }
    pearlPts.set(key, pts);
    return pts;
  }
  function drawPearlBow(ctx, st, pxmm, x, y, it) {
    const s = st.size * pxmm, dmm = 2.3, d = dmm * pxmm, sp = pearlSprite(d);
    const pts = pearlPoints(dmm * 0.98 / st.size);
    ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot);
    const flip = it.variant % 2 ? -1 : 1;
    for (const [u, v] of pts) ctx.drawImage(sp, flip * u * s - sp.width / 2, v * s - sp.height / 2);
    // 结：中间一颗大的，周围一圈
    const big = pearlSprite(d * 1.7), ring = 0.045 * s;
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; ctx.drawImage(sp, Math.cos(a) * ring - sp.width / 2, 0.02 * s + Math.sin(a) * ring - sp.height / 2); }
    ctx.drawImage(big, -big.width / 2, 0.02 * s - big.height / 2);
    ctx.restore();
  }
  const MOTIFS = {
    santa(ctx, st, pxmm, x, y, it) {
      const s = st.size * pxmm;
      ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot);
      if ((it.row + it.col) % 2 === 0) { ctx.scale((it.variant % 2 ? -1 : 1) * s * 1.05, s * 1.05); drawCane(ctx); }
      else { ctx.scale((it.variant % 2 ? -1 : 1) * s * 1.05, s * 1.05); drawRibbon(ctx, st.ink); }
      ctx.restore();
      // 两个图案中间撒一颗小爱心
      const hs = 4.2 * pxmm;
      ctx.save(); ctx.translate(x + st.cx * .5 * pxmm, y + (it.variant - 1.5) * 2 * pxmm); ctx.rotate((it.variant - 1.5) * .3);
      ctx.scale(hs, hs); ctx.fillStyle = st.ink; ctx.fill(HEART); ctx.restore();
    },
    polka(ctx, st, pxmm, x, y) {
      ctx.beginPath(); ctx.arc(x, y, st.size / 2 * pxmm, 0, 7); ctx.fillStyle = st.ink; ctx.fill();
    },
    stars(ctx, st, pxmm, x, y, it) {
      const s = st.size * pxmm * (it.variant === 2 ? .8 : 1);
      ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot); ctx.scale(s, s);
      ctx.fillStyle = ctx.strokeStyle = STAR_INK[it.variant];
      ctx.lineJoin = 'round'; ctx.lineWidth = 0.1; ctx.fill(STAR); ctx.stroke(STAR);   // 描一圈同色粗边，角就圆了
      ctx.restore();
    },
    pearl(ctx, st, pxmm, x, y, it) {
      drawPearlBow(ctx, st, pxmm, x, y, it);
      if (it.variant < 2) {                            // 空白处零星几颗散珍珠
        const sp = pearlSprite(2.3 * pxmm);
        ctx.drawImage(sp, x + st.cx * .5 * pxmm - sp.width / 2, y + st.cy * .05 * pxmm - sp.height / 2);
      }
    }
  };

  /* ---------- 第三批：胶片 / 樱桃 / 彩糖 / 邮票 ---------- */
  const HAND_FONT = '"Chalkboard SE","Comic Sans MS","Marker Felt","PingFang SC",cursive';
  const SERIF_FONT = 'Georgia,"Times New Roman","Songti SC",serif';
  // 没传照片时，邮票和胶片格子里画的小图标（单位：毫米，中心在原点，大约 1 个 size 宽）
  function drawIcon(ctx, kind, s) {
    ctx.save(); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (kind === 0) {            // 蛋糕
      ctx.fillStyle = '#f7b7c6'; ctx.fillRect(-.36, -.02, .72, .32);
      ctx.fillStyle = '#fff6ee'; ctx.beginPath(); ctx.moveTo(-.38, -.02); for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo(-.38 + (i - .5) * .127, .09, -.38 + i * .127, -.02); ctx.lineTo(.38, -.1); ctx.lineTo(-.38, -.1); ctx.fill();
      ctx.fillStyle = '#8ecae6'; ctx.fillRect(-.03, -.34, .06, .24);
      ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.ellipse(0, -.42, .05, .08, 0, 0, 7); ctx.fill();
    } else if (kind === 1) {     // 气球
      ctx.strokeStyle = '#8a7f76'; ctx.lineWidth = .02; ctx.beginPath(); ctx.moveTo(0, .16); ctx.quadraticCurveTo(.08, .3, -.02, .46); ctx.stroke();
      ctx.fillStyle = '#ff8fab'; ctx.beginPath(); ctx.ellipse(0, -.1, .22, .27, 0, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.beginPath(); ctx.ellipse(-.08, -.2, .05, .08, -.4, 0, 7); ctx.fill();
    } else if (kind === 2) {     // 礼物
      ctx.fillStyle = '#7bdcb5'; ctx.fillRect(-.3, -.12, .6, .44);
      ctx.fillStyle = '#ffd166'; ctx.fillRect(-.05, -.12, .1, .44); ctx.fillRect(-.34, -.18, .68, .12);
      ctx.strokeStyle = '#ffd166'; ctx.lineWidth = .06; ctx.beginPath(); ctx.ellipse(-.1, -.26, .1, .07, .4, 0, 7); ctx.ellipse(.1, -.26, .1, .07, -.4, 0, 7); ctx.stroke();
    } else {                     // 爱心
      ctx.fillStyle = '#ef6f7f'; ctx.translate(0, .02); ctx.scale(.75, .75); ctx.fill(HEART);
    }
    ctx.restore();
  }
  // 把一段字排进 maxW（毫米）宽，最多 2 行，返回 { lines, fs }（fs 毫米）
  function fit2(ctx, text, maxW, size, weight, font) {
    const words = String(text || '').trim() || 'Happy Birthday';
    for (let fs = size; ; fs *= .9) {
      ctx.font = `${weight} ${fs}px ${font}`;
      const toks = words.match(/[A-Za-z0-9'’.,!?&-]+|\s+|./gu) || [], lines = []; let cur = '';
      for (const t of toks) { if (/^\s+$/.test(t) && !cur) continue; const n = cur + t; if (cur && ctx.measureText(n.trim()).width > maxW) { lines.push(cur.trim()); cur = /^\s+$/.test(t) ? '' : t; } else cur = n; }
      if (cur.trim()) lines.push(cur.trim());
      if ((lines.length <= 2 && lines.every(l => ctx.measureText(l).width <= maxW)) || fs < size * .4) return { lines: lines.slice(0, 2), fs };
    }
  }
  const cropFill = (ctx, img, x, y, w, h) => {       // 照片按 cover 裁进框里（偏上一点）
    const iw = img.width, ih = img.height, s = Math.max(w / iw, h / ih), cw = w / s, ch = h / s;
    ctx.drawImage(img, (iw - cw) / 2, (ih - ch) * .35, cw, ch, x, y, w, h);
  };

  /* 胶片底片：一条条底片斜着铺满，一格照片一格字 */
  function drawFilm(ctx, st, opts, pxmm, x0, y0, w, h) {
    const raw = (opts.raw || []).filter(Boolean), ANG = -.32, ca = Math.cos(ANG), sa = Math.sin(ANG);
    const SW = 28, FW = 26, FH = 18.5, GAP = 15, STEP = FW + 3;
    // 区域四个角换到底片的斜坐标里，算要画哪些条、哪些格
    let xmin = 1e9, xmax = -1e9, ymin = 1e9, ymax = -1e9;
    for (const [X, Y] of [[x0, y0], [x0 + w, y0], [x0, y0 + h], [x0 + w, y0 + h]]) {
      const u = X * ca + Y * sa, v = -X * sa + Y * ca;
      xmin = Math.min(xmin, u); xmax = Math.max(xmax, u); ymin = Math.min(ymin, v); ymax = Math.max(ymax, v);
    }
    ctx.save(); ctx.scale(pxmm, pxmm); ctx.translate(-x0, -y0); ctx.rotate(ANG);
    const text = fit2(ctx, opts.text, FW - 4, 3.6, '600', HAND_FONT);
    for (let s = Math.floor((ymin - SW) / (SW + GAP)); s <= Math.ceil((ymax + SW) / (SW + GAP)); s++) {
      const y = s * (SW + GAP);
      ctx.fillStyle = '#1d1b1a'; ctx.fillRect(xmin - 6, y - SW / 2, xmax - xmin + 12, SW);
      ctx.fillStyle = st.bg;
      for (let x = Math.floor((xmin - 6) / 3.2) * 3.2; x < xmax + 6; x += 3.2) { ctx.fillRect(x, y - SW / 2 + 1.2, 1.8, 1.6); ctx.fillRect(x, y + SW / 2 - 2.8, 1.8, 1.6); }
      const off = mod(s, 2) * 13;
      for (let i = Math.floor((xmin - off) / STEP) - 1; i <= Math.ceil((xmax - off) / STEP) + 1; i++) {
        const x = i * STEP + off, fx = x - FW / 2, fy = y - FH / 2;
        if (mod(i + s, 2) === 0) {
          if (raw.length) cropFill(ctx, raw[mod(Math.floor(i / 2) + s, raw.length)], fx, fy, FW, FH);
          else { ctx.fillStyle = '#3a3633'; ctx.fillRect(fx, fy, FW, FH); ctx.save(); ctx.translate(x, y); drawIcon(ctx, mod(i + s * 3, 4), FH * .8); ctx.restore(); }
        } else {
          ctx.fillStyle = '#efe7d6'; ctx.fillRect(fx, fy, FW, FH);
          ctx.fillStyle = st.textInk; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `600 ${text.fs}px ${HAND_FONT}`;
          text.lines.forEach((l, k) => ctx.fillText(l, x, y + (k - (text.lines.length - 1) / 2) * text.fs * 1.2));
        }
        ctx.fillStyle = '#e8a24a'; ctx.font = 'bold 1.5px monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        ctx.fillText(`${mod(i, 36)}A`, fx, y + SW / 2 - 3.3); ctx.fillText('BIRTHDAY 400', fx + 3, y - SW / 2 + 4.2);
      }
    }
    ctx.restore();
  }
  const SCENES = { film: drawFilm };

  // 樱桃（单位：毫米，大约 9 毫米高）
  function drawCherry(ctx) {
    ctx.strokeStyle = '#5c7d3a'; ctx.lineWidth = .35; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-2.2, 1); ctx.quadraticCurveTo(-1, -3, 1, -5.5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(2.4, 1.6); ctx.quadraticCurveTo(2, -2, 1, -5.5); ctx.stroke();
    ctx.fillStyle = '#6fa04a'; ctx.beginPath(); ctx.ellipse(2.4, -5.6, 1.9, .8, -.4, 0, 7); ctx.fill();
    for (const [cx, cy] of [[-2.2, 2.4], [2.4, 3]]) {
      const gr = ctx.createRadialGradient(cx - .6, cy - .7, .2, cx, cy, 1.9); gr.addColorStop(0, '#ff6b6b'); gr.addColorStop(1, '#b3131f');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, 1.9, 0, 7); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.beginPath(); ctx.ellipse(cx - .7, cy - .8, .45, .3, -.6, 0, 7); ctx.fill();
    }
  }
  function drawMiniBow(ctx) {
    ctx.strokeStyle = '#c8202d'; ctx.lineWidth = .45; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-1.5, -2.6, -4.4, -2.4, -4, -.6); ctx.bezierCurveTo(-3.6, .6, -1.6, .4, 0, 0);
    ctx.bezierCurveTo(1.5, -2.6, 4.4, -2.4, 4, -.6); ctx.bezierCurveTo(3.6, .6, 1.6, .4, 0, 0);
    ctx.moveTo(0, 0); ctx.quadraticCurveTo(-1.2, 2, -.6, 4.2); ctx.moveTo(0, 0); ctx.quadraticCurveTo(1.4, 2.2, 1, 4.4); ctx.stroke();
  }
  const RAINBOW_TEXT = ['#ff6f91', '#f5a623', '#2bb594', '#4ba3d6', '#9b7be0', '#ff8a5b'];   // 字比糖针深一点，印出来看得清
  const SPRINKLE = ['#ff8fab', '#ffd166', '#7bdcb5', '#8ecae6', '#c3a6ff', '#ffb38a'];
  // 黑白数字：粗粗圆圆的手写感数字，每个位置随机一个 0～9
  const DIGIT_FONT = '"Arial Rounded MT Bold","Chalkboard SE","Comic Sans MS","Marker Felt",sans-serif';
  MOTIFS.numbers = (ctx, st, pxmm, x, y, it) => {
    const d = Math.floor(hash(it.row, it.col, 9) * 10), fs = st.size * pxmm * (.9 + hash(it.col, it.row, 4) * .2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot);
    ctx.font = `900 ${fs}px ${DIGIT_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = ctx.strokeStyle = st.ink; ctx.lineJoin = 'round'; ctx.lineWidth = fs * .08;   // 描一圈同色边，笔画更粗更圆
    ctx.strokeText(String(d), 0, 0); ctx.fillText(String(d), 0, 0);
    ctx.restore();
  };
  MOTIFS.cherry = (ctx, st, pxmm, x, y, it) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(it.rot); ctx.scale(pxmm * st.size / 9, pxmm * st.size / 9);
    if (it.variant === 3) drawMiniBow(ctx); else drawCherry(ctx);
    ctx.restore();
  };
  MOTIFS.funfetti = (ctx, st, pxmm, x, y, it) => {
    const a = it.rot * 9, l = (1.5 + it.variant * .25) * pxmm;
    ctx.strokeStyle = SPRINKLE[mod(it.row * 7 + it.col * 3, SPRINKLE.length)]; ctx.lineWidth = .75 * pxmm; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * l / 2, y - Math.sin(a) * l / 2); ctx.lineTo(x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2); ctx.stroke();
  };
  // 有照片时，樱桃只画在格子之间的空当里（四个格子交界的地方），不压照片和字
  function drawGapMotifs(ctx, st, opts, pxmm, x0, y0, w, h) {
    const z = opts.zoom || GRID_ZOOM, cx = G0.cx * z, cy = G0.cy * z;
    for (let j = Math.floor(y0 / cy) - 1; j <= Math.ceil((y0 + h) / cy) + 1; j++) for (let i = Math.floor(x0 / cx) - 1; i <= Math.ceil((x0 + w) / cx) + 1; i++) {
      const it = { rot: (hash(i, j, 5) - .5) * .8, variant: mod(i + j, 2) ? 3 : 0 };
      MOTIFS[opts.style](ctx, st, pxmm, (i * cx - x0) * pxmm, (j * cy - y0) * pxmm, it);
    }
  }

  /* ---------- 复古报纸：一整块版面重复铺，隔行错开半块 ---------- */
  const NEWS = {
    mast: 'The Birthday Gazette',
    sub: 'SPECIAL EDITION  ·  VOL. 1  ·  ALL THE NEWS FIT TO CELEBRATE  ·  PRICE: ONE BIG HUG',
    heads: [['BREAKING', 'Another Year, Even More Wonderful'], ['', 'Cake Supplies Run Low Across Town'],
            ['WEATHER', '100% Chance of Confetti'], ['', 'Local Friend Named Best Gift Ever'], ['', 'Candles Outnumber Expectations']],
    body: ['Sources close to the party confirm the guest of honour has never looked better.',
           'Witnesses report unusually high levels of laughter coming from the kitchen.',
           'Officials urge residents to save room for a second slice.',
           'The balloons arrived early and have refused to comment.',
           'Experts agree: wishes made tonight are twice as likely to come true.',
           'A spokesperson for the cake described the evening as "frosting-forward".',
           'Neighbours are advised that singing may continue well past bedtime.',
           'Gift wrap sales hit a record high this week, analysts say.'],
    caption: 'Pictured: the balloons, waiting patiently for the party to begin.'
  };
  function wrapWords(ctx, text, maxW) {
    const out = []; let cur = '';
    for (const w of text.split(' ')) { const n = cur ? cur + ' ' + w : w; if (cur && ctx.measureText(n).width > maxW) { out.push(cur); cur = w; } else cur = n; }
    if (cur) out.push(cur); return out;
  }
  function drawNewsTile(ctx, st, k) {               // k：每毫米多少像素；原点在版面左上角
    const W = st.cx, H = st.cy, M = 4, ink = st.ink, serif = 'Georgia,"Times New Roman",serif';
    const mm = v => v * k;
    ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'center';
    ctx.font = `bold ${mm(11)}px "Old English Text MT","UnifrakturMaguntia",${serif}`;
    ctx.fillText(NEWS.mast, mm(W / 2), mm(15.5), mm(W - 2 * M));
    ctx.lineWidth = mm(.55); ctx.beginPath(); ctx.moveTo(mm(M), mm(18.5)); ctx.lineTo(mm(W - M), mm(18.5)); ctx.stroke();
    ctx.lineWidth = mm(.2); ctx.beginPath(); ctx.moveTo(mm(M), mm(19.3)); ctx.lineTo(mm(W - M), mm(19.3)); ctx.stroke();
    ctx.font = `${mm(1.9)}px ${serif}`; ctx.fillText(NEWS.sub, mm(W / 2), mm(21.9), mm(W - 2 * M));
    ctx.beginPath(); ctx.moveTo(mm(M), mm(23.2)); ctx.lineTo(mm(W - M), mm(23.2)); ctx.stroke();
    ctx.textAlign = 'left';
    const cols = 4, gut = 3, cw = (W - 2 * M - gut * (cols - 1)) / cols, top = 26, bottom = H - 3;
    const colX = c => M + c * (cw + gut);
    for (let c = 1; c < cols; c++) { ctx.lineWidth = mm(.15); ctx.beginPath(); ctx.moveTo(mm(colX(c) - gut / 2), mm(top)); ctx.lineTo(mm(colX(c) - gut / 2), mm(bottom)); ctx.stroke(); }
    let bi = 0;
    const column = (c, y, heads, span = 1) => {
      const x = colX(c), w = cw * span + gut * (span - 1);
      for (const [kick, head] of heads) {
        if (kick) { ctx.font = `bold ${mm(2)}px ${serif}`; ctx.fillText(kick, mm(x), mm(y + 2)); y += 3; }
        ctx.font = `bold ${mm(3.6)}px ${serif}`;
        for (const l of wrapWords(ctx, head, mm(w))) { ctx.fillText(l, mm(x), mm(y + 3.2)); y += 4.1; }
        y += 1;
        ctx.font = `${mm(2)}px ${serif}`;
        let lines = 0;
        while (y < bottom - 2.6 && lines < 9) {
          for (const l of wrapWords(ctx, NEWS.body[bi++ % NEWS.body.length], mm(w))) {
            if (y > bottom - 2.6) break; ctx.fillText(l, mm(x), mm(y + 2)); y += 2.55; lines++;
          }
        }
        y += 2;
      }
      ctx.font = `${mm(2)}px ${serif}`;
      while (y < bottom - 2.6) { for (const l of wrapWords(ctx, NEWS.body[bi++ % NEWS.body.length], mm(w))) { if (y > bottom - 2.6) break; ctx.fillText(l, mm(x), mm(y + 2)); y += 2.55; } }
    };
    column(0, top, [NEWS.heads[0], NEWS.heads[3]]);
    // 中间两栏：一张网点印刷的「照片」+ 图注
    const px = colX(1), pw = cw * 2 + gut, ph = 34;
    ctx.save(); ctx.beginPath(); ctx.rect(mm(px), mm(top), mm(pw), mm(ph)); ctx.clip();
    ctx.fillStyle = '#e4ddcd'; ctx.fillRect(mm(px), mm(top), mm(pw), mm(ph)); ctx.fillStyle = ink;
    const balloons = [[.3, .38, .17], [.5, .3, .19], [.68, .42, .16]], cell = 1.1;
    for (let yy = 0; yy < ph; yy += cell) for (let xx = (Math.round(yy / cell) % 2) * cell / 2; xx < pw; xx += cell) {
      const u = xx / pw, v = yy / ph;
      let t = .18 + v * .12;                                                  // 背景：上浅下深
      for (const [bx, by, br] of balloons) {
        const dd = Math.hypot((u - bx) * pw / ph, v - by) / br;
        if (dd < 1) t = Math.max(t, .55 + .35 * (1 - dd) * (u < bx ? .6 : 1));
      }
      for (const [bx, by, br] of balloons) if (Math.abs(u - (bx + (v - by - br) * .1)) * pw < .35 && v > by + br) t = .9;   // 气球线
      ctx.beginPath(); ctx.arc(mm(px + xx), mm(top + yy), mm(cell * .5 * Math.sqrt(t)), 0, 7); ctx.fill();
    }
    ctx.restore();
    ctx.lineWidth = mm(.2); ctx.strokeRect(mm(px), mm(top), mm(pw), mm(ph));
    ctx.font = `italic ${mm(1.9)}px ${serif}`; ctx.fillText(NEWS.caption, mm(px), mm(top + ph + 2.6), mm(pw));
    column(1, top + ph + 5, [NEWS.heads[1]]);
    column(2, top + ph + 5, [NEWS.heads[4]]);
    column(3, top, [NEWS.heads[2]]);
  }
  function drawNews(ctx, st, pxmm, x0, y0, w, h) {
    const W = st.cx, H = st.cy;
    const ty0 = Math.floor(y0 / H) - 1, ty1 = Math.floor((y0 + h) / H) + 1;
    for (let ty = ty0; ty <= ty1; ty++) {
      const off = ((ty % 2) + 2) % 2 * W / 2;
      const tx0 = Math.floor((x0 - off) / W) - 1, tx1 = Math.floor((x0 + w - off) / W) + 1;
      for (let tx = tx0; tx <= tx1; tx++) {
        ctx.save(); ctx.translate((tx * W + off - x0) * pxmm, (ty * H - y0) * pxmm);
        drawNewsTile(ctx, st, pxmm);
        ctx.restore();
      }
    }
  }

  /* ---------- 照片：圆形，外圈一道细边 ---------- */
  // hatId：可选的生日帽。头像按抠图给的锚点（头顶、头宽、歪头角度）戴；圆形照片就戴在圆的顶上
  // 报纸风：照片变成偏暖的黑白，像印在报纸上
  const monoCache = new WeakMap();
  function monoOf(img) {
    if (monoCache.has(img)) return monoCache.get(img);
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const id = g.getImageData(0, 0, w, h), d = id.data;
    for (let i = 0; i < d.length; i += 4) {
      let l = .299 * d[i] + .587 * d[i + 1] + .114 * d[i + 2];
      l = Math.max(0, Math.min(255, (l - 128) * 1.12 + 128));
      d[i] = Math.min(255, l * .98 + 6); d[i + 1] = Math.min(255, l * .95 + 5); d[i + 2] = l * .86 + 4;
    }
    g.putImageData(id, 0, 0);
    c.isHead = img.isHead; c.hat = img.hat;
    monoCache.set(img, c);
    return c;
  }
  function drawPhoto(ctx, st, pxmm, x, y, img, styleKey, hatId) {
    if (STYLES[styleKey] && STYLES[styleKey].mono) img = monoOf(img);
    const isHead = !!img.isHead, D = 100;                     // 圆形照片按 100×100 的虚拟画布算
    const iw = isHead ? img.width : D, ih = isHead ? img.height : D;
    const A = isHead ? img.hat : { x: D / 2, y: D * .06, w: D * .86, a: 0 };
    const hat = hatId && A && window.WrapHats && WrapHats.HATS[hatId];
    let maxW = st.photo * (isHead ? 1.12 : 1) * pxmm, maxH = st.photo * (isHead ? 1.4 : 1) * pxmm;
    let bx0 = 0, by0 = 0, bx1 = iw, by1 = ih;
    if (hat) {
      // 算帽子的四个角落在哪里，和头一起放进格子
      const th = A.a + hat.tilt * Math.PI / 180, bw = hat.bw * A.w;
      const cx = A.x + Math.cos(A.a) * hat.dx * A.w - Math.sin(A.a) * hat.sink * A.w;
      const cy = A.y + Math.sin(A.a) * hat.dx * A.w + Math.cos(A.a) * hat.sink * A.w;
      for (const [u, v] of [[-.5, 0], [.5, 0], [0, -hat.top], [-.3, -hat.top * .6], [.3, -hat.top * .6], [0, hat.below]]) {
        const px = cx + (u * Math.cos(th) - v * Math.sin(th)) * bw, py = cy + (u * Math.sin(th) + v * Math.cos(th)) * bw;
        bx0 = Math.min(bx0, px); bx1 = Math.max(bx1, px); by0 = Math.min(by0, py); by1 = Math.max(by1, py);
      }
      maxW = st.photo * 1.16 * pxmm; maxH = st.photo * 1.62 * pxmm;
    }
    const k = Math.min(maxW / (bx1 - bx0), maxH / (by1 - by0));
    const ox = x - (bx0 + bx1) / 2 * k, oy = y - (by0 + by1) / 2 * k;   // 头像左上角
    if (isHead) {
      ctx.drawImage(img, ox, oy, iw * k, ih * k);
    } else {
      // 白边贴纸：先画带淡投影的白底，再把照片放进里面
      const r = D / 2 * k, px = ox + r, py = oy + r, inner = r - 1.4 * pxmm * (r / (st.photo / 2 * pxmm));
      const side = Math.min(img.width, img.height);
      ctx.save();
      ctx.shadowColor = 'rgba(50,35,40,.28)'; ctx.shadowBlur = 1.3 * pxmm; ctx.shadowOffsetY = 0.35 * pxmm;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.beginPath(); ctx.arc(px, py, inner, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, px - inner, py - inner, inner * 2, inner * 2);
      ctx.restore();
    }
    if (hat) {
      ctx.save();
      ctx.translate(ox + A.x * k, oy + A.y * k); ctx.rotate(A.a);
      ctx.translate(hat.dx * A.w * k, hat.sink * A.w * k); ctx.rotate(hat.tilt * Math.PI / 180);
      WrapHats.draw(ctx, hatId, hat.bw * A.w * k);
      ctx.restore();
    }
  }

  /* ---------- 画一块区域（毫米坐标），可以只画一条，方便打印时分段画 ---------- */
  // opts: { style:'dots'|'bows', photos:[img|canvas, ...] }
  function render(ctx, opts, pxmm, x0, y0, w, h) {
    const st = STYLES[opts.style], L = LAYOUT[opts.style], photos = (opts.photos || []).filter(Boolean);
    ctx.save();
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, Math.ceil(w * pxmm), Math.ceil(h * pxmm));
    if (photos.length) ctx.globalAlpha = st.fade || 0.4;      // 有照片时花纹退到背景，让照片和字跳出来
    if (SCENES[opts.style]) {                     // 邮票、胶片：照片本身就是花纹的一部分，整块自己画
      ctx.globalAlpha = 1;
      SCENES[opts.style](ctx, st, opts, pxmm, x0, y0, w, h);
      ctx.restore();
      return;
    }
    if (st.gap && photos.length) {
      ctx.globalAlpha = 1;
      drawGapMotifs(ctx, st, opts, pxmm, x0, y0, w, h);
      ctx.restore();
      drawGrid(ctx, st, opts, photos, pxmm, x0, y0, w, h);
      return;
    }
    if (opts.style === 'news') {
      drawNews(ctx, st, pxmm, x0, y0, w, h);
      ctx.restore();
      if (photos.length) drawGrid(ctx, st, opts, photos, pxmm, x0, y0, w, h);
      return;
    }
    const m = Math.max(st.size, st.photo) * 0.8;
    const tx0 = Math.floor((x0 - m) / L.W), tx1 = Math.floor((x0 + w + m) / L.W);
    const ty0 = Math.floor((y0 - m) / L.H), ty1 = Math.floor((y0 + h + m) / L.H);
    for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) {
      for (const it of L.items) {
        const X = tx * L.W + it.x, Y = ty * L.H + it.y;
        if (X < x0 - m || X > x0 + w + m || Y < y0 - m || Y > y0 + h + m) continue;
        const px = (X - x0) * pxmm, py = (Y - y0) * pxmm;
        if (opts.style === 'dots') {
          const sp = dotSprite(st, pxmm, it.variant);
          ctx.drawImage(sp, px - sp.width / 2, py - sp.height / 2);
        } else if (MOTIFS[opts.style]) {
          MOTIFS[opts.style](ctx, st, pxmm, px, py, it);
        } else {
          drawBow(ctx, st, pxmm, px, py, it.rot, it.variant);
        }
      }
    }
    ctx.restore();
    if (photos.length) drawGrid(ctx, st, opts, photos, pxmm, x0, y0, w, h);
  }

  /* 照片 + 文字：棋盘格密排（每行照片、字交替，下一行错开一格） */
  const G0 = { cx: 21, cy: 30, photo: 17, font: 3.9 };
  let GRID_ZOOM = 1.3;            // 人像整体放大倍数（格子跟着一起放大，字只放大一点）
  const TEXT_INK = { dots: '#4a4643', bows: '#2b7c61' };
  const FONT = '"Chalkboard SE","Comic Sans MS","Marker Felt","PingFang SC",cursive';
  const mod = (a, n) => ((a % n) + n) % n;
  // 把字排进一格：英文按单词、中文按字换行，最多 3 行，放不下就缩小字号
  function fitText(ctx, text, maxW, size, font = FONT) {
    const src = String(text || '').trim() || 'Happy Birthday';
    const tokens = src.match(/[A-Za-z0-9'’.,!?&-]+|\s+|./gu) || [];
    for (let fs = size; ; fs *= 0.9) {
      ctx.font = `600 ${fs}px ${font}`;
      const lines = [];
      let cur = '';
      for (const t of tokens) {
        if (t === '\n' || (/^\s+$/.test(t) && !cur)) { if (t === '\n') { lines.push(cur); cur = ''; } continue; }
        const next = cur + t;
        if (cur && ctx.measureText(next.trimEnd()).width > maxW) { lines.push(cur.trimEnd()); cur = /^\s+$/.test(t) ? '' : t; }
        else cur = next;
      }
      if (cur.trim()) lines.push(cur.trimEnd());
      const fits = lines.length <= 3 && lines.every(l => ctx.measureText(l).width <= maxW);
      if (fits || fs < size * 0.45) return { lines: lines.slice(0, 3), fs };
    }
  }
  function drawGrid(ctx, st, opts, photos, pxmm, x0, y0, w, h) {
    const z = opts.zoom || GRID_ZOOM, GRID = { cx: G0.cx * z, cy: G0.cy * z, photo: G0.photo * z, font: G0.font * Math.sqrt(z) };
    const i0 = Math.floor(x0 / GRID.cx) - 1, i1 = Math.ceil((x0 + w) / GRID.cx) + 1;
    const j0 = Math.floor(y0 / GRID.cy) - 1, j1 = Math.ceil((y0 + h) / GRID.cy) + 1;
    const { lines, fs } = fitText(ctx, opts.text, (GRID.cx - 2) * pxmm, GRID.font * pxmm, st.font || FONT), gst = Object.assign({}, st, { photo: GRID.photo });
    ctx.save();
    ctx.font = `${st.font ? 'bold italic' : '600'} ${fs}px ${st.font || FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = st.textInk || TEXT_INK[opts.style];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const px = ((i + 0.5) * GRID.cx - x0) * pxmm, py = ((j + 0.5) * GRID.cy - y0) * pxmm;
      if (mod(i + j, 2) === 0) {
        const n = Math.floor((i - mod(j, 2)) / 2);
        if (st.halo) { ctx.save(); ctx.fillStyle = st.bg; ctx.beginPath(); ctx.arc(px, py, GRID.photo * .62 * pxmm, 0, 7); ctx.fill(); ctx.restore(); }
        drawPhoto(ctx, gst, pxmm, px, py, photos[mod(n, photos.length)], opts.style, opts.hat);
      } else {
        if (st.halo) { ctx.save(); ctx.fillStyle = st.bg; ctx.beginPath(); ctx.ellipse(px, py, (GRID.cx / 2 - .5) * pxmm, fs * (lines.length * .6 + .6), 0, 0, 7); ctx.fill(); ctx.restore(); }
        lines.forEach((t, k) => {
          const ty = py + (k - (lines.length - 1) / 2) * fs * 1.2;
          if (!st.rainbow) { ctx.fillText(t, px, ty); return; }
          const chars = [...t], tw = ctx.measureText(t).width; let x = px - tw / 2;   // 彩糖：每个字母一个颜色
          ctx.save(); ctx.textAlign = 'left';
          chars.forEach((ch, q) => { ctx.fillStyle = RAINBOW_TEXT[(q + k * 2) % RAINBOW_TEXT.length]; ctx.fillText(ch, x, ty); x += ctx.measureText(ch).width; });
          ctx.restore();
        });
      }
    }
    ctx.restore();
  }

  // 画成一张 canvas（屏幕预览用）
  function toCanvas(opts, pxmm, w, h, x0 = 0, y0 = 0) {
    const c = document.createElement('canvas');
    c.width = Math.round(w * pxmm); c.height = Math.round(h * pxmm);
    render(c.getContext('2d'), opts, pxmm, x0, y0, w, h);
    return c;
  }
  // 一个完整的重复单元（贴到盒子上当背景用）
  function tile(opts, pxmm) {
    const L = LAYOUT[opts.style];
    return { canvas: toCanvas(opts, pxmm, L.W, L.H), W: L.W, H: L.H };
  }

  /* ---------- 300dpi PDF：分段画成 JPEG，自己拼 PDF，不依赖任何库 ---------- */
  const PAPERS = { A4: [210, 297], A3: [297, 420] };
  async function pdf(opts, paper, onProgress) {
    const [wmm, hmm] = PAPERS[paper], dpi = 300, pxmm = dpi / 25.4;
    const Wpx = Math.round(wmm * pxmm), Hpx = Math.round(hmm * pxmm);
    const strips = paper === 'A3' ? 6 : 4, step = Math.ceil(Hpx / strips), overlap = 3;
    const images = [];
    for (let i = 0; i < strips; i++) {
      const top = i * step, hpx = Math.min(step + overlap, Hpx - top);
      if (hpx <= 0) break;
      const c = document.createElement('canvas'); c.width = Wpx; c.height = hpx;
      render(c.getContext('2d'), opts, pxmm, 0, top / pxmm, wmm, hpx / pxmm);
      const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.92));
      images.push({ top, w: Wpx, h: hpx, bytes: new Uint8Array(await blob.arrayBuffer()) });
      c.width = c.height = 0;                      // 释放内存（手机上很重要）
      onProgress && onProgress((i + 1) / strips);
      await new Promise(r => setTimeout(r, 0));
    }
    return buildPDF(images, wmm, hmm, pxmm);
  }
  function buildPDF(images, wmm, hmm, pxmm) {
    const pt = mm => +(mm * 72 / 25.4).toFixed(3);
    const PW = pt(wmm), PH = pt(hmm), enc = new TextEncoder();
    const parts = [], offsets = [];
    let len = 0;
    const push = p => { const b = typeof p === 'string' ? enc.encode(p) : p; parts.push(b); len += b.length; };
    const obj = (n, body) => { offsets[n] = len; push(`${n} 0 obj\n`); body(); push('\nendobj\n'); };
    push('%PDF-1.4\n'); push(new Uint8Array([37, 226, 227, 207, 211, 10]));
    const first = 5, xobjs = images.map((_, i) => `/Im${i} ${first + i} 0 R`).join(' ');
    let content = '';
    images.forEach((im, i) => {
      const w = PW, h = pt(im.h / pxmm), y = PH - pt((im.top + im.h) / pxmm);
      content += `q ${w} 0 0 ${h} 0 ${y} cm /Im${i} Do Q\n`;
    });
    obj(1, () => push('<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>'));
    obj(2, () => push('<< /Type /Pages /Kids [3 0 R] /Count 1 >>'));
    obj(3, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << ${xobjs} >> >> /Contents 4 0 R >>`));
    const cb = enc.encode(content);
    obj(4, () => { push(`<< /Length ${cb.length} >>\nstream\n`); push(cb); push('\nendstream'); });
    images.forEach((im, i) => obj(first + i, () => {
      push(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.bytes.length} >>\nstream\n`);
      push(im.bytes); push('\nendstream');
    }));
    const n = first + images.length, xref = len;
    let x = `xref\n0 ${n}\n0000000000 65535 f \n`;
    for (let i = 1; i < n; i++) x += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    push(x + `trailer\n<< /Size ${n} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return new Blob(parts, { type: 'application/pdf' });
  }

  window.WrapPattern = { STYLES, PAPERS, render, toCanvas, tile, pdf, mix };
})();
