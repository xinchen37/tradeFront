import { http } from '@/lib/http';

import type {
  OracleMarkPriceResponse,
  OraclePubPriceRequest,
  OraclePubPriceResponse,
} from './oracle-dto';

const prefix = '/api/oracle';

/**
 * @接口地址 /api/oracle/query-price/pub/index-price
 * @method GET
 * @description   查询指数价格

 */
export const oraclePubPrice = (params: OraclePubPriceRequest) => {
  return http.get<OraclePubPriceResponse>(`${prefix}/query-price/pub/index-price`, {
    params,
  });
};

/**
 * @接口地址/api/oracle/query-price/pub/index-prices
 * @method POST
 * @description 批量查询指数价格

 */
export const oraclePostPrice = (data: OraclePubPriceRequest[]) => {
  return http.post<OraclePubPriceResponse>(`${prefix}/query-price/pub/index-prices`, data);
};

/**
 * @接口地址 /api/oracle/query-price/pub/mark-price
 * @method GET
 * @description   查询标记价格

 */
export const oracleMarkPrice = (params: OraclePubPriceRequest) => {
  return http.get<OracleMarkPriceResponse>(`${prefix}/query-price/pub/mark-price`, {
    params,
  });
};

/**
 * @接口地址 /api/oracle/query-price/pub/mark-prices
 * @method POST
 * @description 批量查询标记价格

 */
export const postMarkPrice = (data: OraclePubPriceRequest[]) => {
  return http.post<OracleMarkPriceResponse[]>(`${prefix}/query-price/pub/mark-prices`, data);
};
