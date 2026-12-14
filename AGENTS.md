# AGENTS.md — 给任何 AI / 开发者的项目说明

这是一个部署在 **Cloudflare Pages** 上的「生日贺卡 + 包装纸」小应用。纯静态前端 + Pages Functions（后端）+ Cloudflare KV（存储）。无构建步骤、无第三方依赖。

## 目录结构（改哪看这里）
- `index.html` — 首页（BIRTHDAY KIT 版式）
- `card/index.html` — 贺卡工作台（选模板→填内容→生成加密链接）
- `popup/index.html` `wish/index.html` `puppy/index.html` `hollow/index.html` `star/index.html` — 5 张会动的贺卡模板
- `wrap/index.html` — 包装纸页（花纹/照片/帽子/A4-A3/下载 PDF）
- `lib/ui.css` — 全站样式与设计变量（配色、组件）。accent 是 `#1765f5`
- `lib/card-crypto.js` — 浏览器端 AES-GCM 加密上传/下载（改链接格式会破坏已发链接）
- `lib/card-engine.js` — 贺卡「预览模式(postMessage)/查看模式(?v=)」运行时桥接
- `lib/card-stage.css` — 模板页全屏舞台样式
- `lib/wrap-pattern.js` — 花纹引擎：`STYLES`（11 款）、`toCanvas`、`PAPERS`、`pdf()`（内置无依赖 JPEG-PDF）
- `lib/wrap-hats.js` — `WrapHats.HATS`（5 顶矢量生日帽）+ `thumb()`
- `functions/api/save.js` `functions/api/get.js` — Pages Functions，KV 存/取，KV 原生 7 天过期
- `wrangler.toml` — KV 绑定（binding 名 `CARD_KV`）

## 关键契约（别改坏）
- 后端接口：`POST /api/save {tpl,blob} -> {id}`；`GET /api/get?id -> {tpl,blob} | 404 {code:'expired'}`。
- 分享链接格式：`https://<域名>/<模板>?v=<id>#<AES密钥base64url>`。密钥只在 URL 片段，服务器只见密文。
- 工作台通过 `iframe src="/<模板>/?preview"` + `postMessage({type:'card-preview',...})` 实时预览；模板回 `{type:'card-ready'|'card-state'}`。
- KV 绑定变量名必须是 `CARD_KV`。

## 本地预览（需 Node 18+）
```
npx wrangler pages dev . --kv CARD_KV
```
打开它提示的本地地址即可（会起一个本地 KV 模拟）。

## 部署上线（Cloudflare Pages）
先认证（二选一）：
```
npx wrangler login
```
或用 API Token（PowerShell 示例）：
```
$env:CLOUDFLARE_API_TOKEN="<token>"
$env:CLOUDFLARE_ACCOUNT_ID="<account id>"
```
再部署（项目名固定 `hbd-card-lab`，URL 不变）：
```
npx wrangler pages deploy . --project-name hbd-card-lab
```
线上地址：https://hbd-card-lab.pages.dev/

## 给 AI 的提示
- 技术栈：原生 HTML/CSS/JS + Cloudflare Pages Functions（ES module，`export async function onRequest*`）+ KV。
- 改样式优先动 `lib/ui.css`；改某张卡动对应 `*/index.html`；加花纹动 `lib/wrap-pattern.js` 的 `STYLES`；加帽子动 `lib/wrap-hats.js` 的 `HATS`。
- 改完用上面的 deploy 命令重发即可，无需构建。
