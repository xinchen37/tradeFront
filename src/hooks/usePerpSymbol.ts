import { useMemo } from 'react';
import { useParams } from 'react-router';

import { MMR } from '@/common/trade';
import { usePerpSymbol } from '@/stores/usePerpSymbol';

const decimals = 4;
export const useTradePerpSymbol = () => {
  const { list, positionTierConfigs } = usePerpSymbol();
  const { symbol: perpSymbol } = useParams();

  /**
   *  PerpSymbolInfo
   */
  const perpSymbolInfo = useMemo(() => {
    return list.find(({ symbol: _symbol }) => _symbol === perpSymbol);
  }, [list, perpSymbol]);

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

  return {
    perpSymbolInfo,
    symbol,
    amountDecimal,
    priceDecimal,
    quantityDecimal,
    holdMarginRate,
  };
};
