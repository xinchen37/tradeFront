import { useCallback, useMemo } from 'react';

import Decimal from 'decimal.js';

import { SIDE_TYPE } from '@/common/trade';
import { useMarketPubData } from '@/stores/useMarketPubData';
import type { SideType } from '@/types/common';

type DepthItem = { price: string | number };

const getBestAskPrice = (asks: DepthItem[] | undefined | null) => {
  if (!asks || asks.length === 0) return '0';
  let bestPrice = Number(asks[0].price);
  let bestPriceStr = String(asks[0].price);
  for (let i = 1; i < asks.length; i++) {
    const p = Number(asks[i].price);
    if (p < bestPrice) {
      bestPrice = p;
      bestPriceStr = String(asks[i].price);
    }
  }
  return `${bestPriceStr || 0}`;
};

const getBestBidPrice = (bids: DepthItem[] | undefined | null) => {
  if (!bids || bids.length === 0) return '0';
  let bestPrice = Number(bids[0].price);
  let bestPriceStr = String(bids[0].price);
  for (let i = 1; i < bids.length; i++) {
    const p = Number(bids[i].price);
    if (p > bestPrice) {
      bestPrice = p;
      bestPriceStr = String(bids[i].price);
    }
  }
  return `${bestPriceStr || 0}`;
};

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

  /**
   * @description: 卖1价格（最优卖价）
   */
  const askPrice = useMemo(() => {
    return getBestAskPrice(depthData?.asks);
  }, [depthData?.asks]);

  /**
   * @description: 买1价格（最优买价）
   */
  const bidPrice = useMemo(() => {
    return getBestBidPrice(depthData?.bids);
  }, [depthData?.bids]);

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
