# 成都大学互动小程序 (CDU Campus)

基于微信小程序 + CloudBase 的校园互动平台。

- **AppID**：`wxf467c7a537758fce`（已写入 `project.config.json`，无需再改）
- **当前模式**：`preview` — 论坛为预告页，**全项目不依赖云开发，导入即可运行**

---

## ★ 论坛模式开关

整个项目只有**论坛**用到云开发，其余五个模块全部读取本地 JSON。
模式由 `miniprogram/config.js` 顶部的 `FORUM_MODE` 一个常量控制：

| 模式 | 效果 | 需要云开发 |
|------|------|-----------|
| `'preview'` ← **当前** | 论坛 Tab 保留，点进去是「即将开放」预告页 | ❌ 否 |
| `'cloud'` | 完整论坛：发帖 / 图片 / 点赞 / 评论，数据云端共享 | ✅ 是 |
| `'off'` | 彻底关闭（还需手动删 `app.json` → `tabBar.list` 的论坛项） | ❌ 否 |

> ⚠️ **提审前必读**：微信审核规则明确禁止「敬请期待 / 功能开发中」类页面，
> 这是最常见的驳回理由之一。`preview` 仅适合内部演示与测试，
> **正式提交审核前请切换到 `'cloud'` 或 `'off'`**。

## 功能模块

| 模块 | 页面 | 说明 | 云开发 |
|------|------|------|-------|
| 首页 | `pages/index` | CDU Logo、标志性建筑剪影、5 个导航卡片 | — |
| 转专业 | `pages/transfer` | 申请条件、流程步骤、截止日期、政策说明 | — |
| 保研政策 | `pages/grad-policy` | 资格要求、评选标准、申请流程、历年数据 | — |
| 校园环境 | `pages/campus` | 教学楼 / 图书馆 / 宿舍 / 食堂 图集 | — |
| 开学必备 | `pages/checklist` | 物品清单（可勾选）、报到流程、注意事项 | — |
| 校园论坛 | `pages/forum` | 预告页 ／ 帖子列表、分类筛选、上拉加载 | 需要 |
| 帖子详情 | `pages/post-detail` | 帖子全文、图片大图、点赞、评论互动 | 需要 |
| 发帖 | `pages/post-create` | 标题 / 正文 / 分类 / 图片上传（最多 9 张） | 需要 |

## 技术栈

- **前端**：微信小程序原生开发（WXML + WXSS + JS）
- **后端**：CloudBase 云开发（数据库 + 存储 + 云函数）
- **设计**：Editorial / Magazine 校园杂志风，CDU 校徽红 `#C0392B`

---

## A · 立即运行（当前 preview 模式，2 步）

### 第 1 步：导入项目

1. 下载并打开 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 选择「导入项目」，目录选本文件夹
3. AppID 会自动读取 `wxf467c7a537758fce`，无需手填

### 第 2 步：编译

点击「编译」即可。首页、转专业、保研、校园环境、开学必备**全部可用**，
论坛显示「即将开放」预告页。

> 导入后若提示「未开通云开发」，忽略即可 —— preview 模式下代码不会调用任何云 API。

---

## B · 启用完整论坛（切到 cloud 模式，5 步）

> 想清楚再做：这一步需要你用微信扫码登录开发者工具，并开通云开发环境。

**先把 `miniprogram/config.js` 第 22 行改成：**

```js
const FORUM_MODE = 'cloud';
```

然后依次完成下面 5 步。

### 第 1 步：开通云开发

1. 工具顶部点击「云开发」按钮
2. 点击「开通」，按提示创建环境（新用户有免费额度）
3. 创建完成后**直接进入下一步** —— 环境 ID 不用手动填

> `miniprogram/config.js` 中 `ENV_ID` 留空时，代码会使用 `DYNAMIC_CURRENT_ENV`，
> 自动指向当前默认环境。只有当你有多个环境需要指定时，才需要把环境 ID 填进去。

### 第 2 步：部署云函数

在开发者工具左侧资源管理器中，依次右键这三个文件夹 →「**上传并部署：云端安装依赖**」：

```
cloudfunctions/getOpenId     获取用户 OPENID
cloudfunctions/initDB        一键建集合 + 写示例数据（只需跑一次）
cloudfunctions/postAction    点赞 / 评论 / 浏览计数
```

### 第 3 步：一键初始化数据库

右键 `cloudfunctions/initDB` →「**云端测试**」，事件参数保持 `{}`，点击运行。

成功后会返回类似结果：

```json
{
  "success": true,
  "collections": [
    { "name": "cdu_posts", "status": "created" },
    { "name": "cdu_comments", "status": "created" },
    { "name": "cdu_likes", "status": "created" }
  ],
  "seed": { "skipped": false, "inserted": 4 }
}
```

三个集合自动建好，并写入 4 条示例帖子，论坛首次打开就有内容。

