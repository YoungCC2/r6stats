const tabs = [
  { path: "/pages/index/index", label: "煤区", code: "FML", icon: "◈" },
  { path: "/pages/discuss/index", label: "煤图", code: "IMG", icon: "▦" },
];

Component({
  data: {
    tabs,
    current: "/pages/index/index",
  },
  lifetimes: {
    attached() {
      const pages = getCurrentPages();
      const route = pages[pages.length - 1]?.route;
      if (route) this.setData({ current: `/${route}` });
    },
  },
  methods: {
    switchTab(event: WechatMiniprogram.TouchEvent) {
      const path = event.currentTarget.dataset.path as string;
      if (path === this.data.current) return;
      wx.switchTab({ url: path });
    },
  },
});
