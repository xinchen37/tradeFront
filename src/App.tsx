import { useEffect } from 'react';
import { RouterProvider } from 'react-router';

import { GlobalStyles, StyledEngineProvider, ThemeProvider } from '@mui/material';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { WagmiProvider } from 'wagmi';

import { config } from '@/common';
import { useInitialize } from '@/hooks/useInitialize';
import { router } from '@/router.tsx';
import { theme } from '@/theme/mui-theme';

// import CssBaseline from '@mui/material/CssBaseline';
// import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import { marketDataService } from './lib/ws/market-data';

const queryClient = new QueryClient();

marketDataService.init();

marketDataService.mqttClient.subscribe(['pub/market-data/markPrice/BTC-USD1'], (message) => {
  console.log('message mqttClient mqttClient mqttClient', message);
});

const DefaultTradePair = import.meta.env.SOJU_APP_API_DEFAULT_TRADE_PAIR;

function getSymbolFromPath(pathname = window.location.pathname) {
  const match = pathname.match(/^\/trade\/([^/]+)/);
  return match?.[1];
}

export default function App() {
  const { initialize, switchSymbolData } = useInitialize();

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    const symbol = getSymbolFromPath();
    switchSymbolData({ symbol: symbol || DefaultTradePair });
  }, [switchSymbolData]);

  return (
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <ThemeProvider theme={theme} defaultMode="dark">
          <StyledEngineProvider enableCssLayer>
            <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
            <RouterProvider router={router} />
          </StyledEngineProvider>
        </ThemeProvider>
      </WagmiProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
