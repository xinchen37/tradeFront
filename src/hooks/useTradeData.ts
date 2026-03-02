import { useCallback, useMemo } from 'react';

import Decimal from 'decimal.js';

import { SIDE_TYPE } from '@/common/trade';
import { useMarketPubData } from '@/stores/useMarketPubData';
import type { SideType } from '@/types/common';

export const useTradeData = () => {
  const allTickers = useMarketPubData((s) => s.allTickersData);
  const markPriceData = useMarketPubData((s) => s.markPriceData);
  const latestTradeDeal = useMarketPubData((s) => s.latestTradeDeal);
  const depthData = useMarketPubData((s) => s.depthData);

  /**
   * @description: 标记价格
   */
  const markPrice = useMemo(() => {
    return `${markPriceData?.markPrice || 0}`;
  }, [markPriceData?.markPrice]);

  /**
   * @description: 最新成交价格
   */

  const latestPrice = useMemo(() => {
    return `${latestTradeDeal?.price || 0}`;
  }, [latestTradeDeal?.price]);

  // 卖一
  const ask = useMemo(() => {
    const asks = depthData?.asks || [];
    const down = asks.sort((a, b) => Number(a.price) - Number(b.price));
    // return asks.at(-1);
    return down[0];
  }, [depthData?.asks]);

  // 买一
  const bid = useMemo(() => {
    const bids = depthData?.bids || [];
    const up = bids.sort((a, b) => Number(b.price) - Number(a.price));
    return up[0];
    // return bids.at(0)
  }, [depthData?.bids]);

  /**
   * @description: 卖1价格
   */
  const askPrice = useMemo(() => {
    return `${bid?.price || 0}`;
  }, [bid?.price]);

  /**
   * @description: 买1价格
   */
  const bidPrice = useMemo(() => {
    return `${ask?.price || 0}`;
  }, [ask?.price]);

  /**
   * @description: Mid price
   */
  const midPrice = useMemo(() => {
    const mid = Decimal(askPrice).add(bidPrice).div(2).toFixed();
    return `${mid}`;
  }, [bidPrice, askPrice]);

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
    midPrice,
    getEstimatePrice,
  };
};
