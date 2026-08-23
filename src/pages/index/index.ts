import { fetchFmlList, signFml } from "@/utils/api";
import { mergeUnique, totalPages } from "@/utils/paging";
import { PAGE_SIZE, type FmlItem, withAnimations } from "@/types/fml";

type ReactionType = "agreeCount" | "deserved";

Page({
  data: {
    postList: [] as FmlItem[],
    page: 1,
    totalPage: 0,
    state: "loading" as "loading" | "ready" | "error",
    loadingMore: false,
    pendingVotes: {} as Record<string, boolean>,
  },

  async onLoad() {
    await this.loadList(1, false);
  },

  onShow() {
    this.getTabBar?.()?.setData({ current: "/pages/index/index" });
  },

  async onPullDownRefresh() {
    await this.loadList(1, false);
    wx.stopPullDownRefresh();
  },

  async onReachBottom() {
    const { page, totalPage, loadingMore } = this.data;
    if (loadingMore || page >= totalPage) return;
    await this.loadList(page + 1, true);
  },

  async loadList(page: number, append: boolean) {
    if (!append && this.data.postList.length === 0) {
      this.setData({ state: "loading" });
    }
    if (append) this.setData({ loadingMore: true });

    try {
      const response = await fetchFmlList(page);
      const incoming = withAnimations(response.data.list);
      const postList = append
        ? mergeUnique(this.data.postList, incoming, (item) => item.uid)
        : incoming;
      this.setData({
        postList,
        page,
        totalPage: totalPages(response.data.total, response.data.size || PAGE_SIZE),
        state: "ready",
      });
    } catch {
      if (this.data.postList.length === 0) this.setData({ state: "error" });
      wx.showToast({ title: "数据链路中断", icon: "none" });
    } finally {
      this.setData({ loadingMore: false });
    }
  },

  retry() {
    this.loadList(1, false);
  },

  handleAgree(event: WechatMiniprogram.TouchEvent) {
    this.handleReaction(event.currentTarget.dataset.uid as string, "agreeCount");
  },

  handleDeserve(event: WechatMiniprogram.TouchEvent) {
    this.handleReaction(event.currentTarget.dataset.uid as string, "deserved");
  },

  async handleReaction(uid: string, type: ReactionType) {
    if (!uid || this.data.pendingVotes[uid]) return;
    const original = this.data.postList.find((item) => item.uid === uid);
    if (!original) return;

    const pendingVotes = { ...this.data.pendingVotes, [uid]: true };
    const postList = this.data.postList.map((item) =>
      item.uid === uid ? { ...item, [type]: item[type] + 1 } : item,
    );
    this.setData({ postList, pendingVotes });

    try {
      const response = await signFml({ uid, type });
      this.setData({
        postList: this.data.postList.map((item) =>
          item.uid === uid
            ? { ...item, agreeCount: response.data.agreeCount, deserved: response.data.deserved }
            : item,
        ),
      });
    } catch {
      this.setData({
        postList: this.data.postList.map((item) =>
          item.uid === uid
            ? { ...item, agreeCount: original.agreeCount, deserved: original.deserved }
            : item,
        ),
      });
      wx.showToast({ title: "互动未同步，已撤销", icon: "none" });
    } finally {
      const nextPending = { ...this.data.pendingVotes };
      delete nextPending[uid];
      this.setData({ pendingVotes: nextPending });
    }
  },

  onShareAppMessage() {
    return { title: "煤区｜今天的人生也很有戏" };
  },
});
