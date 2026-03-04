import { memo, useState } from 'react';

import Box from '@mui/material/Box';

import { OrderBookGridButtons } from './components/OrderBookGridButtons';
import { OrderBookLayout } from './components/OrderBookLayout';
import { PrecisionPopover } from './components/PrecisionPopover';
import { SizeTypePopover } from './components/SizeTypePopover';
import { OrderBookGrid } from './constants';

function OrderBook() {
  const [orderBookGridType, setOrderBookGridType] = useState<EnumValue<typeof OrderBookGrid>>(
    OrderBookGrid.both,
  );

  return (
    <>
      <Box className="flex h-10 flex-col items-center justify-between px-4">
        <Box className="flex h-full w-full items-center justify-between">
          <OrderBookGridButtons value={orderBookGridType} onChange={setOrderBookGridType} />
          <Box className="flex items-center gap-x-2">
            <SizeTypePopover />
            <PrecisionPopover />
          </Box>
        </Box>
      </Box>
      <OrderBookLayout orderBookGridType={orderBookGridType} />
    </>
  );
}

export default memo(OrderBook);
export { OrderBookGrid };
