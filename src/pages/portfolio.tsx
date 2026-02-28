import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import AccountChartPanel from '@/components/Portfolio/AccountSection/AccountChartPanel';
import AccountInfoPanel from '@/components/Portfolio/AccountSection/AccountInfoPanel';
import Header from '@/components/Portfolio/Header';
import Statistics from '@/components/Portfolio/SummaryCard';
import TablesSection from '@/components/Portfolio/TablesSection';
import { useAccount } from '@/hooks';
import { useCommon } from '@/stores/common';
import { usePortfolio } from '@/stores/usePortfolio';
import { useUserData } from '@/stores/useUserData';

export default function Portfolio() {
  const { isLogin } = useAccount();
  const { updateSubAccountBalanceList } = useUserData();
  useEffect(() => {
    if (isLogin) {
      updateSubAccountBalanceList();
    }
  }, [isLogin, updateSubAccountBalanceList]);
  const { updateUserList, userName, hasNonMainUser } = useCommon();
  const { updatePortfolioTotal, updateUserOwnPortfolioInfo, reset } = usePortfolio();
  // 只在组件挂载时执行一次
  useEffect(() => {
    if (isLogin) {
      updateUserList();
      updatePortfolioTotal();
    } else {
      reset();
    }
  }, [isLogin, updateUserList, updatePortfolioTotal, reset]); // 空依赖数组确保只在挂载时执行
  useEffect(() => {
    if (userName && isLogin) {
      updateUserOwnPortfolioInfo({
        userName: userName || '',
        isMain: true,
      });
    }
  }, [isLogin, userName, updateUserOwnPortfolioInfo]); // 依赖 userName，当其变化时重新执行

  return (
    <Box className="mx-auto flex h-full max-w-7xl flex-col gap-y-2 py-2">
      <Header />

      {hasNonMainUser && isLogin ? (
        <Box className="border-layer flex items-end justify-between gap-y-2 rounded-2xl border p-6">
          <Statistics />
        </Box>
      ) : null}
      <Box className="border-layer flex rounded-2xl border">
        <AccountInfoPanel />
        <Divider orientation="vertical" className="border-[#6666664D]" />
        <AccountChartPanel />
      </Box>
      <Box className="border-layer flex min-h-63.25 flex-1 flex-col rounded-2xl border">
        <TablesSection isLogin={isLogin} />
      </Box>
    </Box>
  );
}
