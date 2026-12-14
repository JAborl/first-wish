/* 贺卡运行时：统一「预览模式(工作台 iframe 里 postMessage)」与「查看模式(?v= 打开分享链接)」两种入口，
 * 并把模板注册函数与画布工具(CardKit)提供给各模板。 */
(function (global) {
  /* ---------------- CardKit：画布小工具 ---------------- */
  const CardKit = {
    fit(canvas, cssW, cssH) {
      const dpr = Math.min(global.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = cssW + 'px';
      canvas.style.height = cssH + 'px';
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return ctx;
    },
    loadImage(src) {
      return new Promise((res, rej) => {
        if (!src) return res(null);
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = () => res(null);
        i.src = src;
      });
    },
    star(ctx, cx, cy, spikes, outer, inner, rot) {
      rot = rot || -Math.PI / 2;
      let x = cx, y = cy, step = Math.PI / spikes;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rot) * outer, cy + Math.sin(rot) * outer);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outer; y = cy + Math.sin(rot) * outer; ctx.lineTo(x, y); rot += step;
        x = cx + Math.cos(rot) * inner; y = cy + Math.sin(rot) * inner; ctx.lineTo(x, y); rot += step;
      }
      ctx.closePath();
    },
    rr(ctx, x, y, w, h, r) {
      r = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    },
    ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; },
    // 逐字出现
    typeFull(text, done) {
      let i = 0; const out = ''; const arr = Array.from(text || '');
      const timer = setInterval(() => {
        i++; if (done) done(arr.slice(0, i).join(''));
        if (i >= arr.length) clearInterval(timer);
      }, 90);
      return () => { clearInterval(timer); if (done) done(arr.join('')); };
    }
  };

  /* ---------------- Boot ---------------- */
  function boot(register, opts) {
    opts = opts || {};
    const flip = !!opts.flip;
    const q = new URLSearchParams(location.search);
    const isPreview = q.has('preview');
    const viewId = q.get('v');

    const root = document.getElementById('stage') || document.body;
    const overlay = document.createElement('div');
    overlay.className = 'boot';
    root.appendChild(overlay);

    function showErr(code) {
      const map = {
        expired: '这张贺卡已经过期啦（保存 7 天）。',
        not_found: '没找到这张贺卡，链接可能不完整。',
        network: '网络不太好，刷新试试。',
        bad_link: '这条链接好像不完整。'
      };
      overlay.classList.add('on', 'err');
      overlay.textContent = map[code] || '贺卡打不开。';
    }

    const helpers = {
      CardKit,
      isPreview,
      flip,
      // 模板内部开合状态变化时回报给工作台（预览模式下同步按钮文字）
      emitOpen(v) {
        if (isPreview && global.parent && global.parent !== global) {
          try { global.parent.postMessage({ type: 'card-state', open: !!v }, location.origin); } catch (e) {}
        }
      },
      ready() {
        if (isPreview && global.parent && global.parent !== global) {
          try { global.parent.postMessage({ type: 'card-ready' }, location.origin); } catch (e) {}
        }
      },
      hideOverlay() { overlay.classList.remove('on'); }
    };

    const ctrl = register(root, helpers);

    if (isPreview) {
      global.addEventListener('message', (e) => {
        if (!e.data || e.data.type !== 'card-preview') return;
        ctrl.setData(e.data);
        if (flip && ctrl.setOpen && Object.prototype.hasOwnProperty.call(e.data, 'open')) ctrl.setOpen(!!e.data.open);
      });
      // 给工作台一个默认内容，随后它再用 postMessage 覆盖
      ctrl.setData({});
      helpers.ready();
    } else if (viewId) {
      CardCrypto.download(location.href).then((data) => {
        ctrl.setData(data);
        document.title = 'TA 给你做了一张生日贺卡 ♡';
        helpers.hideOverlay();
        if (global.parent && global.parent !== global) return;
      }).catch((err) => showErr(err && err.code));
    } else {
      // 直接访问模板页（开发用）：给一份示例内容，让它也能玩
      ctrl.setData(opts.demo || {});
      helpers.hideOverlay();
    }

    global.CardKit = CardKit;
  }

  global.CardBoot = boot;
})(window);
