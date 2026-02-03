import { useMemo } from 'react';

import { Typography } from '@mui/material';
import Box from '@mui/material/Box';

import { usePortfolio } from '@/stores/usePortfolio';

export default function Statistics() {
  const { portfolioTotal } = usePortfolio();
  // 使用 useMemo 缓存计算逻辑
  const totalAssets = useMemo(() => {
    return typeof portfolioTotal?.totalUserAsset === 'number' ? portfolioTotal.totalUserAsset : 0;
  }, [portfolioTotal]);

  const totalPnL = useMemo(() => {
    return portfolioTotal?.totalPnl ?? 0;
  }, [portfolioTotal]);

  const volume14D = useMemo(() => {
    return portfolioTotal?.days14Volume ?? 0;
  }, [portfolioTotal]);

  const totalVolume = useMemo(() => {
    return portfolioTotal?.totalVolume ?? 0;
  }, [portfolioTotal]);

  return (
    <>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2">Total Account Assets</Typography>
        <Typography variant="h4" className="font-bold">
          {Number(totalAssets).toFixed(2)} USD1
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          Total PnL
        </Typography>
        <Typography variant="h6" className="font-medium">
          ${Number(totalPnL) > 0 ? `+${Number(totalPnL).toFixed(2)}` : Number(totalPnL).toFixed(2)}
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          14D Volume
        </Typography>
        <Typography variant="h6" className="font-medium">
          ${Number(volume14D).toFixed(2)}
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          Total Volume
        </Typography>
        <Typography variant="h6" className="font-medium">
          ${Number(totalVolume).toFixed(2)}
        </Typography>
      </Box>
    </>
  );
}
