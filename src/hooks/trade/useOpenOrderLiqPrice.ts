import { useCallback, useMemo } from 'react';

import { MARGIN_TYPE, SIDE_TYPE, estimateClosePositionPnl } from '@/common/trade';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useTradeData } from '@/hooks/market/useTradeData';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { useUserData } from '@/stores/useUserData';
import type { SideType } from '@/types/common';
import { Decimal } from '@/utils/number';

export const useOpenOrderLiqPrice = () => {
  const { activePositions } = useTradeRecord();

  const { userSymbolSettings } = useUserData();

  const { symbol, holdMarginRate } = useTradePerpSymbol();

  const { markPrice, allTickers } = useTradeData();

  /**
   *  全仓
   */

  const crossPositions = useMemo(() => {
    return activePositions.filter((item) => item.marginType === MARGIN_TYPE.cross);
  }, [activePositions]);

  /**
   *  逐仓
   */

  const isolatedPositions = useMemo(() => {
    return activePositions.filter((item) => item.marginType === MARGIN_TYPE.iso);
  }, [activePositions]);

  /**
   * @description Calculate average open price of positions
   * 1. If no position, use order price
   * 2. If position exists:
   *    a. Opposite side: max(order price, position price)
   *    b. Same side: weighted average (posQty * entryPrice + size * price) / (posQty + size)
   */
  const getOpenPositionsPrice = useCallback(
    ({ curPrice, size }: { curPrice: string; size: string }) => {
      if (!userSymbolSettings || !symbol || !curPrice || !size) {
        console.error('getOpenPositionsPrice params error');
        return '0';
      }
      const { marginType } = userSymbolSettings;

      const isCross = marginType === MARGIN_TYPE.cross;

      const positionList = isCross ? crossPositions : isolatedPositions;

      let avgPrice = curPrice || '0';

      const position = positionList.find((el) => el.symbol === symbol);

      if (position) {
        const { posQty, entryPrice, side } = position;

        if (side === SIDE_TYPE.long) {
          const positionAmt = Decimal.mul(posQty, entryPrice);
          const orderAmt = Decimal.mul(size, avgPrice);

          const totalAmt = positionAmt.add(orderAmt);
          const totalSize = Decimal.add(posQty, size);

          avgPrice = totalAmt.div(totalSize).toFixed();
        } else {
          avgPrice = Decimal(posQty).gt(size) ? entryPrice : avgPrice;
        }
      }

      return avgPrice;
    },
    [userSymbolSettings, symbol, crossPositions, isolatedPositions],
  );

  /**
   * @description Calculate open position size
   * 1. No position: return order size
   * 2. Position exists:
   *    a. Same side: order size + position size
   *    b. Opposite side: |order size - position size|
   */
  const getOpenPositionsSize = useCallback(
    ({ size, side }: { size: string; side: SideType }) => {
      if (!size) {
        console.error('getOpenPositionsSize size is empty');
        return '0';
      }

      const position = activePositions.find((el) => el.symbol === symbol);
      if (!position) return size;
      const { side: positionSide, posQty } = position;
      if (positionSide === side) {
        const qty = Decimal(size).add(posQty).toFixed();
        return qty;
      } else {
        const qty = Decimal(size).sub(posQty).abs().toFixed();
        return qty;
      }
    },
    [activePositions, symbol],
  );

  /**
   * @description Calculate maintenance margin ratio
   */
  const getMarginRatio = useCallback(
    ({ size, side }: { size: string; side: SideType }) => {
      if (!size) {
        console.error('getMarginRatio size is empty');
        return '0';
      }

      let isLong = side === SIDE_TYPE.long;
      const position = activePositions.find((el) => el.symbol === symbol);

      if (position && position.side !== side) {
        const qty = Decimal(size).add(position.posQty);
        if (qty.lt(0)) {
          isLong = !isLong;
        }
      }
      if (isLong) return 1 + holdMarginRate;
      else return 1 - holdMarginRate;
    },
    [activePositions, holdMarginRate, symbol],
  );

  /**
   * @description Get current position isolated margin
   */
  const getCurPositionIsoMargin = useCallback(() => {
    const position = isolatedPositions.find((el) => el.symbol === symbol);
    if (position) {
      return Decimal(position.margin).add(position.marginExtra).toFixed();
    }
    return '0';
  }, [isolatedPositions, symbol]);

  /**
   * @description Net value of frozen margin
   * @param {string} frozenMargin Total frozen margin
   * @returns {string}
   */
  const getNetFrozenMargin = useCallback(
    ({ frozenMargin }: { frozenMargin: string }) => {
      // All isolated position margins
      const sum = isolatedPositions.reduce((pre, cur) => {
        return Decimal.add(pre, cur.margin).add(cur.marginExtra).toFixed();
      }, '0');
      // Total frozen margin minus all isolated margins and additional margins
      const result = Decimal.sub(frozenMargin || 0, sum).toFixed();
      return result;
    },
    [isolatedPositions],
  );

  /**
   * @description Calculate margin for inverse position
   * @param {string} size - Quantity
   * @param {string} initMargin - Initial margin
   * @returns {string} - Margin
   */
  const getInversePositionMargin = useCallback(
    ({ size, initMargin }: { size: string; initMargin: string }) => {
      if (!size) return '0';
      const position = activePositions.find((el) => el.symbol === symbol);
      const aviQty = position?.aviQty || '0';
      const remainingQty = Decimal(size).sub(aviQty);
      if (remainingQty.eq('0')) return '0';

      if (remainingQty.gt(0)) {
        // Margin corresponding to the remaining new open quantity
        const remainAmount = Decimal.div(remainingQty, size)
          .mul(initMargin ?? '0')
          .toFixed();
        return remainAmount;
      } else {
        // (Initial margin of position + extra margin) * closed quantity / original position quantity
        const isoMargin = getCurPositionIsoMargin();
        const shareQty = Decimal.sub(aviQty, size).div(aviQty);
        const remainAmount = shareQty.mul(isoMargin).toFixed();
        return remainAmount;
      }
    },
    [activePositions, symbol, getCurPositionIsoMargin],
  );

  /**
   *  Calculate open position isolated margin
   */
  const getOpenPositionIsoMargin = useCallback(
    ({ size, initMargin, side }: { size: string; initMargin: string; side: SideType }) => {
      if (!size) return '0';
      const position = activePositions.find((el) => el.symbol === symbol);
      if (position) {
        const positionIsoMargin = getCurPositionIsoMargin();
        if (position.side === side) {
          const amount = Decimal.add(initMargin, positionIsoMargin).toFixed();
          return amount;
        } else {
          const amt = getInversePositionMargin({ size, initMargin });
          return amt;
        }
      }
      return initMargin;
    },
    [activePositions, symbol, getInversePositionMargin, getCurPositionIsoMargin],
  );

  /**
   * Maintenance margin for cross positions (excluding current position)
   */
  const getOtherCrossMaintenanceMargin = useCallback(() => {
    let sum = '0';
    crossPositions.forEach((el) => {
      if (el.symbol !== symbol) {
        const positionVal = Decimal.mul(el.posQty, el.entryPrice).mul(holdMarginRate);
        sum = sum = positionVal.add(sum).toFixed();
      }
    });
    return sum;
  }, [crossPositions, holdMarginRate, symbol]);

  /**
   * Get current position PNL
   */
  const getCurtPositionPnl = useCallback(() => {
    const curCrossPost = crossPositions.find((el) => el.symbol === symbol);
    if (curCrossPost) {
      const pnl = estimateClosePositionPnl({
        entryPrice: curCrossPost.entryPrice,
        currentPrice: markPrice.toString() || '0',
        size: curCrossPost.posQty,
        side: curCrossPost.side,
      });
      return pnl;
    }
    return '0';
  }, [crossPositions, symbol, markPrice]);

  /**
   * Unrealized PNL of other cross positions excluding current position
   */
  const getCrossUnrealizedPnlExclPosition = useCallback(() => {
    let total = '0';
    crossPositions.forEach((item) => {
      const profit = allTickers.has(item.symbol)
        ? estimateClosePositionPnl({
            currentPrice: `${allTickers.get(item.symbol)!.markPrice || '0'}`,
            entryPrice: item.entryPrice,
            size: `${item.posQty}`,
            side: item.side,
          })
        : '0';
      total = Decimal.add(total, profit).toFixed();
    });

    const currentPnl = getCurtPositionPnl();
    const result = Decimal.sub(total, currentPnl).toFixed();
    return result;
  }, [allTickers, crossPositions, getCurtPositionPnl]);

  /**
   * Current inverse position Pnl
   */
  const getAfterClosePnl = useCallback(() => {
    // For inverse positions, available balance needs to subtract ClosePositionPnl
    const position = activePositions.find((el) => el.symbol === symbol);

    let longClosePnl = '0';
    let shortClosePnl = '0';
    if (position) {
      const currentPnl = getCurtPositionPnl();
      if (position.side === SIDE_TYPE.long) {
        shortClosePnl = currentPnl;
      } else {
        longClosePnl = currentPnl;
      }
    }

    return {
      longClosePnl,
      shortClosePnl,
    };
  }, [activePositions, getCurtPositionPnl, symbol]);

  /**
   * Cross equity excluding current position
   * Available balance + position margin (all cross) + order frozen margin (all isolated and cross) + unrealized PNL (other cross positions) - maintenance margin (other cross positions)
   * @param frozenMargin Total frozen margin
   */
  const getCrossMarginEquityExclPosition = useCallback(
    ({ frozenMargin, availableAmount }: { frozenMargin: string; availableAmount: string }) => {
      const cetFrozenMargin = getNetFrozenMargin({ frozenMargin });
      const otherCrossMaintenanceMargin = getOtherCrossMaintenanceMargin();
      const crossUnrealizedPnlExclPosition = getCrossUnrealizedPnlExclPosition();
      const { longClosePnl, shortClosePnl } = getAfterClosePnl();
      const amt = Decimal(availableAmount || '0')
        .add(cetFrozenMargin)
        .add(crossUnrealizedPnlExclPosition)

        .sub(otherCrossMaintenanceMargin);
      const longLongEquity = amt.add(longClosePnl).toFixed();
      const shortLongEquity = amt.add(shortClosePnl).toFixed();
      return {
        longLongEquity,
        shortLongEquity,
      };
    },
    [
      getNetFrozenMargin,
      getOtherCrossMaintenanceMargin,
      getCrossUnrealizedPnlExclPosition,
      getAfterClosePnl,
    ],
  );

  return {
    crossPositions,
    isolatedPositions,
    getOpenPositionIsoMargin,
    getOpenPositionsPrice,
    getOpenPositionsSize,
    getMarginRatio,
    getOtherCrossMaintenanceMargin,
    getNetFrozenMargin,
    getCurtPositionPnl,
    getCrossMarginEquityExclPosition,
  };
};
