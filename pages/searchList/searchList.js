// pages/searchList/searchList.js
var Zan = require('../../dist/index');
const util = require('../../utils/util.js')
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
    wx.showLoading({
      title: '加载中',
      mask:true
    })
    const userID = e.currentTarget.dataset.uid;
    wx.request({
      url: `https://www.yhugo.cn/yhs/r6db/getstats?userId=${userID}`,
      method: "GET",
      success: function (res) {
        res.data["areaType"] = "";
        res.data["areaType"] = res.data.placements["ncsa"] === undefined ? res.data["areaType"] : "ncsa";
        res.data["areaType"] = res.data.placements["emea"] === undefined ? res.data["areaType"] : "emea";
        res.data["areaType"] = res.data.placements["apac"] === undefined ? res.data["areaType"] : "apac";
        res.data["areaType"] = res.data.placements["global"] === null ?  0 : res.data["areaType"];
        res.data["areaStr"] = res.data.placements["ncsa"] === undefined ? res.data["areaStr"] : "美洲区";
        res.data["areaStr"] = res.data.placements["emea"] === undefined ? res.data["areaStr"] : "欧非区";
        res.data["areaStr"] = res.data.placements["apac"] === undefined ? res.data["areaStr"] : "亚太区";
     
        res.data.stats["general"]["timeFormat"] = util.formatSecond(res.data.stats["general"]["timePlayed"]);
        res.data.stats["ranked"]["timeFormat"] = util.formatSecond(res.data.stats["ranked"]["timePlayed"]);
        res.data.stats["casual"]["timeFormat"] = util.formatSecond(res.data.stats["casual"]["timePlayed"]);

        res.data.stats["general"]["winrate"] = res.data.stats["general"]["won"] / (res.data.stats["general"]["won"] + res.data.stats["general"]["lost"]);
        res.data.stats["ranked"]["winrate"] = res.data.stats["ranked"]["won"] / (res.data.stats["ranked"]["won"] + res.data.stats["ranked"]["lost"]);
        res.data.stats["casual"]["winrate"] = res.data.stats["casual"]["won"] / (res.data.stats["casual"]["won"] + res.data.stats["casual"]["lost"]);

        console.log(res.data.stats["ranked"]["winrate"])
        res.data.stats["general"]["winrate"] = (res.data.stats["general"]["winrate"] * 100).toFixed(2);
        res.data.stats["ranked"]["winrate"] = (res.data.stats["ranked"]["winrate"]*100).toFixed(2);
        res.data.stats["casual"]["winrate"] = (res.data.stats["casual"]["winrate"]*100).toFixed(2);

        res.data.stats["general"]["hsrate"] = (res.data.stats["general"]["headshot"] / res.data.stats["general"]["kills"]*100).toFixed(2);
        res.data.stats["general"]["kdrate"] = (res.data.stats["general"]["kills"] / res.data.stats["general"]["deaths"]).toFixed(2);
        res.data.stats["ranked"]["kdrate"] = (res.data.stats["ranked"]["kills"] / res.data.stats["ranked"]["deaths"]).toFixed(2);
        res.data.stats["casual"]["kdrate"] = (res.data.stats["casual"]["kills"] / res.data.stats["casual"]["deaths"]).toFixed(2);
        res.data["src"] = res.data.placements["global"] === null ? `http://static.yhugo.cn/yhugo/r0.png`:`http://static.yhugo.cn/yhugo/r${res.data.rank[res.data["areaType"]].rank}.png`;
        Object.keys(res.data.stats.operator).map((item, index) => {
          res.data.stats.operator[item]["rs"] = ((((res.data.stats.operator[item]["won"] + res.data.stats.operator[item]["lost"]) - res.data.stats.operator[item]["deaths"]) / (res.data.stats.operator[item]["won"] + res.data.stats.operator[item]["lost"])) * 100).toFixed(2);
          res.data.stats.operator[item]["rs"] = isNaN(res.data.stats.operator[item]["rs"]) ? 100 : res.data.stats.operator[item]["rs"];
          res.data.stats.operator[item]["formatTime"] = util.formatSecond(res.data.stats.operator[item]["timePlayed"]);
          // console.log(res.data.stats.operator[item]);
        })
        app.globalData.userstate = res.data ;
        wx.hideLoading();
        wx.navigateTo({
          url: '../../pages/data/data'
        })
      }
    })
  }
}));