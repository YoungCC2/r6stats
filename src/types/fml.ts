export interface FmlItem {
  uid: string;
  author: string;
  createtime: string;
  content: string;
  agreeCount: number;
  deserved: number;
  animation?: WechatMiniprogram.IAnyObject;
}

export interface ImgItem {
  link: string;
  sid?: number;
  type?: ImgType;
  status?: number;
  createtime?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  code: string;
  message: string;
  data: T;
}

export interface PaginatedData<T>
  extends ApiResponse<{
    list: T[];
    total: number;
    page: number;
    size: number;
  }> {}

export interface ReactionCounts {
  uid: string;
  agreeCount: number;
  deserved: number;
}

export interface ImageViewItem extends ImgItem {
  src: string;
}

export type ImgType = "bt" | "sd";

export const PAGE_SIZE = 10;

export const STATIC_BASE = "https://static.yhugo.cn";

export const createItemAnimation = () =>
  wx.createAnimation({
    duration: 1000,
    timingFunction: "linear",
    delay: 0,
    transformOrigin: "50% 50% 0",
  });

export const withAnimations = <T extends object>(list: T[]) =>
  list.map((item) => ({
    ...item,
    animation: createItemAnimation().export(),
  }));

export const calcTotalPage = (total: number, size = PAGE_SIZE) =>
  Math.ceil(total / size);
