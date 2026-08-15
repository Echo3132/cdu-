// utils/db.js — 数据库操作封装

/**
 * 获取数据库实例和命令
 */
function getDB() {
  return wx.cloud.database();
}

function getCmd() {
  return wx.cloud.database().command;
}

/**
 * 获取帖子列表（分页 + 分类筛选）
 * @param {object} options - { page, pageSize, category }
 */
async function getPosts(options = {}) {
  const db = getDB();
  const { page = 1, pageSize = 10, category = 'all' } = options;
  const skip = (page - 1) * pageSize;

  let query = db.collection('cdu_posts');
  if (category && category !== 'all') {
    query = query.where({ category });
  }

  // 获取总数
  const countResult = await query.count();
  const total = countResult.total;

  // 获取分页数据
  const result = await query
    .orderBy('created_at', 'desc')
    .skip(skip)
    .limit(pageSize)
    .get();

  return {
    list: result.data,
    total,
    page,
    pageSize,
    hasMore: skip + result.data.length < total,
  };
}

/**
 * 获取单个帖子
 */
async function getPost(postId) {
  const db = getDB();
  const res = await db.collection('cdu_posts').doc(postId).get();
  return res.data;
}

/**
 * 创建帖子
 */
async function createPost(data) {
  const db = getDB();
  const res = await db.collection('cdu_posts').add({
    data: {
      title: data.title,
      content: data.content,
      category: data.category,
      images: data.images || [],
      comment_count: 0,
      like_count: 0,
      view_count: 0,
      created_at: new Date(),
      updated_at: new Date(),
    },
  });
  return res._id;
}

/**
 * 获取帖子评论（分页）
 */
async function getComments(postId, page = 1, pageSize = 20) {
  const db = getDB();
  const skip = (page - 1) * pageSize;

  const countResult = await db
    .collection('cdu_comments')
    .where({ post_id: postId })
    .count();
  const total = countResult.total;

  const res = await db
    .collection('cdu_comments')
    .where({ post_id: postId })
    .orderBy('created_at', 'asc')
    .skip(skip)
    .limit(pageSize)
    .get();

  return {
    list: res.data,
    total,
    hasMore: skip + res.data.length < total,
  };
}

/**
 * 调用 postAction 云函数
 * 帖子的 like_count / comment_count / view_count 属于「别人的文档」，
 * 在「仅创建者可写」的安全规则下小程序端改不了，必须走云函数。
 */
async function callPostAction(action, payload = {}) {
  const res = await wx.cloud.callFunction({
    name: 'postAction',
    data: { action, ...payload },
  });
  const result = (res && res.result) || {};
  if (!result.success) {
    throw new Error(result.error || '操作失败');
  }
  return result;
}

/**
 * 添加评论 + 更新帖子评论数（云函数完成，保证 _openid 可信）
 */
async function addComment(postId, content) {
  const result = await callPostAction('addComment', { postId, content });
  return result.commentId;
}

/**
 * 检查当前用户是否已点赞
 */
async function checkUserLike(targetId) {
  const db = getDB();
  const res = await db
    .collection('cdu_likes')
    .where({ target_id: targetId, target_type: 'post' })
    .count();
  return res.total > 0;
}

/**
 * 切换点赞状态（云函数完成，避免重复点赞与计数越权）
 * @returns {Promise<boolean>} 操作后的点赞状态
 */
async function toggleLike(postId) {
  const result = await callPostAction('toggleLike', { postId });
  return result.liked;
}

/**
 * 增加浏览量（静默，失败不打扰用户）
 */
function incrementViews(postId) {
  callPostAction('incrementView', { postId }).catch(() => {});
}

module.exports = {
  getDB,
  getCmd,
  callPostAction,
  getPosts,
  getPost,
  createPost,
  getComments,
  addComment,
  checkUserLike,
  toggleLike,
  incrementViews,
};
