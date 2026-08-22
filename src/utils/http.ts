const getBaseURL = () =>
  import.meta.env.VITE_BASE_API ?? "https://www.yhugo.cn";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly statusCode = 0,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export const request = <T>({
  url,
  method = "GET",
  data,
}: RequestParams) => {
  const baseURL = getBaseURL();

  return new Promise<T>((resolve, reject) => {
    wx.request({
      url: url.startsWith("http") ? url : `${baseURL}${url}`,
      method,
      data,
      timeout: 10000,
      header: {
        "content-type": "application/json",
      },
      success: (res) => {
        const body = res.data as { success?: boolean; message?: string };
        if (
          res.statusCode < 200 ||
          res.statusCode >= 300 ||
          body?.success === false
        ) {
          reject(new ApiError(body?.message || "请求失败", res.statusCode));
          return;
        }
        resolve(res.data as T);
      },
      fail: (err) => {
        reject(new ApiError(err.errMsg || "网络连接失败"));
      },
    });
  });
};

export const get = <T>(url: string, data?: Record<string, unknown>) =>
  request<T>({ url, method: "GET", data });

export const post = <T>(url: string, data?: Record<string, unknown>) =>
  request<T>({ url, method: "POST", data });

export default { request, get, post };
