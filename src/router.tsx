import { createBrowserRouter } from 'react-router';

// import App from '@/pages/App';

export const router = createBrowserRouter([
  {
    index: true,
    // element: <App />,
    lazy: {
      Component: async () => (await import('@/pages/Demo')).default,
      hydrateFallbackElement: async () => <div> loading </div>,
    },
  },
  {
    path: 'about',
    element: <div> about</div>,
  },
  {
    path: 'trade',
    lazy: {
      Component: async () => (await import('@/pages/trade')).default,
      hydrateFallbackElement: async () => <div> loading </div>,
    },
  },
]);
