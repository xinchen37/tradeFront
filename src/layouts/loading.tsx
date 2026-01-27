import Box from '@mui/material/Box';

import IconBrand from '@/assets/icons/icon-brand.svg?react';

export default function Loading() {
  return (
    <Box className="flex h-dvh items-center justify-center">
      <IconBrand className="size-12" />
    </Box>
  );
}
