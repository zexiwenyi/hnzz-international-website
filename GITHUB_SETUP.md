# GitHub 仓库设置指南

## 第一步：在GitHub上创建仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `hnzz-international-website` (或你喜欢的名字)
   - **Description**: 湖南中证国际贸易有限公司官网
   - 选择 **Private** 或 **Public**
   - **不要**勾选 "Add a README file"（我们已经有README了）
3. 点击 **Create repository**

## 第二步：连接本地仓库到GitHub

在终端中执行以下命令：

```bash
# 进入项目目录
cd /workspace/projects

# 添加GitHub远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的GitHub用户名/hnzz-international-website.git

# 推送代码到GitHub
git branch -M main
git push -u origin main
```

## 第三步：验证推送

```bash
# 查看远程仓库
git remote -v

# 应该显示：
# origin  https://github.com/你的用户名/hnzz-international-website.git (fetch)
# origin  https://github.com/你的用户名/hnzz-international-website.git (push)
```

## 第四步：创建开发分支

```bash
# 创建并切换到develop分支
git checkout -b develop

# 推送到GitHub
git push -u origin develop
```

## 第五步：设置分支保护（可选但推荐）

在GitHub仓库设置中：
1. 进入 **Settings** > **Branches**
2. 点击 **Add branch protection rule**
3. 分支名称模式：`main`
4. 勾选：
   - Require a pull request before merging
   - Require status checks to pass before merging
5. 点击 **Create**

---

## 后续迭代工作流

### 开始新功能开发

```bash
# 从develop创建功能分支
git checkout develop
git pull origin develop
git checkout -b feature/database-integration

# 开发完成后提交
git add .
git commit -m "feat: 添加数据库集成"
git push origin feature/database-integration
```

### 合并到develop

1. 在GitHub上创建Pull Request
2. 等待代码审查
3. 合并到develop分支

### 发布到生产

```bash
# 从develop创建发布分支
git checkout develop
git checkout -b release/v1.0.0

# 测试完成后合并到main
git checkout main
git merge release/v1.0.0
git push origin main
```

---

## 常用Git命令

```bash
# 查看状态
git status

# 查看提交历史
git log --oneline --graph

# 查看分支
git branch -a

# 切换分支
git checkout <branch-name>

# 拉取最新代码
git pull origin <branch-name>

# 暂存修改
git stash

# 恢复暂存
git stash pop
```

---

## 需要帮助？

如果在设置过程中遇到问题，可以：
1. 检查GitHub用户名是否正确
2. 确认仓库URL是否正确
3. 检查网络连接
4. 查看Git错误信息
