// pages/transfer/transfer.js
const transferData = require('../../data/transfer.js');

Page({
  data: {
    data: transferData,
  },

  onLoad() {
    this.setData({ data: transferData });
  },
});
