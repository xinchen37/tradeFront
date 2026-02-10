import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { useCommon } from '@/stores/common';
import { usePortfolio } from '@/stores/usePortfolio';

import AccountChart from './src/AccountChart';
import TimeRangeSelector from './src/TimeRangeSelector';

export default function AccountChartPanel() {
  const { updateUserOwnPortfolioInfo } = usePortfolio();
  const { curPortfolioInfo } = useCommon();

  const TabList = {
    Account: 0,
    PnL: 1,
  } as const;

  const TimeRanges = {
    '24H': '24H',
    '7D': '7D',
    '30D': '30D',
    'All Time': 'All Time',
  };

  const [curTabIndex, setCurTabIndex] = useState(TabList.Account);

  const [curTimeRange, setCurTimeRange] = useState(TimeRanges['All Time']);
  useEffect(() => {
    updateUserOwnPortfolioInfo({
      userName: curPortfolioInfo?.name || '',
      isMain: curPortfolioInfo?.isMain || true,
      // startTime
      // endTime
    });
  }, [curTabIndex, curTimeRange]);
  return (
    <Box className="flex flex-1 flex-col">
      <Box className="flex justify-between pt-2 pr-6 pb-2.5 pl-2">
        <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
          {Object.entries(TabList).map(([label, value]) => (
            <Tab label={label} value={value} key={value} />
          ))}
        </Tabs>
        <TimeRangeSelector options={TimeRanges} value={curTimeRange} onChange={setCurTimeRange} />
      </Box>
      {/* timeRange={curTimeRange} */}
      <AccountChart curTabIndex={curTabIndex} />
    </Box>
  );
}
