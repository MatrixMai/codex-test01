# AGENTS.md

本文档供后续在本仓库中工作的 AI Agent 与开发者使用。修改代码前，请先阅读本文件，并以当前源码为最终事实来源。

## 1. 项目概览

- 项目名称：**申城十六面**。
- 当前网页标题：**上海是个好地方**。
- 产品形态：介绍上海 16 个市辖区特色的中文单页城市漫游网站。
- 首选在线地址：<https://matrixmai.github.io/codex-test01/>
- 备用 Sites 地址：<https://shanghai-sixteen-districts.isabellading.chatgpt.site>
- GitHub：<https://github.com/MatrixMai/codex-test01>
- 默认分支：`main`。
- 许可证：MIT。

网站以海派编辑设计为视觉方向，核心内容包括：

1. 首页 Hero 与城市视觉海报；
2. 上海 16 区卡片；
3. 按“中心城区 / 西部新城 / 东部滨江 / 北部水岸”筛选；
4. 区级详情弹窗；
5. 每区推荐去处和两项特色菜；
6. “下一站”连续浏览；
7. 城市漫游建议、上海概览和页脚。

## 2. 技术栈与运行环境

- Node.js：`>= 22.13.0`；
- React：19；
- TypeScript：严格模式；
- Vinext：将 Next.js App Router 风格代码构建为 Cloudflare Worker；
- Vite：构建工具；
- Tailwind CSS 4：仅通过 `@import "tailwindcss"` 和 PostCSS 接入，页面主体仍使用手写 CSS；
- Cloudflare Workers / Sites：线上运行与发布；
- Drizzle ORM + D1：已安装并预留，但当前产品没有启用数据库；
- ESLint：包含 TypeScript、React、Hooks、无障碍和 Next Core Web Vitals 规则。

项目是 ESM 工程，`package.json` 中设置了 `"type": "module"`。

## 3. 常用命令

```bash
npm install       # 安装依赖；CI 或锁文件严格安装可用 npm ci
npm run dev       # 启动 Vinext 开发服务器
npm run build     # 生成 Cloudflare Worker 兼容的 dist 输出
npm run build:pages  # 生成 GitHub Pages 静态站点到 dist-pages
npm run start     # 启动生产构建
npm run lint      # ESLint 检查
npm test          # 先构建，再运行 Node 测试
npm run db:generate  # 根据 db/schema.ts 生成 Drizzle 迁移
```

提交或部署前至少运行 `npm run build`。如果修改了交互、组件结构或无障碍属性，再运行 `npm run lint`。

## 4. 目录与文件职责

### 页面与样式

- `app/page.tsx`
  - 当前唯一产品页面，也是客户端组件；
  - 包含 `District` 类型、16 区完整静态数据、筛选状态、弹窗状态和所有主体 JSX；
  - 当前没有请求 API，也没有持久化用户状态；
  - 修改区级文案、景点、美食、代表色或分类时，优先在这里完成。
- `app/globals.css`
  - 集中管理全站视觉样式；
  - 颜色变量为 `--ink`、`--paper`、`--red`、`--line`；
  - 使用 CSS 自定义属性 `--district` 将每个区的代表色传入卡片和弹窗；
  - 响应式断点为 `900px` 和 `560px`；
  - 已处理 `prefers-reduced-motion`。
- `app/layout.tsx`
  - 设置中文页面语言和 Metadata；
  - 修改浏览器标题、搜索摘要时更新此文件。
- `app/chatgpt-auth.ts`
  - 提供 ChatGPT 身份头解析、登录/退出路径和安全重定向辅助函数；
  - 当前页面未使用这些函数，网站保持匿名可访问。

### 构建与运行

- `vite.config.ts`
  - 同时加载 `vinext()`、本地 `sites()` 插件和 Cloudflare Vite 插件；
  - 在 Codex Seatbelt 沙箱中使用轮询监听文件；
  - 根据 `.openai/hosting.json` 模拟 D1 / R2 本地绑定。
