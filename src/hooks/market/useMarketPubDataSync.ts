import { useEffect } from 'react';

import { throttleTime } from 'rxjs';

import { marketDataService } from '@/lib/ws/market-data';
import { useMarketPubData } from '@/stores/useMarketPubData';

export const useMarketPubDataSync = () => {
  const setAllTickersData = useMarketPubData((s) => s.setAllTickersData);
  const setDepthData = useMarketPubData((s) => s.setDepthData);
  const setMarkPriceData = useMarketPubData((s) => s.setMarkPriceData);
  const setLatestTradeDeal = useMarketPubData((s) => s.setLatestTradeDeal);

  useEffect(() => {
    // Throttle high-frequency updates to prevent "Maximum update depth exceeded" during heavy load (e.g. Memory Snapshot)
    // allTickers data is large, so we use a longer throttle time to reduce main thread blocking
    const subAllTickers = marketDataService.allTickers$
      .pipe(throttleTime(1000, undefined, { leading: true, trailing: true }))
      .subscribe(setAllTickersData);
    const subMarkPrice = marketDataService.markPrice$
      .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
      .subscribe(setMarkPriceData);

    const subLatestTradeDeal = marketDataService.latestTradeDeal$
      .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
      .subscribe(setLatestTradeDeal);
    const subOrderDepth = marketDataService.orderDepth$
      .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
      .subscribe(setDepthData);
    return () => {
      subAllTickers.unsubscribe();
      subMarkPrice.unsubscribe();
      subLatestTradeDeal.unsubscribe();
      subOrderDepth.unsubscribe();
    };
  }, [setAllTickersData, setDepthData, setLatestTradeDeal, setMarkPriceData]);
};
