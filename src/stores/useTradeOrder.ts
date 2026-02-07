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
  setTimeInForce: (timeInForce: TimeInForceType) => void;

  /**
   * 订单是否不需要确认窗口
   */
  orderNoConfirmed: boolean;
  setOrderNoConfirmed: (orderNoConfirmed: boolean) => void;

  /**
   *
   *  取消全部订单是否需要确认窗口
   */

  cancelAllOrderNoConfirmed: boolean;
  setCancelAllOrderNoConfirmed: (cancelAllOrderNoConfirmed: boolean) => void;
  /**
   * 取消全部仓位是否需要确认窗口
   * @returns
   */
  cancelAllPositionNoConfirmed: boolean;
  setCancelAllPositionNoConfirmed: (cancelAllPositionNoConfirmed: boolean) => void;

  reset: () => void;
};
export const useTradeOrder = create<TradeOrder>()(
  persist(
    (set) => ({
      timeInForce: 'GTC',
      orderNoConfirmed: false,
      cancelAllOrderNoConfirmed: false,
      cancelAllPositionNoConfirmed: false,
      setTimeInForce: (timeInForce) => set({ timeInForce }),
      setOrderNoConfirmed: (orderNoConfirmed) => set({ orderNoConfirmed }),
      setCancelAllOrderNoConfirmed: (cancelAllOrderNoConfirmed) =>
        set({ cancelAllOrderNoConfirmed }),
      setCancelAllPositionNoConfirmed: (cancelAllPositionNoConfirmed) =>
        set({ cancelAllPositionNoConfirmed }),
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
