import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { formatPercent } from '@/utils';

export function TradingPairPrice({ price, amplitude = 0 }: { price?: string; amplitude?: number }) {
  return (
    <Box
      className={`flex flex-col justify-center gap-y-0.5 ${
        amplitude >= 0 ? 'text-long' : 'text-short'
      }`}
    >
      <Typography variant="caption" className="font-bold text-inherit">
        {price}
      </Typography>
      <Typography variant="body3" className="font-normal text-inherit">
        {amplitude >= 0 ? '+' : ''}
        {formatPercent(amplitude)}
      </Typography>
    </Box>
  );
}
