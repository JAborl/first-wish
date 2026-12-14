// 人像抠图 + 白边贴纸：全部在用户自己的手机上完成，照片不上传
// 识别用 MediaPipe 的人像分割模型（文件放在本站 /vendor/mediapipe/，国内也能加载）
import { FilesetResolver, ImageSegmenter } from '/vendor/mediapipe/vision_bundle.mjs';

let segmenterPromise = null;
function getSegmenter(){
  if (!segmenterPromise){
    segmenterPromise = (async () => {
      const files = await FilesetResolver.forVisionTasks('/vendor/mediapipe/wasm');
      return ImageSegmenter.createFromOptions(files, {
        baseOptions: { modelAssetPath: '/vendor/mediapipe/selfie_segmenter.tflite', delegate: 'CPU' },
        runningMode: 'IMAGE',
        outputConfidenceMasks: true,
        outputCategoryMask: false
      });
    })().catch(e => { segmenterPromise = null; throw e; });
  }
  return segmenterPromise;
}

// 预先加载（用户选模板时就开始下载识别程序）
export function warmUp(){ getSegmenter().catch(() => {}); }

const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// 识别一张画布里的人：返回每个像素的透明度（0~255）
function segmentAlpha(seg, canvas){
  const W = canvas.width, H = canvas.height;
  const res = seg.segment(canvas);
  const masks = res.confidenceMasks;
  const m = masks[masks.length - 1];
  const conf = m.getAsFloat32Array(), mw = m.width, mh = m.height;
  const alpha = new Uint8ClampedArray(W * H);
  for (let y = 0; y < H; y++){
    const my = Math.min(mh - 1, Math.floor(y * mh / H));
    for (let x = 0; x < W; x++){
      const mx = Math.min(mw - 1, Math.floor(x * mw / W));
      const t = Math.min(1, Math.max(0, (conf[my * mw + mx] - .4) / .25));   // 0.4~0.65 之间柔和过渡
      alpha[y * W + x] = Math.round(t * t * (3 - 2 * t) * 255);
    }
  }
  masks.forEach(x => x.close());
  return alpha;
}

// 只留主角：保留最大的一块（合照里差不多大的也留下），远处的小人和杂点去掉。返回人的范围
function keepMain(alpha, W, H){
  const S = 4, gw = Math.ceil(W / S), gh = Math.ceil(H / S);
  const cell = new Uint8Array(gw * gh);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (alpha[y * W + x] > 128) cell[(y / S | 0) * gw + (x / S | 0)] = 1;
  const label = new Int32Array(gw * gh).fill(-1), sizes = [];
  for (let i = 0; i < cell.length; i++){
    if (!cell[i] || label[i] >= 0) continue;
    const L = sizes.length, stack = [i]; label[i] = L; let n = 0;
    while (stack.length){
      const j = stack.pop(); n++;
      const jx = j % gw, jy = j / gw | 0;
      if (jx + 1 < gw && cell[j + 1] && label[j + 1] < 0){ label[j + 1] = L; stack.push(j + 1); }
      if (jx > 0 && cell[j - 1] && label[j - 1] < 0){ label[j - 1] = L; stack.push(j - 1); }
      if (jy + 1 < gh && cell[j + gw] && label[j + gw] < 0){ label[j + gw] = L; stack.push(j + gw); }
      if (jy > 0 && cell[j - gw] && label[j - gw] < 0){ label[j - gw] = L; stack.push(j - gw); }
    }
    sizes.push(n);
  }
  if (!sizes.length) return null;
  const biggest = Math.max(...sizes);
  const keep = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++){
    // 往外扩一格，保住边缘的半透明像素
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++){
      const nx = gx + dx, ny = gy + dy;
      if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
      const q = ny * gw + nx;
      if (label[q] >= 0 && sizes[label[q]] >= biggest * .25){ keep[gy * gw + gx] = 1; dy = dx = 2; }
    }
  }
  let minX = W, minY = H, maxX = -1, maxY = -1, count = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){
    const i = y * W + x;
    if (!keep[(y / S | 0) * gw + (x / S | 0)]){ alpha[i] = 0; continue; }
    if (alpha[i] > 128){ count++; if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  }
  return count ? { minX, minY, maxX, maxY, count } : null;
}

/**
 * 把照片里的人抠出来，描白边，裁成指定比例（宽:高 = ratio）。
 * 取景像原版贴纸：头在上面、尽量填满，左右和底下被裁的地方也包一圈白边。
 * 返回 { dataURL }；没认出人时返回 null。
 */
