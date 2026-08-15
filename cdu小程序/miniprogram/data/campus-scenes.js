// data/campus-scenes.js — 由 campus-scenes.json 转换而来，避免微信小程序 require .json 解析失败
module.exports = {
  "categories": [
    {
      "key": "teaching",
      "label": "教学楼",
      "scenes": [
        {
          "name": "第一教学楼",
          "desc": "学校最老的教学楼之一，承载着数代学子的求学记忆",
          "gradient": "linear-gradient(135deg, #C0392B 0%, #E67E22 50%, #FDF6E3 100%)",
          "shape": "building-wide"
        },
        {
          "name": "综合楼",
          "desc": "现代化多媒体教室集中地，配备智能教学设备",
          "gradient": "linear-gradient(135deg, #E67E22 0%, #D4AC0D 50%, #FDF6E3 100%)",
          "shape": "building-tall"
        },
        {
          "name": "实验楼",
          "desc": "理工科实验教学中心，拥有先进实验室设施",
          "gradient": "linear-gradient(135deg, #3D2817 0%, #C0392B 50%, #E67E22 100%)",
          "shape": "building-block"
        }
      ]
    },
    {
      "key": "library",
      "label": "图书馆",
      "scenes": [
        {
          "name": "主图书馆",
          "desc": "藏书丰富，自习氛围浓厚，期末复习首选去处",
          "gradient": "linear-gradient(135deg, #C0392B 0%, #6B4F3A 40%, #FDF6E3 100%)",
          "shape": "building-library"
        },
        {
          "name": "期刊阅览室",
          "desc": "安静舒适的阅读空间，可查阅最新学术期刊",
          "gradient": "linear-gradient(135deg, #D4AC0D 0%, #FDF6E3 50%, #C0392B 100%)",
          "shape": "building-arch"
        }
      ]
    },
    {
      "key": "dormitory",
      "label": "宿舍",
      "scenes": [
        {
          "name": "学生公寓A区",
          "desc": "标准四人间，独立卫浴，空调热水齐全",
          "gradient": "linear-gradient(135deg, #E67E22 0%, #C0392B 50%, #3D2817 100%)",
          "shape": "building-dorm"
        },
        {
          "name": "学生公寓B区",
          "desc": "靠近食堂和运动场，生活便利",
          "gradient": "linear-gradient(135deg, #F39C12 0%, #D4AC0D 50%, #FDF6E3 100%)",
          "shape": "building-dorm2"
        }
      ]
    },
    {
      "key": "canteen",
      "label": "食堂",
      "scenes": [
        {
          "name": "第一食堂",
          "desc": "川菜风味为主，麻辣鲜香，价格亲民",
          "gradient": "linear-gradient(135deg, #C0392B 0%, #E74C3C 50%, #E67E22 100%)",
          "shape": "building-canteen"
        },
        {
          "name": "第二食堂",
          "desc": "南北风味汇聚，冒菜、黄焖鸡、麻辣烫应有尽有",
          "gradient": "linear-gradient(135deg, #E67E22 0%, #D4AC0D 50%, #FDF6E3 100%)",
          "shape": "building-canteen2"
        },
        {
          "name": "清真食堂",
          "desc": "特色民族餐饮窗口，兰州拉面、大盘鸡人气爆棚",
          "gradient": "linear-gradient(135deg, #6B4F3A 0%, #C0392B 50%, #E67E22 100%)",
          "shape": "building-canteen3"
        }
      ]
    }
  ]
};
