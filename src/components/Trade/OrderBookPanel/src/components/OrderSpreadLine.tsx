import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import IconFlag from '@/assets/icons/icon-flag.svg?react';
import { useTradeData } from '@/hooks/market/useTradeData';
import { useDecimalFormat } from '@/hooks/utils/useDecimalFormate';
import { useGlobalData } from '@/stores/useGlobalData';
import { formatPercent } from '@/utils';

export function OrderSpreadLine() {
  const { curTick } = useGlobalData();

  const { markPrice, latestPrice } = useTradeData();

  const { markPriceFormatted } = useDecimalFormat({
    markPrice,
    spreadPrice: latestPrice && markPrice ? Number(latestPrice) - Number(markPrice) : '0',
  });

  const spreadPercent = useMemo(() => {
    const mark = Number(markPrice);
    const latest = Number(latestPrice);
    if (mark) {
      return formatPercent((latest - mark) / mark);
    }
    return '-';
  }, [markPrice, latestPrice]);

  return (
    <Box className="bg-layer-dark flex h-10 items-center justify-between px-4">
      <Typography variant="body3" color="textSecondary" className="font-medium">
        Spread {curTick} ({spreadPercent})
      </Typography>
      <Typography variant="body3" color="textSecondary" className="font-medium">
        <IconFlag className="mr-0.5 inline-block" />
        {markPriceFormatted}
      </Typography>
    </Box>
  );
}
