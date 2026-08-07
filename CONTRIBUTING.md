# 贡献指南

感谢你对湖南中证国际贸易有限公司官网项目的兴趣！本指南将帮助你了解如何参与项目开发。

## 开发流程

### 1. Fork 仓库
1. 访问 https://github.com/zexiwenyi/hnzz-international-website
2. 点击右上角的 "Fork" 按钮
3. 将仓库 Fork 到你的 GitHub 账号

### 2. 克隆仓库
```bash
git clone https://github.com/你的用户名/hnzz-international-website.git
cd hnzz-international-website
git remote add upstream https://github.com/zexiwenyi/hnzz-international-website.git
```

### 3. 创建分支
```bash
# 同步最新代码
git fetch upstream
git checkout develop
git merge upstream/develop

# 创建功能分支
git checkout -b feature/你的功能名称
# 或修复分支
git checkout -b fix/修复的问题描述
```

### 4. 开发规范

#### 代码风格
- 使用 TypeScript strict 模式
- 禁止隐式 `any` 类型
- 遵循 ESLint 和 Prettier 规范
- 组件使用 shadcn/ui 规范

#### 提交信息规范
遵循 Conventional Commits 规范：
```
<type>(<scope>): <subject>

<body>

<footer>
```

类型（type）：
- `feat`: 新功能
- `fix`: 修复bug
- `docs`: 文档更新
- `style`: 代码格式（不影响功能）
- `refactor`: 重构
- `test`: 测试相关
- `chore`: 构建/工具相关

示例：
```
feat(services): 添加服务列表筛选功能

- 添加关键词搜索
- 添加分类筛选
- 优化加载状态

Closes #123
```

### 5. 测试代码
```bash
# 安装依赖
pnpm install

# 代码检查
pnpm lint
pnpm ts-check

# 启动开发服务器
pnpm dev

# 测试API
curl http://localhost:3000/api/services
```

### 6. 提交代码
```bash
git add .
git commit -m "feat: 你的提交信息"
git push origin feature/你的功能名称
```

### 7. 创建 Pull Request
1. 访问你的 Fork 仓库
2. 点击 "Compare & pull request"
3. 填写 PR 描述
4. 等待代码审查

## Pull Request 规范

### PR 标题格式
```
<type>(<scope>): <简短描述>
```

### PR 描述模板
```markdown
## 变更说明
简要描述本次变更的内容和目的。

## 变更类型
- [ ] 新功能（feat）
- [ ] Bug修复（fix）
- [ ] 文档更新（docs）
- [ ] 代码重构（refactor）
- [ ] 测试相关（test）
- [ ] 其他（chore）

## 测试情况
- [ ] 代码通过 lint 检查
- [ ] 代码通过 TypeScript 类型检查
- [ ] 本地测试通过
- [ ] API测试通过

## 相关Issue
Closes #xxx

## 截图（如适用）
添加UI变更的截图。

## 检查清单
- [ ] 代码符合项目规范
- [ ] 已更新相关文档
- [ ] 无破坏性变更（或已说明）
```

## 代码审查流程

1. **自动检查**
   - CI 自动运行 lint 和 type-check
   - 检查代码覆盖率

2. **人工审查**
   - 至少需要 1 位维护者审查
   - 审查通过后合并

3. **合并策略**
   - 使用 Squash Merge 保持提交历史清晰
   - 合并后删除功能分支

## 问题报告

### Bug 报告
请使用 Bug Report 模板创建 Issue，包含：
- 问题描述
- 复现步骤
- 预期行为
- 实际行为
- 环境信息

### 功能建议
请使用 Feature Request 模板创建 Issue，包含：
- 功能描述
- 使用场景
- 预期效果

## 开发环境配置

### 必需工具
- Node.js 20+
- pnpm 8+
- Git

### 可选工具
- VS Code（推荐）
- ESLint 插件
- Prettier 插件

### 环境变量
复制 `.env.example` 为 `.env.local` 并配置：
```bash
FEISHU_APP_ID=your_app_id
FEISHU_APP_SECRET=your_app_secret
FEISHU_BITABLE_APP_TOKEN=your_bitable_app_token
```

## 分支策略

```
main          - 生产环境代码（稳定版本）
  └── develop - 开发分支（集成测试）
        └── feature/* - 功能分支
        └── fix/*     - 修复分支
        └── release/* - 发布分支
```

### 分支保护规则
- `main` 和 `develop` 分支受保护
- 不允许直接推送
- 必须通过 PR 合并
- 必须通过 CI 检查

## 版本发布

1. 从 `develop` 创建 `release/vX.Y.Z` 分支
2. 更新版本号（package.json）
3. 更新 CHANGELOG.md
4. 创建 PR 合并到 `main`
5. 在 `main` 创建 Git Tag
6. 创建 GitHub Release

## 联系方式

- GitHub Issues: https://github.com/zexiwenyi/hnzz-international-website/issues
- 项目文档: 查看项目根目录下的 .md 文件

感谢你的贡献！
