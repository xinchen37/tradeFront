import type { IDatafeedChartApi } from 'charting_library';

const subscribeBars: IDatafeedChartApi['subscribeBars'] = (
  symbolInfo,
  resolution,
  onTick,
  listenerGuid,
  onResetCacheNeededCallback,
) => {
  console.log(
    'symbolInfo, resolution, onTick, listenerGuid, onResetCacheNeededCallback:',
    symbolInfo,
    resolution,
    onTick,
    listenerGuid,
    onResetCacheNeededCallback,
  );
};

const unsubscribeBars: IDatafeedChartApi['unsubscribeBars'] = (listenerGuid) => {
  console.log('listenerGuid:', listenerGuid);
};

export { subscribeBars, unsubscribeBars };
