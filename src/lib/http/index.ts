// src/api/axios.ts
import axios from 'axios';

import { useUserData } from '@/stores';

export const http = axios.create({
  baseURL: import.meta.env.SOJU_APP_API_BASEURL,
  timeout: 10000,
});

// 请求拦截器
http.interceptors.request.use((config) => {
  const token = useUserData.getState().token;
  if (token) {
    config.headers.Authorization = `${token}`;
  }
  config.headers['Chain'] = 'base';
  config.headers['Platform'] = 'soju';
  config.headers['Source-Client'] = 'web';
  return config;
});

// 响应拦截器
http.interceptors.response.use(
  (res) => {
    const { data } = res;
    // 普通接口
    if (data.code === 200 && !data.error) {
      return data;
    }
    return Promise.reject(data);
  },
  (error) => Promise.reject(error),
);
