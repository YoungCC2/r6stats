Component({
  properties: {
    title: { type: String, value: "煤区" },
    kicker: { type: String, value: "COAL ZONE NETWORK" },
  },
  data: {
    statusBarHeight: 20,
  },
  lifetimes: {
    attached() {
      try {
        const info = wx.getWindowInfo();
        this.setData({ statusBarHeight: info.statusBarHeight || 20 });
      } catch {
        const info = wx.getSystemInfoSync();
        this.setData({ statusBarHeight: info.statusBarHeight || 20 });
      }
    },
  },
});
