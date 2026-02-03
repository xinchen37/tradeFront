import { Navigate, createBrowserRouter } from 'react-router';

import Layout from '@/layouts';
import Loading from '@/layouts/loading';

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        index: true,
        element: <Navigate to="/trade/BTC-USD1" replace />,
      },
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
]);
