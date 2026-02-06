import type {
  ChartingLibraryWidgetOptions,
  DatafeedConfiguration,
  ResolutionString,
} from 'charting_library';

import { getBars } from './history';
import { subscribeBars, unsubscribeBars } from './realtime';
import { resolveSymbol, searchSymbols } from './symbols';

const configuration: DatafeedConfiguration = {
  supports_time: true,
  supported_resolutions: ['1', '5', '15', '30', '60', '360', '4H', 'D', 'W'] as ResolutionString[],
};

export const datafeed: ChartingLibraryWidgetOptions['datafeed'] = {
  onReady(callback) {
    callback(configuration);
  },
  resolveSymbol,
  searchSymbols,
  getBars,
  subscribeBars,
  unsubscribeBars,
};
