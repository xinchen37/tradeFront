import { memo, useEffect, useState } from 'react';
import { useParams } from 'react-router';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { useSubMarketData } from '@/hooks/market/useSubMarketData';
import { useGlobalData } from '@/stores/useGlobalData';

import OrderBook from './src/OrderBook';
import RecentTrades from './src/RecentTrades';

function OrderBookPanel() {
  const TabList = {
    'Order Book': 0,
    'Recent Trades': 1,
  } as const;
  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Order Book']);

  const { curTick } = useGlobalData();
  const { symbol } = useParams();
  const { subOrderDepthData, unSubOrderDepthData } = useSubMarketData();

  useEffect(() => {
    if (!symbol) return;
    subOrderDepthData({ symbol: symbol!, tick: curTick });
    return () => {
      unSubOrderDepthData();
    };
  }, [subOrderDepthData, symbol, unSubOrderDepthData, curTick]);
  return (
    <>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
        {Object.entries(TabList).map(([label, value]) => (
          <Tab key={label} label={label} value={value} />
        ))}
      </Tabs>
      {curTabIndex === TabList['Order Book'] ? <OrderBook /> : null}
      {curTabIndex === TabList['Recent Trades'] ? <RecentTrades /> : null}
    </>
  );
}

export default memo(OrderBookPanel);
