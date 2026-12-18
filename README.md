# Envis 官方网站

Envis 官方网站：跨平台开发环境管理器 Envis 的官网。

## 功能特点

- 🎨 现代化的设计界面
- 📱 完全响应式设计
- 🔍 SEO 优化
- ⚡ 基于 Next.js 16+ 构建
- 🎯 结构化数据支持
- 🚀 高性能

## 多语言

站点支持 11 种语言，与 reader 客户端的语言清单保持一致：

`简体中文 zh` · `繁體中文 zh-Hant` · `English en` · `日本語 ja` · `한국어 ko` · `Русский ru` · `Français fr` · `Português pt` · `ไทย th` · `བོད་ཡིག bo` · `ئۇيغۇرچە ug`

- 路由：`/{locale}/`，例如 `/ja/docs/`。
- 界面词条：`app/locales/*.ts`。
- 文章元数据：`app/locales/posts/*.ts`。
- Node.js 文章正文：`app/locales/nodejs/*.ts`。
- 服务介绍页：`app/lib/services.ts` 合并英文与各语种的 `service-content-*`；路由在 `app/[locale]/services/`，`/services/` 重定向到 `/en/services/`。
- 文档正文：`docs/<section>/<locale>.md`。

`bo` / `ug` 目前沿用 reader 仓库的策略：语言入口已开放，但内容暂回落到英文，等待母语译者补齐。

站点默认语言是英文，根路径 `/` 与 `x-default` 都指向 `/en/`。`/about/`、`/versions/`、`/guides/` 仍是英文资源区；服务介绍页已本地化，统一在 `/{locale}/services/`，旧的 `/services/` 会重定向到 `/en/services/`。9 个可索引语种有正文翻译，`bo` / `ug` 按站点策略回落英文并 noindex。

## 埋点

官网通过 `app/lib/daji-stat.ts` 向 daji 的 `POST /api/statistic` 上报匿名 PV 和下载点击（`app = 3`、`os = 0`）。PV 由挂在 `[locale]` 与 `(resources)` 根布局里的 `DajiAnalytics` 触发；下载按钮使用 `TrackedLink`。开发模式不上报，`NEXT_PUBLIC_DAJI_STAT_URL` 可覆盖上报地址。字段和事件码见 daji 仓库的 `docs/STATISTIC.md`。

## 技术栈

- **框架**: Next.js 16 with App Router
- **样式**: Tailwind CSS v4
- **语言**: TypeScript
- **字体**: Geist Sans & Geist Mono

## 开始使用

### 环境要求

- Node.js 18+ 
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看结果。

### 构建生产版本

```bash
npm run build
npm start
```

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
