import Divider from '@mui/material/Divider';

import ChartPanel from './src/ChartPanel';
import MarketToolbar from './src/ChartToolbar';
// import ChartToolbar from './src/ChartToolbar';
import MarketInfoHeader from './src/MarketInfoHeader';

export default function TradingChartPanel() {
  return (
    <>
      <MarketInfoHeader />
      <Divider className="border-[#6666664d]" />
      <ChartPanel />
      <MarketToolbar />
    </>
  );
}
