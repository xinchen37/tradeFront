import { useMemo } from 'react';

import Box from '@mui/material/Box';

import skew from '@/assets/images/skew.png';

export function OrderbookCompare({ buyRate }: { buyRate: number }) {
  const { formatBuyRate, formatSellRate } = useMemo(() => {
    return {
      formatBuyRate: (buyRate * 100).toFixed(0) + '%',
      formatSellRate: ((1 - buyRate) * 100).toFixed(0) + '%',
    };
  }, [buyRate]);

  return (
    <Box className="flex h-10 w-[320px] flex-row px-4">
      <Box
        className="flex items-center rounded-lg rounded-r-none bg-[#264127]"
        style={{ flex: `0 1 calc(${formatBuyRate} + 35px)` }}
      >
        <Box className="text-long size-10 shrink-0 rounded-lg border border-current text-center leading-10 font-medium opacity-80">
          B
        </Box>
        <Box className="text-long w-full text-center opacity-80">{formatBuyRate}</Box>
      </Box>
      <Box component={'img'} src={skew} className="w-4.75 shrink-0 grow-0 select-none" />
      <Box
        className="flex items-center rounded-lg rounded-l-none bg-[#391b23]"
        style={{ flex: `0 1 calc(${formatSellRate} + 35px)` }}
      >
        <Box className="text-short w-full text-center opacity-80">{formatSellRate}</Box>
        <Box className="text-short size-10 shrink-0 rounded-lg border border-current text-center leading-10 font-medium opacity-80">
          S
        </Box>
      </Box>
    </Box>
  );
}
