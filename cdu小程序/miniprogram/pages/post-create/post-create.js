// pages/post-create/post-create.js — 发帖页
const { createPost } = require('../../utils/db.js');

const CATEGORIES = [
  { key: 'academic', label: '学术交流' },
  { key: 'life', label: '校园生活' },
  { key: 'events', label: '社团活动' },
  { key: 'help', label: '求助问答' },
  { key: 'other', label: '其他' },
];

Page({
  data: {
    title: '',
    content: '',
    category: '',
    images: [],
    categories: CATEGORIES,
    titleLength: 0,
    contentLength: 0,
    canSubmit: false,
    submitting: false,
  },

  onTitleInput(e) {
    const title = e.detail.value;
    this.setData({ title, titleLength: title.length });
    this.updateCanSubmit();
  },

  onContentInput(e) {
    const content = e.detail.value;
    this.setData({ content, contentLength: content.length });
    this.updateCanSubmit();
  },

  onCategorySelect(e) {
    this.setData({ category: e.currentTarget.dataset.key });
    this.updateCanSubmit();
  },

  onImagesChange(e) {
    this.setData({ images: e.detail.fileIDs });
  },

  updateCanSubmit() {
    const { title, content, category } = this.data;
    const canSubmit = title.trim().length > 0 &&
                      content.trim().length > 0 &&
                      category !== '';
    this.setData({ canSubmit });
  },

  async onSubmit() {
    if (!this.data.canSubmit || this.data.submitting) return;

    // 验证
    if (this.data.title.trim().length > 50) {
      wx.showToast({ title: '标题不能超过50字', icon: 'none' });
      return;
    }
    if (this.data.content.trim().length > 5000) {
      wx.showToast({ title: '内容不能超过5000字', icon: 'none' });
      return;
    }

    this.setData({ submitting: true });
    wx.showLoading({ title: '发布中...' });

    try {
      await createPost({
        title: this.data.title.trim(),
        content: this.data.content.trim(),
        category: this.data.category,
        images: this.data.images,
      });

      wx.hideLoading();
      wx.showToast({ title: '发布成功', icon: 'success' });

      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    } catch (err) {
      wx.hideLoading();
      wx.showToast({ title: '发布失败，请重试', icon: 'none' });
      console.error('发布帖子失败:', err);
    } finally {
      this.setData({ submitting: false });
    }
  },
});
