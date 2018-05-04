module.exports = {
  // Form 中使用输入框
  form: {
    suggest: {
      name: 'suggest',
      type: 'textarea',
      mode: 'wrapped',
      right: true,
      title: '反馈内容',
      placeholder: '输入',
      componentId: 'form:test:suggest'
    },
    email: {
      right: true,
      mode: 'wrapped',
      title: '邮箱',
      name: 'email',
      inputType: 'text',
      placeholder: '邮箱',
      componentId: 'form:test:email'
    }
  }
};
