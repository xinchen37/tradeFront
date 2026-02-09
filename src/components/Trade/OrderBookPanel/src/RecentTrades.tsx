import { useMemo } from 'react';
import { useParams } from 'react-router';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';

import { markTrades } from '@/api/mark';
import type { MarkTradesResponse } from '@/api/mark/mark-dto';
import { useDecimalFormat } from '@/hooks/useDecimalFormate';

// import { useDecimalFormat } from '@/hooks/useDecimalFormate';

function RecentTradeRecord({ isLong, price, quantity, timestamp }: MarkTradesResponse) {
  const { priceFormatted, quantityFormatted } = useDecimalFormat({
    price,
    quantity,
  });

  const timeFormatted = useMemo(() => dayjs(timestamp).format('hh:mm:ss'), [timestamp]);

  return (
    <Box className="flex justify-between px-4">
      <Typography
        className="z-10 w-21.25 font-medium"
        variant="body3"
        color={isLong ? 'long' : 'short'}
      >
        {priceFormatted}
      </Typography>
      <Typography className="z-10 w-21.25 text-right font-medium" variant="body3">
        {quantityFormatted}
      </Typography>
      <Typography className="z-10 w-21.25 text-right font-medium" variant="body3">
        {timeFormatted}
      </Typography>
    </Box>
  );
}

export default function RecentTrades() {
  const { symbol } = useParams();

  const { data } = useQuery({
    queryKey: ['recent-trades', symbol],
    queryFn: () => markTrades({ symbol: symbol!, limit: '30' }),
    select: ({ data }) => data,
    enabled: () => !!symbol,
    retry: false,
    refetchOnWindowFocus: false,
  });

  return (
    <Box>
      <Box className="flex w-full flex-col gap-y-2">
        <Box className="flex justify-between p-4">
          <Typography variant="body3" className="w-21.25 font-medium" color="textSecondary">
            Price(USD1)
          </Typography>
          <Typography
            variant="body3"
            className="w-21.25 text-right font-medium"
            color="textSecondary"
          >
            Size(USD1)
          </Typography>
          <Typography
            variant="body3"
            className="w-21.25 text-right font-medium"
            color="textSecondary"
          >
            Total(BTC)
          </Typography>
        </Box>
        {data?.map((trade) => (
          <RecentTradeRecord {...trade} key={trade.timestamp} />
        ))}
      </Box>
    </Box>
  );
}
