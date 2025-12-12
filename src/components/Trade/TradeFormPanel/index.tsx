import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';

import Limit from './src/Limit';
import MarketToolbar from './src/MarketToolbar';

export default function TradeFormPanel() {
  const TabList = {
    Limit: 0,
    Market: 1,
    'Stop Limit': 2,
  } as const;

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Limit']);
  return (
    <Box className="flex h-full flex-col">
      <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
        <Tab label={'Limit'} value={TabList['Limit']}></Tab>
        <Tab label={'Market'} value={TabList['Market']}></Tab>
        <Tab
          label={
            <Box className="flex items-center gap-x-1">
              Stop Limit
              <Box className="flex h-4 w-4 items-center justify-center">
                <IconChevronOutline />
              </Box>
            </Box>
          }
          value={TabList['Stop Limit']}
        ></Tab>
      </Tabs>
      {curTabIndex === TabList.Limit ? <Limit /> : null}
      {curTabIndex === TabList.Market ? (
        <>
          <Limit />
          <MarketToolbar />
        </>
      ) : null}
    </Box>
  );
}
