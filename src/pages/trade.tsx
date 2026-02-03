import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import OrderBookPanel from '@/components/Trade/OrderBookPanel';
import PositionsPanel from '@/components/Trade/PositionsPanel';
import TradeFormPanel from '@/components/Trade/TradeFormPanel';
import TradingChartPanel from '@/components/Trade/TradingChartPanel';
import { useOpenOrder } from '@/hooks/useOpenOrder';

export default function Trade() {
  const { setOrderType } = useOpenOrder();
  return (
    <>
      <Box className="flex h-full gap-x-2 p-2">
        <Box className="border-layer flex flex-1 flex-col overflow-hidden rounded-2xl border">
          <Box className="flex h-183.75">
            <Box className="flex w-[calc(100%-321px)] flex-1 flex-col">
              <TradingChartPanel />
            </Box>
            <Divider orientation="vertical" />
            <Box className="shrink-0 basis-[320px]">
              <OrderBookPanel />
            </Box>
          </Box>
          <Divider />
          <PositionsPanel />
        </Box>
        <Box className="border-text-disabled shrink-0 basis-100 rounded-2xl border">
          <TradeFormPanel onChangeOrderType={setOrderType} />
        </Box>
      </Box>
    </>
  );
}
