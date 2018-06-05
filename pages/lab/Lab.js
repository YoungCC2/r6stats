// pages/lab/Lab.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
  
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
  /**
   * 连接房间
   */
  connectRoom:function(){
    wx.navigateTo({
      url: '../Room/Room',
    })
    // const dev = "ws://localhost:8081";
    // const pro = "wss://www.yhugo.cn/mnt"
    // wx.connectSocket({
    //   url: dev,
    //   data: {
    //     x: '',
    //     y: ''
    //   },
    //   header: {
    //     'content-type': 'application/json'
    //   },
    //   protocols: ['ws'],
    //   method: "GET",
    //   success:function(res){

    //   }
    // })

    // wx.onSocketOpen(function (res) {
    //   console.log('WebSocket连接已打开！')
    //   wx.sendSocketMessage({
    //     data: "form  client",
    //     success:function(res){
    //       console.log(res)
    //     }
    //   })
    // })

    // wx.onSocketMessage(function (res) {
    //   console.log('收到服务器内容：' + res.data);
    //   // wx.closeSocket();
    // });

    // wx.onSocketClose(function (res) {
    //   console.log('WebSocket 已关闭！')
    // })
  },
  news:function(){
    wx.navigateTo({
      url: '../Notice/Notice',
    })
  }
})