import { useEffect } from 'react';

import { marketDataService } from '@/lib/ws/market-data';
import { useMarketPubData } from '@/stores/useMarketPubData';

export const useMarketPubDataSync = () => {
  const { setAllTickersData, setDepthData, setMarkPriceData, setLatestTradeDeal } =
    useMarketPubData();
  useEffect(() => {
    const subAllTickers = marketDataService.allTickers$.subscribe(setAllTickersData);
    const subMarkPrice = marketDataService.markPrice$.subscribe(setMarkPriceData);

    const subLatestTradeDeal = marketDataService.latestTradeDeal$.subscribe(setLatestTradeDeal);
    const subOrderDepth = marketDataService.orderDepth$.subscribe(setDepthData);
    return () => {
      subAllTickers.unsubscribe();
      subMarkPrice.unsubscribe();
      subLatestTradeDeal.unsubscribe();
      subOrderDepth.unsubscribe();
    };
  }, [setAllTickersData, setDepthData, setLatestTradeDeal, setMarkPriceData]);
};
