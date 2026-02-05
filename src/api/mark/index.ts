import { http } from '@/lib/http';

import type {
  MarkKlineRequest,
  MarkKlineResponse,
  MarkOrderBookRequest,
  MarkOrderBookResponse,
  MarkTradesRequest,
  MarkTradesResponse,
} from './mark-dto';

const prefix = '/api/market-data';

/**
 * @接口地址  /api/mark-data/query-quotes/pub/kline
 * @method POST
 * @description 查询历史K线
 */
export const markKline = (data: MarkKlineRequest) => {
  return http.post<MarkKlineResponse[]>(`${prefix}/query-quotes/pub/klines`, data);
};

/**
 * @接口地址   /api/mark-data/query-quotes/pub/trades
 * @method POST
 * @description 查询最新成交记录
 */
export const markTrades = (data: MarkTradesRequest) => {
  return http.get<MarkTradesResponse[]>(`${prefix}/query-quotes/pub/trades`, { params: data });
};

/**
 * @接口地址 /api/mark-data/query-quotes/pub/order-book
 * @method POST
 * @description 查询订单簿
 */
export const markOrderBook = (data: MarkOrderBookRequest) => {
  return http.get<MarkOrderBookResponse>(`${prefix}/query-quotes/pub/order-book`, { params: data });
};