- `worker/index.ts`
  - Cloudflare Worker 入口；
  - 转发普通请求给 Vinext App Router；
  - 单独处理 `/_vinext/image` 图片优化请求。
- `build/sites-vite-plugin.ts`
  - 构建结束后把 `.openai/hosting.json` 和 Drizzle 迁移复制到 `dist/.openai/`；
  - 不要随意删除，否则 Sites 发布包会缺失元数据。
- `next.config.ts`
  - 当前为空配置，保留 Next/Vinext 兼容入口。
- `postcss.config.mjs`
  - 启用 Tailwind CSS PostCSS 插件。
- `vite.pages.config.ts`、`pages/`
  - GitHub Pages 的独立静态构建入口；
  - 复用 `app/page.tsx` 和 `app/globals.css`，输出到 `dist-pages/`；
  - 仓库名变化时必须同步更新 Vite 的 `base`。
- `.github/workflows/deploy-pages.yml`
  - `main` 分支更新后自动构建并发布 GitHub Pages。

### 数据库预留

- `db/schema.ts`：当前为空；只有真正需要持久化数据时才添加表。
- `db/index.ts`：从 Cloudflare `env.DB` 创建 Drizzle 客户端；没有 D1 绑定时会明确报错。
- `drizzle.config.ts`：SQLite 方言，迁移输出至 `drizzle/`。
- `examples/d1/`：Notes 表和 API 路由示例，不属于当前线上产品。
- `drizzle/meta/_journal.json`：迁移日志，目前没有迁移记录。

当前 `.openai/hosting.json` 中 `d1` 与 `r2` 都是 `null`。不要为了普通文案或视觉功能启用数据库或对象存储。

### 测试与文档

- `tests/rendered-html.test.mjs`
  - 仍是 Vinext starter 的加载骨架测试；
  - 它引用已删除的 `app/_sites-preview`，并断言旧标题和 `react-loading-skeleton`；
  - 因此当前 `npm test` 预计会失败；
  - 后续修改测试时，应改为验证“申城十六面”的服务端 HTML、标题和关键内容，而不是恢复旧骨架。
- `README.md`：面向普通开发者的简要介绍和启动说明。
- `AGENTS.md`：面向 Agent 的完整项目上下文与约定。

### 静态资源

- `public/favicon.svg`、`file.svg`、`globe.svg`、`window.svg` 来自 starter；
- 当前页面没有直接使用后三个占位图；
- 新增图片时优先放入 `public/`，并检查 Cloudflare Worker 兼容性和移动端尺寸。

## 5. 页面数据模型

`District` 类型包含：

- `name`：中文区名；
- `en`：英文大写名；
- `type`：四种固定区域分类之一；
- `number`：两位序号；
- `tagline`：卡片和弹窗标题；
- `description`：区级介绍；
- `highlights`：三个推荐去处；
- `dishes`：两项特色菜，每项含 `name` 和 `note`；
- `mood`：区级气质标签；
- `color`：代表色；
- `dark`：代表色背景是否使用浅色文字。

维护数据时必须满足：

1. 保持 16 个区完整，不遗漏、不重复；
2. `type` 只能使用现有四个字面量；
3. `number` 保持 `01` 至 `16`；
4. 每区默认保持 3 个 `highlights` 和 2 个 `dishes`，避免弹窗布局失衡；
5. 修改 `color` 时同步检查 `dark`，确保文字对比度；
6. 新增字段时同时更新 `District` 类型、16 条数据和弹窗渲染。

## 6. 交互与无障碍约定

