import { useMemo } from 'react';

import Box from '@mui/material/Box';

import skew from '@/assets/skew.png';

type Props = { buyRate: number };
export default function OrderbookCompare({ buyRate }: Props) {
  const { formatBuyRate, formatSellRate } = useMemo(() => {
    return {
      formatBuyRate: (buyRate * 100).toFixed(0) + '%',
      formatSellRate: ((1 - buyRate) * 100).toFixed(0) + '%',
    };
  }, [buyRate]);

  return (
    <Box className="flex h-10 w-[320px] flex-row">
      <Box
        className="flex items-center rounded-lg rounded-r-none"
        sx={{ bgcolor: '#264127', flex: `0 1 calc(${formatBuyRate} + 35px)` }}
      >
        <Box
          className="size-10 shrink-0 rounded-lg text-center leading-10 font-medium"
          sx={(t) => ({
            color: t.palette.long.main,
            border: `1px solid currentColor`,
            opacity: 0.8,
          })}
        >
          B
        </Box>
        <Box
          className="w-full text-center"
          sx={(t) => ({ color: t.palette.long.main, opacity: 0.8 })}
        >
          {formatBuyRate}
        </Box>
      </Box>
      <Box component={'img'} src={skew} className="w-[19px] shrink-0 grow-0 select-none" />
      <Box
        className="flex items-center rounded-lg rounded-l-none"
        sx={{ bgcolor: '#391b23', flex: `0 1 calc(${formatSellRate} + 35px)` }}
      >
        <Box
          className="w-full text-center"
          sx={(t) => ({ color: t.palette.short.main, opacity: 0.8 })}
        >
          {formatSellRate}
        </Box>
        <Box
          className="size-10 shrink-0 rounded-lg text-center leading-10 font-medium"
          sx={(t) => ({
            color: t.palette.short.main,
            border: `1px solid currentColor`,
            opacity: 0.8,
          })}
        >
          S
        </Box>
      </Box>
    </Box>
  );
}
