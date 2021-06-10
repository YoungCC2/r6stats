//index.js
//获取应用实例
const app = getApp()

Page({
  data: {
    motto: 'Hello World',
    userInfo: {},
    hasUserInfo: false,
    canIUse: wx.canIUse('button.open-type.getUserInfo'),
    postList: [],
    bottomCount: 1,
    totalPage: 0
  },
  //事件处理函数
  bindViewTap: function() {
    wx.navigateTo({
      url: '../logs/logs'
    })
  },

  /**
 * 用户点击右上角分享
 */
  onShareAppMessage: function () {

  },
  
  onPullDownRefresh: function(){
    //开始下拉刷新
    const _this = this;
    wx.request({
      // url: `https://www.yhugo.cn/yhs/fml/postlist`,
      url: `https://www.yhugo.cn/api/koa/app/getFmlList?page=1&size=10`,
      method: "GET",
      success: function (res) {
        // console.log(res);
        // 为每个元素设置animation
        res.data["data"]["list"].map((item, index) => {
          item["animation"] = wx.createAnimation({
            duration: 1000,
            timingFunction: "linear",
            delay: 0,
            transformOrigin: '50% 50% 0',
            success: function (res) {
              console.log(res);
            }
          })
        });
        // 
        _this.setData({
          postList: res.data["data"]["list"]
        });
      },
      complete: function(){
        //关闭下拉刷新
        wx.stopPullDownRefresh();
      }
    });
    // wx.startPullDownRefresh()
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
    const { bottomCount } = this.data;
    wx.request({
      // url: `https://www.yhugo.cn/yhs/fml/postlist`,
      url: `https://www.yhugo.cn/api/koa/app/getFmlList?page=${bottomCount}&size=10`,
      method: "GET",
      success: function (res) {
        // console.log(res);
        // 为每个元素设置animation
        res.data["data"]["list"].map((item, index) => {
          item["animation"] = wx.createAnimation({
            duration: 1000,
            timingFunction: "linear",
            delay: 0,
            transformOrigin: '50% 50% 0',
            success: function (res) {
              console.log(res);
            }
          })
        });
        // 
        _this.setData({
          postList: res.data["data"]["list"],
          bottomCount: 1,
          totalPage: Math.ceil(res.data["data"]["total"] / 10)
        })
      }
    });

    wx.getSystemInfo({
      success: (res)=>{
        console.log(res);
      }
    })


  },
  onReady: function () {
  
  },

  onShow: function() {
    
  },
  
  rotate: function (){
    this.animation.rotateY(360).step();
    this.setData({
      animation: this.animation.export()
    })
  },
  translateY: function (e){
    // this.animation.translateY(-30).rotateX(180).opacity(0).step();
    // this.setData({
    //   animation: this.animation.export()
    // })
  },
  //点击agree
  onAgree: function(e){
    // this.translateY()
    const data = e.currentTarget.dataset;
    console.log(data);
    const { postList } = this.data;
    let reg = 0;
    reg += 360;
    postList.map((item,index)=>{
      if (item["uid"] == data["item"]["uid"]){
        item["agreeCount"] += 1;
        item["animation"].rotateX(reg).step();
      }
    })

    this.setData({
      postList 
    })
    wx.request({
      url: "https://www.yhugo.cn/api/koa/app/signFml",
      method: "POST",
      data: {
        "type": "agreeCount",
        "uid": data["item"]["uid"],
        "agreeCount": data["item"]["agreeCount"]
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
    const { postList } = this.data;
    postList.map((item, index) => {
      if (item["uid"] == data["item"]["uid"]) {
        item["deserved"] += 1;
      }
    })

    console.log(postList)

    this.setData({
      postList
    })
    wx.request({
      url: "https://www.yhugo.cn/api/koa/app/signFml",
      method: "POST",
      data: {
        "type": "deserved",
        "uid": data["item"]["uid"],
        "deserved": data["item"]["deserved"]
      },
      header: {
        "content-type": "application/json"
      },
      success: function (res) {
        // console.log(res);
      }
    })
  },
  //底部刷新
  onReachBottom: function(e){
    let { bottomCount, postList, totalPage } = this.data;
    if (totalPage == bottomCount){
      return ;
    }
    bottomCount++;
    const _this = this;
    wx.request({
      // url: `https://www.yhugo.cn/yhs/fml/postlist`,
      url: `https://www.yhugo.cn/api/koa/app/getFmlList?page=${bottomCount}&size=10`,
      method: "GET",
      success: function (res) {
        console.log(res);
        // 为每个元素设置animation
        res.data["data"]["list"].map((item, index) => {
          item["animation"] = wx.createAnimation({
            duration: 1000,
            timingFunction: "linear",
            delay: 0,
            transformOrigin: '50% 50% 0',
            success: function (res) {
              console.log(res);
            }
          })
        });
        // 
        _this.setData({
          postList: [
            ...postList,
            ...res.data["data"]["list"]
          ],
          bottomCount: bottomCount
        })
      }
    });

  },
  //回到顶部
  onTop: function(e){
    wx.pageScrollTo({
      scrollTop: 0,
      success: function(){

      }
    })
  },
  // 测试扫码
  testScan: ()=>{
    wx.scanCode({
      complete: (res) => {
        console.log(res)
      },
    })
  }
})
