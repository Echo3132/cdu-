// components/post-card/post-card.js
const { formatRelativeTime, formatNumber } = require('../../utils/time.js');

const CATEGORY_MAP = {
  academic: '学术交流',
  life: '校园生活',
  events: '社团活动',
  help: '求助问答',
  other: '其他',
};

Component({
  properties: {
    post: {
      type: Object,
      value: {},
    },
  },

  data: {
    categoryLabel: '',
    timeText: '',
    previewContent: '',
    displayImages: [],
    commentCount: '0',
    likeCount: '0',
    viewCount: '0',
  },

  observers: {
    post: function (post) {
      if (!post) return;
      this.setData({
        categoryLabel: CATEGORY_MAP[post.category] || '其他',
        timeText: formatRelativeTime(post.created_at),
        previewContent: post.content ? post.content.substring(0, 100) : '',
        displayImages: (post.images || []).slice(0, 3),
        commentCount: formatNumber(post.comment_count),
        likeCount: formatNumber(post.like_count),
        viewCount: formatNumber(post.view_count),
      });
    },
  },

  methods: {
    onTap() {
      this.triggerEvent('tap', { id: this.data.post._id });
    },
  },
});
