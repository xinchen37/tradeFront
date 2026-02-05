import type { IDatafeedChartApi } from 'charting_library';
import dayjs from 'dayjs';

import { markKline } from '@/api/mark';

const getBars: IDatafeedChartApi['getBars'] = (
  symbolInfo,
  resolution,
  periodParams,
  onResult,
  onError,
) => {
  console.log('symbolInfo:', symbolInfo);
  console.log('resolution:', resolution);

  (async () => {
    const { to } = periodParams;
    try {
      const { data } = await markKline({
        period: resolution,
        symbol: 2,
        limit: 1000,
        endTime: dayjs(to * 1000).toISOString(),
      });
      if (data.length) {
        onResult(
          data.map(({ open, close, time, high, low }) => ({
            time,
            open: Number(open),
            close: Number(close),
            high: Number(high),
            low: Number(low),
          })),
        );
      } else {
        throw { msg: ' data not found.' };
      }
    } catch (error) {
      onError((error as ServerError).msg);
    }
  })();
};

export { getBars };
