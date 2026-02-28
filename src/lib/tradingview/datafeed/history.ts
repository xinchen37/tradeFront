import type { IDatafeedChartApi } from 'charting_library';
import dayjs from 'dayjs';

import { markKline } from '@/api/mark';
import { toggleResolution } from '@/utils';

const getBars: IDatafeedChartApi['getBars'] = (
  symbolInfo,
  resolution,
  periodParams,
  onResult,
  onError,
) => {
  (async () => {
    const { to } = periodParams;
    console.log(symbolInfo, 'symbolInfo symbolInfo');

    try {
      const { data } = await markKline({
        period: toggleResolution(resolution),
        symbol: symbolInfo.name,
        limit: 1000,
        endTime: dayjs(to * 1000).toISOString(),
      });
      if (data.length) {
        onResult(
          data.reverse().map(({ open, close, time, high, low }) => ({
            time: time,
            open: Number(open),
            close: Number(close),
            high: Number(high),
            low: Number(low),
          })),
        );
      } else {
        onResult([], { noData: true });
      }
    } catch (error) {
      onError((error as ServerError).msg);
    }
  })();
};

export { getBars };
