# GitHub 团队协作指南

本文档说明如何设置和使用GitHub团队协作功能。

## 一、仓库设置

### 1. 邀请团队成员

#### 添加协作者
1. 访问仓库：https://github.com/zexiwenyi/hnzz-international-website
2. 点击 **Settings** → **Collaborators and teams**
3. 点击 **Add people**
4. 输入团队成员的GitHub用户名或邮箱
5. 选择权限级别：
   - **Read** - 只读（查看代码、Issue）
   - **Write** - 写入（创建分支、提交PR）
   - **Admin** - 管理（所有权限）

#### 推荐权限分配
| 角色 | 权限 | 说明 |
|------|------|------|
| 项目负责人 | Admin | 完全控制 |
| 核心开发者 | Write | 可以合并PR |
| 外部贡献者 | Read | 只能Fork和提PR |

### 2. 创建团队（可选）

如果有多人协作，建议创建团队：

1. 访问组织页面（如果有GitHub组织）
2. 点击 **Teams** → **New team**
3. 创建团队：
   - `frontend-devs` - 前端开发
   - `backend-devs` - 后端开发
   - `reviewers` - 代码审查

### 3. 分支保护规则

#### 设置 main 分支保护
1. 进入 **Settings** → **Branches**
2. 点击 **Add branch protection rule**
3. 分支名称：`main`
4. 勾选以下选项：
   - ✅ **Require a pull request before merging**
   - ✅ **Require approvals** (1)
   - ✅ **Dismiss stale pull request approvals when new commits are pushed**
   - ✅ **Require review from Code Owners**
   - ✅ **Require status checks to pass before merging**
   - ✅ **Require branches to be up to date before merging**
   - ✅ **Include administrators**
   - ✅ **Do not allow bypassing the above settings**
   - ✅ **Restrict who can push to matching branches**

#### 设置 develop 分支保护
同样的设置，但可以将审批人数设为 1。

### 4. 合并策略

推荐配置：
- **Allow merge commits**: ❌ 关闭
- **Allow squash merging**: ✅ 开启（推荐）
- **Allow rebase merging**: ✅ 开启

使用 Squash Merge 可以保持提交历史清晰。

---

## 二、工作流配置

### 1. GitHub Actions CI/CD

项目已配置自动CI检查（`.github/workflows/ci.yml`）：

#### 触发条件
- 推送到 `main` 或 `develop` 分支
- 创建针对 `develop` 的PR

#### 检查项目
1. **代码质量检查**
   - ESLint 代码规范检查
   - TypeScript 类型检查

2. **构建测试**
   - 项目构建测试
   - 构建产物上传

3. **安全检查**
   - 依赖安全审计

#### 查看CI状态
- PR页面会显示检查状态
- 点击 **Details** 查看详细日志

### 2. 代码审查流程

#### 提交PR流程
```
1. Fork仓库 → 2. 创建分支 → 3. 开发 → 4. 提交 → 5. 创建PR → 6. CI检查 → 7. 代码审查 → 8. 合并
```

#### 审查清单
审查者需要检查：
- [ ] 代码是否符合规范（AGENTS.md）
- [ ] TypeScript类型是否完整
- [ ] 是否有适当的错误处理
- [ ] 是否更新了相关文档
- [ ] 测试是否通过
- [ ] 是否有潜在的性能问题

#### 审查反馈
- **Approve** - 同意合并
- **Request changes** - 需要修改
- **Comment** - 仅评论

### 3. Issue管理

#### Issue标签
建议创建以下标签：
- `bug` - Bug报告
- `enhancement` - 功能建议
- `documentation` - 文档相关
- `good first issue` - 适合新手
- `help wanted` - 需要帮助
- `priority: high` - 高优先级
- `priority: medium` - 中优先级
- `priority: low` - 低优先级

#### Issue模板
项目已配置两个Issue模板：
- **Bug Report** - 报告问题
- **Feature Request** - 功能建议

### 4. 项目管理板

#### 创建Project Board
1. 点击 **Projects** → **New project**
2. 选择模板：**Board**（看板）
3. 创建列：
   - **Backlog** - 待办事项
   - **To Do** - 计划中
   - **In Progress** - 进行中
   - **In Review** - 审查中
   - **Done** - 已完成

