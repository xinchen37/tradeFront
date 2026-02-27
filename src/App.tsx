import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router';

import { GlobalStyles, StyledEngineProvider, ThemeProvider } from '@mui/material';
import CssBaseline from '@mui/material/CssBaseline';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { WagmiProvider } from 'wagmi';

import { config } from '@/common';
import { router } from '@/router.tsx';
import { theme } from '@/theme/mui-theme';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <StyledEngineProvider enableCssLayer>
          <ThemeProvider theme={theme} defaultMode="dark">
            <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />

            <RouterProvider router={router} />
            <CssBaseline enableColorScheme />
            <Toaster />
          </ThemeProvider>
        </StyledEngineProvider>
      </WagmiProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
