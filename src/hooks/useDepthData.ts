import { useMemo } from 'react';

import { useMarketPubData } from '@/stores/useMarketPubData';
import { Decimal } from '@/utils';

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

export const useDepthData = () => {
  const { depthData: raw } = useMarketPubData();

  const data = useMemo(() => {
    const depthData = {
      bids: calcTotal(raw?.bids ?? []),
      asks: calcTotal(raw?.asks ?? []).reverse(),
    };

    const bidsTotal = depthData.bids.at(-1)?.totalQuantity ?? 0;
    const asksTotal = depthData.asks.at(0)?.totalQuantity ?? 0;

    //  买盘占比
    const buyRate = Number(
      bidsTotal && asksTotal
        ? Decimal.div(bidsTotal, Decimal.add(bidsTotal, asksTotal)).toString()
        : 0.5,
    );

    return { depthData, buyRate, bidsTotal, asksTotal };
  }, [raw]);

  return data;
};
