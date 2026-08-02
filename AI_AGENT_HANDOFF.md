# 湖南中证国际贸易有限公司官网 - AI Agent 交接提示词

## 项目概述

这是一个企业官方网站项目，采用 Next.js 16 + TypeScript + shadcn/ui 技术栈，集成了飞书多维表格作为数据库，并实现了 MCP（Model Context Protocol）协议用于 AI 数据查询。

---

## 一、项目当前进度

### ✅ 已完成阶段

#### v1.0.0 - 静态网站（已完成）
- 基础页面结构（导航、Hero、关于我们、核心业务、联系我们）
- 响应式设计
- 企业内容填充
- 9张AI生成图片保存到 public 目录

#### v1.1.0 - 飞书多维表格集成（已完成）
- 飞书SDK集成 (@larksuiteoapi/node-sdk)
- 4个API路由：
  - `/api/services` - 获取产品与服务列表
  - `/api/news` - 获取新闻动态
  - `/api/company` - 获取公司信息
  - `/api/contact` - 提交联系表单（POST）
- SWR数据获取hooks (`src/hooks/useBitable.ts`)
- 配置文档：`FEISHU_SETUP.md`、`FEISHU_INTEGRATION.md`

#### v1.2.0 - MCP协议集成（已完成）
- MCP Server实现 (`src/mcp/server.ts`)
- 4个MCP工具定义：
  - `query_services` - 查询产品与服务
  - `query_news` - 查询新闻动态
  - `query_company` - 查询公司信息
  - `get_statistics` - 获取业务统计
- MCP API路由 (`/api/mcp`)
- MCP客户端hooks (`src/hooks/useMcp.ts`)
- 文档：`MCP_INTEGRATION.md`

###  待开发阶段

#### v2.0.0 - 高级功能（待规划）
- 用户认证系统
- 数据可视化仪表盘
- 实时数据更新
- 多语言支持
- SEO优化

---

## 二、GitHub仓库信息

### 仓库地址
```
https://github.com/zexiwenyi/hnzz-international-website
```

### 分支结构
- **main** - 生产代码（v1.0.0 静态网站）
- **develop** - 开发分支（v1.2.0 MCP集成，最新代码）

### Release版本
- v1.0.0: https://github.com/zexiwenyi/hnzz-international-website/releases/tag/v1.0.0
- v1.1.0: https://github.com/zexiwenyi/hnzz-international-website/releases/tag/v1.1.0
- v1.2.0: https://github.com/zexiwenyi/hnzz-international-website/releases/tag/v1.2.0

---

## 三、下载代码到本地

### 方法1：克隆整个仓库
```bash
git clone https://github.com/zexiwenyi/hnzz-international-website.git
cd hnzz-international-website
git checkout develop  # 切换到最新开发分支
```

### 方法2：下载特定Release
```bash
# 下载v1.2.0版本（最新）
curl -L https://github.com/zexiwenyi/hnzz-international-website/archive/refs/tags/v1.2.0.tar.gz -o project.tar.gz
tar -xzf project.tar.gz
cd hnzz-international-website-1.2.0
```

---

## 四、项目文件结构

