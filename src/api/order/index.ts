import { http } from '@/lib/http';

import type {
  OrderActiveOrderListRequest,
  OrderCancelAllRequest,
  OrderCancelAllResponse,
  OrderCancelRequest,
  OrderCancelResponse,
  OrderCloseAllRequest,
  OrderCloseRequest,
  OrderCloseResponse,
  OrderInfoRequest,
  OrderInfoResponse,
  OrderOpenCheckRequest,
  OrderOpenRequest,
  OrderOpenResponse,
  OrderPositionTpSlRequest,
  OrderPositionTpSlResponse,
  orderActiveOrderListResponse,
  orderHistoryRequest,
  orderHistoryResponse,
  orderPositionTsSlRequest,
  orderPositionTsSlResponse,
  orderTradeHistoryRequest,
  orderTradeHistoryResponse,
} from './order-dto';

const prefix = '/api/order';

/**
 * @接口地址 /order/operate/pub/open-check
 * @method POST
 * @description 用户开仓下单预检查
 */
export const orderOpenCheck = (data: OrderOpenCheckRequest) => {
  return http.post<void>(`${prefix}/operate/pub/open-check`, data);
};

/**
 * @接口地址 /order/operate/pri/open
 * @method POST
 * @description 用户单笔下单
 */
export const orderOpen = (data: OrderOpenRequest) => {
  return http.post<OrderOpenResponse>(`${prefix}/operate/pri/open`, data);
};

/**
 * @接口地址 /order/operate/pri/close
 * @method POST
 * @description 下平仓单
 */
export const orderClose = (data: OrderCloseRequest) => {
  return http.post<OrderCloseResponse>(`${prefix}/operate/pri/close`, data);
};

/**
 * @接口地址 /order/operate/pri/close-all
 * @method POST
 * @description 一键平仓（不撤单）
 */
export const orderCloseAll = (data: OrderCloseAllRequest) => {
  return http.post<void>(`${prefix}/operate/pri/close-all`, data);
};

/**
 * @接口地址 /order/operate/pri/close-cancel-all
 * @method POST
 * @description 一键平仓（并撤单）
 */
export const orderCloseCancelAll = (data: OrderCloseAllRequest) => {
  return http.post<void>(`${prefix}/operate/pri/close-cancel-all`, data);
};

/**
 * @接口地址 /order/operate/pri/position-tpsl
 * @method POST
 * @description 设置仓位止盈止损
 */
export const orderPositionTpSl = (data: OrderPositionTpSlRequest) => {
  return http.post<OrderPositionTpSlResponse[]>(`${prefix}/operate/pri/position-tpsl`, data);
};

/**
 * @接口地址 /order/operate/pri/cancel
 * @method POST
 * @description 单笔撤单
 */
export const orderCancel = (data: OrderCancelRequest) => {
  return http.post<OrderCancelResponse>(`${prefix}/operate/pri/cancel`, data);
};

/**
 * @接口地址 /order/operate/pri/cancel-all
 * @method POST
 * @description 全部撤单
 */
export const orderCancelAll = (data: OrderCancelAllRequest) => {
  return http.post<OrderCancelAllResponse[]>(`${prefix}/operate/pri/cancel-all`, data);
};

/**
 * @接口地址  /order/query/pri/order-info
 * @method GET
 * @description 查询订单详情
 */
export const orderOrderInfo = (params: OrderInfoRequest) => {
  return http.get<OrderInfoResponse>(`${prefix}/operate/pri/order-info`, { params });
};

/**
 * @接口地址   /order/query/pri/active-order-list
 * @method GET
 * @description 查询当前订单列表
 */
export const orderActiveOrderList = (params: OrderActiveOrderListRequest) => {
  return http.get<orderActiveOrderListResponse[]>(`${prefix}/operate/pri/active-order-list`, {
    params,
  });
};

/**
 * @接口地址   /order/query/pri/order-history
 * @method GET
 * @description 查询历史订单列表
 */
export const orderOrderHistory = (params: orderHistoryRequest) => {
  return http.get<orderHistoryResponse[]>(`${prefix}/operate/pri/order-history`, {
    params,
  });
};
/**
 * @接口地址   /order/query/pri/trade-history
 * @method GET
 * @description 查询历史成交列表
 */
export const orderTradeHistory = (params: orderTradeHistoryRequest) => {
  return http.get<orderTradeHistoryResponse[]>(`${prefix}/operate/pri/trade-history`, {
    params,
  });
};
/**
 * @接口地址   /order/query/pri/position-tpsl-list
 * @method GET
 * @description 根据仓位ID查询当前止盈止损列表
 */
export const orderPositionTsSlList = (params: orderPositionTsSlRequest) => {
  return http.get<orderPositionTsSlResponse[]>(`${prefix}/operate/pri/position-tpsl-list`, {
    params,
  });
};
