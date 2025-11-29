import { createBrowserRouter } from 'react-router';

import Layout from '@/layouts';

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      {
        index: true,
        lazy: {
          Component: async () => (await import('@/pages/Trade')).default,
        },
        hydrateFallbackElement: <div>loading</div>,
      },
    ],
  },
]);
