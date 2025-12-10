import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import DepthChart from './DepthChart';
import depthData from './DepthChart/mock/index.json';
import TradingViewChart from './TradingViewChart';

export default function ChartPanel() {
  const ChartTabs = {
    Chart: 0,
    Depth: 1,
    Details: 2,
    'Funding Rate': 3,
  } as const;

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof ChartTabs>>(ChartTabs.Chart);

  return (
    <>
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
        {Object.entries(ChartTabs).map(([label, value]) => (
          <Tab label={label} value={value} key={label} />
        ))}
      </Tabs>
      <Box className="h-full w-full" hidden={curTabIndex !== ChartTabs.Chart}>
        <TradingViewChart />
      </Box>
      {curTabIndex === ChartTabs.Depth ? (
        <DepthChart
          symbolData={{
            curPrice: 3606.17, // 当前价格
            fractionDigits: 2, // 价格精度
          }}
          depthData={{
            buy: depthData.bids,
            sell: depthData.asks,
          }}
        />
      ) : null}
    </>
  );
}
