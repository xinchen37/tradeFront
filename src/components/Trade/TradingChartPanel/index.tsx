import Divider from '@mui/material/Divider';

import { useDepthDataController } from '@/hooks/useDepthDataController';

import ChartPanel from './src/ChartPanel';
// import ChartToolbar from './src/ChartToolbar';
import MarketInfoHeader from './src/MarketInfoHeader';

export default function TradingChartPanel() {
  // 触发订阅
  useDepthDataController();
  return (
    <>
      <MarketInfoHeader />
      <Divider className="border-[#6666664d]" />
      <ChartPanel />
    </>
  );
}
