import { fetchFmlList, signFml } from "@/utils/api";
import {
  calcTotalPage,
  type FmlItem,
  withAnimations,
} from "@/types/fml";

Page({
  data: {
    postList: [] as FmlItem[],
    page: 1,
    totalPage: 0,
  },

  async onLoad() {
    await this.loadList(1, false);
  },

  async onPullDownRefresh() {
    await this.loadList(1, false);
    wx.stopPullDownRefresh();
  },

  async onReachBottom() {
    const { page, totalPage } = this.data;
    if (page >= totalPage) return;
    await this.loadList(page + 1, true);
  },

  async loadList(page: number, append: boolean) {
    try {
      const res = await fetchFmlList(page);
      const list = withAnimations(res.data.list);
      this.setData({
        postList: append ? [...this.data.postList, ...list] : list,
        page,
        totalPage: calcTotalPage(res.data.total),
      });
    } catch {
      // http 层已 toast
    }
  },

  handleAgree(e: WechatMiniprogram.TouchEvent) {
    const item = e.currentTarget.dataset.item as FmlItem;
    const postList = this.data.postList.map((post) => {
      if (post.uid !== item.uid) return post;
      const animation = wx.createAnimation({ duration: 1000 });
      animation.rotateX(360).step();
      return {
        ...post,
        agreeCount: post.agreeCount + 1,
        animation: animation.export(),
      };
    });
    this.setData({ postList });
    signFml({
      type: "agreeCount",
      uid: item.uid,
      agreeCount: item.agreeCount + 1,
    });
  },

  handleDeserve(e: WechatMiniprogram.TouchEvent) {
    const item = e.currentTarget.dataset.item as FmlItem;
    const postList = this.data.postList.map((post) =>
      post.uid === item.uid
        ? { ...post, deserved: post.deserved + 1 }
        : post
    );
    this.setData({ postList });
    signFml({
      type: "deserved",
      uid: item.uid,
      deserved: item.deserved + 1,
    });
  },

  onShareAppMessage() {
    return {};
  },
});
