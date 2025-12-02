import { memo, useEffect, useRef } from 'react';

import Box from '@mui/material/Box';

import {
  type ChartingLibraryWidgetOptions,
  // type LanguageCode,
  type ResolutionString,
  widget,
} from 'charting_library';
import { UDFCompatibleDatafeed } from 'charting_library/datafeeds/udf';

import { theme } from '@/theme/mui-theme';

import genCustomCssUrl from './genCustomCss';

export interface ChartContainerProps {
  symbol: ChartingLibraryWidgetOptions['symbol'];
  interval: ChartingLibraryWidgetOptions['interval'];

  // BEWARE: no trailing slash is expected in feed URL
  datafeedUrl: string;
  libraryPath: ChartingLibraryWidgetOptions['library_path'];
  chartsStorageUrl: ChartingLibraryWidgetOptions['charts_storage_url'];
  chartsStorageApiVersion: ChartingLibraryWidgetOptions['charts_storage_api_version'];
  clientId: ChartingLibraryWidgetOptions['client_id'];
  userId: ChartingLibraryWidgetOptions['user_id'];
  fullscreen: ChartingLibraryWidgetOptions['fullscreen'];
  autosize: ChartingLibraryWidgetOptions['autosize'];
  studiesOverrides: ChartingLibraryWidgetOptions['studies_overrides'];
  container: ChartingLibraryWidgetOptions['container'];
}

function Trade() {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  const defaultProps: Omit<ChartContainerProps, 'container'> = {
    symbol: 'AAPL',
    interval: 'D' as ResolutionString,
    datafeedUrl: 'https://demo_feed.tradingview.com',
    libraryPath: 'charting_library_v29_1_0/charting_library/',
    chartsStorageUrl: 'https://saveload.tradingview.com',
    chartsStorageApiVersion: '1.1',
    clientId: 'tradingview.com',
    userId: 'public_user_id',
    fullscreen: false,
    autosize: true,
    studiesOverrides: {},
  };

  useEffect(() => {
    const custom_css_url = genCustomCssUrl(theme);
    const widgetOptions: ChartingLibraryWidgetOptions = {
      symbol: defaultProps.symbol as string,
      datafeed: new UDFCompatibleDatafeed(defaultProps.datafeedUrl),
      interval: defaultProps.interval,
      container: chartContainerRef.current!,
      library_path: defaultProps.libraryPath as string,
      theme: 'dark',
      locale: 'en',
      disabled_features: ['use_localstorage_for_settings'],
      enabled_features: ['study_templates'],
      charts_storage_url: defaultProps.chartsStorageUrl,
      charts_storage_api_version: defaultProps.chartsStorageApiVersion,
      client_id: defaultProps.clientId,
      user_id: defaultProps.userId,
      fullscreen: defaultProps.fullscreen,
      autosize: defaultProps.autosize,
      custom_font_family: theme.typography.fontFamily,
      custom_css_url,
      studies_overrides: {
        'volume.volume.color.0': `${theme.palette.short.dark}`,
        'volume.volume.color.1': `${theme.palette.long.dark}`,
      },
      overrides: {
        MACDPaneSize: 'tiny',
        volumePaneSize: 'tiny',
        'paneProperties.backgroundType': 'solid',
        'paneProperties.background': theme.palette.background.default,
        'mainSeriesProperties.candleStyle.borderDownColor': theme.palette.short.main,
        'mainSeriesProperties.candleStyle.downColor': theme.palette.short.main,
        'mainSeriesProperties.candleStyle.wickDownColor': theme.palette.short.main,
        'mainSeriesProperties.candleStyle.borderUpColor': theme.palette.long.main,
        'mainSeriesProperties.candleStyle.upColor': theme.palette.long.main,
        'mainSeriesProperties.candleStyle.wickUpColor': theme.palette.long.main,
      },
    };

    const tvWidget = new widget(widgetOptions);

    tvWidget.onChartReady(() => {
      tvWidget.headerReady().then(() => {
        const button = tvWidget.createButton();
        button.setAttribute('title', 'Click to show a notification popup');
        button.classList.add('apply-common-tooltip');
        button.addEventListener('click', () =>
          tvWidget.showNoticeDialog({
            title: 'Notification',
            body: 'TradingView Charting Library API works correctly',
            callback: () => {
              console.log('Noticed!');
            },
          }),
        );
        button.innerHTML = 'Check API';
      });
    });

    return () => {
      tvWidget.remove();
      URL.revokeObjectURL(custom_css_url);
    };
  });

  return <Box ref={chartContainerRef} className="h-full w-full" />;
}
export default memo(Trade);
