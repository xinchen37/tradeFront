import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

import AccountChartPanel from '@/components/Portfolio/AccountSection/AccountChartPanel';
import AccountInfoPanel from '@/components/Portfolio/AccountSection/AccountInfoPanel';
import Header from '@/components/Portfolio/Header';
import Statistics from '@/components/Portfolio/SummaryCard';
import TablesSection from '@/components/Portfolio/TablesSection';

export default function Portfolio() {
  return (
    <Box className="mx-auto flex h-full max-w-7xl flex-col gap-y-2 py-2">
      <Header />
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
