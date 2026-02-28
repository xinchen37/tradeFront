import type {
  IDatafeedChartApi,
  LibrarySymbolInfo,
  ResolutionString,
  SubscribeBarsCallback,
} from 'charting_library';
// import { BehaviorSubject, Subject, interval } from 'rxjs';

import { Subscription } from 'rxjs';

import { marketDataService } from '@/lib/ws/market-data';
import { toggleResolution } from '@/utils';

const listenerMap = new Map<
  string,
  { symbolInfo: LibrarySymbolInfo; resolution: ResolutionString; onTick: SubscribeBarsCallback }
>();

let klineSubscription: Subscription | null = null;

const subscribeToKline = () => {
  if (klineSubscription) return;
  klineSubscription = marketDataService.kline$.subscribe({
    next(e) {
      listenerMap.forEach(({ symbolInfo, resolution, onTick }) => {
        if (symbolInfo.name === e.symbol && toggleResolution(resolution) === e.period) {
          onTick({
            time: e.time,
            open: e.open,
            high: e.high,
            low: e.low,
            close: e.close,
          });
        }
      });
    },
    error(error) {
      console.log('error:', error);
    },
  });
};

const unsubscribeFromKline = () => {
  if (listenerMap.size === 0 && klineSubscription) {
    klineSubscription.unsubscribe();
    klineSubscription = null;
  }
};

const subscribeBars: IDatafeedChartApi['subscribeBars'] = (
  symbolInfo,
  resolution,
  onTick,
  listenerGuid,
  onResetCacheNeededCallback,
) => {
  listenerMap.set(listenerGuid, { onTick, symbolInfo, resolution });
  console.log('onResetCacheNeededCallback:', onResetCacheNeededCallback);
  subscribeToKline();
};

const unsubscribeBars: IDatafeedChartApi['unsubscribeBars'] = (listenerGuid) => {
  listenerMap.delete(listenerGuid);
  unsubscribeFromKline();
};

export { subscribeBars, unsubscribeBars };
