import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router';

import { GlobalStyles, StyledEngineProvider, ThemeProvider } from '@mui/material';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { WagmiProvider } from 'wagmi';

import { config } from '@/common';
import { useInitialize } from '@/hooks/useInitialize';
import { useMarketPubDataSync } from '@/hooks/useMarketPubDataSync';
import AuthProvider from '@/providers/AuthProvider';
// import { wsManager } from '@/lib/ws/webSocketManager';
import { router } from '@/router.tsx';
import { theme } from '@/theme/mui-theme';

// wsManager.sendMessage({ type: 'contract_account', token: 'token' });
// wsManager.sendMessage({ type: 'ping', content: 'Hello World' });

const queryClient = new QueryClient();

const DefaultTradePair = import.meta.env.SOJU_APP_API_DEFAULT_TRADE_PAIR;

function getSymbolFromPath(pathname = window.location.pathname) {
  const match = pathname.match(/^\/trade\/([^/]+)/);
  return match?.[1];
}

export default function App() {
  const { initialize, switchSymbolData } = useInitialize();

  useMarketPubDataSync();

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
            <AuthProvider>
              <RouterProvider router={router} />
            </AuthProvider>
            <Toaster />
          </StyledEngineProvider>
        </ThemeProvider>
      </WagmiProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
