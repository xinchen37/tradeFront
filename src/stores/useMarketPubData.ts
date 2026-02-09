import { create } from 'zustand';

import type {
  AllTickersData,
  DepthData,
  MarkPriceData,
  TradeDealData,
} from '@/lib/ws/market-data-dto';

type MarketPubData = {
  allTickersData: Map<AllTickersData['symbol'], AllTickersData>;
  setAllTickersData: (data: Map<AllTickersData['symbol'], AllTickersData>) => void;
  depthData: DepthData | null;
  setDepthData: (data: DepthData) => void;
  markPriceData: MarkPriceData | null;
  setMarkPriceData: (data: MarkPriceData) => void;
  latestTradeDeal: TradeDealData | null;
  setLatestTradeDeal: (data: TradeDealData) => void;
};
export const useMarketPubData = create<MarketPubData>((set) => ({
  allTickersData: new Map(),
  depthData: null,
  markPriceData: null,
  latestTradeDeal: null,
  setAllTickersData: (data) => set(() => ({ allTickersData: data })),
  setDepthData: (data) => set(() => ({ depthData: data })),
  setMarkPriceData: (data) => set(() => ({ markPriceData: data })),
  setLatestTradeDeal: (data) => set(() => ({ latestTradeDeal: data })),
}));
