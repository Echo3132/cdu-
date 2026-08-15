// pages/campus/campus.js
const campusData = require('../../data/campus-scenes.js');

Page({
  data: {
    categories: campusData.categories,
    activeCategory: 'teaching',
    currentScenes: [],
  },

  onLoad() {
    this.setData({
      currentScenes: campusData.categories[0].scenes,
    });
  },

  switchCategory(e) {
    const key = e.currentTarget.dataset.key;
    const category = this.data.categories.find(c => c.key === key);
    this.setData({
      activeCategory: key,
      currentScenes: category ? category.scenes : [],
    });
  },

  previewScene(e) {
    // 由于是 CSS 占位图，暂不支持全屏预览
    wx.showToast({
      title: '实景照片待更新',
      icon: 'none',
      duration: 1500,
    });
  },
});
