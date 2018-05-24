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
    _id: {
      type: String,
      value: '_id'
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    comment:"",
    isComment:false
  },

  /**
   * 组件的方法列表
   */
  methods: {
    comment:function(){
      this.setData({
        isComment: !this.data.isComment
      })
    },
    delArt:function(){
      var myEventDetail = {
        value: this.data._id
      } // detail对象，提供给事件监听函数
      var myEventOption = {
      
      } // 触发事件的选项
      this.triggerEvent('delHandle', myEventDetail, myEventOption);
    }
  }
})
