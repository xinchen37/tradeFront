import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GlobalData {
  /**
   * 是否以USD来计价
   */
  isPricedByUSD: boolean;
  isPricedByUSDToggle(v?: boolean): void;
  /**
   * 订单簿展示精度
   */
  curTick: string;
  curTickToggle(v: string): void;
}

export const useGlobalData = create<GlobalData>()(
  persist(
    (set, get) => ({
      isPricedByUSD: true,
      isPricedByUSDToggle(v) {
        set({
          isPricedByUSD: v ?? !get().isPricedByUSD,
        });
      },
      curTick: '',
      curTickToggle(v) {
        set({ curTick: v });
      },
    }),
    {
      name: 'global-data',
    },
  ),
);
