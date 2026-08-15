// components/comment-item/comment-item.js
const { formatRelativeTime } = require('../../utils/time.js');

const AVATAR_COLORS = [
  'linear-gradient(135deg, #C0392B, #E67E22)',
  'linear-gradient(135deg, #E67E22, #D4AC0D)',
  'linear-gradient(135deg, #D4AC0D, #C0392B)',
  'linear-gradient(135deg, #3D2817, #6B4F3A)',
  'linear-gradient(135deg, #E74C3C, #C0392B)',
  'linear-gradient(135deg, #6B4F3A, #E67E22)',
];

Component({
  properties: {
    comment: {
      type: Object,
      value: {},
    },
  },

  data: {
    authorName: '匿名用户',
    timeText: '',
    avatarLetter: 'U',
    avatarColor: AVATAR_COLORS[0],
  },

  observers: {
    comment: function (comment) {
      if (!comment) return;
      const openid = comment._openid || '';
      const name = '用户' + openid.substring(0, 4).toUpperCase();
      const letter = name.charAt(0).toUpperCase();
      const colorIndex = openid
        .split('')
        .reduce((sum, c) => sum + c.charCodeAt(0), 0) % AVATAR_COLORS.length;

      this.setData({
        authorName: name,
        timeText: formatRelativeTime(comment.created_at),
        avatarLetter: letter,
        avatarColor: AVATAR_COLORS[colorIndex],
      });
    },
  },
});
