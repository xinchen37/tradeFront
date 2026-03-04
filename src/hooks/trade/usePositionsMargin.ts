import { useCallback, useMemo } from 'react';

import type { PosPositionResponse } from '@/api/position/position-dto';
import { MARGIN_TYPE, SIDE_TYPE } from '@/common/trade';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useTradeData } from '@/hooks/market/useTradeData';
import { useAccount } from '@/hooks/user/useAccount';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { Decimal } from '@/utils/number';

export const usePositionsMargin = () => {
  const { activePositions } = useTradeRecord();

  const { holdMarginRate, symbol } = useTradePerpSymbol();

  const { allTickers } = useTradeData();

  const { totalEquity } = useAccount();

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
   * 当前仓位
   */

  const currentPositions = useMemo(() => {
    const positions = activePositions.find((item) => item.symbol === symbol);
    return positions;
  }, [symbol, activePositions]);

  /**
   *  计算维持保证金
   */

  const getMaintenanceMargin = useCallback(
    (position: PosPositionResponse) => {
      let result = '0';
      if (!position) return result;
      if (!activePositions.length || !allTickers.size) return result;

      // 全仓模式
      if (position.marginType === MARGIN_TYPE.cross) {
        // 全仓列表

        let sum = '0';

        // 计算全仓列表总冻结保证金
        crossPositions.forEach((el) => {
          // const holdMarginRate = getHoldMarginRate(el.contractPairId);
          const positionAmount = Decimal.mul(el.posQty, el.entryPrice)
            //  仓位维持保证金率，还没有配置，等配置好再计算
            // holdMarginRate 当前合约维持保证金率临时占位
            .mul(holdMarginRate)
            .toFixed();
          sum = Decimal.add(sum, positionAmount).toFixed();
        });
        result = sum;
      } else {
        // 计算逐仓当前仓位冻结保证金

        result = Decimal.mul(position.posQty, position.entryPrice)

          .mul(holdMarginRate)
          .toFixed();
      }
      return result;
    },
    [activePositions.length, allTickers.size, crossPositions, holdMarginRate],
  );

  /**
   *  获取保证金余额
   */

  const getMarginBalance = useCallback(
    (position: PosPositionResponse) => {
      let result = '0';

      if (!position) return result;
      if (!activePositions.length || !allTickers.size) return totalEquity || '0';

      if (position.marginType === MARGIN_TYPE.cross) {
        // 全仓
        let sum = '0';

        // 资产总额 - （全部仓总保证金 + 全部仓未实现盈亏）

        crossPositions.forEach((item) => {
          // const contractInfo = allTickers.find((el) => el.symbol === item.symbol);
          const contractInfo = allTickers.get(item.symbol);
          // 当前合约的标记价
          const marketPrice = contractInfo?.markPrice || '0';

          // 未实现盈亏
          let dicProfit: string | number = 0;

          if (marketPrice !== 0) {
            const profit = Decimal.sub(marketPrice, item.entryPrice)
              .mul(item.posQty)

              .toFixed();
            dicProfit = item.side === SIDE_TYPE.long ? profit : Decimal.sub(0, profit).toFixed();
          }

          // （全仓总保证金 + 全仓未实现盈亏）
          sum = Decimal.add(sum, dicProfit).add(item.margin).add(item.marginExtra).toFixed();
        });

        // 资产总额 - （全部仓总保证金 + 全部仓未实现盈亏）
        result = Decimal.sub(totalEquity || '0', sum).toFixed();
      } else {
        // 逐仓
        const contractInfo = allTickers.get(position.symbol);

        // 当前合约的标记价格
        const marketPrice = contractInfo?.markPrice || '0';

        const positionInfo = activePositions.find((el) => el.symbol === position.symbol);

        // 未实现盈亏
        let dicProfit: number | string = 0;

        if (marketPrice !== 0) {
          const profit = Decimal.sub(marketPrice, positionInfo?.entryPrice ?? '0')
            .mul(positionInfo?.aviQty || '0')

            .toFixed();
          dicProfit =
            positionInfo?.side === SIDE_TYPE.long ? profit : Decimal.sub(0, profit).toFixed();
        }
        result = Decimal.add(positionInfo?.margin || '0', positionInfo?.marginExtra || '0')
          .add(dicProfit)
          .toFixed();
      }
      return result;
    },
    [activePositions, allTickers, crossPositions, totalEquity],
  );

  /**
   * 爆仓率
   */
  const getMarginRate = useCallback(
    (position: PosPositionResponse) => {
      const result = '0';

      if (!position) return result;

      const marginBalance = getMarginBalance(position);
      const holdMargin = getMaintenanceMargin(position);

      if (marginBalance && Number(marginBalance) !== 0) {
        return Decimal.div(holdMargin, marginBalance).toFixed();
      }
      return result;
    },
    [getMaintenanceMargin, getMarginBalance],
  );

  return {
    crossPositions,
    isolatedPositions,
    activePositions,
    symbol,
    currentPositions,
    getMaintenanceMargin,
    getMarginBalance,
    getMarginRate,
  };
};
