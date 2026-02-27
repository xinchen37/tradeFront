import { useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import DepositWithdrawTable from '@/components/Trade/PositionsPanel/src/DepositWithdrawTable';
import OpenOrdersTable from '@/components/Trade/PositionsPanel/src/OpenOrderTable.tsx';
import PositionTable from '@/components/Trade/PositionsPanel/src/PositionsTable.tsx';
import TradeHistoryTable from '@/components/Trade/PositionsPanel/src/TradeHistoryTable.tsx';

import BalanceTable from './src/BalanceTable';

const TAB_CONFIG = {
  Balance: { index: 0, component: <BalanceTable /> },
  Positions: { index: 1, component: <PositionTable /> },
  'Open Orders': { index: 2, component: <OpenOrdersTable /> },
  'Trade History': { index: 3, component: <TradeHistoryTable /> },
  'Deposit and Withdrawal': { index: 4, component: <DepositWithdrawTable /> },
} as const;

type TabKey = keyof typeof TAB_CONFIG;
export default function TablesSection() {
  // const TabList = {
  //   Balance: 0,
  //   Positions: 1,
  //   'Open Orders': 2,
  //   'Trade History': 3,
  //   'Deposit and Withdrawal': 4,
  // } as const;

  // const [curTabIndex, setCurTabIndex] = useState(TabList.Balance);
  const [curTabIndex, setCurTabIndex] = useState<number>(TAB_CONFIG.Balance.index);

  // 根据索引查找对应的 Tab Key
  const getTabKeyByIndex = (index: number): TabKey | undefined => {
    return Object.keys(TAB_CONFIG).find((key) => TAB_CONFIG[key as TabKey].index === index) as
      | TabKey
      | undefined;
  };

  // 获取当前 Tab 对应的组件
  const getCurrentComponent = (): React.ReactNode => {
    const tabKey = getTabKeyByIndex(curTabIndex);
    return tabKey ? TAB_CONFIG[tabKey].component : null;
  };
  return (
    <>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)} className="px-2">
        {Object.entries(TAB_CONFIG).map(([label, { index }]) => (
          <Tab label={label} value={index} key={index} />
        ))}
      </Tabs>
      {getCurrentComponent()}
    </>
  );
}
