//index.js
//获取应用实例
const app = getApp()

Page({
  data: {
    motto: 'Hello World',
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    searchValue:"ManGo.JTL",
    stata:{}
  },
  //事件处理函数
  bindViewTap: function() {
    wx.navigateTo({
      url: '../logs/logs'
    })
  },
  onLoad: function () {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
    } else if (this.data.canIUse){
      // 由于 getUserInfo 是网络请求，可能会在 Page.onLoad 之后才返回
      // 所以此处加入 callback 以防止这种情况
      app.userInfoReadyCallback = res => {
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        })
      }
    } else {
      // 在没有 open-type=getUserInfo 版本的兼容处理
      wx.getUserInfo({
        success: res => {
          app.globalData.userInfo = res.userInfo
          this.setData({
            userInfo: res.userInfo,
            hasUserInfo: true
          })
        }
      })
    }
  },
  getUserInfo: function(e) {
    console.log(e)
    app.globalData.userInfo = e.detail.userInfo
    this.setData({
      userInfo: e.detail.userInfo,
      hasUserInfo: true
    })
  },
  searchHandle:function(){
    const { searchValue} = this.data;
    if (searchValue===""){
      return ;
    }
    const that = this;
    wx.showLoading({
      title:"获取中"
    });

    wx.request({
      url: `https://www.yhugo.cn/yh/getData?username=${searchValue}`,
      method:"GET",
      success: function (res){
        wx.hideLoading();
        if (res.data.status === "failed"){
          wx.showToast({
            title: `未找到${searchValue}的信息`,
            icon:"none",
            duration:3000
          })
        }else{
          app.globalData.stata = res.data.player
          that.setData({
            stata: res.data.player
          });

          wx.navigateTo({
            url: '../../pages/stata/stata'
          })

        }
      }
    })
  },
  onChange:function(e){
    this.setData({
      searchValue: e.detail.value
    })
  }
})
