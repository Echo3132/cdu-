// pages/forum/forum.js — 论坛列表页
// 支持两种运行模式，由 config.js 的 FORUM_MODE 决定：
//   'preview' → 渲染「即将开放」预告页，不触碰任何云开发 API
//   'cloud'   → 渲染完整论坛，走 CloudBase 数据库
const config = require('../../config.js');
const { getPosts } = require('../../utils/db.js');

const CATEGORIES = config.POST_CATEGORIES;

Page({
  data: {
    forumMode: config.FORUM_MODE,
    previewFeatures: config.FORUM_PREVIEW_FEATURES,
    categories: CATEGORIES,
    activeCategory: 'all',
    posts: [],
    page: 1,
    hasMore: true,
    loading: false,
    cloudError: '',   // 云环境异常时的提示文案
  },

  /** 当前是否为云端论坛模式 */
  isCloudMode() {
    return this.data.forumMode === 'cloud';
  },

  onLoad() {
    if (!this.isCloudMode()) return;
    this.loadPosts();
  },

  onShow() {
    if (!this.isCloudMode()) return;
    // 从发帖页返回时刷新列表
    if (this.data.posts.length > 0) {
      this.setData({ page: 1, posts: [] });
      this.loadPosts();
    }
  },

  onPullDownRefresh() {
    if (!this.isCloudMode()) {
      wx.stopPullDownRefresh();
      return;
    }
    this.setData({ page: 1, posts: [] });
    this.loadPosts().finally(() => {
      wx.stopPullDownRefresh();
    });
  },

  onReachBottom() {
    if (!this.isCloudMode()) return;
    if (!this.data.hasMore || this.data.loading) return;
    this.setData({ page: this.data.page + 1 });
    this.loadPosts();
  },

  async loadPosts() {
    // 云环境未就绪：直接给出引导，避免白屏和无意义的报错弹窗
    const app = getApp();
    if (app && app.globalData && app.globalData.cloudReady === false) {
      this.setData({
        loading: false,
        cloudError: '云开发环境尚未初始化，请在微信开发者工具中开通「云开发」后重试',
      });
      return;
    }

    this.setData({ loading: true });
    try {
      const res = await getPosts({
        page: this.data.page,
        pageSize: 10,
        category: this.data.activeCategory,
      });
      const posts = this.data.page === 1 ? res.list : [...this.data.posts, ...res.list];
      this.setData({ posts, hasMore: res.hasMore, cloudError: '' });
    } catch (err) {
      console.error('加载帖子失败:', err);
      const msg = String((err && (err.errMsg || err.message)) || err);
      // 集合不存在 → 提示先跑 initDB；其余情况按网络异常处理
      if (msg.indexOf('collection not exists') > -1 || msg.indexOf('-502005') > -1) {
        this.setData({
          cloudError: '数据库集合尚未创建，请先在云开发中部署并运行 initDB 云函数',
        });
      } else if (this.data.page === 1) {
        this.setData({ cloudError: '加载失败，请下拉刷新重试' });
      } else {
        wx.showToast({ title: '加载失败', icon: 'none' });
      }
    } finally {
      this.setData({ loading: false });
    }
  },

  /** 点击错误提示重新加载 */
  onRetry() {
    this.setData({ page: 1, posts: [], cloudError: '' });
    this.loadPosts();
  },

  onCategoryChange(e) {
    const key = e.currentTarget.dataset.key;
    this.setData({
      activeCategory: key,
      page: 1,
      posts: [],
    });
    this.loadPosts();
  },

  goPostDetail(e) {
    const id = e.detail.id;
    wx.navigateTo({
      url: `/pages/post-detail/post-detail?id=${id}`,
    });
  },

  onCreatePost() {
    const app = getApp();
    if (app && app.globalData && app.globalData.cloudReady === false) {
      wx.showModal({
        title: '云开发未就绪',
        content: '发帖需要云开发支持，请先在微信开发者工具中开通云开发并部署云函数。',
        showCancel: false,
        confirmText: '知道了',
      });
      return;
    }
    wx.navigateTo({
      url: '/pages/post-create/post-create',
    });
  },

  // ===== 预告页交互 =====

  /** 预告页 → 前往校园环境 */
  goCampus() {
    wx.switchTab({ url: '/pages/campus/campus' });
  },

  /** 预告页 → 前往开学必备 */
  goChecklist() {
    wx.switchTab({ url: '/pages/checklist/checklist' });
  },

  onShareAppMessage() {
    return {
      title: '成都大学校园论坛 · 即将开放',
      path: '/pages/index/index',
    };
  },
});
