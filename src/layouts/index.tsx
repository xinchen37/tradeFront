import { Outlet } from 'react-router';

import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

import Header from '@/layouts/components/Header';

import Footer from './components/Footer';

const ScrollableBox = styled(Box)`
  flex: 1;
  overflow-y: auto;

  /* 隐藏滚动条 */
  -ms-overflow-style: none; /* IE 和 Edge */
  scrollbar-width: none; /* Firefox */

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }
`;
export default function Layout() {
  return (
    <ScrollableBox>
      <Box className="flex h-dvh flex-col">
        <Header />
        <Box className="flex-1">
          <Outlet />
        </Box>
        <Footer />
      </Box>
    </ScrollableBox>
  );
}
