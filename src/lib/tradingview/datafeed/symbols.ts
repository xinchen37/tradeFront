import type { IDatafeedChartApi, LibrarySymbolInfo, Timezone } from 'charting_library';
import { firstValueFrom, from, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';

import type { CommonPerpSymbolResponse } from '@/api/common/common-dto';
import { usePerpSymbol } from '@/stores';

const SYMBOL_FETCH_TIMEOUT_MS = 60000;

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

/**
 * @description 创建一个等待有效符号列表的流。 。
 * @description 一旦列表不为空则立即发出，超时则抛出错误
 */
function getValidSymbolList$() {
  const symbolList$ = from(
    new Promise<CommonPerpSymbolResponse[]>((resolve) => {
      // 立即检查一次
      const initialList = usePerpSymbol.getState().list;
      if (initialList && initialList.length > 0) {
        resolve(initialList);
        return;
      }
      // 监听后续变化
      const unsubscribe = usePerpSymbol.subscribe((state) => {
        if (state.list && state.list.length > 0) {
          unsubscribe(); // 获取到后立即清理订阅
          resolve(state.list);
        }
      });
    }),
  ).pipe(
    timeout({
      first: SYMBOL_FETCH_TIMEOUT_MS,
      with: () => throwError(() => new Error('fetch symbol list time out.')),
    }),
    catchError((err) => {
      console.error('fetch symbol list failed.', err);
      return throwError(() => err);
    }),
  );

  return symbolList$;
}

const resolveSymbol: IDatafeedChartApi['resolveSymbol'] = async (
  symbolName,
  onResolve,
  onError,
) => {
  try {
    const symbolList = await firstValueFrom(getValidSymbolList$());
    const resolvedSymbol = symbolList.find(({ symbol }) => symbol === symbolName);

    if (resolvedSymbol) {
      onResolve({
        ...SymbolDefaultConfig,
        name: resolvedSymbol.symbol,
        description: resolvedSymbol.symbol,
        ticker: resolvedSymbol.symbol,
        volume_precision: resolvedSymbol.priceDecimal,
      });
    } else {
      throw `${symbolName} not found.`;
    }
  } catch (error) {
    console.log('error:', error);
    onError(error as string);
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
