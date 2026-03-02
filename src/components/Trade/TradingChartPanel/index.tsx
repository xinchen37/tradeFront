import { memo } from 'react';

import Divider from '@mui/material/Divider';

import ChartPanel from './src/ChartPanel';
// import ChartToolbar from './src/ChartToolbar';
import MarketInfoHeader from './src/MarketInfoHeader';

function TradingChartPanel() {
  return (
    <>
      <MarketInfoHeader />
      <Divider className="border-[#6666664d]" />
      <ChartPanel />
    </>
  );
}

export default memo(TradingChartPanel);
