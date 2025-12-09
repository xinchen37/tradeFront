import { createBrowserRouter } from 'react-router';

import Layout from '@/layouts';

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        index: true,
        lazy: {
          Component: async () => (await import('@/pages/trade')).default,
        },
        hydrateFallbackElement: <div>loading</div>,
      },
      {
        path: '/demo',
        lazy: {
          Component: async () => (await import('@/pages/Demo')).default,
        },
        hydrateFallbackElement: <div>loading</div>,
      },
    ],
  },
]);
