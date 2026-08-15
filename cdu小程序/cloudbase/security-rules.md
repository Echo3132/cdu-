# 数据库安全规则配置

在 **云开发控制台 → 数据库 → 选中集合 → 权限设置 → 自定义安全规则**，粘贴对应 JSON 后保存。

---

## cdu_posts（帖子）

所有人可读，只有作者本人能改删自己的帖子。

```json
{
  "read": true,
  "create": "auth.openid != null",
  "update": "doc._openid == auth.openid",
  "delete": "doc._openid == auth.openid"
}
```

## cdu_comments（评论）

所有人可读，评论由云函数写入。

```json
{
  "read": true,
  "create": "auth.openid != null",
  "update": "doc._openid == auth.openid",
  "delete": "doc._openid == auth.openid"
}
```

## cdu_likes（点赞记录）

点赞记录属于个人隐私数据，只有本人可读写。

```json
{
  "read": "doc._openid == auth.openid",
  "create": "auth.openid != null",
  "update": "doc._openid == auth.openid",
  "delete": "doc._openid == auth.openid"
}
```

---

## 为什么点赞和评论要走云函数

`cdu_posts` 配置为「仅创建者可写」后，小程序端**无法**直接更新别人帖子上的
`like_count` / `comment_count` / `view_count` —— 这些字段所在的文档不属于当前用户。

因此项目把这三类计数更新收敛到 `postAction` 云函数中：

| 操作 | 入口 | 说明 |
|------|------|------|
| 点赞 / 取消赞 | `postAction { action: 'toggleLike' }` | 服务端查重，防止重复点赞刷数据 |
| 发表评论 | `postAction { action: 'addComment' }` | 服务端写入 `_openid`，无法伪造身份 |
| 浏览计数 | `postAction { action: 'incrementView' }` | 静默执行，失败不影响阅读 |

云函数以管理员权限运行，绕过安全规则，同时 `_openid` 由 `cloud.getWXContext()`
从微信服务端取得，客户端改不了，安全性反而更高。

发帖（`createPost`）仍走小程序端直接写入，因为写的是自己的文档，`_openid` 由 SDK
自动填充，符合 `create` 规则。

---

## 云存储权限

**云开发控制台 → 存储 → 权限设置**，选择：

> 所有用户可读，仅创建者可读写

论坛图片上传到 `forum/{YYYY-MM-DD}/{timestamp}_{random}.{ext}` 路径下
（见 `miniprogram/utils/upload.js`）。云存储权限按**上传者身份**判定，与路径无关，
因此这条规则能保证图片人人可看，但只有上传者本人能删除或覆盖。
