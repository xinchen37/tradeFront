import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import AccountChartPanel from '@/components/Portfolio/AccountSection/AccountChartPanel';
import AccountInfoPanel from '@/components/Portfolio/AccountSection/AccountInfoPanel';
import Header from '@/components/Portfolio/Header';
import Statistics from '@/components/Portfolio/SummaryCard';
import TablesSection from '@/components/Portfolio/TablesSection';
import { useCommon } from '@/stores/common';

export default function Portfolio() {
  const { userListData, updateUserList } = useCommon();
  // 只在组件挂载时执行一次
  useEffect(() => {
    updateUserList();
  }, []); // 空依赖数组确保只在挂载时执行

  return (
    <Box className="mx-auto flex h-full max-w-7xl flex-col gap-y-2 py-2">
      <Header />
      {userListData && userListData.length > 0 ? (
        // 这里可以根据实际需求渲染用户列表组件
        // 例如：<UserListComponent users={userListData} />
        <Box className="mb-4">
          {/* 示例：渲染用户数量信息 */}
          <p>当前用户数量: {userListData.length}</p>
        </Box>
      ) : (
        'null'
      )}
      <Box className="border-layer flex items-end justify-between gap-y-2 rounded-2xl border p-6">
        <Statistics />
      </Box>
      <Box className="border-layer flex rounded-2xl border">
        <AccountInfoPanel />
        <Divider orientation="vertical" className="border-[#6666664D]" />
        <AccountChartPanel />
      </Box>
      <Box className="border-layer flex min-h-[253px] flex-1 flex-col rounded-2xl border">
        <TablesSection />
      </Box>
    </Box>
  );
}
