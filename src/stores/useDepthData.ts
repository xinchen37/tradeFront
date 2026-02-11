import { create } from 'zustand';

import { Decimal } from '@/utils';

export interface IDepthItem {
  price: number;
  quantity: number;
  totalQuantity: Decimal.Value;
  totalPrice: Decimal.Value;
}

interface DepthData {
  depthData: {
    bids: IDepthItem[];
    asks: IDepthItem[];
  };
  /**
   * @description 买盘占比
   */
  buyRate: number;
  bidsTotal: Decimal.Value;
  /**
   * @description 买盘占比
   */
  asksTotal: Decimal.Value;
  updateDepthDate(v: DepthData['depthData']): void;
}

export const useDepthData = create<DepthData>()((set) => ({
  depthData: {
    asks: [],
    bids: [],
  },
  buyRate: 0.5,
  bidsTotal: 0,
  asksTotal: 0,
  updateDepthDate(depthData) {
    const bidsTotal = depthData.bids.at(-1)?.totalQuantity ?? 0;
    const asksTotal = depthData.asks.at(0)?.totalQuantity ?? 0;

    //  买盘占比
    const buyRate = Number(
      bidsTotal && asksTotal
        ? Decimal.div(bidsTotal, Decimal.add(bidsTotal, asksTotal)).toString()
        : 0.5,
    );

    set({ depthData, buyRate, bidsTotal, asksTotal });
  },
}));
