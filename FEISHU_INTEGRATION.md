# 飞书多维表格集成方案

## 概述
将飞书多维表格作为网站数据库，实现动态内容管理。

## 架构设计

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   飞书多维表格   │ ──▶ │  Next.js API    │ ──▶ │   前端页面      │
│  (数据源)        │     │  (数据代理)      │     │  (展示层)       │
└─────────────────┘     └─────────────────     └─────────────────┘
```

## 数据表设计

### 1. 公司基本信息表 (company_info)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | 文本 | 主键 |
| name | 文本 | 公司名称 |
| name_en | 文本 | 英文名称 |
| description | 多行文本 | 公司简介 |
| address | 文本 | 地址 |
| phone | 文本 | 电话 |
| email | 文本 | 邮箱 |
| logo | 附件 | Logo图片 |

### 2. 产品与服务表 (services)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | 文本 | 主键 |
| title | 文本 | 服务标题 |
| description | 多行文本 | 服务描述 |
| features | 多选 | 功能特点 |
| image | 附件 | 服务图片 |
| order | 数字 | 排序 |
| published | 复选框 | 是否发布 |

### 3. 新闻动态表 (news)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | 文本 | 主键 |
| title | 文本 | 新闻标题 |
| summary | 多行文本 | 摘要 |
| content | 多行文本 | 内容 |
| image | 附件 | 封面图 |
| publish_date | 日期 | 发布日期 |
| published | 复选框 | 是否发布 |

### 4. 联系表单表 (contacts)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | 文本 | 主键 |
| name | 文本 | 姓名 |
| phone | 文本 | 电话 |
| email | 文本 | 邮箱 |
| message | 多行文本 | 留言内容 |
| created_at | 创建时间 | 提交时间 |
| status | 单选 | 处理状态 |

## 实现步骤

### 第一步：飞书应用配置
1. 在飞书开放平台创建应用
2. 获取 App ID 和 App Secret
3. 配置多维表格权限

### 第二步：环境变量配置
```env
FEISHU_APP_ID=your_app_id
FEISHU_APP_SECRET=your_app_secret
FEISHU_BITABLE_APP_TOKEN=your_bitable_token
```

### 第三步：API路由开发
- `/api/services` - 获取服务列表
- `/api/news` - 获取新闻列表
- `/api/company` - 获取公司信息
- `/api/contact` - 提交联系表单

### 第四步：前端对接
- 使用SWR/React Query进行数据获取
- 添加加载状态和错误处理
- 实现数据缓存

## 技术栈
- **飞书API**: @larksuiteoapi/node-sdk
- **数据获取**: SWR (stale-while-revalidate)
- **缓存**: Next.js ISR (增量静态再生)
