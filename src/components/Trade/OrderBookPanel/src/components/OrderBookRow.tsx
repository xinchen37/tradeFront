import { memo } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { useDecimalFormat } from '@/hooks/utils/useDecimalFormate';
import { useGlobalData } from '@/stores/useGlobalData';
import { theme } from '@/theme/mui-theme';

import { OrderBookGrid } from '../constants';
import { OrderBookRecord } from '../types';

interface OrderBookRowProps extends OrderBookRecord {
  orderBookGridType: EnumValue<Omit<typeof OrderBookGrid, 'both'>>;
}

export const OrderBookRow = memo(function OrderBookRow({
  price,
  size,
  total,
  percentage,
  orderBookGridType,
  totalPrice,
}: OrderBookRowProps) {
  const { priceFormatted, quantityFormatted, totalQuantityFormatted, totalPriceFormatted } =
    useDecimalFormat({
      price: price,
      quantity: size,
      totalQuantity: total,
      totalPrice: totalPrice,
    });

  const { isPricedByUSD } = useGlobalData();

  const isLong = orderBookGridType === OrderBookGrid.long;
  const color = isLong ? theme.palette.long.main : theme.palette.short.main;

  return (
    <Box className="relative flex h-4 cursor-pointer items-center justify-between hover:brightness-75">
      <Box
        className="pointer-events-none absolute right-0 z-0 h-full opacity-20"
        sx={{
          bgcolor: color,
          boxShadow: `0 2px 0 0 ${color}, 0 -2px 0 0 ${color}`,
        }}
        style={{
          width: `${Number(percentage)}%`,
        }}
      ></Box>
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
        {isPricedByUSD ? totalPriceFormatted : totalQuantityFormatted}
      </Typography>
    </Box>
  );
});
