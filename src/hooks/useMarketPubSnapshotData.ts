import { useEffect } from 'react';
import { useParams } from 'react-router';

import { useQuery } from '@tanstack/react-query';

import { markOrderBook, markPubTicker, markTicker } from '@/api/mark';
import { useGlobalData } from '@/stores/useGlobalData';
import { useMarketPubData } from '@/stores/useMarketPubData';

export const useMarketPubSnapshotData = () => {
  const allTickersData = useMarketPubData((s) => s.allTickersData);
  const setAllTickersData = useMarketPubData((s) => s.setAllTickersData);
  const depthData = useMarketPubData((s) => s.depthData);
  const setDepthData = useMarketPubData((s) => s.setDepthData);
  const ticker24hData = useMarketPubData((s) => s.ticker24hData);
  const setTicker24Data = useMarketPubData((s) => s.setTicker24Data);
  const markPriceData = useMarketPubData((s) => s.markPriceData);
  const setMarkPriceData = useMarketPubData((s) => s.setMarkPriceData);

  const { symbol } = useParams();

  const { curTick } = useGlobalData();

  const { data: allTickersSnapshot } = useQuery({
    queryKey: [symbol, 'allTickersSnapshot'],
    queryFn: () => markPubTicker({ symbol: symbol! }),
    enabled: () => !!symbol,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (allTickersData.size === 0 && allTickersSnapshot) {
      setAllTickersData(new Map([[allTickersSnapshot.symbol, allTickersSnapshot]]));
    }
  }, [allTickersData, allTickersSnapshot, setAllTickersData]);

  const { data: orderBookSnapshot } = useQuery({
    queryKey: [symbol, curTick, 'orderBookSnapshot'],
    queryFn: () => markOrderBook({ limit: '22', symbol: symbol!, tick: curTick }),
    enabled: () => !!symbol && !!curTick,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (!depthData?.asks.length && !depthData?.bids.length && orderBookSnapshot) {
      setDepthData(orderBookSnapshot);
    }
  }, [depthData, orderBookSnapshot, setDepthData]);

  const { data: ticker24hSnapshot } = useQuery({
    queryKey: [symbol, 'ticker24hSnapshot'],
    queryFn: () => markTicker({ symbol: symbol! }),
    enabled: () => !!symbol,
    select: (data) => data.data,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (!ticker24hData && ticker24hSnapshot) {
      setTicker24Data(ticker24hSnapshot);
    }
  }, [ticker24hData, ticker24hSnapshot, setTicker24Data]);

  useEffect(() => {
    if (!markPriceData && symbol && allTickersData.has(symbol)) {
      const symbolData = allTickersData.get(symbol)!;
      setMarkPriceData({
        markPrice: symbolData.markPrice,
        symbol: symbol!,
        timestamp: symbolData.timestamp,
      });
    }
  }, [markPriceData, symbol, setMarkPriceData, allTickersData]);
};
