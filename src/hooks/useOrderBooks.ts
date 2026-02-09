import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';

import { useQuery } from '@tanstack/react-query';
import { map } from 'rxjs';

import { markOrderBook } from '@/api/mark';
import { marketDataService } from '@/lib/ws/market-data';

// 深度图数据结构
export interface IDepthItem {
  price: number;
  quantity: number;
  totalQuantity: number;
  totalPrice: number;
}

const calcTotal = (list: Pick<IDepthItem, 'price' | 'quantity'>[]) => {
  return list.reduce<IDepthItem[]>((pre, cur) => {
    pre.push({
      quantity: cur.quantity,
      price: cur.price,
      totalQuantity: pre.at(-1)?.totalQuantity
        ? pre.at(-1)!.totalQuantity + cur.quantity
        : cur.quantity,
      totalPrice: pre.at(-1)?.totalPrice
        ? pre.at(-1)!.totalPrice + cur.price * cur.quantity
        : cur.price * cur.quantity,
    });
    return pre;
  }, []);
};

export const useOrderBooks = () => {
  const { symbol } = useParams();

  const { data } = useQuery({
    queryKey: ['order-book', symbol],
    queryFn: () => markOrderBook({ limit: '22', symbol: symbol! }),
    select: ({ data }) => ({
      bids: calcTotal(data.bids),
      asks: calcTotal(data.asks).toReversed(),
    }),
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
    const buyRate = bidsTotal && asksTotal ? bidsTotal / (bidsTotal + asksTotal) : 0.5;

    return { orderBooks, buyRate, bidsTotal, asksTotal };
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

  return output;
};
