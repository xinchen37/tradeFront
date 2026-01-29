import { useEffect } from 'react';
import { RouterProvider } from 'react-router';

import { GlobalStyles, StyledEngineProvider, ThemeProvider } from '@mui/material';

// import CssBaseline from '@mui/material/CssBaseline';
// import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { WagmiProvider } from 'wagmi';

import { config } from '@/common';
import { useInitialize } from '@/hooks/useInitialize';
import { router } from '@/router.tsx';
import { theme } from '@/theme/mui-theme';

const queryClient = new QueryClient();

export default function App() {
  const { initialize } = useInitialize();

  useEffect(() => {
    initialize();
  }, [initialize]);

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
