// pages/searchList/searchList.js
var Zan = require('../../dist/index');
const app = getApp()
Page(Object.assign({}, Zan.TopTips,{

  /**
   * 页面的初始数据
   */
  data: {
    stata:{},
    inputValue:"xxxxx",
    searchValue:"",
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    this.setData({
      stata: app.globalData.stata,
      searchValue: app.globalData.searchValue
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
  searchHandle: function () {
    const { searchValue } = this.data;
    if (searchValue === "" || searchValue.length <= 2) {
      this.showZanTopTips('玩家名不能太短.');
      return;
    }
    const that = this;
    wx.showLoading({
      title: "获取中"
    });

    wx.request({
      url: `https://www.yhugo.cn/yhs/r6db/findPlayer?name=${searchValue}`,
      method: "GET",
      success: function (res) {
        console.log(res)
        wx.hideLoading();
        if (res.data.length === 0) {
          // wx.showToast({
          //   title: `未找到${searchValue}的信息`,
          //   icon:"none",
          //   duration:3000
          // })
        } else {
          app.globalData.stata = res.data;
          that.setData({
            stata: res.data
          })
          // wx.navigateTo({
          //   url: '../../pages/searchList/searchList'
          // })
        }
      }
    })
  },
  onChange: function (e) {
    this.setData({
      searchValue: e.detail.value
    })
  },
  userHandle: function(e){
    console.log(e);
    const userID = e.currentTarget.dataset.uid;
    wx.request({
      url: `https://www.yhugo.cn/yhs/r6db/getstats?userId=${userID}`,
      method: "GET",
      success: function (res) {
        app.globalData.userstate = res.data;
        wx.navigateTo({
          url: '../../pages/data/data'
        })
      }
    })
  }
}));