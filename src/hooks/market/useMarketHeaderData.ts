import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';

import { interval, throttleTime } from 'rxjs';

import { useDecimalFormat } from '@/hooks/utils/useDecimalFormate';
import { marketDataService } from '@/lib/ws/market-data';
import type {
  AllTickersData,
  MarkPriceData,
  Ticker24hData,
  TradeDealData,
} from '@/lib/ws/market-data-dto';
import { calcTariffRate } from '@/utils';
import { calcRemainingTime } from '@/utils/date';

export const useMarketHeaderData = () => {
  const { symbol: symbolName } = useParams();

  const [markPrice, setMarkPrice] = useState<MarkPriceData>();
  const [latestTrade, setLatestTrade] = useState<TradeDealData>();
  const [ticker24h, setTicker24h] = useState<Ticker24hData>();
  const [allTickersMap, setAllTickersMap] =
    useState<Map<AllTickersData['symbol'], AllTickersData>>();
  const [timeRemain, setTimeRemain] = useState('-');

  const tariffRate = useMemo(() => {
    return ticker24h ? calcTariffRate(ticker24h.tariffRate) : '';
  }, [ticker24h]);

  const {
    latestPriceFormatted,
    markPriceFormatted,
    ticker24hHighPriceFormatted,
    ticker24hLowPriceFormatted,
    ticker24hAmountFormatted,
  } = useDecimalFormat({
    latestPrice: latestTrade?.price,
    markPrice: markPrice?.markPrice,
    ticker24hHighPrice: ticker24h?.high,
    ticker24hLowPrice: ticker24h?.low,
    ticker24hAmount: ticker24h?.amount,
  });

  useEffect(() => {
    const subscriptions = [
      marketDataService.markPrice$
        .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setMarkPrice(data)),
      marketDataService.latestTradeDeal$
        .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setLatestTrade(data)),
      marketDataService.ticker24h$
        .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setTicker24h(data)),
      marketDataService.allTickers$
        .pipe(throttleTime(1000, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setAllTickersMap(data)),
      interval(1000).subscribe(() => setTimeRemain(calcRemainingTime())),
    ];
    return () => subscriptions.forEach((sub) => sub.unsubscribe());
  }, []);

  return {
    symbolName,
    markPrice,
    latestTrade,
    ticker24h,
    allTickersMap,
    timeRemain,
    tariffRate,
    latestPriceFormatted,
    markPriceFormatted,
    ticker24hHighPriceFormatted,
    ticker24hLowPriceFormatted,
    ticker24hAmountFormatted,
  };
};
