// import { tryit } from 'radash';
import { create } from 'zustand';

import type { MarginType, TimeInForceType } from '@/types/common';

// 订单开仓状态管理
type TradeOrder = {
  marginType: MarginType;
  lever: number;
  isTPSL: boolean;
  timeInForce: TimeInForceType;
  setIsTPSL: (isTPSL: boolean) => void;
  setMarginType: (marginType: MarginType) => void;
  setLever: (lever: number) => void;
  setTimeInForce: (timeInForce: TimeInForceType) => void;
  reset: () => void;
};
export const useTradeOrder = create<TradeOrder>()((set) => ({
  marginType: 1,
  lever: 10,
  isTPSL: false,
  timeInForce: 'GTC',
  setIsTPSL: (isTPSL) => set({ isTPSL }),
  setMarginType: (marginType) => set({ marginType }),
  setLever: (lever) => set({ lever }),
  setTimeInForce: (timeInForce) => set({ timeInForce }),
  reset: () => set({ marginType: 1, lever: 1, isTPSL: false, timeInForce: 'GTC' }),
}));
