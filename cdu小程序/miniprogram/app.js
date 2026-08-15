// app.js — 成都大学互动小程序入口
const config = require('./config.js');

App({
  onLaunch() {
    this.initCloud();
  },

  /**
   * 初始化 CloudBase 云开发
   * ENV_ID 留空时使用 DYNAMIC_CURRENT_ENV，自动指向开发者工具当前默认环境
   */
  initCloud() {
    // 论坛未启用云端模式时，整个小程序不依赖云开发，直接跳过初始化
    if (config.FORUM_MODE !== 'cloud') {
      this.globalData.cloudReady = false;
      console.info(`[CDU] 当前论坛模式：${config.FORUM_MODE}，已跳过云开发初始化`);
      return;
    }

    if (!wx.cloud) {
      console.error('[CloudBase] 基础库版本过低，请使用 2.2.3 或以上版本');
      this.globalData.cloudReady = false;
      return;
    }

    try {
      wx.cloud.init({
        env: config.ENV_ID || wx.cloud.DYNAMIC_CURRENT_ENV,
        traceUser: true,
      });
      this.globalData.cloudReady = true;
      console.info('[CloudBase] 初始化成功，环境：', config.ENV_ID || 'DYNAMIC_CURRENT_ENV');
    } catch (err) {
      this.globalData.cloudReady = false;
      console.error('[CloudBase] 初始化失败，论坛功能将不可用：', err);
    }
  },

  /**
   * 获取当前用户 OPENID（带缓存，避免重复调用云函数）
   * @returns {Promise<string|null>}
   */
  async getOpenId() {
    if (this.globalData.openid) return this.globalData.openid;
    if (!this.globalData.cloudReady) return null;

    try {
      const res = await wx.cloud.callFunction({ name: 'getOpenId' });
      const openid = res && res.result && res.result.openid;
      if (openid) {
        this.globalData.openid = openid;
        wx.setStorageSync('cdu_openid', openid);
      }
      return openid || null;
    } catch (err) {
      console.error('[CloudBase] 获取 openid 失败：', err);
      return null;
    }
  },

  globalData: {
    userInfo: null,
    openid: null,
    cloudReady: false,
    forumMode: config.FORUM_MODE,
  },
});
