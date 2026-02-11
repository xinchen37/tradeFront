import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';

import { useQuery } from '@tanstack/react-query';
import { map } from 'rxjs';

import { markOrderBook } from '@/api/mark';
import { marketDataService } from '@/lib/ws/market-data';
import { useGlobalData } from '@/stores/useGlobalData';
import { Decimal } from '@/utils';

// 深度图数据结构
export interface IDepthItem {
  price: number;
  quantity: number;
  totalQuantity: Decimal.Value;
  totalPrice: Decimal.Value;
}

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

export const useOrderBooks = () => {
  const { symbol } = useParams();

  const { curTick } = useGlobalData();

  const { data, refetch } = useQuery({
    queryKey: ['order-book', symbol],
    queryFn: () => markOrderBook({ limit: '22', symbol: symbol!, tick: curTick }),
    enabled: false,
    select: ({ data }) => ({
      bids: calcTotal(data.bids),
      asks: calcTotal(data.asks).toReversed(),
    }),
    refetchOnWindowFocus: false,
  });

  const [realTimeData, setRealTimeData] = useState<{ bids: IDepthItem[]; asks: IDepthItem[] }>();

  const output = useMemo(() => {
    let orderBooks: { bids: IDepthItem[]; asks: IDepthItem[] } = {
      bids: [],
      asks: [],
    };
    if (realTimeData) {
      orderBooks = realTimeData;
    } else if (data) {
      orderBooks = data;
    }

    const bidsTotal = orderBooks.bids.at(-1)?.totalQuantity ?? 0;
    const asksTotal = orderBooks.asks.at(0)?.totalQuantity ?? 0;

    //  买盘占比
    const buyRate =
      bidsTotal && asksTotal
        ? Decimal.div(bidsTotal, Decimal.add(bidsTotal, asksTotal).toString()).toString()
        : 0.5;

    return { orderBooks, buyRate: Number(buyRate), bidsTotal, asksTotal };
  }, [data, realTimeData]);

  useEffect(() => {
    const subs = [
      marketDataService.orderDepth$
        .pipe(
          map((data) => ({
            bids: data.bids.sort((a, b) => b.price - a.price),
            asks: data.asks.sort((a, b) => a.price - b.price),
          })),
        )
        .subscribe((data) =>
          setRealTimeData({
            bids: calcTotal(data.bids),
            asks: calcTotal(data.asks).toReversed(),
          }),
        ),
    ];
    return () => subs.forEach((sub) => sub.unsubscribe());
  }, []);

  useEffect(() => {
    if (curTick && symbol) {
      setRealTimeData({ asks: [], bids: [] });
      refetch();
      marketDataService.subscribe({
        symbol,
        topics: ['orderDepth'],
        tick: curTick,
      });
    }
  }, [curTick, refetch, symbol]);

  return output;
};
