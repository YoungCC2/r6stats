// Component/Article/Article.js
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    content: {
      type: String,
      value: 'content'
    },
    createTime: {
      type: String,
      value: '2017-12-12'
    },
    name: {
      type: String,
      value: 'name'
    },
    avator: {
      type: String,
      value: 'avator'
    },
    _id: {
      type: String,
      value: '_id'
    },
    cid: {
      type: String,
      value: ""
    },
    oid:{
      type:String,
      value: wx.getStorageSync('openid').openid
    },
    imgsrc:{
      type:Array,
      value:[]
    },
    shortContent:{
      type:String,
      value:''
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    comment: "",
    isComment: false,
    commentList: [],
    tapmore:false,
    tapText:"查看更多"
  },

  /**
   * 组件的方法列表
   */
  methods: {
    //显示评论框
    comment: function (e) {
      console.log(this.data)
      const _that = this;
      const { id } = e.currentTarget.dataset;
      if (!_that.data.isComment) {
        wx.showLoading({
          title: "加载中...",
          mask: true
        });
        wx.request({
          url: `https://www.yhugo.cn/yhs/r6db/getComment?cid=${id}`,
          method: "GET",
          success: function (res) {
            if (res.data.statusCode == 200) {
              _that.setData({
                commentList: res.data.data,
                isComment: !_that.data.isComment
              })
            }
            wx.hideLoading();
          }
        })
      } else {
        _that.setData({
          isComment: !_that.data.isComment
        })
      }
    },
    //删除
    delArt: function () {
      var myEventDetail = {
        value: this.data._id
      } // detail对象，提供给事件监听函数
      var myEventOption = {

      } // 触发事件的选项
      const that = this;
      wx.showModal({
        title: '确认？',
        content: '确认删除文章,删除后无法恢复.',
        confirmText: "删除",
        cancelText: "取消",
        success: function (res) {
          console.log(res);
          if (res.confirm) {
            that.triggerEvent('delHandle', myEventDetail, myEventOption);
            // console.log('用户点击主操作')
          } else {
            // console.log('用户点击辅助操作')
          }
        }
      });
      
      
    },
    //提交评论
    handleSubmitComment: function () {
      const { _id, comment } = this.data;
      const { openid } = wx.getStorageSync('openid');
      const { nickName, avatarUrl } = wx.getStorageSync('userInfo');
      const _that = this;
      if (comment == "") {
        wx.showToast({
          title: '请输入内容',
          icon: 'loading',
          duration: 1000,
          mask: true
        });
        return;
      }
      console.log();
      wx.showLoading({
        title: "加载中...",
        mask: true
      });
      wx.request({
        url: `https://www.yhugo.cn/yhs/r6db/comment`,
        method: "POST",
        data: {
          "cid": _id,
          "coid": openid,
          "comment": comment,
          "name": nickName,
          "avator": avatarUrl
        },
        success: function (res) {
          if (res.data.statusCode == 200) {
            _that.setData({
              commentList: res.data.data,
              comment: ""
            })
          }
          wx.hideLoading();
        }
      })
    },
    //输入评论
    handleComment: function (e) {
      const { value } = e.detail
      this.setData({
        comment: value
      })
    },
    //预览图片
    previewImage: function (e) {
      wx.previewImage({
        current: e.currentTarget.id, // 当前显示图片的http链接
        urls: this.data.imgsrc // 需要预览的图片http链接列表
      })
    },
    //查看更多
    tapmore:function(){
        this.setData({
          tapmore: !this.data.tapmore,
          tapText: !this.data.tapmore? "收起":"查看更多"
        })
    }

  }
})
