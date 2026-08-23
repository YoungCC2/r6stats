import { fetchImgList } from "@/utils/api";
import { mergeUnique, splitColumns, totalPages } from "@/utils/paging";
import {
  PAGE_SIZE,
  STATIC_BASE,
  type ImageViewItem,
  type ImgType,
} from "@/types/fml";

const withSource = (link: string): ImageViewItem => ({
  link,
  src: `${STATIC_BASE}/${link.replace(/^\//, "")}`,
});

Page({
  data: {
    imgList: [] as ImageViewItem[],
    leftImages: [] as ImageViewItem[],
    rightImages: [] as ImageViewItem[],
    imgType: "bt" as ImgType,
    page: 1,
    totalPage: 0,
    state: "loading" as "loading" | "ready" | "error",
    loadingMore: false,
    errorImages: {} as Record<string, boolean>,
  },

  async onLoad() {
    await this.loadList(1, false);
  },

  onShow() {
    this.getTabBar?.()?.setData({ current: "/pages/discuss/index" });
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
    if (!append && this.data.imgList.length === 0) this.setData({ state: "loading" });
    if (append) this.setData({ loadingMore: true });
    try {
      const response = await fetchImgList(page, this.data.imgType);
      const incoming = response.data.list.map((item) => withSource(item.link));
      const imgList = append
        ? mergeUnique(this.data.imgList, incoming, (item) => item.link)
        : incoming;
      const columns = splitColumns(imgList);
      this.setData({
        imgList,
        leftImages: columns.left,
        rightImages: columns.right,
        page,
        totalPage: totalPages(response.data.total, response.data.size || PAGE_SIZE),
        state: "ready",
      });
    } catch {
      if (this.data.imgList.length === 0) this.setData({ state: "error" });
      wx.showToast({ title: "图像链路中断", icon: "none" });
    } finally {
      this.setData({ loadingMore: false });
    }
  },

  changeType(event: WechatMiniprogram.TouchEvent) {
    const imgType = event.currentTarget.dataset.type as ImgType;
    if (imgType === this.data.imgType) return;
    this.setData({
      imgType,
      imgList: [],
      leftImages: [],
      rightImages: [],
      page: 1,
      totalPage: 0,
      state: "loading",
      errorImages: {},
    });
    this.loadList(1, false);
  },

  retry() {
    this.loadList(1, false);
  },

  handlePreview(event: WechatMiniprogram.TouchEvent) {
    const current = event.currentTarget.dataset.src as string;
    wx.previewImage({ current, urls: this.data.imgList.map((item) => item.src) });
  },

  handleImageError(event: WechatMiniprogram.CustomEvent) {
    const link = event.currentTarget.dataset.link as string;
    this.setData({ errorImages: { ...this.data.errorImages, [link]: true } });
  },

  onShareAppMessage() {
    return { title: "煤图｜捕获今日份荒诞信号" };
  },
});