#### 自动化规则
- 当Issue被分配到PR时，自动移动到 **In Progress**
- 当PR合并时，自动移动到 **Done**

---

## 三、版本管理

### 1. 版本号规范

遵循语义化版本（Semantic Versioning）：
```
主版本号.次版本号.修订号
MAJOR.MINOR.PATCH
```

- **MAJOR** - 不兼容的API变更
- **MINOR** - 向下兼容的功能新增
- **PATCH** - 向下兼容的问题修正

### 2. 发布流程

#### 创建Release
1. 从 `develop` 创建 `release/vX.Y.Z` 分支
2. 更新 `package.json` 版本号
3. 更新 `CHANGELOG.md`
4. 创建PR合并到 `main`
5. 在 `main` 创建Git Tag：
   ```bash
   git tag -a v1.3.0 -m "Release v1.3.0"
   git push origin v1.3.0
   ```
6. 创建GitHub Release：
   - 访问 **Releases** → **Draft a new release**
   - 选择Tag
   - 填写发布说明
   - 发布

### 3. CHANGELOG维护

每次Release需要更新CHANGELOG.md，格式：
```markdown
## [1.3.0] - 2026-08-01

### Added
- 新功能1
- 新功能2

### Fixed
- 修复问题1

### Changed
- 变更说明1

### Removed
- 移除内容1
```

---

## 四、沟通协作

### 1. GitHub Discussions

启用Discussions功能用于：
- 技术讨论
- 方案评审
- 问答交流

### 2. PR评论规范

#### 评论类型
- **Question** - 提出问题
- **Suggestion** - 提供建议
- **Nitpick** - 小问题（不影响合并）
- **Blocker** - 必须修复的问题

#### 评论礼仪
- 对事不对人
- 提供具体建议
- 解释原因
- 使用礼貌用语

### 3. 会议记录

重要决策建议记录在：
- Issue评论中
- PR讨论中
- 或创建专门的文档

---

## 五、安全规范

### 1. 敏感信息管理

- ❌ 禁止提交密码、密钥到代码库
- ✅ 使用环境变量（.env.local）
- ✅ 使用GitHub Secrets（CI/CD）

### 2. 依赖安全

- 定期运行 `pnpm audit`
- 及时更新有漏洞的依赖
- CI会自动检查依赖安全

### 3. 代码安全

- 输入验证
- SQL注入防护
- XSS防护
- CSRF防护

---

## 六、快速开始清单

### 新成员加入流程

1. **仓库访问**
   - [ ] 被邀请为协作者
   - [ ] 接受邀请
   - [ ] Fork仓库

2. **环境配置**
   - [ ] 克隆仓库
   - [ ] 安装依赖（pnpm install）
   - [ ] 配置环境变量
   - [ ] 运行测试

3. **开发流程**
   - [ ] 阅读 CONTRIBUTING.md
   - [ ] 阅读 AGENTS.md
   - [ ] 从develop创建分支
   - [ ] 开发并提交PR

4. **代码审查**
   - [ ] 等待CI通过
   - [ ] 等待审查者审查
   - [ ] 根据反馈修改
   - [ ] 合并到develop

---

## 七、常用命令

```bash
# 同步最新代码
git fetch upstream
git checkout develop
git merge upstream/develop

# 创建功能分支
git checkout -b feature/xxx

# 提交代码
git add .
git commit -m "feat: 描述"
git push origin feature/xxx

# 创建PR（使用GitHub CLI）
gh pr create --base develop --title "feat: xxx" --body "描述"

# 查看PR状态
gh pr status

# 合并PR（需要权限）
gh pr merge <PR编号> --squash
```

---

## 八、问题排查

### 常见问题

#### 1. PR无法合并
- 检查CI是否通过
- 检查是否有冲突
- 检查是否获得足够审批

#### 2. 代码冲突
```bash
git fetch upstream
git checkout develop
git merge upstream/develop
# 解决冲突
git add .
git commit
git push
```

#### 3. CI检查失败
- 查看CI日志
- 修复问题
- 重新推送代码

---

## 九、资源链接

- [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Code Owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)

---

**最后更新**: 2026年8月1日
**维护者**: @zexiwenyi