```
hnzz-international-website/
├── public/                 # 静态资源（图片等）
│   ├── IMG_8628.PNG       # 企业名片截图
│   ├── IMG_8629.PNG       # 宏观经济数据服务
│   ├── IMG_8630.PNG       # AI智能投研服务
│   ├── IMG_8631.PNG       # 平台化战略
│   ├── IMG_8632.PNG       # 跨境贸易数据服务
│   └── IMG_8633.PNG       # 企业介绍
── src/
│   ├── app/               # Next.js App Router
│   │   ├── api/           # API路由
│   │   │   ├── services/  # 服务列表API
│   │   │   ├── news/      # 新闻API
│   │   │   ├── company/   # 公司信息API
│   │   │   ├── contact/   # 联系表单API
│   │   │   └── mcp/       # MCP API
│   │   ├── layout.tsx     # 根布局
│   │   └── page.tsx       # 首页
│   ├── components/ui/     # shadcn/ui组件库
│   ├── hooks/             # 自定义Hooks
│   │   ├── useBitable.ts  # 飞书数据获取
│   │   ── useMcp.ts      # MCP数据获取
│   ├── lib/               # 工具库
│   │   ├── feishu.ts      # 飞书客户端
│   │   ├── mcp-client.ts  # MCP客户端
│   │   ── utils.ts       # 通用工具
│   ├── mcp/               # MCP服务
│   │   └── server.ts      # MCP Server实现
│   └── server.ts          # 自定义服务端入口
├── .env.example           # 环境变量模板
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript配置
├── next.config.ts         # Next.js配置
├── PROJECT_ROADMAP.md     # 项目迭代计划
├── FEISHU_SETUP.md        # 飞书配置指南
├── FEISHU_INTEGRATION.md  # 飞书集成文档
├── MCP_INTEGRATION.md     # MCP集成文档
├── GITHUB_SETUP.md        # Git工作流指南
├── AGENTS.md              # 项目规范文档
└── DESIGN.md              # 设计规范文档
```

---

## 五、环境配置

### 1. 安装依赖
```bash
pnpm install
```

### 2. 配置环境变量
复制 `.env.example` 为 `.env.local`，填写以下配置：

```bash
# 飞书应用配置（从飞书开放平台获取）
FEISHU_APP_ID=your_app_id
FEISHU_APP_SECRET=your_app_secret

# 飞书多维表格配置
FEISHU_BITABLE_APP_TOKEN=your_bitable_app_token
FEISHU_BITABLE_TABLE_ID_SERVICES=your_services_table_id
FEISHU_BITABLE_TABLE_ID_NEWS=your_news_table_id
FEISHU_BITABLE_TABLE_ID_COMPANY=your_company_table_id
FEISHU_BITABLE_TABLE_ID_CONTACTS=your_contacts_table_id

# 服务端口（开发环境默认3000）
DEPLOY_RUN_PORT=3000
```

### 3. 飞书配置步骤
详见 `FEISHU_SETUP.md` 文档：
1. 在飞书开放平台创建应用
2. 创建多维表格（4个数据表）
3. 获取 App ID、App Secret 和 Bitable Token
4. 配置环境变量

---

## 六、代码审查指南

### 核心文件审查清单

#### 1. API路由审查
- `src/app/api/services/route.ts` - 检查飞书API调用逻辑
- `src/app/api/news/route.ts` - 检查新闻数据获取
- `src/app/api/company/route.ts` - 检查公司信息获取
- `src/app/api/contact/route.ts` - 检查表单提交逻辑
- `src/app/api/mcp/route.ts` - 检查MCP工具调用

#### 2. 数据获取层审查
- `src/hooks/useBitable.ts` - SWR hooks，检查缓存策略
- `src/hooks/useMcp.ts` - MCP hooks，检查错误处理
- `src/lib/feishu.ts` - 飞书客户端配置
- `src/lib/mcp-client.ts` - MCP客户端实现

#### 3. MCP服务审查
- `src/mcp/server.ts` - MCP Server实现，检查工具定义

#### 4. 前端页面审查
- `src/app/page.tsx` - 首页组件，检查数据加载和渲染逻辑

### 代码质量标准
- TypeScript strict模式
- 无隐式any
- 组件使用shadcn/ui规范
- API路由使用Next.js App Router规范

---

## 七、部署指南

### 开发环境部署
```bash
# 1. 安装依赖
pnpm install

# 2. 配置环境变量
cp .env.example .env.local
# 编辑 .env.local 填写配置

# 3. 启动开发服务器
pnpm dev

# 4. 访问网站
# 打开 http://localhost:3000
```

### 生产环境部署

#### 方案1：Vercel部署（推荐）
```bash
# 1. 安装Vercel CLI
npm i -g vercel

# 2. 登录Vercel
vercel login

# 3. 部署
vercel --prod
```

