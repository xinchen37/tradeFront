// import { tryit } from 'radash';
import { create } from 'zustand';

import type { TimeInForceType } from '@/types/common';

// 订单开仓状态管理
type TradeOrder = {
  /**
   * 有效期：GTC、IOC、FOK
   */
  timeInForce: TimeInForceType;

  setTimeInForce: (timeInForce: TimeInForceType) => void;
  reset: () => void;
};
export const useTradeOrder = create<TradeOrder>()((set) => ({
  timeInForce: 'GTC',

  setTimeInForce: (timeInForce) => set({ timeInForce }),
  reset: () => set({ timeInForce: 'GTC' }),
}));
