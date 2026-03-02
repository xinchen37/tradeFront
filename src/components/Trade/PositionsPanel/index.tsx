import { memo, useCallback, useEffect, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import OrderHistoryTable from '@/components/Trade/PositionsPanel/src/OrderHistoryTable.tsx';
import { useAccount } from '@/hooks';
import { useTradeRecord } from '@/stores/useTradeRecord';

import DepositWithdrawTable from './src/DepositWithdrawTable';
// import ClosePLTable from './src/ClosePLTable';
import FundingHistoryTable from './src/FundingHistoryTable';
import OpenOrderTable from './src/OpenOrderTable';
import PositionsTable from './src/PositionsTable';
import TradeHistoryTable from './src/TradeHistoryTable';
import TransactionHistoryTable from './src/TransactionHistoryTable';

const pageNo = 1;
const pageSize = 100;

const pages = { pageSize, pageNo };

const TabList = {
  Positions: 0,
  'Open Orders': 1,
  'Order History': 2,
  'Trade History': 3,
  // 'Closed P&L': 4,
  'Funding History': 5,
  'Transaction History': 6,
  'Deposits & Withdrawals': 7,
} as const;

function PositionsPanel() {
  const { isLogin } = useAccount();
  const updatePositions = useTradeRecord((s) => s.updatePositions);
  const updateOpenOrders = useTradeRecord((s) => s.updateOpenOrders);
  const updateOrderHistory = useTradeRecord((s) => s.updateOrderHistory);
  const updateOrderTradeHistory = useTradeRecord((s) => s.updateOrderTradeHistory);
  // const updateRealizedPnlList = useTradeRecord((s) => s.updateRealizedPnlList);
  const updateFundingHistory = useTradeRecord((s) => s.updateFundingHistory);
  const updateTransactionHistory = useTradeRecord((s) => s.updateTransactionHistory);
  const updateChainHistory = useTradeRecord((s) => s.updateChainHistory);
  const reset = useTradeRecord((s) => s.reset);
  const isBootstrappingRef = useRef(false);

  const handleRecord = useCallback(async () => {
    await Promise.all([
      updatePositions({
        ...pages,
      }),
      updateOpenOrders({ limitSize: 50, previousId: '0' }),
      updateOrderHistory({ limitSize: 50, previousId: '0' }),
      updateOrderTradeHistory({ limitSize: 50, previousId: '0' }),
      // updateRealizedPnlList({ ...pages }),
      updateFundingHistory({ ...pages }),
      updateTransactionHistory({ ...pages, recordType: 0, toDate: null, fromDate: null }),
      updateChainHistory({ ...pages }),
    ]);
  }, [
    updatePositions,
    updateOpenOrders,
    updateOrderHistory,
    updateOrderTradeHistory,
    // updateRealizedPnlList,
    updateFundingHistory,
    updateTransactionHistory,
    updateChainHistory,
  ]);

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Positions']);

  useEffect(() => {
    if (isLogin) {
      isBootstrappingRef.current = true;
      handleRecord().finally(() => {
        isBootstrappingRef.current = false;
      });
    } else {
      isBootstrappingRef.current = false;
      reset();
    }
  }, [isLogin, handleRecord, reset]);

  useEffect(() => {
    if (!isLogin || isBootstrappingRef.current) return;
    switch (curTabIndex) {
      case TabList['Positions']:
        updatePositions({ ...pages });
        break;
      case TabList['Open Orders']:
        updateOpenOrders({ limitSize: 50, previousId: '0' });
        break;
      case TabList['Order History']:
        updateOrderHistory({ limitSize: 50, previousId: '0' });
        break;
      case TabList['Trade History']:
        updateOrderTradeHistory({ limitSize: 50, previousId: '0' });
        break;
      // case TabList['Closed P&L']:
      //   updateRealizedPnlList({ ...pages });
      //   break;
      case TabList['Funding History']:
        updateFundingHistory({ ...pages });
        break;
      case TabList['Transaction History']:
        updateTransactionHistory({ ...pages, recordType: 0, toDate: null, fromDate: null });
        break;

      case TabList['Deposits & Withdrawals']:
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
    // updateRealizedPnlList,
    updateFundingHistory,
    updateTransactionHistory,
    updateChainHistory,
  ]);

  return (
    <Box>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
        {Object.entries(TabList).map(([label, value]) => (
          <Tab key={label} label={label} value={value}></Tab>
        ))}
      </Tabs>
      {curTabIndex === TabList['Positions'] ? <PositionsTable /> : null}
      {curTabIndex === TabList['Open Orders'] ? <OpenOrderTable /> : null}
      {curTabIndex === TabList['Order History'] ? <OrderHistoryTable /> : null}
      {curTabIndex === TabList['Trade History'] ? <TradeHistoryTable /> : null}
      {/* {curTabIndex === TabList['Closed P&L'] ? <ClosePLTable /> : null} */}
      {curTabIndex === TabList['Funding History'] ? <FundingHistoryTable /> : null}
      {curTabIndex === TabList['Transaction History'] ? <TransactionHistoryTable /> : null}
      {curTabIndex === TabList['Deposits & Withdrawals'] ? <DepositWithdrawTable /> : null}
    </Box>
  );
}

export default memo(PositionsPanel);
