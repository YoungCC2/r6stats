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
}

export interface PaginatedData<T> {
  data: {
    list: T[];
    total: number;
  };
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
