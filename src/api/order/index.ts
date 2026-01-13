import { http } from '@/lib/http';

import type { OrderOpenCheckRequest, OrderOpenRequest, OrderOpenResponse } from './order-dto';

const prefix = '/order';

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
