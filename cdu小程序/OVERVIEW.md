# 成都大学互动小程序 — 开发成果概览

基于 **微信小程序 + CloudBase** 开发的校园互动平台，已完整实现需求中的全部功能模块。

## 交付内容（67 个文件）

| 类别 | 文件 | 状态 |
|------|------|------|
| 项目配置 | project.config.json、sitemap.json | ✅ |
| 应用入口 | app.js、app.json、app.wxss | ✅ |
| 首页 | pages/index（4 件套） | ✅ CDU Logo + 建筑剪影 + 5 导航卡片 |
| 转专业 | pages/transfer（4 件套） | ✅ 条件/流程时间线/截止提示/政策 |
| 保研政策 | pages/grad-policy（4 件套） | ✅ 资格/评选权重表/流程/历年数据 |
| 校园环境 | pages/campus（4 件套） | ✅ 4 类分区 + CSS 建筑场景占位图 |
| 校园论坛 | pages/forum、post-detail、post-create | ✅ 列表/详情/发帖 三页闭环 |
| 开学必备 | pages/checklist（4 件套） | ✅ 可勾选清单/报到流程/注意事项 |
| 组件 | post-card、image-uploader、comment-item | ✅ |
| 工具 | utils/db.js、time.js、upload.js | ✅ |
| 数据 | data/*.json（4 个） | ✅ |
| 云函数 | cloudfunctions/getOpenId | ✅ |
| 图标 | images/tabbar/*.png（10 个） | ✅ Python 生成 |
| 文档 | README.md | ✅ 8 步配置指南 |

## 功能实现对照

1. **首页 Logo 与建筑** — CDU 文字标识 + 圆形 Logo + CSS 绘制教学楼/钟楼/图书馆剪影 ✅
2. **导航按钮** — 5 个 tabBar 标签（首页/转专业/保研/校园/论坛）+ 开学必备从首页卡片进入 ✅
3. **底部导航栏切换** — tabBar 原生切换 + 开学必备 navigateTo ✅
4. **校色统一** — 全局 CSS 变量体系，CDU 校徽红 `#C0392B` 贯穿全站 ✅
5. **主流屏幕适配** — rpx 单位 + flex 布局，覆盖主流手机尺寸 ✅

## 论坛核心能力
- 帖子分页加载（cursor + count）、分类筛选、下拉刷新、上拉加载
- 发帖支持最多 9 张图片（`wx.chooseMedia` → `wx.cloud.uploadFile` → fileID）
- 详情页图片大图预览、乐观更新点赞（失败自动回滚）、评论互动
- 天然免登录：`_openid` 由 CloudBase SDK 自动注入

## 质量校验
- 16 个 JS 文件 `node --check` 语法校验：全部通过
- 19 个 JSON 文件 `JSON.parse` 校验：全部通过
- WXML / WXSS 类名逐一核对：完全匹配

## 运行前必做配置
1. 微信公众平台获取 **AppID** → 填入 `project.config.json` 的 `appid`
2. 微信开发者工具开通云开发 → 获取 **环境 ID** → 填入 `miniprogram/app.js` 的 `env`
3. 云开发控制台创建 3 个集合：`cdu_posts`、`cdu_comments`、`cdu_likes`
4. 配置集合安全规则（见 README）
5. 右键部署 `getOpenId` 云函数
6. 编译预览

## 待替换项
- 校园环境页为 CSS 占位图，后续可替换为成都大学实拍照片
- 静态文案在 `miniprogram/data/*.json` 中，可随时修改
