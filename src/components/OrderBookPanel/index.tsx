import { useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import OrderBook from './src/OrderBook';
import RecentTrades from './src/RecentTrades';

const TabIndex = {
  'Order Book': 0,
  'Recent Trades': 1,
} as const;

export default function OrderBookPanel() {
  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabIndex>>(
    TabIndex['Order Book'],
  );
  return (
    <>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
        {Object.entries(TabIndex).map(([label, value]) => (
          <Tab key={label} label={label} value={value} />
        ))}
      </Tabs>
      {curTabIndex === TabIndex['Order Book'] ? <OrderBook /> : <></>}
      {curTabIndex === TabIndex['Recent Trades'] ? <RecentTrades /> : <></>}
    </>
  );
}
