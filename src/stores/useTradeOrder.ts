// import { tryit } from 'radash';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { TimeInForceType } from '@/types/common';

// 订单开仓状态管理
type TradeOrder = {
  /**
   * 有效期：GTC、IOC、FOK
   */
  timeInForce: TimeInForceType;

  /**
   * 订单是否不需要确认窗口
   */
  orderNoConfirmed: boolean;

  setTimeInForce: (timeInForce: TimeInForceType) => void;
  setOrderNoConfirmed: (orderNoConfirmed: boolean) => void;
  reset: () => void;
};
export const useTradeOrder = create<TradeOrder>()(
  persist(
    (set) => ({
      timeInForce: 'GTC',
      orderNoConfirmed: false,
      setTimeInForce: (timeInForce) => set({ timeInForce }),
      setOrderNoConfirmed: (orderNoConfirmed) => set({ orderNoConfirmed }),
      reset: () => set({ timeInForce: 'GTC' }),
    }),
    {
      version: 1,
      name: 'user-order-setting',
      partialize: (state) => ({
        orderConfirmed: state.orderNoConfirmed,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
