import type { IDatafeedChartApi, LibrarySymbolInfo, Timezone } from 'charting_library';

import { usePerpSymbol } from '@/stores';

const SymbolDefaultConfig: Omit<LibrarySymbolInfo, 'name' | 'description'> = {
  type: 'crypto',
  exchange: import.meta.env.SOJU_APP_NAME,
  timezone: (Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York') as Timezone,
  minmov: 1,
  // minmov2: 0,
  // pointvalue: 1,
  fractional: false,
  session: '24x7',

  has_intraday: true,
  // has_no_volume: false,
  pricescale: 1,
  has_weekly_and_monthly: true,
  format: 'price',
  listed_exchange: '',
} as const;

const resolveSymbol: IDatafeedChartApi['resolveSymbol'] = (symbolName, onResolve, onError) => {
  try {
    const resolvedSymbol = usePerpSymbol
      .getState()
      .list.find(({ symbol }) => symbol === symbolName);
    if (resolvedSymbol) {
      onResolve({
        ...SymbolDefaultConfig,
        name: resolvedSymbol.symbol,
        description: resolvedSymbol.symbol,
        ticker: resolvedSymbol.symbol,
        volume_precision: resolvedSymbol.priceDecimal,
      });
    } else {
      throw Error('not found.');
    }
  } catch (error) {
    console.log('error:', error);
    onError('resolve symbol failed.');
  }
};

const searchSymbols: IDatafeedChartApi['searchSymbols'] = (
  userInput,
  exchange,
  symbolType,
  onResult,
) => {
  console.log('userInput:', userInput);
  console.log('exchange:', exchange);
  console.log('symbolType:', symbolType);
  onResult([]);
};

export { resolveSymbol, searchSymbols };
