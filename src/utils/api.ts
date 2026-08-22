import { get, post } from "./http";
import type {
  ApiResponse,
  FmlItem,
  ImgItem,
  ImgType,
  PaginatedData,
  ReactionCounts,
} from "@/types/fml";
import { PAGE_SIZE } from "@/types/fml";

export const fetchFmlList = (page: number, size = PAGE_SIZE) =>
  get<PaginatedData<FmlItem>>(
    `/api/koa/app/getFmlList?page=${page}&size=${size}`
  );

export const signFml = (payload: {
  type: "agreeCount" | "deserved";
  uid: string;
}) => post<ApiResponse<ReactionCounts>>("/api/koa/app/signFml", payload);

export const fetchImgList = (page: number, type: ImgType, size = PAGE_SIZE) =>
  get<PaginatedData<ImgItem>>(
    `/api/koa/app/getImgList?page=${page}&size=${size}&type=${type}`
  );
