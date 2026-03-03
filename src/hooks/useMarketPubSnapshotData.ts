import { useEffect } from 'react';
import { useParams } from 'react-router';

import { useQuery } from '@tanstack/react-query';

import { markOrderBook, markPubTicker, markTicker } from '@/api/mark';
import { useGlobalData } from '@/stores/useGlobalData';
import { useMarketPubData } from '@/stores/useMarketPubData';

export const useMarketPubSnapshotData = () => {
  // Use selectors that return booleans or stable data to prevent unnecessary re-renders
  const setAllTickersData = useMarketPubData((s) => s.setAllTickersData);

  const setDepthData = useMarketPubData((s) => s.setDepthData);

  const ticker24hData = useMarketPubData((s) => s.ticker24hData);
  const setTicker24Data = useMarketPubData((s) => s.setTicker24Data);

  // const hasMarkPrice = useMarketPubData((s) => !!s.markPriceData);
  const setMarkPriceData = useMarketPubData((s) => s.setMarkPriceData);

  const { symbol } = useParams();

  // Optimized selector for mark price fallback to avoid re-rendering on every allTickers update
  // Only returns data if markPrice for current symbol is missing and we have it in allTickers
  const markPriceFallback = useMarketPubData((s) =>
    symbol &&
    (!s.markPriceData || s.markPriceData.symbol !== symbol) &&
    s.allTickersData.has(symbol)
      ? s.allTickersData.get(symbol)
      : null,
  );

  const { curTick } = useGlobalData();

  const { data: allTickersSnapshot } = useQuery({
    queryKey: [symbol, 'allTickersSnapshot'],
    queryFn: () => markPubTicker({ symbol: symbol! }),
    enabled: () => !!symbol,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (allTickersSnapshot && symbol) {
      const prevMap = useMarketPubData.getState().allTickersData;
      const prev = prevMap.get(symbol);
      if (
        prev &&
        prev.timestamp === Number(allTickersSnapshot.timestamp) &&
        prev.lastPrice === Number(allTickersSnapshot.lastPrice)
      ) {
        return;
      }
      const nextMap = new Map(prevMap);
      nextMap.set(symbol, allTickersSnapshot);
      setAllTickersData(nextMap);
    }
  }, [allTickersSnapshot, setAllTickersData, symbol]);

  const { data: orderBookSnapshot } = useQuery({
    queryKey: [symbol, curTick, 'orderBookSnapshot'],
    queryFn: () => markOrderBook({ limit: '22', symbol: symbol!, tick: curTick }),
    enabled: () => !!symbol && !!curTick,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (orderBookSnapshot) {
      setDepthData(orderBookSnapshot);
    }
  }, [orderBookSnapshot, setDepthData]);

  const { data: ticker24hSnapshot } = useQuery({
    queryKey: [symbol, 'ticker24hSnapshot'],
    queryFn: () => markTicker({ symbol: symbol! }),
    enabled: () => !!symbol,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (ticker24hSnapshot && (!ticker24hData || ticker24hData.symbol !== symbol)) {
      setTicker24Data(ticker24hSnapshot);
    }
  }, [ticker24hData, ticker24hSnapshot, setTicker24Data, symbol]);

  useEffect(() => {
    if (markPriceFallback && symbol) {
      setMarkPriceData({
        markPrice: markPriceFallback.markPrice,
        symbol: symbol!,
        timestamp: markPriceFallback.timestamp,
      });
    }
  }, [markPriceFallback, symbol, setMarkPriceData]);
};
