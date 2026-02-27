import { useCallback, useEffect, useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import DepositWithdrawTable from '@/components/Trade/PositionsPanel/src/DepositWithdrawTable';
import OpenOrdersTable from '@/components/Trade/PositionsPanel/src/OpenOrderTable.tsx';
import PositionTable from '@/components/Trade/PositionsPanel/src/PositionsTable.tsx';
import TradeHistoryTable from '@/components/Trade/PositionsPanel/src/TradeHistoryTable.tsx';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { useUserData } from '@/stores/useUserData';

import BalanceTable from './src/BalanceTable';

const pageNo = 1;
const pageSize = 20;

const pages = { pageSize, pageNo };

const TabList = {
  Balance: 0,
  Positions: 1,
  'Open Orders': 2,
  'Trade History': 3,
  'Deposit and Withdrawal': 4,
} as const;

export default function TablesSection({ isLogin }: { isLogin: boolean }) {
  const { updateAccountAssetList } = useUserData();
  const {
    updatePositions,
    updateOpenOrders,
    updateOrderHistory,
    updateOrderTradeHistory,
    updateChainHistory,
    reset,
  } = useTradeRecord();
  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Balance']);

  const handleRecord = useCallback(async () => {
    await Promise.all([
      updatePositions({
        ...pages,
      }),
      updateOpenOrders({ limitSize: 50, previousId: '0' }),
      updateOrderHistory({ limitSize: 50, previousId: '0' }),
      updateOrderTradeHistory({ limitSize: 50, previousId: '0' }),

      updateChainHistory({ ...pages }),
      updateAccountAssetList(),
    ]);
  }, [
    updatePositions,
    updateOpenOrders,
    updateOrderHistory,
    updateOrderTradeHistory,
    updateChainHistory,
    updateAccountAssetList,
  ]);

  useEffect(() => {
    if (!isLogin) return;
    switch (curTabIndex) {
      case TabList['Balance']:
        updateAccountAssetList();
        break;
      case TabList['Positions']:
        updatePositions({ ...pages });
        break;
      case TabList['Open Orders']:
        updateOpenOrders({ limitSize: 50, previousId: '0' });
        break;

      case TabList['Trade History']:
        updateOrderTradeHistory({ limitSize: 50, previousId: '0' });
        break;

      case TabList['Deposit and Withdrawal']:
        updateChainHistory({ ...pages });
        break;
      default:
        break;
    }
  }, [
    curTabIndex,
    isLogin,
    updatePositions,
    updateOpenOrders,
    updateOrderHistory,
    updateOrderTradeHistory,
    updateChainHistory,
    updateAccountAssetList,
  ]);

  useEffect(() => {
    if (isLogin) {
      handleRecord();
    } else {
      reset();
    }
  }, [isLogin, handleRecord, reset]);

  return (
    <>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
        {Object.entries(TabList).map(([label, value]) => (
          <Tab key={label} label={label} value={value}></Tab>
        ))}
      </Tabs>
      {curTabIndex === TabList['Balance'] ? <BalanceTable /> : null}
      {curTabIndex === TabList['Positions'] ? <PositionTable /> : null}
      {curTabIndex === TabList['Open Orders'] ? <OpenOrdersTable /> : null}
      {curTabIndex === TabList['Trade History'] ? <TradeHistoryTable /> : null}
      {curTabIndex === TabList['Deposit and Withdrawal'] ? <DepositWithdrawTable /> : null}
    </>
  );
}
