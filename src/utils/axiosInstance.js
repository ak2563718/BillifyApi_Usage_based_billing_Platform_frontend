// src/utils/axiosInstance.js

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error) => {
  failedQueue.forEach((prom) => {
    error ? prom.reject(error) : prom.resolve();
  });
  failedQueue = [];
};

const skipUrls = ["/refresh-token", "/login", "/checklogin"];

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    const status = error?.response?.status;
    const isSkip = skipUrls.some((url) =>
      originalRequest?.url?.includes(url)
    );

    console.log("❌ Interceptor:", originalRequest?.url, status);

    // 🔐 Network error
    if (!error.response) {
      return Promise.reject(error);
    }

    if (status === 401 && !originalRequest._retry && !isSkip) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => api(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        console.log("🔄 Refreshing token...");

        await api.post("/refresh-token", {}, { withCredentials: true });

        processQueue(null);
        return api(originalRequest);

      } catch (err) {
        processQueue(err);

        console.log("🚫 Refresh failed → redirect login");

        window.location.href = "/login";
        return Promise.reject(err);

      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;