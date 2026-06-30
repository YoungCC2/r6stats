export const getGlobalData = (key: keyof IAppOption["globalData"]) => {
  return getApp<IAppOption>().globalData?.[key];
};

export const setGlobalData = (
  key: keyof IAppOption["globalData"],
  value: IAppOption["globalData"][typeof key]
) => {
  const app = getApp<IAppOption>();
  if (app.globalData) {
    app.globalData[key] = value;
  }
};

export { ensureOpenId, isLogined, login } from "./auth";
export { fetchFmlList, fetchImgList, signFml } from "./api";
