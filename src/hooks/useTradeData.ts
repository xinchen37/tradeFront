import { useCallback, useMemo } from 'react';

import Decimal from 'decimal.js';

import { SIDE_TYPE } from '@/common/trade';
import type { AllTickersData } from '@/lib/ws/market-data-dto';
import type { SideType } from '@/types/common';

export const useTradeData = () => {
  /**
   * @description: 标记价格
   */
  const markPrice = useMemo(() => {
    return '';
  }, []);

  /**
   * @description: 最新成交价格
   */

  const latestPrice = useMemo(() => {
    return '';
  }, []);

  /**
   * @description: 卖1价格
   */
  const askPrice = useMemo(() => {
    return '';
  }, []);

  /**
   * @description: 买1价格
   */
  const bidPrice = useMemo(() => {
    return '';
  }, []);

  /**
   * @description: 行情列表数据
   */

  const allTickers = useMemo<AllTickersData[]>(() => {
    return [];
  }, []);

  /**
   * @description: 市价时预估价格
   */

  const getEstimatePrice = useCallback(
    ({ side }: { side: SideType }) => {
      let price = '0';
      const aPrice = askPrice || '0';
      const mPrice = markPrice || '0';
      const bPrice = bidPrice || '0';
      if (side === SIDE_TYPE.long) {
        price = Decimal(aPrice)
          .mul(1 + 0.0005)
          .toFixed();
      } else {
        price = bPrice ? Decimal.max(bPrice, mPrice).toFixed() : mPrice;
      }

      return price;
    },
    [askPrice, bidPrice, markPrice],
  );

  return {
    markPrice,
    latestPrice,
    askPrice,
    bidPrice,
    allTickers,
    getEstimatePrice,
  };
};
