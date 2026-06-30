export const checkSession = () => {
  return new Promise<boolean>((resolve, reject) => {
    wx.checkSession({
      success: () => resolve(true),
      fail: () => reject(false),
    });
  });
};

export const isLogined = () => {
  return !!wx.getStorageSync("openid");
};

export const login = () => {
  return new Promise<WechatMiniprogram.LoginSuccessCallbackResult>(
    (resolve, reject) => {
      wx.login({
        success: (res) => (res.code ? resolve(res) : reject(res)),
        fail: reject,
      });
    }
  );
};

export const ensureOpenId = async () => {
  if (wx.getStorageSync("openid")) {
    return;
  }
  const { code } = await login();
  const baseURL =
    import.meta.env.VITE_BASE_API ?? "https://www.yhugo.cn";
  return new Promise<void>((resolve, reject) => {
    wx.request({
      url: `${baseURL}/yhs/r6db/getOpenId`,
      method: "POST",
      data: { code },
      success: (res) => {
        if (res.statusCode === 200 && res.data) {
          wx.setStorageSync("openid", res.data);
          resolve();
        } else {
          reject(res);
        }
      },
      fail: reject,
    });
  });
};
