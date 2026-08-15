// pages/grad-policy/grad-policy.js
const gradData = require('../../data/grad-policy.js');

Page({
  data: {
    data: gradData,
  },

  onLoad() {
    this.setData({ data: gradData });
  },
});
