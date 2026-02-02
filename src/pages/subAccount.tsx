// import { useEffect } from 'react';
import Box from '@mui/material/Box';

// import Divider from '@mui/material/Divider';

import Header from '@/components/subAccount/header/index';
import SubList from '@/components/subAccount/subList/index.tsx';

export default function SubAccount() {
  return (
    <Box className="mx-auto flex h-full max-w-7xl flex-col gap-y-2 py-2">
      <Header />
      <SubList />
    </Box>
  );
}
