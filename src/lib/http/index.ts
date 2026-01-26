// src/api/axios.ts
import axios from 'axios';

export const http = axios.create({
  baseURL: import.meta.env.SOJU_APP_API_BASEURL,
  timeout: 10000,
});

// 请求拦截器
http.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器
http.interceptors.response.use(
  (res) => res.data,
  (error) => Promise.reject(error),
);
