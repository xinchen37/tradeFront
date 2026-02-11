import { useEffect, useRef } from 'react';
import { useParams } from 'react-router';

import { useQuery } from '@tanstack/react-query';

import { markOrderBook } from '@/api/mark';
import { marketDataService } from '@/lib/ws/market-data';
import { type IDepthItem, useDepthData } from '@/stores/useDepthData';
import { useGlobalData } from '@/stores/useGlobalData';
import { Decimal } from '@/utils';

const calcTotal = (list: Pick<IDepthItem, 'price' | 'quantity'>[]) => {
  return list.reduce<IDepthItem[]>((pre, cur) => {
    pre.push({
      quantity: cur.quantity,
      price: cur.price,
      totalQuantity: pre.at(-1)?.totalQuantity
        ? Decimal.add(pre.at(-1)!.totalQuantity, cur.quantity)
        : cur.quantity,
      totalPrice: pre.at(-1)?.totalPrice
        ? Decimal.add(pre.at(-1)!.totalPrice, Decimal.mul(cur.price, cur.quantity))
        : Decimal.mul(cur.price, cur.quantity),
    });
    return pre;
  }, []);
};

export const useDepthDataController = () => {
  const { symbol } = useParams();
  const { curTick } = useGlobalData();

  const streamReadyRef = useRef(false);

  const { data: snapshot } = useQuery({
    queryKey: ['order-book', symbol, curTick],
    queryFn: () => markOrderBook({ limit: '22', symbol: symbol!, tick: curTick }),
    enabled: () => !!symbol && !!curTick,
    select: ({ data }) => ({
      bids: calcTotal(data.bids),
      asks: calcTotal(data.asks).toReversed(),
    }),
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    // 未连接上 socket 使用http 更新最新数据
    if (!streamReadyRef.current && snapshot) {
      useDepthData.getState().updateDepthDate({
        bids: calcTotal(snapshot.bids),
        asks: calcTotal(snapshot.asks).toReversed(),
      });
    }
  }, [snapshot]);

  useEffect(() => {
    const subs = [
      marketDataService.orderDepth$.subscribe((data) => {
        if (!data.bids.length && !data.asks.length) return;
        streamReadyRef.current = true;
        useDepthData.getState().updateDepthDate({
          bids: calcTotal(data.bids),
          asks: calcTotal(data.asks).toReversed(),
        });
      }),
    ];
    return () => subs.forEach((sub) => sub.unsubscribe());
  }, []);

  useEffect(() => {
    useDepthData.setState({
      depthData: { bids: [], asks: [] },
      buyRate: 0.5,
      bidsTotal: 0,
      asksTotal: 0,
    });
    streamReadyRef.current = false;
  }, [symbol]);

  useEffect(() => {
    if (curTick && symbol) {
      marketDataService.subscribe({
        symbol,
        topics: ['orderDepth'],
        tick: curTick,
      });
    }
  }, [curTick, symbol]);
};
