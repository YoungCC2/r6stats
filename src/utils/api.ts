import { get, post } from "./http";
import type { FmlItem, ImgItem, ImgType, PaginatedData } from "@/types/fml";
import { PAGE_SIZE } from "@/types/fml";

export const fetchFmlList = (page: number, size = PAGE_SIZE) =>
  get<PaginatedData<FmlItem>>(
    `/api/koa/app/getFmlList?page=${page}&size=${size}`
  );

export const signFml = (payload: {
  type: "agreeCount" | "deserved";
  uid: string;
  agreeCount?: number;
  deserved?: number;
}) => post<unknown>("/api/koa/app/signFml", payload);

export const fetchImgList = (page: number, type: ImgType, size = PAGE_SIZE) =>
  get<PaginatedData<ImgItem>>(
    `/api/koa/app/getImgList?page=${page}&size=${size}&type=${type}`
  );
