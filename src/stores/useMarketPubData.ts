import { create } from 'zustand';

import type {
  AllTickersData,
  DepthData,
  MarkPriceData,
  TradeDealData,
} from '@/lib/ws/market-data-dto';

type MarketPubData = {
  allTickersData: AllTickersData[];
  setAllTickersData: (data: AllTickersData[]) => void;
  depthData: DepthData | null;
  setDepthData: (data: DepthData) => void;
  markPriceData: MarkPriceData | null;
  setMarkPriceData: (data: MarkPriceData) => void;
  latestTradeDeal: TradeDealData | null;
  setLatestTradeDeal: (data: TradeDealData) => void;
};
export const useMarketPubData = create<MarketPubData>((set) => ({
  allTickersData: [],
  depthData: null,
  markPriceData: null,
  latestTradeDeal: null,
  setAllTickersData: (data) => set(() => ({ allTickersData: data })),
  setDepthData: (data) => set(() => ({ depthData: data })),
  setMarkPriceData: (data) => set(() => ({ markPriceData: data })),
  setLatestTradeDeal: (data) => set(() => ({ latestTradeDeal: data })),
}));
