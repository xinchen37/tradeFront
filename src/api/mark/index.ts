import { http } from '@/lib/http';

import type {
  MarkKlineRequest,
  MarkKlineResponse,
  MarkOrderBookRequest,
  MarkOrderBookResponse,
  MarkTradesRequest,
  MarkTradesResponse,
  markPubTickerResponse,
  markTickerResponse,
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
export const markOrderBook = (data: MarkTradesRequest) => {
  return http.get<MarkOrderBookResponse>(`${prefix}/query-quotes/pub/order-book`, { params: data });
};

/**
 * @接口地址  /api/market-data/query-quotes/pub/24hour-ticker
 * @method get
 * @description 查询 24 小时行情
 */
export const markTicker = (params: MarkOrderBookRequest) => {
  return http.get<markTickerResponse>(`${prefix}/query-quotes/pub/24hour-ticker`, {
    params,
  });
};

/**
 * @接口地址  /api/market-data/query-quotes/pub/tickers
 * @method get
 * @description 查询交易对行情摘要
 */
export const markPubTicker = (params: MarkOrderBookRequest) => {
  return http.get<markPubTickerResponse>(`${prefix}/query-quotes/pub/tickers`, {
    params,
  });
};
