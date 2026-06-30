import { useLoading } from "@/hooks/useLoading";

const getBaseURL = () =>
  import.meta.env.VITE_BASE_API ?? "https://www.yhugo.cn";

export const request = <T>({
  url,
  method = "GET",
  data,
  silent = false,
}: RequestParams) => {
  const loading = useLoading(silent);
  const baseURL = getBaseURL();

  return new Promise<T>((resolve, reject) => {
    loading.show();
    wx.request({
      url: url.startsWith("http") ? url : `${baseURL}${url}`,
      method,
      data,
      header: {
        "content-type": "application/json",
      },
      success: (res) => {
        loading.hide();
        if (res.statusCode !== 200) {
          wx.showToast({ title: "请求失败", icon: "none" });
          reject(res);
          return;
        }
        resolve(res.data as T);
      },
      fail: (err) => {
        loading.hide();
        wx.showToast({ title: err.errMsg || "请求失败", icon: "none" });
        reject(err);
      },
    });
  });
};

export const get = <T>(url: string, data?: Record<string, unknown>) =>
  request<T>({ url, method: "GET", data, silent: false });

export const post = <T>(
  url: string,
  data?: Record<string, unknown>,
  silent = true
) => request<T>({ url, method: "POST", data, silent });

export default { request, get, post };
