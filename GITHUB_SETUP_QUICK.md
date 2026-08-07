# GitHub 团队协作快速设置指南

## 已完成的配置

以下文件已推送到GitHub：
- ✅ `CONTRIBUTING.md` - 贡献指南
- ✅ `.github/PULL_REQUEST_TEMPLATE.md` - PR模板
- ✅ `.github/ISSUE_TEMPLATE/bug_report.md` - Bug报告模板
- ✅ `.github/ISSUE_TEMPLATE/feature_request.md` - 功能建议模板
- ✅ `.github/CODEOWNERS` - 代码审查负责人
- ✅ `GITHUB_COLLABORATION.md` - 团队协作指南

## 需要手动完成的设置

### 1. 添加CI工作流文件

由于GitHub token权限限制，需要手动添加CI工作流：

#### 方法A：通过GitHub网页添加（推荐）
1. 访问：https://github.com/zexiwenyi/hnzz-international-website/new/develop
2. 文件名输入：`.github/workflows/ci.yml`
3. 复制以下内容：

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [develop]

jobs:
  lint:
    name: Code Linting
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      - name: Install dependencies
        run: pnpm install
      - name: Run ESLint
        run: pnpm lint
      - name: Run TypeScript check
        run: pnpm ts-check

  build:
    name: Build Test
    runs-on: ubuntu-latest
    needs: lint
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      - name: Install dependencies
        run: pnpm install
      - name: Build project
        run: pnpm build

  security:
    name: Security Check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
      - name: Install dependencies
        run: pnpm install
      - name: Run security audit
        run: pnpm audit --audit-level=high || true
```

4. 点击 **Commit changes**

#### 方法B：使用GitHub CLI
```bash
# 安装GitHub CLI（如果没有）
# macOS: brew install gh
# Windows: winget install --id GitHub.cli

# 登录GitHub
gh auth login

# 推送工作流文件
git push origin develop
```

### 2. 设置分支保护规则

#### 设置步骤
1. 访问：https://github.com/zexiwenyi/hnzz-international-website/settings/branches
2. 点击 **Add branch protection rule**
3. 分支名称：`main`
4. 勾选：
   - ✅ Require a pull request before merging
   - ✅ Require approvals (1)
   - ✅ Require review from Code Owners
   - ✅ Require status checks to pass before merging
   - ✅ Require branches to be up to date before merging
5. 点击 **Create**
6. 重复上述步骤为 `develop` 分支设置保护

### 3. 邀请团队成员

#### 设置步骤
1. 访问：https://github.com/zexiwenyi/hnzz-international-website/settings/access
2. 点击 **Add people**
3. 输入团队成员的GitHub用户名
4. 选择权限：
   - **Write** - 开发者（可以创建PR）
   - **Admin** - 管理员（可以合并PR）

### 4. 启用GitHub Actions

#### 设置步骤
1. 访问：https://github.com/zexiwenyi/hnzz-international-website/actions
2. 如果看到提示，点击 **Enable Actions**
3. 等待CI工作流首次运行

### 5. 创建Issue标签

#### 建议标签
| 标签名 | 颜色 | 说明 |
|--------|------|------|
| bug | #d73a4a | Bug报告 |
| enhancement | #a2eeef | 功能建议 |
| documentation | #0075ca | 文档相关 |
| good first issue | #7057ff | 适合新手 |
| help wanted | #008672 | 需要帮助 |
| priority: high | #b60205 | 高优先级 |
| priority: medium | #e4e669 | 中优先级 |
| priority: low | #0e8a16 | 低优先级 |

#### 创建步骤
1. 访问：https://github.com/zexiwenyi/hnzz-international-website/labels
2. 点击 **New label**
3. 输入标签名和颜色
4. 重复创建所有标签

### 6. 创建项目管理板（可选）

#### 设置步骤
1. 访问：https://github.com/zexiwenyi/hnzz-international-website/projects
2. 点击 **New project**
3. 选择 **Board** 模板
4. 创建列：
   - Backlog
   - To Do
   - In Progress
   - In Review
   - Done

---

## 团队协作工作流

### 开发者日常流程

```bash
# 1. 同步最新代码
git fetch upstream
git checkout develop
git merge upstream/develop

# 2. 创建功能分支
git checkout -b feature/xxx

# 3. 开发和测试
pnpm install
pnpm dev
pnpm lint
pnpm ts-check

# 4. 提交代码
git add .
git commit -m "feat: 描述"
git push origin feature/xxx

# 5. 创建PR
# 在GitHub网页上创建PR，选择base分支为develop
```

### 代码审查流程

1. **提交PR**
   - 填写PR描述
   - 关联相关Issue
   - 等待CI检查通过

2. **代码审查**
   - 至少1位审查者Approve
   - 解决所有Comment
   - 更新代码（如需要）

3. **合并PR**
   - 使用Squash Merge
   - 删除功能分支

---

## 验证清单

完成以下检查确保团队协作设置成功：

- [ ] CI工作流文件已添加
- [ ] 分支保护规则已设置
- [ ] 团队成员已邀请
- [ ] GitHub Actions已启用
- [ ] Issue标签已创建
- [ ] 项目管理板已创建（可选）

---

## 问题排查

### CI工作流不运行
- 检查`.github/workflows/ci.yml`文件是否存在
- 检查GitHub Actions是否已启用
- 查看Actions日志

### 无法合并PR
- 检查分支保护规则
- 检查CI是否通过
- 检查是否获得足够审批

### 团队成员无法推送
- 检查权限设置
- 确认是否已接受邀请

---

**最后更新**: 2026年8月1日
