import { useMemo } from 'react';

import Box from '@mui/material/Box';

import { useDepthData } from '@/hooks/market/useDepthData';
import { Decimal } from '@/utils';

import { OrderBookGrid } from '../constants';
// import { OrderBookRecord } from '../types';
import { OrderbookCompare } from './OrderBookCompare';
import { OrderBookHeader } from './OrderBookHeader';
import { OrderBookList } from './OrderBookList';
import { OrderSpreadLine } from './OrderSpreadLine';

export function OrderBookLayout({
  orderBookGridType,
}: {
  orderBookGridType: EnumValue<typeof OrderBookGrid>;
}) {
  const { depthData, buyRate, asksTotal, bidsTotal } = useDepthData();

  const asksRecords = useMemo(() => {
    return depthData.asks.map((order) => ({
      price: order.price,
      size: order.quantity,
      total: order.totalQuantity,
      totalPrice: order.totalPrice,
      percentage: Decimal.div(order.totalQuantity, asksTotal).mul(100).toString(),
    }));
  }, [depthData.asks, asksTotal]);

  const bidsRecords = useMemo(() => {
    return depthData.bids.map((order) => ({
      price: order.price,
      size: order.quantity,
      total: order.totalQuantity,
      totalPrice: order.totalPrice,
      percentage: Decimal.div(order.totalQuantity, bidsTotal).mul(100).toString(),
    }));
  }, [depthData.bids, bidsTotal]);

  if (orderBookGridType === OrderBookGrid.both) {
    return (
      <>
        <Box className="flex flex-col gap-y-2 p-4">
          <OrderBookHeader />
          <Box className="flex h-58 items-end">
            <OrderBookList
              orderBookGridType={OrderBookGrid.short}
              records={asksRecords.slice(0, 10)}
            />
          </Box>
        </Box>
        <OrderSpreadLine />
        <Box className="p-4">
          <Box className="h-58">
            <OrderBookList
              orderBookGridType={OrderBookGrid.long}
              records={bidsRecords.slice(-10)}
            />
          </Box>
        </Box>
        <OrderbookCompare buyRate={buyRate} />
      </>
    );
  }
  if (orderBookGridType === OrderBookGrid.long) {
    return (
      <Box className="flex flex-col gap-y-2 p-4">
        <OrderBookHeader />
        <OrderBookList orderBookGridType={OrderBookGrid.long} records={bidsRecords.slice(0, 22)} />
      </Box>
    );
  }
  if (orderBookGridType === OrderBookGrid.short) {
    return (
      <Box className="flex flex-col gap-y-2 p-4">
        <OrderBookHeader />
        <OrderBookList orderBookGridType={OrderBookGrid.short} records={asksRecords} />
      </Box>
    );
  }
  return null;
}
