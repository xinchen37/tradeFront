import { useEffect } from 'react';
import { useParams } from 'react-router';

import { useQuery } from '@tanstack/react-query';

import { markOrderBook, markPubTicker, markTicker } from '@/api/mark';
import { useGlobalData } from '@/stores/useGlobalData';
import { useMarketPubData } from '@/stores/useMarketPubData';

export const useMarketPubSnapshotData = () => {
  // Use selectors that return booleans or stable data to prevent unnecessary re-renders
  const isAllTickersEmpty = useMarketPubData((s) => s.allTickersData.size === 0);
  const setAllTickersData = useMarketPubData((s) => s.setAllTickersData);

  const isDepthEmpty = useMarketPubData(
    (s) => !s.depthData?.asks.length && !s.depthData?.bids.length,
  );
  const setDepthData = useMarketPubData((s) => s.setDepthData);

  const isTicker24hEmpty = useMarketPubData((s) => !s.ticker24hData);
  const setTicker24Data = useMarketPubData((s) => s.setTicker24Data);

  // const hasMarkPrice = useMarketPubData((s) => !!s.markPriceData);
  const setMarkPriceData = useMarketPubData((s) => s.setMarkPriceData);

  const { symbol } = useParams();

  // Optimized selector for mark price fallback to avoid re-rendering on every allTickers update
  // Only returns data if markPrice is missing and we have the symbol in allTickers
  const markPriceFallback = useMarketPubData((s) =>
    !s.markPriceData && symbol && s.allTickersData.has(symbol)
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
    if (isAllTickersEmpty && allTickersSnapshot) {
      setAllTickersData(new Map([[allTickersSnapshot.symbol, allTickersSnapshot]]));
    }
  }, [isAllTickersEmpty, allTickersSnapshot, setAllTickersData]);

  const { data: orderBookSnapshot } = useQuery({
    queryKey: [symbol, curTick, 'orderBookSnapshot'],
    queryFn: () => markOrderBook({ limit: '22', symbol: symbol!, tick: curTick }),
    enabled: () => !!symbol && !!curTick,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (isDepthEmpty && orderBookSnapshot) {
      setDepthData(orderBookSnapshot);
    }
  }, [isDepthEmpty, orderBookSnapshot, setDepthData]);

  const { data: ticker24hSnapshot } = useQuery({
    queryKey: [symbol, 'ticker24hSnapshot'],
    queryFn: () => markTicker({ symbol: symbol! }),
    enabled: () => !!symbol,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (isTicker24hEmpty && ticker24hSnapshot) {
      setTicker24Data(ticker24hSnapshot);
    }
  }, [isTicker24hEmpty, ticker24hSnapshot, setTicker24Data]);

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
