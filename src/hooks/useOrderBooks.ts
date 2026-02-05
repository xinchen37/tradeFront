import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';

import { useQuery } from '@tanstack/react-query';

import { markOrderBook } from '@/api/mark';
import type { MarkOrderBookResponse } from '@/api/mark/mark-dto';

export const useOrderBooks = () => {
  const { symbol } = useParams();

  const { data } = useQuery({
    queryKey: ['order-book'],
    queryFn: () => markOrderBook({ limit: '22', symbol: symbol! }),
    select: ({ data }) => data,
  });

  const [realTimeData, setRealTimeData] = useState<MarkOrderBookResponse>();

  const { orderBooks, spread, buyRate } = useMemo(() => {
    let orderBooks = null;
    if (realTimeData) {
      orderBooks = realTimeData;
    } else {
      orderBooks = data;
    }

    const spread = {
      price: '',
      percent: '',
      spread: '',
    };

    //  买盘占比
    const buyRate = 0.6;

    return { orderBooks, spread, buyRate };
  }, [data, realTimeData]);

  useEffect(() => {
    // subscribe real time data.
    setRealTimeData(undefined);
    return () => {
      // unsubscribe real time data.
    };
  }, []);

  return { orderBooks, spread, buyRate };
};
