import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import { theme } from '@/theme/mui-theme';

import Limit from './src/Limit';
import MarketToolbar from './src/MarketToolbar';

type ThemeType = typeof theme;
const tabHover = (t: ThemeType) => {
  return {
    '&:hover': {
      color: t.palette.text.primary,
    },
    paddingLeft: 0,
    paddingRight: 0,
    minWidth: '20px',
  };
};

const menus = [
  { name: 'Stop Limit', value: 2 },
  { name: 'Stop Market', value: 3 },
];

export default function TradeFormPanel() {
  const TabList = {
    Limit: 0,
    Market: 1,
    Stop: 2,
  } as const;

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Limit']);

  return (
    <Box className="flex h-full flex-col px-4">
      <Tabs
        value={curTabIndex}
        onChange={(_, v) => {
          setCurTabIndex(v);
        }}
        sx={{
          '& .MuiTabs-list': {
            columnGap: '32px',
          },
        }}
      >
        <Tab
          label={'Limit'}
          value={TabList['Limit']}
          sx={(t) => {
            return {
              ...tabHover(t),
            };
          }}
        />
        <Tab
          label={'Market'}
          value={TabList['Market']}
          sx={(t) => {
            return {
              ...tabHover(t),
            };
          }}
        />
        <Tab
          label={<TooltipSelect value={2} menus={menus} />}
          value={TabList['Stop']}
          sx={(t) => {
            return {
              ...tabHover(t),
            };
          }}
        />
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