> 不想要示例数据？事件参数改成 `{"seed": false}` 即可只建集合。
> 重复运行是安全的：集合已存在会返回 `exists`，已有帖子则跳过示例数据。

### 第 4 步：配置安全规则

打开 [`cloudbase/security-rules.md`](./cloudbase/security-rules.md)，
把三段 JSON 分别粘贴到对应集合的「权限设置 → 自定义安全规则」中。

同时把**云存储**权限设为「所有用户可读，仅创建者可读写」，用于论坛图片。

### 第 5 步：编译预览

点击「编译」在模拟器中查看，点击「预览」扫码真机测试。
论坛 Tab 此时应显示帖子列表（含 4 条示例帖），可发帖、点赞、评论。

---

## 项目结构

```
├── project.config.json          # 项目配置（AppID 已填）
├── miniprogram/                 # 小程序源码
│   ├── config.js                # ★ 论坛模式开关 / 环境 ID / 集合名 / 分类
│   ├── app.js / app.json / app.wxss
│   ├── pages/                   # 8 个页面
│   ├── components/              # 3 个组件 (post-card, image-uploader, comment-item)
│   ├── utils/                   # 3 个工具模块 (db, time, upload)
│   ├── data/                    # 4 个静态数据文件
│   └── images/tabbar/           # 10 个 tabBar 图标
├── cloudfunctions/              # 3 个云函数
│   ├── getOpenId/
│   ├── initDB/
│   └── postAction/
├── cloudbase/
│   └── security-rules.md        # 数据库与存储安全规则
└── scripts/
    └── generate_icons.py        # tabBar 图标生成脚本
```

## 数据库结构

### cdu_posts（帖子）

| 字段 | 类型 | 说明 |
|------|------|------|
| `_id` | string | 自动生成 |
| `_openid` | string | SDK 自动填充 |
| `title` | string | 标题（≤50 字） |
| `content` | string | 正文（≤5000 字） |
| `category` | string | `academic` / `life` / `events` / `help` / `other` |
| `images` | Array | 图片 fileID 数组（≤9 张） |
| `comment_count` | number | 评论数（云函数维护） |
| `like_count` | number | 点赞数（云函数维护） |
| `view_count` | number | 浏览数（云函数维护） |
| `created_at` | Date | 创建时间（列表按此倒序） |
| `updated_at` | Date | 更新时间 |

### cdu_comments（评论）

| 字段 | 类型 | 说明 |
|------|------|------|
| `_id` | string | 自动生成 |
| `_openid` | string | 云函数写入 |
| `post_id` | string | 关联帖子 ID |
| `content` | string | 评论内容（≤500 字） |
| `created_at` | Date | 创建时间 |

### cdu_likes（点赞记录）

| 字段 | 类型 | 说明 |
|------|------|------|
| `_id` | string | 自动生成 |
| `_openid` | string | 云函数写入 |
| `target_id` | string | 帖子 ID |
| `target_type` | string | 固定为 `post` |
| `created_at` | Date | 创建时间 |

## 自定义内容

| 想改什么 | 改哪个文件 |
|----------|-----------|
| 转专业政策 | `miniprogram/data/transfer.json` |
| 保研政策与历年数据 | `miniprogram/data/grad-policy.json` |
| 校园场景配置 | `miniprogram/data/campus-scenes.json` |
| 开学必备清单 | `miniprogram/data/checklist.json` |
| 论坛分类 | `miniprogram/config.js` + `forum.js` / `post-create.js` / `post-card.js` |
| 主题配色 | `miniprogram/app.wxss` 顶部的 CSS 变量 |

校园环境页目前使用 CSS 渐变绘制的建筑占位图，拿到实拍照片后可替换 `campus.wxml`
中的场景块为 `<image>` 标签。

## 常见问题

**论坛点进去只有「即将开放」页面**
→ 正常，当前是 `preview` 模式。想启用完整论坛，见上面「B · 启用完整论坛」。

**改了 `FORUM_MODE` 但页面没变**
→ 开发者工具点「编译」重新构建；仍不生效则「清缓存 → 全部清除」后再编译。

**preview 模式下会不会偷偷调用云开发**
→ 不会。`app.js` 检测到非 `cloud` 模式直接跳过 `wx.cloud.init()`，
　 `utils/db.js` 与 `utils/upload.js` 的云 API 都写在函数体内，不调用就不执行。

**论坛提示「数据库集合尚未创建」**
→ 第 4 步的 `initDB` 云函数还没运行，或运行失败。检查云函数部署状态。

**点赞 / 评论报错**
→ `postAction` 云函数未部署。这两个操作必须走云函数，原因见 `cloudbase/security-rules.md`。

**图片上传失败**
→ 云存储权限未配置，设为「所有用户可读，仅创建者可读写」。

**论坛整页提示「云开发环境尚未初始化」**
→ 第 2 步的云开发没开通，或基础库版本低于 2.2.3（在「详情 → 本地设置」中调整）。
