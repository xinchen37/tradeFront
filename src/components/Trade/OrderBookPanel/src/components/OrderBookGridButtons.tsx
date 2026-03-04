import { useMemo } from 'react';

import Box from '@mui/material/Box';

import IconOrderBookGridBoth from '@/assets/icons/icon-order-book-grid-both.svg?react';
import IconOrderBookGridLong from '@/assets/icons/icon-order-book-grid-long.svg?react';
import IconOrderBookGridShort from '@/assets/icons/icon-order-book-grid-short.svg?react';

import { OrderBookGrid } from '../constants';

export function OrderBookGridButtons({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: EnumValue<typeof OrderBookGrid>) => void;
}) {
  const OrderBookGridTypeList = useMemo(
    () => [
      {
        value: OrderBookGrid.both,
        icon: IconOrderBookGridBoth,
      },
      {
        value: OrderBookGrid.long,
        icon: IconOrderBookGridLong,
      },
      {
        value: OrderBookGrid.short,
        icon: IconOrderBookGridShort,
      },
    ],
    [],
  );

  return (
    <Box className="flex items-center gap-x-2">
      {OrderBookGridTypeList.map((i) => (
        <Box
          key={i.value}
          className={`flex h-5 w-5 cursor-pointer items-center justify-center rounded-[3.33px] ${
            value === i.value ? 'bg-layer-dark' : ''
          }`}
          onClick={() => onChange(i.value)}
        >
          <i.icon />
        </Box>
      ))}
    </Box>
  );
}
