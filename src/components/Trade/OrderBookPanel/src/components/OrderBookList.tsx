import { memo } from 'react';

import Box from '@mui/material/Box';

import { OrderBookGrid } from '../constants';
import { OrderBookRecord } from '../types';
import { OrderBookRow } from './OrderBookRow';

type OrderBookListProps = {
  orderBookGridType: EnumValue<Omit<typeof OrderBookGrid, 'both'>>;
  records: OrderBookRecord[];
};

export const OrderBookList = memo(function OrderBookList({
  orderBookGridType,
  records,
}: OrderBookListProps) {
  return (
    <Box className="flex w-full flex-col gap-y-2">
      {records.map((props) => (
        <OrderBookRow
          {...props}
          orderBookGridType={orderBookGridType}
          key={`${orderBookGridType}-${props.price}-${props.size}`}
        />
      ))}
    </Box>
  );
});
