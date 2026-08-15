// components/disclaimer/disclaimer.js — 合规免责声明组件
Component({
  properties: {
    /** banner = 页面顶部警示条；footer = 页面底部声明 */
    type: {
      type: String,
      value: 'banner',
    },
    /** banner 标题 */
    title: {
      type: String,
      value: '信息仅供参考',
    },
    /** banner 正文，留空则使用默认文案 + source */
    text: {
      type: String,
      value: '',
    },
    /** 默认文案中的权威来源表述，如「学校教务处」 */
    source: {
      type: String,
      value: '学校官方渠道',
    },
  },
});
