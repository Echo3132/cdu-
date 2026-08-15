// utils/time.js — 时间格式化工具

/**
 * 格式化时间为相对时间
 * @param {Date|string|number} date - 日期对象或时间戳
 * @returns {string} 格式化后的时间字符串
 */
function formatRelativeTime(date) {
  if (!date) return '';

  const d = new Date(date);
  const now = new Date();
  const diff = now - d;

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) {
    return '刚刚';
  } else if (diff < hour) {
    return Math.floor(diff / minute) + '分钟前';
  } else if (diff < day) {
    return Math.floor(diff / hour) + '小时前';
  } else if (diff < 7 * day) {
    return Math.floor(diff / day) + '天前';
  } else {
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day2 = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day2}`;
  }
}

/**
 * 格式化数字（超过万显示 x.x万）
 */
function formatNumber(num) {
  if (num === undefined || num === null) return '0';
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万';
  }
  return String(num);
}

module.exports = {
  formatRelativeTime,
  formatNumber,
};
