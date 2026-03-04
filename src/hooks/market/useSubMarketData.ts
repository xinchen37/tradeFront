import { useCallback } from 'react';

import { type ResolutionString } from 'charting_library';

import { marketDataService } from '@/lib/ws/market-data';
import { toggleResolution } from '@/utils';

export const useSubMarketData = () => {
  /**
   * 订阅K线数据
   */
  const subKlineData = useCallback(
    ({ interval, symbol }: { interval: ResolutionString; symbol: string }) => {
      marketDataService.subscribe({
        symbol: symbol,
        period: toggleResolution(interval),
        topics: ['allTickers', 'kline', 'markPrice', 'ticker24h', 'tradeDeals'],
      });
    },
    [],
  );

  /**
   * 订阅行情数据
   */
  const subMarketData = useCallback(({ symbol }: { symbol: string }) => {
    marketDataService.subscribe({
      symbol: symbol,
      topics: ['allTickers', 'markPrice', 'ticker24h', 'tradeDeals'],
    });
  }, []);

  /**
   * 订阅深度数据/订单簿数据
   */
  const subOrderDepthData = useCallback(({ symbol, tick }: { symbol: string; tick: string }) => {
    marketDataService.subscribe({
      symbol: symbol,
      tick: tick,
      topics: ['orderDepth'],
    });
  }, []);

  const unSubKlineData = useCallback(() => {
    marketDataService.unsubscribe(['allTickers', 'kline', 'markPrice', 'ticker24h', 'tradeDeals']);
  }, []);

  const unSubMarketData = useCallback(() => {
    marketDataService.unsubscribe(['allTickers', 'markPrice', 'ticker24h', 'tradeDeals']);
  }, []);

  const unSubOrderDepthData = useCallback(() => {
    marketDataService.unsubscribe(['orderDepth']);
  }, []);

  return {
    subKlineData,
    subMarketData,
    subOrderDepthData,
    unSubKlineData,
    unSubMarketData,
    unSubOrderDepthData,
  };
};
