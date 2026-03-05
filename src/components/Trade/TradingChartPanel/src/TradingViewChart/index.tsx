import { memo, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { CircularProgress } from '@mui/material';
import Box from '@mui/material/Box';

import {
  type ChartingLibraryWidgetOptions,
  type IChartWidgetApi,
  type IChartingLibraryWidget,
  type LanguageCode,
  type ResolutionString,
  widget,
} from 'charting_library';

import { useSubMarketData } from '@/hooks/market/useSubMarketData';
import { datafeed } from '@/lib/tradingview/datafeed';
import { theme } from '@/theme/mui-theme';

import genCustomCssUrl from './genCustomCss';

const DefaultSymbol = import.meta.env.SOJU_APP_API_DEFAULT_TRADE_PAIR;
const DefaultInterval = '1D' as ResolutionString;

function Trade() {
  const { symbol } = useParams();
  const navigate = useNavigate();

  const { subKlineData, subMarketData, unSubKlineData, unSubMarketData } = useSubMarketData();
  const symbolRef = useRef(symbol);
  const widgetSymbolRef = useRef(symbol);

  useEffect(() => {
    if (!symbol) {
      navigate({ pathname: '/trade/BTC-USD1' }, { replace: true });
    }
  }, [symbol, navigate]);

  useEffect(() => {
    symbolRef.current = symbol;
  }, [symbol]);

  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [isChartReady, setIsChartReady] = useState(false);

  const tvWidgetRef = useRef<IChartingLibraryWidget | null>(null);

  const activeChart = useRef<IChartWidgetApi | null>(null);

  useEffect(() => {
    setIsChartReady(false);
    const custom_css_url = genCustomCssUrl(theme);
    let clearIntervalListener: (() => void) | undefined;
    const widgetOptions: ChartingLibraryWidgetOptions = {
      symbol: DefaultSymbol,
      datafeed,
      interval: DefaultInterval,
      container: chartContainerRef.current!,
      library_path: '/charting_library_v29_1_0/charting_library/',
      theme: 'dark',
      locale: 'en' as LanguageCode,
      enabled_features: ['study_templates'],
      fullscreen: false,
      autosize: true,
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

    tvWidgetRef.current = new widget(widgetOptions);

    widgetSymbolRef.current = widgetOptions.symbol;

    tvWidgetRef.current.onChartReady(() => {
      setIsChartReady(true);
      if (tvWidgetRef.current) {
        activeChart.current = tvWidgetRef.current.activeChart();
      }

      const handleIntervalChange = (interval: ResolutionString) => {
        // console.log('interval:', interval);
        if (symbolRef.current) {
          subKlineData({ symbol: symbolRef.current, interval: interval });
        }
      };

      activeChart.current?.onIntervalChanged().subscribe(null, handleIntervalChange);
      clearIntervalListener = () => {
        activeChart.current?.onIntervalChanged().unsubscribe(null, handleIntervalChange);
      };
    });
    return () => {
      clearIntervalListener?.();
      tvWidgetRef?.current?.remove();
      URL.revokeObjectURL(custom_css_url);
      unSubKlineData();
    };
  }, [subKlineData, unSubKlineData]);

  useEffect(() => {
    if (!symbol) return;
    const resolution = activeChart.current?.resolution() ?? DefaultInterval;
    subKlineData({ symbol, interval: resolution });
    return () => {
      unSubKlineData();
    };
  }, [subKlineData, symbol, unSubKlineData]);

  useEffect(() => {
    if (!symbol) return;
    subMarketData({ symbol: symbol! });
    return () => {
      unSubMarketData();
    };
  }, [subMarketData, symbol, unSubMarketData]);

  useEffect(() => {
    if (
      tvWidgetRef.current &&
      activeChart.current &&
      symbol &&
      symbol !== widgetSymbolRef.current
    ) {
      const resolution = activeChart.current?.resolution() ?? DefaultInterval;
      tvWidgetRef.current.setSymbol(symbol, resolution, () => {
        widgetSymbolRef.current = symbol;
        activeChart.current?.resetData();
      });
    }
  }, [symbol]);

  return (
    <Box
      className="relative h-full w-full"
      sx={{ backgroundColor: theme.palette.background.default }}
    >
      {!isChartReady && (
        <Box
          className="absolute inset-0 z-10 flex items-center justify-center"
          sx={{
            background: theme.palette.background.default,
          }}
        >
          <CircularProgress size={40} thickness={4} color="primary" />
        </Box>
      )}
      <Box ref={chartContainerRef} className="h-full w-full" />
    </Box>
  );
}
export default memo(Trade);