#### 方案2：自建服务器部署
```bash
# 1. 构建生产版本
pnpm build

# 2. 启动生产服务
pnpm start

# 3. 使用PM2管理进程（可选）
npm install -g pm2
pm2 start npm --name "hnzz-website" -- start
```

#### 方案3：Docker部署
```dockerfile
# Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install
COPY . .
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

```bash
# 构建镜像
docker build -t hnzz-website .

# 运行容器
docker run -p 3000:3000 --env-file .env.local hnzz-website
```

---

## 八、调试指南

### 1. 开发模式调试
```bash
# 启动开发服务器（支持热更新）
pnpm dev

# 查看控制台日志
# 浏览器打开 http://localhost:3000
# 按 F12 打开开发者工具
```

### 2. API调试
```bash
# 测试服务列表API
curl http://localhost:3000/api/services

# 测试新闻API
curl http://localhost:3000/api/news

# 测试公司信息API
curl http://localhost:3000/api/company

# 测试MCP API
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"tool":"query_services","arguments":{}}'
```

### 3. 飞书集成调试
```bash
# 检查飞书配置是否正确
# 查看控制台是否有飞书API错误

# 测试飞书连接
node -e "
const { createFeishuClient } = require('./src/lib/feishu');
const client = createFeishuClient();
console.log('飞书客户端创建成功');
"
```

### 4. MCP调试
```bash
# 测试MCP工具调用
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{
    "tool": "get_statistics",
    "arguments": {}
  }'
```

### 5. 常见问题排查

#### 问题1：飞书API调用失败
- 检查 `.env.local` 配置是否正确
- 检查飞书应用权限是否配置
- 检查多维表格是否共享

#### 问题2：MCP工具调用失败
- 检查MCP Server是否正常启动
- 检查工具参数是否符合zod schema
- 查看控制台错误日志

#### 问题3：页面数据不显示
- 检查API是否正常返回数据
- 检查SWR缓存是否过期
- 清除浏览器缓存重试

---

## 九、后续开发建议

### 优先级1：完善飞书集成
- [ ] 创建飞书多维表格并配置数据
- [ ] 测试API路由数据返回
- [ ] 优化错误处理和加载状态

### 优先级2：MCP功能扩展
- [ ] 添加更多MCP工具
- [ ] 实现MCP工具链调用
- [ ] 添加MCP认证机制

### 优先级3：高级功能
- [ ] 用户认证系统
- [ ] 数据可视化仪表盘
- [ ] 实时数据更新
- [ ] 多语言支持

---

## 十、重要文档索引

| 文档 | 说明 |
|------|------|
| `PROJECT_ROADMAP.md` | 项目迭代计划和任务清单 |
| `FEISHU_SETUP.md` | 飞书配置详细步骤 |
| `FEISHU_INTEGRATION.md` | 飞书集成技术方案 |
| `MCP_INTEGRATION.md` | MCP集成技术方案 |
| `GITHUB_SETUP.md` | Git工作流指南 |
| `AGENTS.md` | 项目规范和开发指南 |
| `DESIGN.md` | 设计规范和视觉风格 |

---

## 十一、快速开始命令汇总

```bash
# 1. 克隆代码
git clone https://github.com/zexiwenyi/hnzz-international-website.git
cd hnzz-international-website
git checkout develop

# 2. 安装依赖
pnpm install

# 3. 配置环境
cp .env.example .env.local
# 编辑 .env.local

# 4. 启动开发
pnpm dev

# 5. 构建生产
pnpm build

# 6. 启动生产
pnpm start

# 7. 代码检查
pnpm lint
pnpm ts-check
```

---

## 十二、联系信息

如有问题，请参考：
- GitHub Issues: https://github.com/zexiwenyi/hnzz-international-website/issues
- 项目文档: 查看项目根目录下的 .md 文件

---

**交接完成时间**: 2026年8月1日
**当前版本**: v1.2.0
**代码分支**: develop
**最新提交**: feat: 集成MCP协议实现AI数据查询
