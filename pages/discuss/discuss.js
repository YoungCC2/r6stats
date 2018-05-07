// pages/discuss/discuss.js
const Zan = require('../../dist/index');
const config = require('./config');
const app = getApp()
Page(Object.assign({}, Zan.Field,{

  /**
   * 页面的初始数据
   */
  data: {
    config,
    sug:[]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const { openid } = wx.getStorageSync('openid');
    const _that = this;
    wx.showLoading({
      title: "加载中...",
      mask: true
    });
    wx.request({
      url: `https://www.yhugo.cn/yhs/r6db/suglist?oid=${openid}`,
      method:"GET",
      success:function(res){
        if (res.data.statusCode==200){
          _that.setData({
            sug: res.data.data
          });
        }
        wx.hideLoading();
      }
    })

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
    const { openid } = wx.getStorageSync('openid');
    const { nickName, avatarUrl } = app.globalData.userInfo;
    const { value } = event.detail;
    wx.showLoading({
      title: "正在提交...",
      mask: true
    });
    wx.request({
      url: 'https://www.yhugo.cn/yhs/r6db/suggest',
      method:"POST",
      data:{
        title:"",
        content: value.suggest,
        oid: openid,
        name: nickName,
        avator: avatarUrl,
        email: value.email
      },
      success:function(res){
        wx.hideLoading();
        wx.reLaunch({
          url: '../discuss/discuss'
        })
        console.log(res);
      }
    })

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

}));