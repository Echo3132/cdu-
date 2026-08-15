// pages/checklist/checklist.js
const checklistData = require('../../data/checklist.js');

Page({
  data: {
    checklistData,
    checkedItems: {},
  },

  onLoad() {
    this.setData({ checklistData });
  },

  toggleCheck(e) {
    const key = e.currentTarget.dataset.key;
    const checkedItems = this.data.checkedItems;
    checkedItems[key] = !checkedItems[key];
    this.setData({ checkedItems });
  },
});
