import { http } from '@/lib/http';

import type {
  MarkKlinesRequest,
  MarkKlinesResponse,
  MarkOrderBookRequest,
  MarkOrderBookResponse,
  MarkTradesRequest,
  MarkTradesResponse,
} from './mark-dto';

const prefix = '/api/mark-data';

/**
 * @接口地址  /api/mark-data/query-quotes/pub/klines
 * @method POST
 * @description 查询历史K线
 */
export const markKlines = (data: MarkKlinesRequest) => {
  return http.post<MarkKlinesResponse>(`${prefix}/query-quotes/pub/klines`, data);
};

/**
 * @接口地址   /api/mark-data/query-quotes/pub/trades
 * @method POST
 * @description 查询最新成交记录
 */
export const markTrades = (data: MarkTradesRequest) => {
  return http.post<MarkTradesResponse>(`${prefix}/query-quotes/pub/trades`, data);
};

/**
 * @接口地址 /api/mark-data/query-quotes/pub/order-book
 * @method POST
 * @description 查询订单簿
 */
export const markOrderBook = (data: MarkOrderBookRequest) => {
  return http.post<MarkOrderBookResponse>(`${prefix}/query-quotes/pub/order-book`, data);
};
