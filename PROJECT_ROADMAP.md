# 湖南中证国际贸易有限公司官网 - 项目迭代计划

## 项目概述
湖南中证国际贸易有限公司官方网站，逐步迭代为支持数据库、MCP的动态企业网站。

---

## 迭代路线图

### 第一阶段：静态网站 ✅ 已完成
- [x] 基础页面结构（导航、Hero、关于我们、核心业务、联系我们）
- [x] 响应式设计
- [x] 企业内容填充
- [x] 截图素材保存

### 第二阶段：数据库集成  规划中
**目标**：将静态内容迁移到数据库，实现动态内容管理

**任务清单**：
- [ ] 选择数据库方案（Supabase / PostgreSQL）
- [ ] 设计数据库表结构
  - `companies` - 公司基本信息
  - `services` - 产品与服务
  - `news` - 新闻动态
  - `contacts` - 联系表单提交
- [ ] 创建API路由
  - `/api/services` - 获取服务列表
  - `/api/news` - 获取新闻列表
  - `/api/contact` - 提交联系表单
- [ ] 前端对接API
- [ ] 添加管理后台（可选）

### 第三阶段：MCP集成 📋 待规划
**目标**：集成MCP（Model Context Protocol），实现AI驱动的数据查询和分析

**任务清单**：
- [ ] 调研MCP协议规范
- [ ] 设计MCP服务架构
- [ ] 实现数据查询MCP
- [ ] 实现数据分析MCP
- [ ] 前端集成MCP客户端

### 第四阶段：高级功能 📋 待规划
**目标**：完善企业网站功能，提升用户体验

**任务清单**：
- [ ] 用户认证系统
- [ ] 数据可视化仪表盘
- [ ] 实时数据更新
- [ ] 多语言支持
- [ ] SEO优化

---

## 技术栈

### 当前
- **框架**: Next.js 16 (App Router)
- **语言**: TypeScript
- **UI**: shadcn/ui + Tailwind CSS 4
- **部署**: Coze Coding

### 计划添加
- **数据库**: Supabase (PostgreSQL)
- **ORM**: Drizzle ORM
- **MCP**: Model Context Protocol
- **认证**: Supabase Auth

---

## GitHub 工作流

### 分支策略
- `main` - 生产环境代码
- `develop` - 开发分支
- `feature/*` - 功能分支
- `release/*` - 发布分支

### 提交规范
遵循 Conventional Commits：
- `feat:` 新功能
- `fix:` 修复bug
- `docs:` 文档更新
- `style:` 代码格式
- `refactor:` 重构
- `test:` 测试相关
- `chore:` 构建/工具相关

### 版本发布
- 每个迭代阶段创建一个Release
- 使用Semantic Versioning (semver)

---

## 下一步行动

1. **创建GitHub仓库**
   ```bash
   # 在GitHub上创建新仓库
   # 然后执行：
   git remote add origin https://github.com/你的用户名/仓库名.git
   git branch -M main
   git push -u origin main
   ```

2. **开始第二阶段开发**
   - 创建 `develop` 分支
   - 开始数据库集成工作

---

## 项目结构

```
/workspace/projects/
── public/              # 静态资源
│   ├── IMG_6707.PNG
│   ├── IMG_6708.PNG
│   ├── IMG_6709.PNG
│   ├── IMG_6710.PNG
│   ├── IMG_6711.PNG
│   ├── IMG_6712.PNG
│   ├── IMG_6713.PNG
│   ├── IMG_6714.PNG
│   ├── IMG_6715.PNG
│   ├── IMG_8628.PNG     # 企业名片
│   ├── IMG_8629.PNG     # 宏观经济数据服务
│   ├── IMG_8630.PNG     # AI智能投研服务
│   ├── IMG_8631.PNG     # 平台化战略
│   ├── IMG_8632.PNG     # 跨境贸易数据服务
│   └── IMG_8633.PNG     # 企业介绍
├── src/
│   ├── app/             # 页面路由
│   │   ├── page.tsx     # 首页
│   │   ── layout.tsx   # 布局
│   ├── components/      # 组件
│   └── lib/             # 工具库
├── .coze                # Coze配置
├── package.json
├── tsconfig.json
└── README.md
```

---

## 联系方式

如有问题，请联系项目维护者。
