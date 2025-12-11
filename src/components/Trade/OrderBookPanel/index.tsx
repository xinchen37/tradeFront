import { useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import OrderBook from './src/OrderBook';
import RecentTrades from './src/RecentTrades';

export default function OrderBookPanel() {
  const TabList = {
    'Order Book': 0,
    'Recent Trades': 1,
  } as const;
  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Order Book']);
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
