// src/api/axios.ts
import axios from 'axios';

import { useUserData } from '@/stores';

export const http = axios.create({
  baseURL: import.meta.env.SOJU_APP_API_BASEURL,
  timeout: 60000,
});

// 请求拦截器
http.interceptors.request.use((config) => {
  const token = useUserData.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['Chain'] = 'base';
  config.headers['Platform'] = import.meta.env.SOJU_APP_NAME.toLocaleLowerCase();
  config.headers['Source-Client'] = 'web';
  config.headers['Chain'] = 'ETH';

  return config;
});

// 响应拦截器
http.interceptors.response.use(
  (res) => {
    if (res.data.error) {
      return Promise.reject(res.data);
    } else {
      return res.data;
    }
  },
  (error) => Promise.reject(error),
);
