import { Typography } from '@mui/material';
import Box from '@mui/material/Box';

import IconClearTextField from '@/assets/icons/icon-clear-text-field.svg?react';

const Available = () => {
  return (
    <Box className="flex gap-x-1">
      <Typography variant="body3" className="text-text-secondary font-medium">
        Available:
      </Typography>
      <Typography variant="body3" className="font-medium">
        100 USD1
      </Typography>
      <IconClearTextField className="rotate-45 cursor-pointer" />
    </Box>
  );
};
export default Available;
