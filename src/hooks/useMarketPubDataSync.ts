import { useEffect } from 'react';

import { marketDataService } from '@/lib/ws/market-data';
import { useMarketPubData } from '@/stores/useMarketPubData';

export const useMarketPubDataSync = () => {
  const setAllTickersData = useMarketPubData((s) => s.setAllTickersData);
  const setDepthData = useMarketPubData((s) => s.setDepthData);
  const setMarkPriceData = useMarketPubData((s) => s.setMarkPriceData);
  const setLatestTradeDeal = useMarketPubData((s) => s.setLatestTradeDeal);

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
