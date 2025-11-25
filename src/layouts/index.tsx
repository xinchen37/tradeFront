import { Outlet } from 'react-router';

import Box from '@mui/material/Box';

import Header from '@/layouts/components/Header';

import Footer from './components/Footer';

export default function Layout() {
  return (
    <Box className="flex h-dvh flex-col">
      <Header />
      <Box className="flex-1">
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}
