// pages/post-detail/post-detail.js — 帖子详情页
const { getPost, getComments, addComment, checkUserLike, toggleLike, incrementViews } = require('../../utils/db.js');
const { getTempURLs } = require('../../utils/upload.js');
const { formatRelativeTime, formatNumber } = require('../../utils/time.js');

const CATEGORY_MAP = {
  academic: '学术交流',
  life: '校园生活',
  events: '社团活动',
  help: '求助问答',
  other: '其他',
};

Page({
  data: {
    post: null,
    comments: [],
    imageUrls: [],
    inputValue: '',
    isLiked: false,
    likeCount: 0,
    commentCount: '0',
    viewCount: '0',
    categoryLabel: '',
    timeText: '',
    commentPage: 1,
    commentHasMore: false,
    commentLoading: false,
  },

  onLoad(options) {
    this.postId = options.id;
    this.loadPost();
    this.loadComments();
    this.checkLike();
    incrementViews(this.postId);
  },

  async loadPost() {
    try {
      const post = await getPost(this.postId);
      if (!post) {
        wx.showToast({ title: '帖子不存在', icon: 'none' });
        setTimeout(() => wx.navigateBack(), 1500);
        return;
      }

      const imageUrls = post.images && post.images.length > 0
        ? await getTempURLs(post.images)
        : [];

      this.setData({
        post,
        imageUrls,
        likeCount: post.like_count || 0,
        commentCount: formatNumber(post.comment_count),
        viewCount: formatNumber(post.view_count),
        categoryLabel: CATEGORY_MAP[post.category] || '其他',
        timeText: formatRelativeTime(post.created_at),
      });
    } catch (err) {
      console.error('加载帖子失败:', err);
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },

  async loadComments() {
    if (this.data.commentLoading || (this.data.commentPage > 1 && !this.data.commentHasMore)) return;

    this.setData({ commentLoading: true });
    try {
      const res = await getComments(this.postId, this.data.commentPage, 20);
      const comments = this.data.commentPage === 1
        ? res.list
        : [...this.data.comments, ...res.list];
      this.setData({
        comments,
        commentHasMore: res.hasMore,
      });
    } catch (err) {
      console.error('加载评论失败:', err);
    } finally {
      this.setData({ commentLoading: false });
    }
  },

  loadMoreComments() {
    this.setData({ commentPage: this.data.commentPage + 1 });
    this.loadComments();
  },

  async checkLike() {
    try {
      const isLiked = await checkUserLike(this.postId);
      this.setData({ isLiked });
    } catch (err) {
      console.error('检查点赞状态失败:', err);
    }
  },

  onCommentInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  async onSubmitComment() {
    const content = this.data.inputValue.trim();
    if (!content) return;
    if (content.length > 1000) {
      wx.showToast({ title: '评论不能超过1000字', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '发送中...' });
    try {
      await addComment(this.postId, content);
      this.setData({
        inputValue: '',
        commentPage: 1,
        comments: [],
      });
      await this.loadComments();

      // 更新评论数
      const post = await getPost(this.postId);
      this.setData({
        commentCount: formatNumber(post.comment_count),
      });

      wx.hideLoading();
      wx.showToast({ title: '评论成功', icon: 'success' });
    } catch (err) {
      wx.hideLoading();
      wx.showToast({ title: '评论失败', icon: 'none' });
      console.error('评论失败:', err);
    }
  },

  async onLikeClick() {
    // 乐观 UI 更新
    const currentLikeCount = this.data.likeCount;
    const newIsLiked = !this.data.isLiked;
    this.setData({
      isLiked: newIsLiked,
      likeCount: newIsLiked ? currentLikeCount + 1 : currentLikeCount - 1,
    });

    try {
      await toggleLike(this.postId);
    } catch (err) {
      // 回滚
      this.setData({
        isLiked: !newIsLiked,
        likeCount: currentLikeCount,
      });
      wx.showToast({ title: '操作失败', icon: 'none' });
      console.error('点赞失败:', err);
    }
  },

  previewImage(e) {
    const index = e.currentTarget.dataset.index;
    wx.previewImage({
      urls: this.data.imageUrls,
      current: this.data.imageUrls[index],
    });
  },
});
