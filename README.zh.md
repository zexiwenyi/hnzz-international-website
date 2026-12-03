# hnzz-international-website · 中文使用说明

> 湖南中证国际贸易有限公司官网项目：基于 Next.js 16 + shadcn/ui 的全栈应用，由扣子编程 CLI 创建；原 README 标题为 `# projects`。
>
> 来源仓库：https://github.com/zexiwenyi/hnzz-international-website ｜ 可见性：公开 ｜ 主分支：main
> 最后同步：2026-07-29 ｜ 文件数：128

## 一、这是什么

仓库描述为“湖南中证国际贸易有限公司官网”，但原 README 并未展开任何业务页面或公司信息，而是一份由扣子编程 CLI（`coze`）生成的通用开发规范：技术栈是 Next.js 16 App Router + TypeScript + Tailwind CSS v4，UI 复用预装的 shadcn/ui 组件库。README 覆盖启动/构建命令、路由与组件开发、依赖管理、样式与表单、数据获取等约定。文件树中另有 `DESIGN.md`、`PROJECT_ROADMAP.md`、`AGENTS.md` 等文档，可补充设计背景。
本仓库的 README 与 `hunan-zhongzheng-site`（编号 03）逐字相同，两者可能是同一内容的镜像仓库；官网业务细节需查看具体页面源码，不能只凭 README 臆断。

## 二、核心机制

- **Next.js App Router**：在 `src/app/` 下建目录即可新增路由，支持 `layout.tsx`、`[id]` 动态路由、`(marketing)` 路由组与 `api/.../route.ts` API 路由。
- **shadcn/ui 优先**：`src/components/ui/` 已预装 button、input、card、dialog、table、sidebar 等基础组件，开发时优先组合复用，而不是从零实现基础控件。
- **pnpm 唯一**：项目配置 `preinstall` 脚本，使用 npm 或 yarn 会报错；新增依赖一律 `pnpm add` / `pnpm add -D`。
- **Tailwind CSS v4 + 主题变量**：样式写在 `globals.css`，包含明暗两套主题变量；用 `@/lib/utils` 的 `cn()` 合并类名。
- **表单方案**：推荐 `react-hook-form` + `zod` 做类型安全的表单校验。
- **数据获取**：服务端组件推荐直接 `async fetch` 并指定 `cache` 策略；客户端组件以 `'use client'` 标注，用 `useEffect` 拉取。README 还建议用 Zustand / React Context 管理全局状态，Prisma / Drizzle 接入数据库。
- **自定义服务端**：`server/index.ts` 是独立的服务入口，带自己的 `tsconfig.json` 与编译输出目录 `dist/`。

## 三、目录结构

```
hnzz-international-website/
├── README.md / AGENTS.md / DESIGN.md / PROJECT_ROADMAP.md / GITHUB_SETUP.md
├── package.json / pnpm-lock.yaml / components.json / tsconfig.json
├── next.config.ts / postcss.config.mjs / eslint.config.mjs / .babelrc / .npmrc / .coze
├── src/
│   ├── app/          # App Router：layout.tsx、page.tsx、globals.css 与 [route]/、api/
│   ├── components/   # React 组件；ui/ 为 shadcn 基础组件（优先使用）
│   ├── lib/          # 工具函数，如 utils.ts 的 cn()
│   └── hooks/        # 自定义 React Hooks（可选）
├── server/
│   ├── index.ts      # 自定义服务器入口
│   ├── tsconfig.json
│   └── dist/         # 编译输出（自动生成）
├── public/           # 静态资源
├── assets/           # 项目素材
└── scripts/          # 辅助脚本
```

## 四、快速开始

```bash
# 安装依赖：必须使用 pnpm
pnpm install

# 启动开发服务器（热更新）
coze dev
# 浏览器打开 http://localhost:5000

# 构建生产版本
coze build

# 启动生产服务器
coze start
```

新增页面示例：在 `src/app/about/page.tsx` 写组件即可生成 `/about` 路由；API 路由写在 `src/app/api/users/route.ts`，导出 `GET` / `POST` 函数。页面导入统一用 `@/` 路径别名，例如 `import { Button } from '@/components/ui/button';`。

依赖操作：

```bash
pnpm add package-name       # 新增生产依赖
pnpm add -D package-name    # 新增开发依赖
```

## 五、注意事项

- **必须使用 pnpm**，npm / yarn 会被 `preinstall` 脚本拦截并报错。
- 开发命令依赖扣子编程 CLI（`coze`），不是标准的 `next dev`；环境未安装 coze 时无法按上文启动。
- 原 README 只讲工程规范，**没有说明官网的具体页面与业务内容**；仓库描述虽指向公司官网，但不能据此推断页面细节。
- 本仓库 README 与编号 03 的 `hunan-zhongzheng-site` 完全相同，二者可能是同一内容的镜像仓库；03 为私有，本仓库为公开。
- 遵循 App Router 规范，注意区分服务端组件与客户端组件（`'use client'`）。
- 主题变量集中在 `src/app/globals.css`，修改颜色时请保持明暗两套变量一致。

## 六、相关链接

- 原仓库：https://github.com/zexiwenyi/hnzz-international-website
- Next.js 文档：https://nextjs.org/docs
- shadcn/ui 文档：https://ui.shadcn.com
- Tailwind CSS 文档：https://tailwindcss.com/docs
