// pages/discuss/discuss.js
const util = require('../../utils/util.js');
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    sug: [],
    grids: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    userInfo: null,
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    comment: "",
    isComment: false,
    type: "bt"
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.getList();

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
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },

  /**
  * 页面相关事件处理函数--监听用户下拉动作
  */

  onPullDownRefresh: function () {
    const _that = this;
    const { type } = this.data;
    wx.request({
      url: `https://www.yhugo.cn/yhs/fml/getfmlimg?status=1&type=${type}`,
      method: "GET",
      success: function (res) {
        if (res.statusCode == 200) {
          _that.setData({
            sug: res.data,
            hasUserInfo: true
          });
        }
      },
      fail: function () {
      },
      complete: function () {
        wx.stopPullDownRefresh();
      }
    })
  },
  /**
   * 
   */
  getUserInfo: function (e) {
    console.log(e);
    //getUserInfo
    if (e.detail.errMsg === "getUserInfo:ok") {
      app.globalData.userInfo = e.detail.userInfo
      wx.setStorage({
        key: 'userInfo',
        data: e.detail.userInfo,
      })

      this.setData({
        userInfo: e.detail.userInfo,
        hasUserInfo: true
      })
      this.getList();

    } else {
      wx.showToast({
        title: "用户拒绝进入",
        icon: none,
        duration: 2000
      });
    }
  },
  getList: function () {
    const {
      openid
    } = wx.getStorageSync('openid');
    const _that = this;
    wx.showLoading({
      title: "加载中...",
      mask: true
    });
    const { type } = this.data;
    wx.request({
      url: `https://www.yhugo.cn/yhs/fml/getfmlimg?status=1&type=${type}`,
      method: "GET",
      success: function (res) {
        if (res.statusCode == 200) {
          _that.setData({
            sug: res.data,
            hasUserInfo: true
          });
        }
        wx.hideLoading();
      },
      fail: function () {
        wx.hideLoading();
      }
    })
  },
  //发布评论
  handleSubmitComment: function (e) {

    const {
      value
    } = e.detail
    console.log(value);

  },

  //发布文章
  myEventListener: function (e) {

  },
  //删除文章
  deleteHandle: function (e) {

  },
  contactAuthor: function (e) {
    console.log(e);
    const src = e.target.dataset.src;
    wx.previewImage({
      urls: [src] // 需要预览的图片http链接列表
    })

  },
  handlePostArt: function () {
    wx.navigateTo({
      url: '../../pages/postArticle/postArticle'
    })
  },

  //typeHandle
  typeHandle: function (e) {
    const types = e.target.dataset.type;
    const { type } = this.data;
    if (types == type) {
      console.log("==")
      return;
    }
    console.log("xx")
    this.setData({
      type: types
    })

    console.log(types);
    wx.showLoading({
      title: "加载中...",
      mask: true
    });
    const _that = this;
    wx.request({
      url: `https://www.yhugo.cn/yhs/fml/getfmlimg?status=1&type=${types}`,
      method: "GET",
      success: function (res) {
        if (res.statusCode == 200) {
          _that.setData({
            sug: res.data,
            hasUserInfo: true
          });
        }
      },
      fail: function () {
        wx.hideLoading();
      },
      complete: function () {
        wx.stopPullDownRefresh();
        wx.hideLoading();
      }
    })


  },
  //
  onReachBottom: function(){
    
  }


});