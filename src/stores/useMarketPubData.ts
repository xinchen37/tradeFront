import { create } from 'zustand';

import type {
  AllTickersData,
  DepthData,
  MarkPriceData,
  Ticker24hData,
  TradeDealData,
} from '@/lib/ws/market-data-dto';

type MarketPubData = {
  allTickersData: Map<AllTickersData['symbol'], AllTickersData>;
  setAllTickersData: (data: Map<AllTickersData['symbol'], AllTickersData>) => void;
  depthData: DepthData | null;
  setDepthData: (data: DepthData) => void;
  ticker24hData: Ticker24hData | null;
  setTicker24Data: (data: Ticker24hData) => void;
  markPriceData: MarkPriceData | null;
  setMarkPriceData: (data: MarkPriceData) => void;
  latestTradeDeal: TradeDealData | null;
  setLatestTradeDeal: (data: TradeDealData) => void;
  getMarkPrice: (symbol: string) => MarkPriceData | null;
};
export const useMarketPubData = create<MarketPubData>((set, get) => ({
  allTickersData: new Map(),
  depthData: null,
  ticker24hData: null,
  markPriceData: null,
  latestTradeDeal: null,
  setAllTickersData: (data) => set({ allTickersData: data }),
  setDepthData: (data) => set({ depthData: data }),
  setTicker24Data: (data) => set({ ticker24hData: data }),
  setMarkPriceData: (data) => set({ markPriceData: data }),
  setLatestTradeDeal: (data) => set({ latestTradeDeal: data }),
  getMarkPrice: (symbol) => {
    const { markPriceData, allTickersData } = get();
    if (markPriceData && markPriceData.symbol === symbol) {
      return markPriceData;
    }
    const ticker = allTickersData.get(symbol);
    if (ticker) {
      return {
        markPrice: ticker.markPrice,
        symbol: ticker.symbol,
        timestamp: ticker.timestamp,
      };
    }
    return null;
  },
}));
