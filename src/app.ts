import { ensureOpenId } from "@/utils/auth";

App<IAppOption>({
  globalData: {
    userInfo: null,
  },
  onLaunch() {
    ensureOpenId().catch(() => {
      console.warn("openid 获取失败");
    });
  },
});
