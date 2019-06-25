//index.js
//获取应用实例
const app = getApp()

Page({
  data: {
    motto: 'Hello World',
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    searchValue:"",
    stata:{},
    postList: []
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
      // wx.getUserInfo({
      //   success: res => {
      //     app.globalData.userInfo = res.userInfo
      //     this.setData({
      //       userInfo: res.userInfo,
      //       hasUserInfo: true
      //     })
      //   }
      // })
    }
    const _this = this;
    wx.request({
      url: `https://www.yhugo.cn/yhs/fml/postlist`,
      method: "GET",
      success: function (res) {
        console.log(res);
        _this.setData({
          postList: res.data
        })
      }
    });

    wx.getSystemInfo({
      success: (res)=>{
        console.log(res);
      }
    })
  },
  searchHandle:function(){
    const { searchValue} = this.data;
    
    if (searchValue === "" || searchValue.length <= 2 ){
      this.showZanTopTips('玩家名不能太短.');
      return ;
    }
    const that = this;
    wx.showLoading({
      title:"获取中",
      mask: true
    });

    wx.request({
      url: `https://www.yhugo.cn/yhs/r6db/findPlayer?name=${searchValue}`,
      method:"GET",
      success: function (res){
        if (res.data.length === 0){
          wx.showToast({
            title: `未找到${searchValue}的信息`,
            icon:"none",
            duration:3000
          })
        }else{
          app.globalData.stata = res.data;
          app.globalData.searchValue = searchValue;
          wx.navigateTo({
            url: '../../pages/searchList/searchList',
            success:function(){
              wx.hideLoading();
            }
          })
        }
      }
    })
  },
  onChange:function(e){
    this.setData({
      searchValue: e.detail.value
    })
  },
  onReady: function () {
    //获得dialog组件
    this.dialog = this.selectComponent("#dialog");
  },

  showDialog() {
    this.dialog.showDialog();
  }, _cancelEvent() {
    console.log('你点击了取消');
    this.dialog.hideDialog();
  },
  //点击agree
  onAgree: function(e){
    const data = e.currentTarget.dataset;
    console.log(data);
    const { postList } = this.data;
    postList.map((item,index)=>{
      if (item["uid"] == data["item"]){
        item["agreeCount"] += 1;
      }
    })

    this.setData({
      postList 
    })
    wx.request({
      url: "https://www.yhugo.cn/yhs/fml/signposts",
      method: "POST",
      data: {
        "type": "agree",
        "uid": data["item"]
      },
      header: {
        "content-type": "application/json"
      },
      success: function(res){
        console.log(res);
      }
    })
  },
  //
  onDes: function(e){
    const data = e.currentTarget.dataset;
    console.log(data)
    const { postList } = this.data;
    postList.map((item, index) => {
      if (item["uid"] == data["item"]) {
        item["deserved"] += 1;
      }
    })

    this.setData({
      postList
    })
    wx.request({
      url: "https://www.yhugo.cn/yhs/fml/signposts",
      method: "POST",
      data: {
        "type": "deserved",
        "uid": data["item"]
      },
      header: {
        "content-type": "application/json"
      },
      success: function (res) {
        console.log(res);
      }
    })
  }
})
