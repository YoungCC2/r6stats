export const useLoading = (silent = false) => {
  if (silent) {
    return {
      show: () => {},
      hide: () => {},
    };
  }
  return {
    show: () => {
      wx.showLoading({ title: "加载中..." });
    },
    hide: () => {
      wx.hideLoading();
    },
  };
};
