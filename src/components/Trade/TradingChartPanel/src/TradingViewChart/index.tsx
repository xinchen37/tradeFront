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
      enabled_features: ['study_templates'],
      charts_storage_url: defaultProps.chartsStorageUrl,
      charts_storage_api_version: defaultProps.chartsStorageApiVersion,
      client_id: defaultProps.clientId,
      user_id: defaultProps.userId,
      fullscreen: defaultProps.fullscreen,
      autosize: defaultProps.autosize,
      custom_font_family: theme.typography.fontFamily,
      custom_css_url,
      disabled_features: [
        'vert_touch_drag_scroll',
        'display_market_status',
        'pane_context_menu',
        // "context_menus",
        // 'scales_context_menu',
        // "legend_context_menu",
        // "control_bar",
        // "property_pages",
        // "compare_symbol",
        'timeframes_toolbar',
        'go_to_date',
        // scale"control_bar",
        // 'use_localstorage_for_settings',
        'header_symbol_search',
        'header_saveload',
        // 'header_interval_dialog_button',
        // 'header_undo_redo',
        'header_compare',
        // 'header_screenshot',
        // 'header_indicators',
        // 'header_chart_type',
        // 'header_resolutions',
        // 'header_settings',
        // 'volume_force_overlay',
        // 'create_volume_indicator_by_default',
        // 'compare_symbol',
        'save_chart_properties_to_local_storage',
        'edit_buttons_in_legend',
        // 'header_widget',
        // 'left_toolbar',
        // 'context_menus',
        // 'control_bar',
        'header_quick_search',
        //  "header_settings",
        // 'widget_logo',
        'popup_hints',
      ],
      studies_overrides: {
        'volume.volume.color.0': `${theme.palette.short.dark}`,
        'volume.volume.color.1': `${theme.palette.long.dark}`,
        // 'accelerator oscillator.plot.transparency': 0,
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
