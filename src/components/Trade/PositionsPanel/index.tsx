import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import PositionsTable from './src/PositionsTable';

export default function PositionsPanel() {
  const TabList = {
    Positions: 0,
    'open Orders': 1,
    'Order History': 2,
    'Trade History': 3,
    'Closed P&L': 4,
    'Funding History': 5,
    'Transaction History': 6,
  } as const;

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Positions']);
  return (
    <Box>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
        {Object.entries(TabList).map(([label, value]) => (
          <Tab key={label} label={label} value={value}></Tab>
        ))}
      </Tabs>
      {curTabIndex === TabList['Positions'] ? <PositionsTable /> : <></>}
      {curTabIndex === TabList['open Orders'] ? <PositionsTable /> : <></>}
      {curTabIndex === TabList['Order History'] ? <PositionsTable /> : <></>}
    </Box>
  );
}
