// pages/discuss/discuss.js
const Zan = require('../../dist/index');
const config = require('./config');
const app = getApp()
Page(Object.assign({}, Zan.Field, {

  /**
   * 页面的初始数据
   */
  data: {
    config,
    sug: [],
    userInfo: null,
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    comment:"",
    isComment:false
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
  formSubmit(event) {


  },

  formReset(event) {
    console.log('[zan:field:reset]', event);
  },
  handleZanFieldChange(e) {
    const { componentId, detail } = e;

    // console.log('[zan:field:change]', componentId, detail);
  },

  handleZanFieldFocus(e) {
    const { componentId, detail } = e;

    // console.log('[zan:field:focus]', componentId, detail);
  },

  handleZanFieldBlur(e) {
    const { componentId, detail } = e;

    // console.log('[zan:field:blur]', componentId, detail);
  },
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
      this.showZanTopTips('用户拒绝进入');
    }
  },
  getList: function () {
    const { openid } = wx.getStorageSync('openid');

    const _that = this;

    wx.showLoading({
      title: "加载中...",
      mask: true
    });

    wx.request({
      url: `https://www.yhugo.cn/yhs/r6db/suglist?oid=${openid}`,
      method: "GET",
      success: function (res) {
        if (res.data.statusCode == 200 && wx.getStorageSync('userInfo')) {
          _that.setData({
            sug: res.data.data,
            hasUserInfo: true
          });
        }
        wx.hideLoading();
      }
    })
  },
  //添加评论
  comment: function (e) {
      this.setData({
        isComment: !this.data.isComment
      })
  },
  //输入评论框  onChange
  handleComment:function(e){
      this.setData({
        comment: e.detail.value
      })
  },
  //提交评论
  handleSubmitComment:function(){
    const { comment } = this.data;
    console.log(comment);
  },
  //删除发布的文章
  delArt: function (e) {
    const { id } = e.currentTarget.dataset;

  },

  myEventListener: function (e) {
    const {value} = e.detail;
    const { openid } = wx.getStorageSync('openid');
    const { nickName, avatarUrl } = wx.getStorageSync('userInfo');
    console.log(e);
    const _that = this;
    if (value.content == "") {
      wx.showToast({
        title: '请输入内容',
        icon: 'loading',
        duration: 1000,
        mask: true
      });
      return;
    }
    wx.showLoading({
      title: "正在提交...",
      mask: true
    });
    wx.request({
      url: 'https://www.yhugo.cn/yhs/r6db/suggest',
      method: "POST",
      data: {
        title: "",
        content: value.content,
        oid: openid,
        name: nickName,
        avator: avatarUrl,
        email: value.email
      },
      success: function (res) {
        wx.hideLoading();
        _that.setData({
          sug: res.data.data
        })
      }
    })
  },
  deleteHandle:function(e){
    const { value } = e.detail;
    const { openid } = wx.getStorageSync('openid');
    const _that = this;
    wx.showLoading({
      title: "加载中...",
      mask: true
    });
    const wxRequest = new Promise((resolve, reject) => {
      wx.request({
        url: `https://www.yhugo.cn/yhs/r6db/delete?id=${value}&oid=${openid}`,
        method: "GET",
        success: function (res) {
          console.log(res);
          if (res.data.statusCode == 10000) {
            resolve(res.data.doc);
          } else {
            reject();
          }
          wx.hideLoading();
        }
      })
    })
    wxRequest.then((res) => {
      _that.setData({
        sug: res
      })
    }).catch(() => {

    })
  }
}));