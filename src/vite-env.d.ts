/// <reference types="weapp-vite/client" />

interface RequestParams {
  url: string;
  method?:
    | "OPTIONS"
    | "GET"
    | "HEAD"
    | "POST"
    | "PUT"
    | "DELETE"
    | "TRACE"
    | "CONNECT";
  data?: Record<string, unknown>;
  silent?: boolean;
}

interface IAppOption {
  globalData: {
    userInfo: WechatMiniprogram.UserInfo | null;
  };
  userInfoReadyCallback?: WechatMiniprogram.GetUserInfoSuccessCallback;
}
