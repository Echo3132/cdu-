// initDB — 一键初始化数据库集合与示例数据
// 用法：微信开发者工具 → 云函数 initDB → 右键「云端测试」，事件参数填 {} 即可
const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

const db = cloud.database();

const COLLECTIONS = ['cdu_posts', 'cdu_comments', 'cdu_likes'];

/** 创建集合（已存在则忽略错误码 -501001 / ResourceUnavailable） */
async function ensureCollection(name) {
  try {
    await db.createCollection(name);
    return { name, status: 'created' };
  } catch (err) {
    const msg = String((err && err.errMsg) || err);
    if (msg.indexOf('already exists') > -1 || msg.indexOf('-501001') > -1) {
      return { name, status: 'exists' };
    }
    return { name, status: 'failed', error: msg };
  }
}

/**
 * 示例帖子，避免首次进入论坛是一片空白
 * 字段严格对齐 miniprogram/utils/db.js 的 createPost()
 */
function buildSeedPosts(openid) {
  const now = Date.now();
  const at = (hoursAgo) => new Date(now - hoursAgo * 3600 * 1000);

  const raw = [
    {
      title: '欢迎来到成都大学校园论坛',
      content:
        '这里是同学们自由交流的地方 —— 学习心得、校园生活、社团活动、求助问答，都可以在这里发布。\n\n发帖前请注意：\n1. 遵守法律法规与校规校纪\n2. 不发布广告、人身攻击等内容\n3. 涉及交易请自行核实，注意财产安全\n\n祝大家在成大度过充实的四年！',
      category: 'life',
      like_count: 12,
      view_count: 88,
      hoursAgo: 1,
    },
    {
      title: '转专业的同学看过来，我的经验分享',
      content:
        '去年成功完成转专业，说几点实用的：\n\n1. 大一绩点非常关键，尽量保持在专业前 30%\n2. 提前联系目标学院的老师了解考核重点\n3. 笔试主要考目标专业的基础课，面试看综合表达\n4. 申请材料一定要在截止日期前提交，学校不接受补交\n\n具体政策以「转专业」页面的说明为准，有问题可以在下面留言。',
      category: 'academic',
      like_count: 36,
      view_count: 210,
      hoursAgo: 5,
    },
    {
      title: '新生报到需要带什么？一份亲测清单',
      content:
        '学校超市什么都有，其实不用大包小包背过来。真正建议提前准备的是：\n\n· 身份证、录取通知书、档案（这些千万别忘）\n· 一寸 / 两寸证件照各 10 张\n· 常用药品（换季容易感冒）\n· 插线板（宿舍插座位置不一定顺手）\n\n床上用品学校统一发，被褥不用自己扛。详细清单可以看「开学必备」页面。',
      category: 'help',
      like_count: 24,
      view_count: 156,
      hoursAgo: 26,
    },
    {
      title: '本周社团招新汇总，感兴趣的别错过',
      content:
        '这周在学生活动中心门口摆摊的社团挺多的，大致整理一下：\n\n· 摄影协会 —— 有器材可借用，周末外拍活动多\n· 辩论队 —— 需要面试，训练强度较大但成长很快\n· 志愿服务队 —— 可累计志愿时长\n· 各类球类社团 —— 基本随到随报\n\n建议最多报两个，贪多真的顾不过来。',
      category: 'events',
      like_count: 18,
      view_count: 132,
      hoursAgo: 50,
    },
  ];

  return raw.map((item) => ({
    _openid: openid,
    title: item.title,
    content: item.content,
    category: item.category,
    images: [],
    comment_count: 0,
    like_count: item.like_count,
    view_count: item.view_count,
    created_at: at(item.hoursAgo),
    updated_at: at(item.hoursAgo),
  }));
}

exports.main = async (event) => {
  const wxContext = cloud.getWXContext();
  const openid = wxContext.OPENID || 'system';

  // 1. 创建集合
  const collectionResults = [];
  for (const name of COLLECTIONS) {
    collectionResults.push(await ensureCollection(name));
  }

  // 2. 写入示例数据（仅当 cdu_posts 为空且未显式跳过时）
  let seedResult = { skipped: true, reason: 'seed=false' };
  if (event && event.seed !== false) {
    try {
      const countRes = await db.collection('cdu_posts').count();
      if (countRes.total > 0) {
        seedResult = { skipped: true, reason: `已有 ${countRes.total} 条帖子，跳过示例数据` };
      } else {
        const posts = buildSeedPosts(openid);
        const ids = [];
        for (const post of posts) {
          const addRes = await db.collection('cdu_posts').add({ data: post });
          ids.push(addRes._id);
        }
        seedResult = { skipped: false, inserted: ids.length, ids };
      }
    } catch (err) {
      seedResult = { skipped: true, reason: String((err && err.errMsg) || err) };
    }
  }

  return {
    success: true,
    env: wxContext.ENV,
    openid,
    collections: collectionResults,
    seed: seedResult,
    nextStep:
      '请到云开发控制台 → 数据库 → 各集合 → 权限设置，将 cdu_posts / cdu_comments 设为「所有用户可读，仅创建者可写」，cdu_likes 设为「仅创建者可读写」',
  };
};
