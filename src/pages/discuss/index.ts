import { fetchImgList } from "@/utils/api";
import {
  calcTotalPage,
  type ImgItem,
  type ImgType,
  STATIC_BASE,
} from "@/types/fml";

const SUBSCRIBE_TMPL_ID = "ux04SdZ12W-RMuB8frpfiKYuntf-jzfcqYvTOZ-iRQ8";

Page({
  data: {
    imgList: [] as ImgItem[],
    imgType: "bt" as ImgType,
    page: 1,
    totalPage: 0,
    staticBase: STATIC_BASE,
  },

  onLoad() {
    this.loadList(1, false);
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
      const { imgType } = this.data;
      const res = await fetchImgList(page, imgType);
      this.setData({
        imgList: append ? [...this.data.imgList, ...res.data.list] : res.data.list,
        page,
        totalPage: calcTotalPage(res.data.total),
      });
    } catch {
      // http 层已 toast
    }
  },

  handleTabChange(e: WechatMiniprogram.CustomEvent) {
    const imgType = e.detail.value as ImgType;
    if (imgType === this.data.imgType) return;

    wx.requestSubscribeMessage({
      tmplIds: [SUBSCRIBE_TMPL_ID],
    });

    this.setData({ imgType, page: 1, totalPage: 0, imgList: [] });
    this.loadList(1, false);
  },

  handlePreview(e: WechatMiniprogram.TouchEvent) {
    const src = e.currentTarget.dataset.src as string;
    wx.previewImage({ urls: [src] });
  },

  onShareAppMessage() {
    return {};
  },
});
