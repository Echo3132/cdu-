// postAction — 帖子互动统一入口（点赞 / 评论 / 浏览计数）
//
// 为什么需要这个云函数：
// cdu_posts 的安全规则是「仅创建者可写」，小程序端无法直接更新别人帖子的
// like_count / comment_count / view_count。云函数以管理员权限运行，可以安全地
// 完成这些计数更新，同时保证 _openid 由服务端写入，无法伪造。
const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();
const _ = db.command;

const POSTS = 'cdu_posts';
const COMMENTS = 'cdu_comments';
const LIKES = 'cdu_likes';

const MAX_COMMENT_LEN = 500;

/** 切换点赞：已赞则取消，未赞则点赞 */
async function toggleLike(openid, postId) {
  const existing = await db
    .collection(LIKES)
    .where({ _openid: openid, target_id: postId, target_type: 'post' })
    .get();

  const liked = existing.data.length > 0;

  if (liked) {
    await db.collection(LIKES).doc(existing.data[0]._id).remove();
    await db.collection(POSTS).doc(postId).update({ data: { like_count: _.inc(-1) } });
  } else {
    await db.collection(LIKES).add({
      data: {
        _openid: openid,
        target_id: postId,
        target_type: 'post',
        created_at: new Date(),
      },
    });
    await db.collection(POSTS).doc(postId).update({ data: { like_count: _.inc(1) } });
  }

  // 回传最新计数，前端可用于校正乐观更新
  const post = await db.collection(POSTS).doc(postId).field({ like_count: true }).get();
  return {
    liked: !liked,
    like_count: (post.data && post.data.like_count) || 0,
  };
}

/** 添加评论，并同步帖子评论数 */
async function addComment(openid, postId, content) {
  const text = String(content || '').trim();
  if (!text) {
    return { error: '评论内容不能为空' };
  }
  if (text.length > MAX_COMMENT_LEN) {
    return { error: `评论最多 ${MAX_COMMENT_LEN} 字` };
  }

  const res = await db.collection(COMMENTS).add({
    data: {
      _openid: openid,
      post_id: postId,
      content: text,
      created_at: new Date(),
    },
  });

  await db.collection(POSTS).doc(postId).update({ data: { comment_count: _.inc(1) } });

  return { commentId: res._id };
}

/** 浏览计数（静默，失败不影响主流程） */
async function incrementView(postId) {
  try {
    await db.collection(POSTS).doc(postId).update({ data: { view_count: _.inc(1) } });
    return { ok: true };
  } catch (err) {
    return { ok: false };
  }
}

exports.main = async (event) => {
  const openid = cloud.getWXContext().OPENID;
  const { action, postId, content } = event || {};

  if (!openid) {
    return { success: false, error: '未获取到用户身份' };
  }
  if (!postId) {
    return { success: false, error: '缺少 postId' };
  }

  try {
    let data;
    switch (action) {
      case 'toggleLike':
        data = await toggleLike(openid, postId);
        break;
      case 'addComment':
        data = await addComment(openid, postId, content);
        break;
      case 'incrementView':
        data = await incrementView(postId);
        break;
      default:
        return { success: false, error: `未知操作：${action}` };
    }

    if (data && data.error) {
      return { success: false, error: data.error };
    }
    return { success: true, ...data };
  } catch (err) {
    console.error('[postAction] 执行失败：', action, err);
    return { success: false, error: String((err && err.errMsg) || err) };
  }
};