- 分类筛选使用 React `useState` 与 `useMemo`，不写入 URL 或浏览器存储；
- 点击区卡片打开详情弹窗；
- 弹窗具有 `role="dialog"`、`aria-modal="true"` 和标题关联；
- 背景关闭层是独立按钮 `.modal-dismiss`，关闭按钮也有明确 `aria-label`；
- 卡片按钮、筛选按钮和“下一站”必须继续支持键盘操作；
- 动画新增时需要遵守 `prefers-reduced-motion`；
- 不要用仅靠颜色表达的状态，代表色必须搭配文字标签；
- 修改移动端弹窗时，重点检查 `560px` 以下的纵向滚动和菜品单列布局。

## 7. 视觉约定

- 主色：纸张米白、墨绿黑、上海红；
- 中文标题使用系统宋体族：`"Songti SC", STSong, serif`；
- 正文在无外部字体依赖的前提下使用系统中文字体；
- 英文小标签使用等宽字体、全大写与较宽字距；
- 海报、卡片和轨道圆环主要由 CSS 构成，不依赖远程图片；
- 设计风格是“海派编辑设计 / 城市图鉴”，避免改成通用卡片后台或模板化旅游网站；
- 保留适量不对称、错位和大字号排版，但不能牺牲移动端可读性。

## 8. 部署约定

- 线上由 OpenAI Sites / Cloudflare Worker 托管；
- `.openai/hosting.json` 必须保留在仓库中，其中的 `project_id` 用于复用现有站点；
- 发布前需要成功构建，并确保 `dist/server/index.js` 和 `dist/.openai/hosting.json` 存在；
- `dist/`、`.wrangler/`、`.next/` 等生成目录均已被 Git 忽略，不要提交；
- 线上站点为公开访问模式；
- 发布新版本后如果页面看起来仍是旧内容，先确认部署版本和构建产物，再使用强制刷新或带版本查询参数的 URL 排查浏览器缓存；
- GitHub 推送与 Sites 发布是两条独立流程：只推送 GitHub 不会自动更新 Sites，反之亦然。
- GitHub Pages 是当前首选公开地址；推送 `main` 后由 Actions 自动部署，不包含 `gpt` 域名。

## 9. Git 与安全约定

- 当前 GitHub 远程名为 `origin`，默认推送 `main`；
- 保留用户已有提交，不使用 `git reset --hard` 或强制推送覆盖历史；
- 提交前检查 `git status`，不要提交依赖、构建产物、缓存和本地环境文件；
- `.env*`、日志、证书和编辑器目录已在 `.gitignore` 中排除；
- 不在源码、文档、远程 URL 或 Git 配置中保存访问令牌；
- `.openai/hosting.json` 只保存项目标识及逻辑 D1/R2 绑定，不保存运行时密钥。

## 10. 已知技术债

1. `tests/rendered-html.test.mjs` 仍测试已删除的 starter 骨架，需要重写；
2. `package.json` 的包名仍为 `site-creator-vinext-starter`，尚未改成产品名；
3. `README.md` 尚未提到新增的每区特色菜功能；
4. `public/` 中有未使用的 starter SVG 占位资源；
5. 16 区数据与页面组件集中在同一文件，未来内容继续增长时可拆为独立数据模块；
6. 弹窗当前没有 Escape 键关闭、焦点锁定和打开后的焦点管理，可作为无障碍优化项；
7. 数据库、R2 和 ChatGPT 登录代码均为预留能力，当前产品并不依赖它们。

## 11. 修改任务的建议流程

1. 先确认任务属于文案、区级数据、视觉、交互、基础设施还是部署；
2. 文案与区级内容优先改 `app/page.tsx`；
3. 全站样式优先改 `app/globals.css`，避免为小改动引入新依赖；
4. Metadata 改 `app/layout.tsx`；
5. 修改后检查桌面端与 `900px`、`560px` 两个响应式断点；
6. 运行 `npm run build`，按风险补充 `npm run lint`；
7. 若改动影响测试，重写为产品级断言，不要恢复 starter 代码；
8. 提交并推送 GitHub；需要更新线上时，再执行 Sites 版本保存与部署。
