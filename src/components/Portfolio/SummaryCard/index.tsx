import { useMemo } from 'react';

import { Typography } from '@mui/material';
import Box from '@mui/material/Box';

import { COIN, COIN_DECIMAL } from '@/common/config';
import { usePortfolio } from '@/stores/usePortfolio';
import { formatNumber } from '@/utils/number';

export default function Statistics() {
  const { portfolioTotal } = usePortfolio();

  const totalUserAsset = useMemo(() => {
    return portfolioTotal?.totalUserAsset ?? 0;
  }, [portfolioTotal]);

  const totalPnl = useMemo(() => {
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
          {formatNumber(totalUserAsset, { decimals: COIN_DECIMAL, fixedDecimals: true })} {COIN}
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          Total PnL
        </Typography>
        <Typography
          variant="h6"
          className="font-medium"
          color={Number(totalPnl) < 0 ? 'short' : Number(totalPnl) === 0 ? '' : 'long'}
        >
          {formatNumber(totalPnl, { decimals: COIN_DECIMAL, fixedDecimals: true })}
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          14D Volume
        </Typography>
        <Typography variant="h6" className="font-medium">
          {formatNumber(volume14D, {
            decimals: COIN_DECIMAL,
            fixedDecimals: true,
            currency: 'USD',
          })}
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          Total Volume
        </Typography>
        <Typography variant="h6" className="font-medium">
          {formatNumber(totalVolume, {
            decimals: COIN_DECIMAL,
            fixedDecimals: true,
            currency: 'USD',
          })}
        </Typography>
      </Box>
    </>
  );
}
