import { useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import BalanceTable from './src/BalanceTable';

export default function TablesSection() {
  const TabList = {
    Balance: 0,
    Positions: 1,
    'Open Orders': 2,
    'Trade History': 3,
    'Deposit and Withdrawal': 4,
  } as const;
  const [curTabIndex, setCurTabIndex] = useState(TabList.Balance);
  return (
    <>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)} className="px-2">
        {Object.entries(TabList).map(([label, value]) => (
          <Tab label={label} value={value} key={value} />
        ))}
      </Tabs>
      {curTabIndex === TabList['Balance'] ? <BalanceTable /> : null}
    </>
  );
}
