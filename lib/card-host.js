// 每张贺卡共用：读出链接里的贺卡内容，或者接收工作台的实时预览
// 用法：CardHost.start(data => { ...把 data 里的字段放到贺卡上... })
// 手机上「按住再拖」会被系统当成把图片拖起来，松手时浏览器去打开这张图（页面自己生成的图没有网址）→「无法打开此网页」。
// 一律不让页面里的东西被拖起来，也不让拖进来的东西被打开。
['dragstart','dragover','drop'].forEach(t => addEventListener(t, e => e.preventDefault(), true));
window.CardHost = (() => {
  function notice(text){
    const n = document.createElement('div');
    n.textContent = text; n.className = 'cu-notice';
    document.body.append(n);
  }

  function start(apply){
    const preview = new URLSearchParams(location.search).has('preview');
    if (preview){
      document.documentElement.classList.add('cu-preview');
      addEventListener('message', e => {
        if (e.origin !== location.origin || !e.data || e.data.type !== 'card-preview') return;
        apply(e.data);
      });
      parent.postMessage({ type: 'card-ready' }, location.origin);
      return;
    }
    const h = location.hash.slice(1);
    if (!h) return;
    CardCrypto.load(h).then(apply).catch(e => {
      notice(e.code === 'expired' ? '这张贺卡已经过期啦（贺卡只保存 7 天）'
           : e.code === 'network' ? '网络不太好，刷新一下试试'
           : '链接好像不完整，请让对方重新复制一次');
    });
  }

  return { start, notice };
})();
