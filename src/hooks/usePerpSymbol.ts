import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router';

import { MMR } from '@/common/trade';
import { useGlobalData } from '@/stores/useGlobalData';
import { usePerpSymbol } from '@/stores/usePerpSymbol';

const decimals = 4;
export const useTradePerpSymbol = () => {
  const { symbolMap, positionTierConfigs } = usePerpSymbol();
  const { symbol: symbolName } = useParams();

  /**
   *  PerpSymbolInfo
   */
  const perpSymbolInfo = useMemo(() => {
    return symbolMap.get(symbolName ?? 'BTC-USD1');
  }, [symbolMap, symbolName]);

  const symbol = useMemo(() => {
    return perpSymbolInfo?.symbol ?? 'BTC-USD1';
  }, [perpSymbolInfo]);

  const amountDecimal = useMemo(() => {
    return perpSymbolInfo?.amountDecimal ?? decimals;
  }, [perpSymbolInfo]);

  const quantityDecimal = useMemo(() => {
    return perpSymbolInfo?.quantityDecimal ?? decimals;
  }, [perpSymbolInfo]);

  const priceDecimal = useMemo(() => {
    return perpSymbolInfo?.priceDecimal ?? decimals;
  }, [perpSymbolInfo]);

  /**
   *  description 当前合约 维持保证金率
   */

  const holdMarginRate = useMemo(() => {
    return positionTierConfigs?.holdMarginRate ?? MMR;
  }, [positionTierConfigs?.holdMarginRate]);

  useEffect(() => {
    if (perpSymbolInfo) {
      // symbol updated => update tick
      useGlobalData.getState().curTickToggle(perpSymbolInfo.ticks.split(',').at(0)!);
    }
  }, [perpSymbolInfo]);

  return {
    perpSymbolInfo,
    symbol,
    amountDecimal,
    priceDecimal,
    quantityDecimal,
    holdMarginRate,
  };
};
