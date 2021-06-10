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
    type: "bt",
    pageCount: 1,
    totalPage: 0,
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
      // url: `https://www.yhugo.cn/yhs/fml/getfmlimg?status=1&type=${type}`,
      url: `https://www.yhugo.cn/api/koa/app/getImgList?page=1&size=10&type=${type}`,
      method: "GET",
      success: function (res) {
        if (res.statusCode == 200) {
          _that.setData({
            sug: res.data["data"]["list"],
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
      // url: `https://www.yhugo.cn/yhs/fml/getfmlimg?status=1&type=${type}`,
      url: `https://www.yhugo.cn/api/koa/app/getImgList?page=1&size=10&type=${type}`,
      method: "GET",
      success: function (res) {
        if (res.statusCode == 200) {
          _that.setData({
            sug: res.data["data"]["list"],
            hasUserInfo: true,
            totalPage: Math.ceil(res.data["data"]["total"] / 10)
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

    wx.requestSubscribeMessage({
      tmplIds: ['ux04SdZ12W-RMuB8frpfiKYuntf-jzfcqYvTOZ-iRQ8'],
      success: function(res){
        console.log("res",res)
      },
      fail: function(err){
        console.log("err",err)
      }
    })

    if (types == type) {
      return;
    }
    this.setData({
      type: types
    })

    wx.showLoading({
      title: "加载中...",
      mask: true
    });
    const _that = this;
    wx.request({
      // url: `https://www.yhugo.cn/yhs/fml/getfmlimg?status=1&type=${types}`,
      url: `https://www.yhugo.cn/api/koa/app/getImgList?page=1&size=10&type=${types}`,
      method: "GET",
      success: function (res) {
        if (res.statusCode == 200) {
          _that.setData({
            sug: res.data["data"]["list"],
            hasUserInfo: true,
            pageCount: 1,
            totalPage: Math.ceil(res.data["data"]["total"] / 10)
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

    let { pageCount, sug, type, totalPage } = this.data;
    if (totalPage == pageCount) {
      return;
    }
    pageCount++;

    const _that = this;
    wx.showLoading({
      title: "加载中...",
      mask: true
    });
    wx.request({
      // url: `https://www.yhugo.cn/yhs/fml/getfmlimg?status=1&type=${type}`,
      url: `https://www.yhugo.cn/api/koa/app/getImgList?page=${pageCount}&size=10&type=${type}`,
      method: "GET",
      success: function (res) {
        if (res.statusCode == 200) {
          _that.setData({
            sug: [
              ...sug,
              ...res.data["data"]["list"]
            ],
            hasUserInfo: true,
            totalPage: Math.ceil(res.data["data"]["total"] / 10),
            pageCount: pageCount
          });
        }
        wx.hideLoading();
      },
      fail: function () {
        wx.hideLoading();
      }
    })


  },

  //回到顶部
  onTop: function (e) {
    wx.pageScrollTo({
      scrollTop: 0,
      success: function () {

      }
    })
  }


});