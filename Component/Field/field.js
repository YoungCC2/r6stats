// Component/Field/field.js
Component({
  options: {
    multipleSlots: true
  },
  /**
   * 组件的属性列表
   */
  properties: {
    types: {
      type: String,
      value: 'sc'
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    content: "",
    email: ""
  },

  /**
   * 组件的方法列表
   */
  methods: {
    changeEvent(e) {
      this.setData({
        email: e.detail.value
      })
    },
    textChangeEvent(e) {
      this.setData({
        content: e.detail.value
      })
    },
    handleSubmit() {
      const { types, content, email } = this.data;
      var myEventDetail = {
        value:this.data 
      } // detail对象，提供给事件监听函数
      var myEventOption = {
 
      } // 触发事件的选项
      this.triggerEvent('myevents', myEventDetail, myEventOption);
      this.setData({
        content: "",
        email:""
      })
    }
  }
})
