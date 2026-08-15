// utils/upload.js — 图片上传工具

/**
 * 选择图片
 * @param {number} count - 最多选择数量
 * @returns {Promise<Array<string>>} 临时文件路径数组
 */
function chooseImages(count = 9) {
  return new Promise((resolve, reject) => {
    wx.chooseMedia({
      count,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      sizeType: ['compressed'],
      success(res) {
        const paths = res.tempFiles.map(f => f.tempFilePath);
        resolve(paths);
      },
      fail(err) {
        reject(err);
      },
    });
  });
}

/**
 * 上传单张图片到云存储
 * @param {string} filePath - 本地临时路径
 * @returns {Promise<string>} fileID
 */
function uploadImage(filePath) {
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  const ext = 'jpg';
  const cloudPath = `forum/${dateStr}/${now.getTime()}_${randomSuffix}.${ext}`;

  return new Promise((resolve, reject) => {
    wx.cloud.uploadFile({
      cloudPath,
      filePath,
      success(res) {
        resolve(res.fileID);
      },
      fail(err) {
        reject(err);
      },
    });
  });
}

/**
 * 批量上传图片
 * @param {Array<string>} filePaths - 本地路径数组
 * @returns {Promise<Array<string>>} fileID 数组
 */
async function uploadImages(filePaths) {
  const promises = filePaths.map(fp => uploadImage(fp));
  return Promise.all(promises);
}

/**
 * 删除云端图片
 * @param {string} fileID - 云存储文件 ID
 */
function deleteImage(fileID) {
  return new Promise((resolve) => {
    wx.cloud.deleteFile({
      fileList: [fileID],
      success(res) {
        resolve(res);
      },
      fail() {
        resolve(null);
      },
    });
  });
}

/**
 * 获取图片临时 URL
 * @param {Array<string>} fileIDs - fileID 数组
 * @returns {Promise<Array<string>>} 临时 URL 数组
 */
function getTempURLs(fileIDs) {
  return new Promise((resolve) => {
    wx.cloud.getTempFileURL({
      fileList: fileIDs.map(id => ({ fileID: id, maxAge: 86400 })),
      success(res) {
        const urls = res.fileList
          .filter(f => f.code === 'SUCCESS')
          .map(f => f.tempFileURL);
        resolve(urls);
      },
      fail() {
        resolve([]);
      },
    });
  });
}

module.exports = {
  chooseImages,
  uploadImage,
  uploadImages,
  deleteImage,
  getTempURLs,
};
