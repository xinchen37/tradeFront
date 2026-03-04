import { type ReactNode } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function MarkItemInfo({ label, value }: { label: ReactNode; value: ReactNode }) {
  return (
    <Box className="flex flex-col justify-center gap-y-0.5">
      <Typography variant="body3" color="textSecondary" className="font-medium whitespace-nowrap">
        {label}
      </Typography>
      <Typography variant="subtitle2" className="whitespace-nowrap">
        {value ?? '-'}
      </Typography>
    </Box>
  );
}
