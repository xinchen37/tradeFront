import { useCallback, useMemo } from 'react';

import { MARGIN_TYPE, SIDE_TYPE, estimateClosePositionPnl } from '@/common/trade';
import { useTradePerpSymbol } from '@/hooks/usePerpSymbol';
import { useTradeData } from '@/hooks/useTradeData';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { useUserData } from '@/stores/useUserData';
import type { SideType } from '@/types/common';
import { Decimal } from '@/utils/number';

export const usePositionsLiqPrice = () => {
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
   * @description 计算仓位开仓平均价格
   * 开仓均价 1, 无仓位使用下单价格， 2. 已经存在仓位 a: 反向仓位取下单价格和仓位价格的最大价格，b: 同向时取仓位和开单总是之和除于总数 (p*size + p * size) / (size + size)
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
   * @description 计算仓位开仓 size
   * 仓位数量 1. 无仓位反回开单数量，2，有仓位 a: 方向相同 开单数量 + 仓位数量， b: 方向相反 开单数量 - 仓位数量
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
        const qry = Decimal(size).sub(posQty).abs().toFixed();
        return qry;
      } else {
        const qry = Decimal(size).add(posQty).toFixed();
        return qry;
      }
    },
    [activePositions, symbol],
  );

  /**
   * @description 计算维持保证金率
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
        const qry = Decimal(size).add(position.posQty);
        if (qry.lt(0)) {
          isLong = !isLong;
        }
      }
      if (isLong) return 1 + holdMarginRate;
      else return 1 - holdMarginRate;
    },
    [activePositions, holdMarginRate, symbol],
  );

  /**
   * @description 获取当前已经持仓位逐仓保证金
   */

  const getCurPositionIsoMargin = useCallback(() => {
    const position = isolatedPositions.find((el) => el.symbol === symbol);
    if (position) {
      return Decimal(position.margin).add(position.marginExtra).toFixed();
    }
    return '0';
  }, [isolatedPositions, symbol]);

  /**
   * @description 冻结保证金的净值
   * @param {string} frozenMargin 总冻结保证金
   * @returns {string}
   */

  const getNetFrozenMargin = useCallback(
    ({ frozenMargin }: { frozenMargin: string }) => {
      // 所有逐仓仓位保证金
      const sun = isolatedPositions.reduce((pre, cur) => {
        return Decimal.add(pre, cur.margin).add(cur.marginExtra).toFixed();
      }, '0');
      // 总冻结保证金, 需要减去所逐仓保证金和追加的保证金
      const result = Decimal.sub(frozenMargin || 0, sun).toFixed();
      return result;
    },
    [isolatedPositions],
  );

  /**
   * @description 计算反向仓位保证金
   * @param {string} size - 数量
   * @param {string} initMargin - 初始保证金
   * @param {string} isoMargin - 逐仓保证金
   * @returns {string} - 保证金
   *
   */
  const getInversePositionMargin = useCallback(
    ({ size, initMargin }: { size: string; initMargin: string }) => {
      if (!size) return '0';
      const position = activePositions.find((el) => el.symbol === symbol);
      const aviQty = position?.aviQty || '0';
      const remainingQty = Decimal(size).sub(aviQty);
      if (remainingQty.eq('0')) return '0';

      if (remainingQty.gt(0)) {
        // 剩余新开数量仓位对应的保证金
        const remainAmount = Decimal.div(remainingQty, size)
          .mul(initMargin ?? '0')
          .toFixed();
        return remainAmount;
      } else {
        // （持仓初始保证金+额外添加保证金* 被平仓数量/原仓位数量
        const isoMargin = getCurPositionIsoMargin();
        const shareQty = Decimal.sub(aviQty, size).div(aviQty);
        const remainAmount = shareQty.mul(isoMargin).toFixed();
        return remainAmount;
      }
    },
    [activePositions, symbol, getCurPositionIsoMargin],
  );

  /**
   *  计算开仓逐仓保证金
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
   * 全仓维持保证金（非本仓位的其他所有全仓仓位）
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
   * 获取当前仓位PNL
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
   * 除本仓位的其他所有全仓仓位的未实现盈亏
   */

  const getCrossUnrealizedPnlExclPosition = useCallback(() => {
    let total = '0';
    crossPositions.forEach((item) => {
      // allTickers.some((pair) => {
      //   if (item.symbol === pair.symbol) {
      //     // 盈利利润 =（标记价 - 开仓价）* 持仓数量
      //     // 多单 未实现盈亏 = 利润
      //     // 空单 未实现盈亏 = 0 - 利润
      // const amount = estimateClosePositionPnl({
      //   currentPrice: `${pair.markPrice || '0'}`,
      //   entryPrice: item.entryPrice,
      //   size: `${item.posQty}`,
      //   side: item.side,
      // });
      //     profit = amount;
      //     return true;
      //   }
      //   return false;
      // });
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
   * 当前反向仓位的 Pnl
   */

  const getAfterClosePnl = useCallback(() => {
    // 反向仓位的时候可用余额要 减去 ClosePositionPnl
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
   * 不包含本仓位的全仓权益
   * 可用余额+仓位保证金（所有全仓）+委托单冻结保证金（所有逐仓和全仓）+未实现盈亏（非本仓位的其他所有全仓仓位）- 维持保证金（非本仓位的其他所有全仓仓位）
   * @param frozenMargin 总冻结保证金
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
