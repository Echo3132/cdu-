// pages/index/index.js — 首页逻辑
const config = require('../../config.js');

const FORUM_MODE = config.FORUM_MODE;

Page({
  data: {
    // 'off' 时首页不再展示论坛入口卡片
    showForumCard: FORUM_MODE !== 'off',
    // 'preview' 时卡片显示「即将开放」角标
    forumComing: FORUM_MODE === 'preview',
  },

  goTransfer() {
    wx.switchTab({ url: '/pages/transfer/transfer' });
  },

  goGradPolicy() {
    wx.switchTab({ url: '/pages/grad-policy/grad-policy' });
  },

  goCampus() {
    wx.switchTab({ url: '/pages/campus/campus' });
  },

  // 开学必备已升为 tabBar 页面，必须用 switchTab
  goChecklist() {
    wx.switchTab({ url: '/pages/checklist/checklist' });
  },

  goForum() {
    if (FORUM_MODE === 'off') return;
    wx.switchTab({ url: '/pages/forum/forum' });
  },

  onShareAppMessage() {
    return {
      title: '爱在成大 — 转专业 / 保研 / 校园环境 / 开学必备',
      path: '/pages/index/index',
    };
  },
});