export async function cutoutPerson(img, ratio){
  const seg = await getSegmenter();
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;

  // 第一遍：整张照片缩小后找人在哪
  const s0 = Math.min(1, 1024 / Math.max(iw, ih));
  const W0 = Math.round(iw * s0), H0 = Math.round(ih * s0);
  const small = mk(W0, H0); small.getContext('2d').drawImage(img, 0, 0, W0, H0);
  const a0 = segmentAlpha(seg, small);
  const b0 = keepMain(a0, W0, H0);
  if (!b0 || b0.count < W0 * H0 * .004) return null;   // 画面里几乎没有人

  // 第二遍：只看人附近，放大了再识别一次，边缘更准
  const bw0 = b0.maxX - b0.minX + 1, bh0 = b0.maxY - b0.minY + 1, m0 = Math.max(bw0, bh0) * .22;
  const rx0 = Math.max(0, b0.minX - m0), ry0 = Math.max(0, b0.minY - m0);
  const rx1 = Math.min(W0, b0.maxX + 1 + m0), ry1 = Math.min(H0, b0.maxY + 1 + m0);
  const ox = rx0 / s0, oy = ry0 / s0, ow0 = (rx1 - rx0) / s0, oh0 = (ry1 - ry0) / s0;   // 原图里的区域
  const s1 = Math.min(2, 1280 / Math.max(ow0, oh0));
  const W = Math.round(ow0 * s1), H = Math.round(oh0 * s1);
  const src = mk(W, H); src.getContext('2d').drawImage(img, ox, oy, ow0, oh0, 0, 0, W, H);
  let alpha = segmentAlpha(seg, src);
  let b = keepMain(alpha, W, H);
  if (!b){   // 第二遍没认出来就用第一遍的结果
    alpha = new Uint8ClampedArray(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
      alpha[y * W + x] = a0[Math.min(H0 - 1, Math.floor(ry0 + y / s1 * s0)) * W0 + Math.min(W0 - 1, Math.floor(rx0 + x / s1 * s0))];
    b = keepMain(alpha, W, H);
    if (!b) return null;
  }
  const { minX, minY, maxX, maxY } = b;
  const bw = maxX - minX + 1, bh = maxY - minY + 1;

  // 抠出来的人
  const person = mk(W, H), pg = person.getContext('2d');
  pg.drawImage(src, 0, 0);
  const id = pg.getImageData(0, 0, W, H);
  for (let i = 0; i < alpha.length; i++) id.data[i * 4 + 3] = alpha[i];
  pg.putImageData(id, 0, 0);

  // 取景：把人放到最大——宽或高先撑满框，多出来的部分裁掉（站着的人会裁到胸口）；头顶留一点空
  const cw = Math.min(bw * 1.08, bh * 1.04 * ratio);
  const ch = cw / ratio;
  let cropX = (minX + maxX) / 2 - cw / 2, cropY = minY - ch * .05;
  const gap = (cropY + ch) - (maxY + ch * .04);
  if (gap > 0) cropY -= gap;               // 人比框矮：让人站在底边上
  const cut = {
    l: minX < cropX + 1, r: maxX > cropX + cw - 1,
    t: minY < cropY + 1, b: maxY > cropY + ch - 1
  };

  // 输出：白边 = 把人的剪影往四周挪一圈画成白色
  let longSide = 760, dataURL;
  for (let attempt = 0; attempt < 4; attempt++){
    const ow = Math.round(ch > cw ? longSide * cw / ch : longSide);
    const oh = Math.round(ow / ratio);
    const k = ow / cw;
    const out = mk(ow, oh), og = out.getContext('2d');
    const r = Math.max(3, ow * .028), inset = r * 1.6;

    // 被裁断的边往里收一点，让白边也包住
    const fig = mk(ow, oh), fg = fig.getContext('2d');
    const x0 = cut.l ? inset : 0, y0 = cut.t ? inset : 0;
    fg.beginPath(); fg.rect(x0, y0, ow - (cut.r ? inset : 0) - x0, oh - (cut.b ? inset : 0) - y0); fg.clip();
    fg.drawImage(person, -cropX * k, -cropY * k, W * k, H * k);

    const sil = mk(ow, oh), sg = sil.getContext('2d');
    sg.drawImage(fig, 0, 0);
    sg.globalCompositeOperation = 'source-in'; sg.fillStyle = '#fff'; sg.fillRect(0, 0, ow, oh);

    og.save();
    og.shadowColor = 'rgba(20,35,70,.28)'; og.shadowBlur = r * .9; og.shadowOffsetY = r * .25;
    og.drawImage(sil, 0, 0);
    og.restore();
    for (let a = 0; a < 28; a++){
      const t = a / 28 * Math.PI * 2;
      og.drawImage(sil, Math.cos(t) * r, Math.sin(t) * r);
    }
    for (let a = 0; a < 14; a++){
      const t = a / 14 * Math.PI * 2;
      og.drawImage(sil, Math.cos(t) * r * .5, Math.sin(t) * r * .5);
    }
    og.drawImage(fig, 0, 0);

    dataURL = out.toDataURL('image/webp', .86);
    if (!dataURL.startsWith('data:image/webp')) dataURL = out.toDataURL('image/png');
    if (dataURL.length < 700000) break;
    longSide = Math.round(longSide * .82);
  }
  return { dataURL };
}

/* ---------- 只抠头（包装纸用）：先找人、再找脸，按脸的位置只留头和一点脖子，描白边 ---------- */
let facePromise = null;
function getFaceDetector(){
  if (!facePromise){
    facePromise = (async () => {
      const { FaceDetector } = await import('/vendor/mediapipe/vision_bundle.mjs');
      const files = await FilesetResolver.forVisionTasks('/vendor/mediapipe/wasm');
      return FaceDetector.createFromOptions(files, {
        baseOptions: { modelAssetPath: '/vendor/mediapipe/blaze_face_short_range.tflite', delegate: 'CPU' },
        runningMode: 'IMAGE', minDetectionConfidence: .5
      });
    })().catch(e => { facePromise = null; throw e; });
  }
  return facePromise;
}
export function warmUpHead(){ getSegmenter().catch(() => {}); getFaceDetector().catch(() => {}); }

// 在一张画布上找最大的脸，返回 {x,y,w,h}（画布像素）
function biggestFace(fd, canvas){
  const r = fd.detect(canvas);
  let best = null;
  for (const d of r.detections || []){
    const b = d.boundingBox;
    if (b && (!best || b.width * b.height > best.w * best.h)) best = { x: b.originX, y: b.originY, w: b.width, h: b.height,
      // 关键点：右眼、左眼、鼻尖、嘴、右耳、左耳（换成画布像素）
      kp: (d.keypoints || []).map(p => ({ x: p.x * canvas.width, y: p.y * canvas.height })) };
  }
  return best;
}

/**
 * 返回一张透明底的头像贴纸 canvas（已描白边、带淡投影）；认不出人脸时返回 null。
 */
// opt.neck=false：只到下巴，不留脖子和肩膀；opt.border=false：不描白边、不加投影
export async function cutoutHead(img, opt = {}){
  const withNeck = opt.neck !== false, withBorder = opt.border !== false;
  const [seg, fd] = await Promise.all([getSegmenter(), getFaceDetector()]);
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;

  // 1. 整张照片缩小，找人在哪
  const s0 = Math.min(1, 1024 / Math.max(iw, ih));
  const W0 = Math.round(iw * s0), H0 = Math.round(ih * s0);
  const small = mk(W0, H0); small.getContext('2d').drawImage(img, 0, 0, W0, H0);
  const a0 = segmentAlpha(seg, small);
  const b0 = keepMain(a0, W0, H0);
  if (!b0 || b0.count < W0 * H0 * .004) return null;

  // 2. 找脸：先在人的上半身放大了找（远景里脸太小），找不到再看整张
  let face = null;
  {
    const bw = b0.maxX - b0.minX + 1, side = Math.min(Math.max(bw, (b0.maxY - b0.minY + 1) * .6) * 1.15, Math.max(W0, H0));
    const cx = (b0.minX + b0.maxX) / 2, x0 = Math.max(0, cx - side / 2), y0 = Math.max(0, b0.minY - side * .08);
    const w = Math.min(W0 - x0, side), h = Math.min(H0 - y0, side);
    const k = Math.min(3, 640 / Math.max(w, h));
    const up = mk(Math.round(w * k), Math.round(h * k));
    up.getContext('2d').drawImage(small, x0, y0, w, h, 0, 0, up.width, up.height);
    const f = biggestFace(fd, up);
    if (f) face = { x: x0 + f.x / k, y: y0 + f.y / k, w: f.w / k, h: f.h / k, kp: f.kp.map(p => ({ x: x0 + p.x / k, y: y0 + p.y / k })) };
  }
  if (!face){ const f = biggestFace(fd, small); if (f) face = f; }
  if (!face) return null;

  // 3. 头部范围（原图坐标）：左右放宽到含头发和耳朵，上面含头发，下面到下巴再多一点脖子
  const F = { x: face.x / s0, y: face.y / s0, w: face.w / s0, h: face.h / s0 };
  const hx0 = F.x - F.w * .55, hx1 = F.x + F.w * 1.55;
  const hy0 = F.y - F.h * 1.0, hy1 = F.y + F.h * (withNeck ? 1.3 : 1.05);
  // 识别区域再往外留一圈，让模型看到肩膀，边缘更准
  const rx0 = Math.max(0, hx0 - F.w * .5), ry0 = Math.max(0, hy0 - F.h * .3);
  const rx1 = Math.min(iw, hx1 + F.w * .5), ry1 = Math.min(ih, hy1 + F.h * .8);
  const s1 = Math.min(3, 900 / Math.max(rx1 - rx0, ry1 - ry0));
  const W = Math.round((rx1 - rx0) * s1), H = Math.round((ry1 - ry0) * s1);
  const src = mk(W, H); src.getContext('2d').drawImage(img, rx0, ry0, rx1 - rx0, ry1 - ry0, 0, 0, W, H);
  const alpha = segmentAlpha(seg, src);
  if (!keepMain(alpha, W, H)) return null;

  // 只留头部范围；底边用一段柔和的过渡，避免切口发硬
  const cx0 = (hx0 - rx0) * s1, cx1 = (hx1 - rx0) * s1, cy1 = (hy1 - ry0) * s1, fadeH = F.h * s1 * .06;
  const fcx = (F.x + F.w / 2 - rx0) * s1, chinY = (F.y + F.h * (withNeck ? 1.02 : 0.78) - ry0) * s1;
  // 只抠头：用五官位置画一个「头形」——耳朵以下按下颌收到下巴（去掉脖子和衣领），
  // 耳朵以上是一个比头大一圈的椭圆（留住头发，去掉背景里粘上来的杂块）
  let shape = null;
  if (!withNeck && face.kp && face.kp.length >= 6){
    const P = p => ({ x: (p.x / s0 - rx0) * s1, y: (p.y / s0 - ry0) * s1 });
    const [rEye, lEye, , mouth, rEar, lEar] = face.kp.map(P);
    const E = { x: (rEye.x + lEye.x) / 2, y: (rEye.y + lEye.y) / 2 };
    const C = { x: (rEar.x + lEar.x) / 2, y: (rEar.y + lEar.y) / 2 };
    const earD = Math.hypot(lEar.x - rEar.x, lEar.y - rEar.y);
    const ang = Math.atan2(lEye.y - rEye.y, lEye.x - rEye.x);          // 歪头的角度
    const cos = Math.cos(ang), sin = Math.sin(ang);
    const chin = Math.hypot(mouth.x - E.x, mouth.y - E.y) * 1.66 - ((C.x - E.x) * -sin + (C.y - E.y) * cos);
    // 左右各量一下头发实际有多宽（从脸中线往外数，连着的「人」有多远），取很多行的中位数——
    // 长发、蓬松的头就放宽、头顶压低，整体更圆；短发量出来窄，保持原样（耳朵旁边偶尔粘上的背景只占几行，中位数不受影响）
    const sideHalf = (sgn) => {
      const runs = [];
      for (let v = -earD * .6; v <= earD * .3; v += Math.max(1, earD * .03)){
        let u = 0;
        for (; u < earD * 1.1; u++){
          const x = Math.round(C.x + sgn * u * cos - v * sin), y = Math.round(C.y + sgn * u * sin + v * cos);
          if (x < 0 || y < 0 || x >= W || y >= H || alpha[y * W + x] < 128) break;
        }
        runs.push(u / earD);
      }
      runs.sort((a, b) => a - b);
      const med = runs[runs.length >> 1] || .64;
      return earD * Math.max(.64, Math.min(.84, med * .97));
    };
    const hl = sideHalf(-1), hr = sideHalf(1), wide = ((hl + hr) / 2 / earD - .64) / .2;   // 0～1：放宽了多少
    shape = { E, earD, ang, C, cos, sin, hl, hr, down: chin, up: earD * (1.1 - .26 * wide), soft: earD * .018 };
  }
  const shapeAlpha = (x, y) => {
    const dx = x - shape.C.x, dy = y - shape.C.y;
    const u = dx * shape.cos + dy * shape.sin, v = -dx * shape.sin + dy * shape.cos;   // v>0 是往下巴方向
    const half = Math.min(u < 0 ? shape.hl : shape.hr, v > 0 ? shape.earD * .72 : 1e9);   // 耳朵以下别放太宽，免得带进衣领
    const q = Math.pow(u / half, 2) + Math.pow(v / (v > 0 ? shape.down : shape.up), 2);
    const d = (1 - Math.sqrt(q)) * Math.min(half, shape.down) / shape.soft;
    return Math.max(0, Math.min(1, d));
  };
  let minX = W, minY = H, maxX = -1, maxY = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){
    const i = y * W + x;
    if (shape){
      alpha[i] = Math.round(alpha[i] * shapeAlpha(x, y));
      if (alpha[i] > 128){ if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
      continue;
    }
    if (x < cx0 || x > cx1 || y > cy1){ alpha[i] = 0; continue; }
    // 下巴以下逐渐收窄，只留脖子（长头发也跟着收成圆弧，不会切成一刀直线）
    if (y > chinY){
      const t = Math.min(1, (y - chinY) / (cy1 - chinY)), half = F.w * s1 * (withNeck ? 0.95 - 0.5 * Math.sqrt(t) : 0.75 - 0.4 * t);
      if (Math.abs(x - fcx) > half){ alpha[i] = 0; continue; }
    }
    if (y > cy1 - fadeH) alpha[i] = Math.min(alpha[i], Math.round(255 * (cy1 - y) / fadeH));
    if (alpha[i] > 128){ if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  }
  if (shape){   // 裁完再清一次零碎的小块
    const bb = keepMain(alpha, W, H);
    if (bb) ({ minX, minY, maxX, maxY } = bb);
  }
  if (maxX < 0 || (maxX - minX) < F.w * s1 * .6) return null;   // 抠出来的太少，不可信

  const person = mk(W, H), pg = person.getContext('2d');
  pg.drawImage(src, 0, 0);
  const id = pg.getImageData(0, 0, W, H);
  for (let i = 0; i < alpha.length; i++) id.data[i * 4 + 3] = alpha[i];
  pg.putImageData(id, 0, 0);

  // 4. 描白边：剪影往四周挪一圈画成白色，再叠一层淡投影
  const bw = maxX - minX + 1, bh = maxY - minY + 1;
  const outLong = 640, k = outLong / Math.max(bw, bh);
  // 戴帽子用的锚点：从两眼中间沿「往上」方向走到头发顶上
  let anchor = null;
  if (shape){
    const ux = shape.sin, uy = -shape.cos;
    let tx = shape.E.x, ty = shape.E.y, miss = 0;
    for (let s = 0; s < H * 2; s++){
      const px = Math.round(shape.E.x + ux * s), py = Math.round(shape.E.y + uy * s);
      if (px < 0 || py < 0 || px >= W || py >= H) break;
      if (alpha[py * W + px] > 100){ tx = px; ty = py; miss = 0; } else if (++miss > 6) break;
    }
    anchor = { x: tx, y: ty, w: shape.earD * 1.08, a: shape.ang };
  }
  const place = (off) => anchor && { x: (anchor.x - minX) * k + off, y: (anchor.y - minY) * k + off, w: anchor.w * k, a: anchor.a };
  if (!withBorder){
    const plain = mk(Math.round(bw * k), Math.round(bh * k));
    plain.getContext('2d').drawImage(person, minX, minY, bw, bh, 0, 0, plain.width, plain.height);
    plain.hat = place(0);
    return plain;
  }
  const r = Math.max(3, outLong * (opt.border === 'thin' ? .016 : .04)), pad = Math.ceil(r * 2.2 + 6);
  const ow = Math.round(bw * k) + pad * 2, oh = Math.round(bh * k) + pad * 2;
  const fig = mk(ow, oh);
  fig.getContext('2d').drawImage(person, minX, minY, bw, bh, pad, pad, bw * k, bh * k);
  const sil = mk(ow, oh), sg = sil.getContext('2d');
  sg.drawImage(fig, 0, 0);
  sg.globalCompositeOperation = 'source-in'; sg.fillStyle = '#fff'; sg.fillRect(0, 0, ow, oh);
  const white = mk(ow, oh), wg = white.getContext('2d');
  for (let a = 0; a < 32; a++){ const t = a / 32 * Math.PI * 2; wg.drawImage(sil, Math.cos(t) * r, Math.sin(t) * r); }
  for (let a = 0; a < 16; a++){ const t = a / 16 * Math.PI * 2; wg.drawImage(sil, Math.cos(t) * r * .5, Math.sin(t) * r * .5); }
  wg.drawImage(sil, 0, 0);
  const out = mk(ow, oh), og = out.getContext('2d');
  og.save();
  og.shadowColor = 'rgba(50,35,40,.28)'; og.shadowBlur = r * .9; og.shadowOffsetY = r * .25;
  og.drawImage(white, 0, 0);
  og.restore();
  og.drawImage(fig, 0, 0);
  out.hat = place(pad);
  return out;
}
