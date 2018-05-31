// pages/postArticle/postArticle.js
const util = require('../../utils/util.js');
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    files: [],
    content: ""
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },
  chooseImage: function (e) {
    var that = this;
    wx.chooseImage({
      sizeType: ['original', 'compressed'], // 可以指定是原图还是压缩图，默认二者都有
      sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有
      success: function (res) {
        // 返回选定照片的本地文件路径列表，tempFilePath可以作为img标签的src属性显示图片
        that.setData({
          files: that.data.files.concat(res.tempFilePaths)
        });

        console.log(that.data.files);
      }
    })
  },
  previewImage: function (e) {
    wx.previewImage({
      current: e.currentTarget.id, // 当前显示图片的http链接
      urls: this.data.files // 需要预览的图片http链接列表
    })
  },
  //取消编辑文章
  handleCancel: function () {

  },
  //发送文章
  handleSubmit: function (e) {
    const { formId } = e.detail;
    let { content, files } = this.data;
    const { openid } = wx.getStorageSync('openid');
    const { nickName, avatarUrl } = wx.getStorageSync('userInfo');
    if (content == "") {
      wx.showToast({
        title: '请输入内容',
        icon: 'loading',
        duration: 1000,
        mask: true
      });
      return;
    }
    const promise = new Promise((resolve, reject) => {
      wx.showLoading({
        title: "上传图片...",
        mask: true
      });
      util.uploadImgs(files, resolve);
    });
    promise.then((e) => {
      app.globalData.artImg = e.success;
      wx.hideLoading();
      return new Promise((resolve, reject) => {
        wx.showLoading({
          title: "正在提交...",
          mask: true
        });
        wx.request({
          url: 'https://www.yhugo.cn/yhs/r6db/suggest',
          method: "POST",
          data: {
            title: "",
            content: content,
            oid: openid,
            name: nickName,
            avator: avatarUrl,
            imgs: e.success,
            shortContent: util.removeHTMLTag(content)
          },
          success: function (res) {
            wx.hideLoading();
            resolve(res);
          }
        })
      })
    }).then((e) => {
      const { data } = e.data;
      app.globalData.updateData = data;
      wx.showToast({
        title: '发布成功',
        icon: 'success',
        duration: 2000,
        success: function () {
          wx.switchTab({
            url: '../discuss/discuss'
          })
        }
      })
      return new Promise((resolve, reject)=>{
        wx.request({
          url: `https://www.yhugo.cn/yhs/r6db/postModelMessage`,
          method: "POST",
          data: {
            "oid": openid,
            "form_id": formId,
            "user": nickName
          },
          success: function (res) {
            const text = JSON.parse(res.data.text);
            resolve(text);
          }
        })
      })
    }).then((result)=>{
      console.log(result);
    });
  },
  //textarea Onchange方法
  textChangeEvent: function (e) {
    const { value } = e.detail;
    this.setData({
      content: value
    })
  }
})