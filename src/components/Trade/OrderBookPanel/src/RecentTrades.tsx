import { useEffect } from 'react';
import { useParams } from 'react-router';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { useQuery } from '@tanstack/react-query';

import { markTrades } from '@/api/mark';

export default function RecentTrades() {
  const { symbol } = useParams();

  const { data } = useQuery({
    queryKey: ['recent-trades'],
    queryFn: () => markTrades({ symbol: symbol!, limit: '30' }),
    select: ({ data }) => data,
    enabled: () => !!symbol,
    retry: false,
    refetchOnWindowFocus: false,
  });
  useEffect(() => {
    console.log('data:', data);
  }, [data]);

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
          <Box>
            <Typography
              className="z-10 w-21.25 font-medium"
              variant="body3"
              color={trade.isLong ? 'long' : 'short'}
            >
              {trade.price}
            </Typography>
            <Typography className="z-10 w-21.25 text-right font-medium" variant="body3">
              {trade.quantity}
            </Typography>
            <Typography className="z-10 w-21.25 text-right font-medium" variant="body3">
              {trade.quantity}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
