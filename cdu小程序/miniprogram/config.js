// config.js — 全局配置（唯一需要你手动改的地方）

/**
 * ★ 论坛运行模式 —— 本项目唯一的功能总开关
 *
 * 'preview'  待开发预告页（当前）
 *            论坛 Tab 保留，点进去是「即将开放」介绍页。
 *            完全不依赖云开发，导入微信开发者工具即可运行，零配置。
 *
 * 'cloud'    完整云开发论坛
 *            发帖 / 图片上传 / 点赞 / 评论全部可用，数据云端共享。
 *            前置条件：开通云开发 + 部署 getOpenId、initDB、postAction 三个云函数。
 *            切换步骤见 README.md「启用论坛」章节。
 *
 * 'off'      彻底关闭论坛
 *            需同时手动删除 app.json → tabBar.list 中的论坛项。
 *
 * ⚠ 提交微信审核前请注意：审核规则明确禁止「敬请期待 / 功能开发中」类页面，
 *   preview 模式仅适合内部演示与测试。正式提审前请切换到 'cloud' 或 'off'。
 */
const FORUM_MODE = 'off';

/**
 * CloudBase 云开发环境 ID
 *
 * 留空 ''  → 自动使用微信开发者工具当前选中的默认环境（推荐，多数情况无需修改）
 * 填入 ID  → 强制使用指定环境，例如 'cdu-campus-3g8xk2p9a1b2c3d4'
 *
 * 环境 ID 获取方式：微信开发者工具 → 云开发 → 设置 → 环境 ID
 */
const ENV_ID = '';

/** 小程序 AppID（仅作记录，实际生效的是 project.config.json 中的配置） */
const APPID = 'wxf467c7a537758fce';

/** 数据库集合名 */
const COLLECTIONS = {
  POSTS: 'cdu_posts',
  COMMENTS: 'cdu_comments',
  LIKES: 'cdu_likes',
};

/** 论坛帖子分类（与 forum.js / post-create.js / post-card.js 保持一致） */
const POST_CATEGORIES = [
  { key: 'all', label: '全部' },
  { key: 'academic', label: '学术交流' },
  { key: 'life', label: '校园生活' },
  { key: 'events', label: '社团活动' },
  { key: 'help', label: '求助问答' },
  { key: 'other', label: '其他' },
];

/** 论坛预告页展示的功能清单 */
const FORUM_PREVIEW_FEATURES = [
  { icon: '写', title: '自由发帖', desc: '学术交流、校园生活、求助问答，五大分类随手发布' },
  { icon: '图', title: '图文并茂', desc: '单帖最多支持 9 张图片，点击即可查看大图' },
  { icon: '赞', title: '点赞互动', desc: '为喜欢的内容点赞，让优质分享被更多同学看到' },
  { icon: '评', title: '评论回复', desc: '在帖子下留言讨论，和同学交换观点' },
];

module.exports = {
  FORUM_MODE,
  ENV_ID,
  APPID,
  COLLECTIONS,
  POST_CATEGORIES,
  FORUM_PREVIEW_FEATURES,
};
