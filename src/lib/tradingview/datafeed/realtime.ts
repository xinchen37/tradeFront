import type {
  IDatafeedChartApi,
  LibrarySymbolInfo,
  ResolutionString,
  SubscribeBarsCallback,
} from 'charting_library';
// import { BehaviorSubject, Subject, interval } from 'rxjs';
import { retry } from 'rxjs/operators';
import { webSocket } from 'rxjs/webSocket';

const listenerMap = new Map<
  string,
  { symbolInfo: LibrarySymbolInfo; resolution: ResolutionString; onTick: SubscribeBarsCallback }
>();

const socket$ = webSocket<unknown>(``);

socket$
  .pipe(
    retry({
      count: 5,
      delay: 10 * 1000,
      resetOnSuccess: true,
    }),
  )
  .subscribe({
    next(e) {
      // listenerMap.forEach(({listener}) => ;
      listenerMap.forEach(({ symbolInfo, resolution, onTick }) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (symbolInfo.base_name === (e as any) && resolution === (e as any)) {
          onTick({
            time: 0,
            open: 0,
            high: 0,
            low: 0,
            close: 0,
          });
        }
      });
    },
    error(error) {
      console.log('error:', error);
    },
  });

const subscribeBars: IDatafeedChartApi['subscribeBars'] = (
  symbolInfo,
  resolution,
  onTick,
  listenerGuid,
  onResetCacheNeededCallback,
) => {
  listenerMap.set(listenerGuid, { onTick, symbolInfo, resolution });
  console.log('onResetCacheNeededCallback:', onResetCacheNeededCallback);
};

const unsubscribeBars: IDatafeedChartApi['unsubscribeBars'] = (listenerGuid) => {
  listenerMap.delete(listenerGuid);
};

export { subscribeBars, unsubscribeBars };
