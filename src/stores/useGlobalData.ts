import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GlobalData {
  /**
   * 是否以USD来计价
   */
  isPricedByUSD: boolean;
  isPricedByUSDToggle(v?: boolean): void;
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
    }),
    {
      name: 'global-data',
    },
  ),
);
