# 飞书多维表格配置指南

## 第一步：创建飞书应用

1. 访问 [飞书开放平台](https://open.feishu.cn/)
2. 点击「创建自建应用」
3. 填写应用信息：
   - 应用名称：湖南中证官网
   - 应用描述：官网数据管理
4. 创建完成后，获取 **App ID** 和 **App Secret**

## 第二步：配置应用权限

1. 在应用管理页面，点击「权限管理」
2. 搜索并添加以下权限：
   - `bitable:app` - 查看、评论、编辑和管理多维表格
   - `bitable:app:readonly` - 查看多维表格
3. 点击「批量开通」

## 第三步：创建多维表格

1. 在飞书中创建一个新的多维表格
2. 创建以下数据表：

### 表1：公司基本信息 (company_info)
| 字段名 | 字段类型 | 说明 |
|--------|----------|------|
| name | 文本 | 公司名称 |
| name_en | 文本 | 英文名称 |
| description | 多行文本 | 公司简介 |
| address | 文本 | 地址 |
| phone | 文本 | 电话 |
| email | 文本 | 邮箱 |

### 表2：产品与服务 (services)
| 字段名 | 字段类型 | 说明 |
|--------|----------|------|
| title | 文本 | 服务标题 |
| description | 多行文本 | 服务描述 |
| features | 多选 | 功能特点 |
| image | 附件 | 服务图片URL |
| order | 数字 | 排序（数字越小越靠前） |
| published | 复选框 | 是否发布 |

### 表3：新闻动态 (news)
| 字段名 | 字段类型 | 说明 |
|--------|----------|------|
| title | 文本 | 新闻标题 |
| summary | 多行文本 | 摘要 |
| content | 多行文本 | 内容 |
| image | 附件 | 封面图URL |
| publish_date | 日期 | 发布日期 |
| published | 复选框 | 是否发布 |

### 表4：联系表单 (contacts)
| 字段名 | 字段类型 | 说明 |
|--------|----------|------|
| name | 文本 | 姓名 |
| phone | 文本 | 电话 |
| email | 文本 | 邮箱 |
| message | 多行文本 | 留言内容 |
| status | 单选 | 处理状态（待处理/已联系/已解决） |
| created_at | 创建时间 | 自动记录 |

## 第四步：获取多维表格Token

1. 打开创建好的多维表格
2. 从URL中获取 `app_token`：
   ```
   https://your-domain.feishu.cn/base/XXXXX?table=tblXXX
                                        ^^^^^^
                                        这就是 app_token
   ```

## 第五步：配置环境变量

在项目根目录创建 `.env.local` 文件：

```env
# 飞书应用配置
FEISHU_APP_ID=cli_xxxxxxxxxxxxx
FEISHU_APP_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# 飞书多维表格配置
FEISHU_BITABLE_APP_TOKEN=XXXXXXXXXXXXXXXXXX

# 数据表ID（可选，使用默认值）
FEISHU_TABLE_COMPANY_INFO=tbl_company_info
FEISHU_TABLE_SERVICES=tbl_services
FEISHU_TABLE_NEWS=tbl_news
FEISHU_TABLE_CONTACTS=tbl_contacts
```

## 第六步：测试连接

1. 启动开发服务器：`pnpm dev`
2. 访问 `http://localhost:5000/api/services`
3. 如果返回数据，说明配置成功

## 常见问题

### Q: 如何获取数据表ID？
A: 打开多维表格，点击表名旁边的「...」，选择「数据表信息」，即可看到表ID。

### Q: 图片如何上传？
A: 在多维表格的附件字段中，可以直接粘贴图片URL，或者上传文件后复制链接。

### Q: 数据更新后网站没有变化？
A: 网站使用了SWR进行数据缓存，默认会定期重新验证数据。你也可以刷新页面强制更新。

## 安全建议

1. **不要**将 `.env.local` 文件提交到Git
2. 定期更新 App Secret
3. 限制应用权限，只授予必要的权限
4. 使用飞书的IP白名单功能
