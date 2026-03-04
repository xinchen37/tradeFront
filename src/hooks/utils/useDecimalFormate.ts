import { useMemo } from 'react';
import { useParams } from 'react-router';

import Decimal from 'decimal.js';

import { usePerpSymbol } from '@/stores';
import { formatNumber } from '@/utils';

const DefaultDecimals = 4;

export function useDecimalFormat<T extends Record<string, Decimal.Value | undefined>>(input: T) {
  const { symbol } = useParams();
  const { symbolMap } = usePerpSymbol();

  return useMemo(() => {
    const symbolInfo = symbol ? symbolMap.get(symbol) : undefined;
    const result: Record<`${string}Formatted`, string> = {};

    for (const [key, value] of Object.entries(input)) {
      let decimals = DefaultDecimals;

      if (key.toLowerCase().endsWith('price')) decimals = symbolInfo?.priceDecimal ?? decimals;
      else if (key.toLowerCase().endsWith('amount'))
        decimals = symbolInfo?.amountDecimal ?? decimals;
      else if (key.toLowerCase().endsWith('quantity'))
        decimals = symbolInfo?.quantityDecimal ?? decimals;
      else continue;

      result[`${key}Formatted`] = value ? formatNumber(value, { decimals }) : '-';
    }

    return {
      // ...input,
      ...result,
    };
  }, [symbol, symbolMap, input]);
}
