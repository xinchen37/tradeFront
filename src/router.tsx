import { Navigate, createBrowserRouter } from 'react-router';

import Layout from '@/layouts';
import Loading from '@/layouts/loading';

const DefaultTradePair = import.meta.env.SOJU_APP_API_DEFAULT_TRADE_PAIR;

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        path: '/trade/:symbol',
        lazy: {
          Component: async () => (await import('@/pages/trade')).default,
        },
      },
      {
        path: '/portfolio',
        lazy: {
          Component: async () => (await import('@/pages/portfolio')).default,
        },
      },
      {
        path: '/subAccount',
        lazy: {
          Component: async () => (await import('@/pages/subAccount')).default,
        },
      },
    ],
    hydrateFallbackElement: <Loading />,
  },
  {
    path: '*',
    element: <Navigate to={`/trade/${DefaultTradePair}`} replace />,
  },
]);
