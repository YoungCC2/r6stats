// pages/Room/Room.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    message: "",
    receive: [],
    systemMsg: [],
    count: 1
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    const { openid } = wx.getStorageSync('openid');
    const { nickName, avatarUrl } = wx.getStorageSync('userInfo');
    const pro = "wss://www.yhugo.cn/mtn/";
    const dev = "ws://localhost:8081/"
    const that = this;
    wx.connectSocket({
      url: pro,
      protocols: ['protocol1'],
      success: function (res) {
        console.log(res, 'success');
        wx.showToast({
          title: '成功进入',
          icon: 'none',
          duration: 1000
        })
      }
    })

    wx.onSocketOpen(function (res) {
      wx.showToast({
        title: '成功连接...',
        icon: 'success',
        duration: 1000
      })
      wx.sendSocketMessage({
        data: JSON.stringify({
          types: "pending",
          message: "",
          time: new Date().toLocaleString(),
          openid: openid,
          userInfo: wx.getStorageSync('userInfo')
        })
      })
    })

    wx.onSocketMessage(function (res) {
      let { receive, systemMsg, count } = that.data;
      const msg = JSON.parse(res.data);
      switch (msg['types']) {
        case "pending":
          systemMsg = msg;
          break;
        case "ending":
          systemMsg = msg;
          break;
        default:
          receive.push(msg);
          break;
      }
      count = msg.currentCount.length;
      that.setData({
        receive: receive,
        count: count,
        systemMsg: systemMsg
      });
      console.log(receive, receive.length, count);
    })
    wx.onSocketError(function (res) {
      console.log('WebSocket连接打开失败，请检查！', res)
    })

    wx.onSocketClose(function (res) {
      console.log('WebSocket连接已关闭！')
    })

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {
    const { openid } = wx.getStorageSync('openid');
    const { nickName, avatarUrl } = wx.getStorageSync('userInfo');

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {
    console.log("onShow")
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {
    console.log("1")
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
  //输入消息区
  handleComment: function (e) {
    const { value } = e.detail;
    this.setData({
      message: value
    });
  },
  handldpostMessage: function () {
    const { message } = this.data;
    const { openid } = wx.getStorageSync('openid');
    const { nickName, avatarUrl } = wx.getStorageSync('userInfo');
    const that = this;
    if (!message) {
      return;
    }
    wx.onSocketOpen(function (res) {
      console.log('WebSocket连接已打开！')
    })

    wx.sendSocketMessage({
      data: JSON.stringify({
        types: "normal",
        message: message,
        openid: openid,
        time: new Date().toLocaleString(),
        userInfo: wx.getStorageSync('userInfo')
      }),
      success: function (e) {
        that.setData({
          message: ""
        })
      }
    }
    )
  },
  scroll: function (e) {
    console.log(e)
  }
})