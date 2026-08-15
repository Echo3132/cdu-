// components/image-uploader/image-uploader.js
const { chooseImages, uploadImages, deleteImage } = require('../../utils/upload.js');

Component({
  properties: {
    maxCount: {
      type: Number,
      value: 9,
    },
  },

  data: {
    tempImages: [],
    fileIDs: [],
    uploading: false,
    uploadedCount: 0,
  },

  methods: {
    async chooseImages() {
      const remaining = this.data.maxCount - this.data.tempImages.length;
      if (remaining <= 0) {
        wx.showToast({ title: `最多上传${this.data.maxCount}张图片`, icon: 'none' });
        return;
      }

      try {
        const paths = await chooseImages(remaining);
        this.setData({
          tempImages: [...this.data.tempImages, ...paths],
          uploading: true,
        });

        // 逐张上传
        for (let i = 0; i < paths.length; i++) {
          try {
            const { uploadImage } = require('../../utils/upload.js');
            const fileID = await uploadImage(paths[i]);
            const fileIDs = [...this.data.fileIDs, fileID];
            this.setData({
              fileIDs,
              uploadedCount: fileIDs.length,
            });
          } catch (err) {
            console.error('上传失败:', err);
            wx.showToast({ title: `第${i + 1}张上传失败`, icon: 'none' });
          }
        }

        this.setData({ uploading: false });
        this.triggerEvent('change', { fileIDs: this.data.fileIDs });
      } catch (err) {
        if (err.errMsg !== 'chooseMedia:fail cancel') {
          wx.showToast({ title: '选择图片失败', icon: 'none' });
        }
        this.setData({ uploading: false });
      }
    },

    removeImage(e) {
      const index = e.currentTarget.dataset.index;
      const tempImages = [...this.data.tempImages];
      const fileIDs = [...this.data.fileIDs];

      // 如果该图片已上传，删除云端文件
      if (index < fileIDs.length) {
        deleteImage(fileIDs[index]);
        fileIDs.splice(index, 1);
      }

      tempImages.splice(index, 1);

      this.setData({
        tempImages,
        fileIDs,
        uploadedCount: fileIDs.length,
      });

      this.triggerEvent('change', { fileIDs });
    },

    previewImage(e) {
      const index = e.currentTarget.dataset.index;
      wx.previewImage({
        urls: this.data.tempImages,
        current: this.data.tempImages[index],
      });
    },
  },
});
