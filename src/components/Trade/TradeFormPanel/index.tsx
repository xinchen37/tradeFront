import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import { theme } from '@/theme/mui-theme';

import AccountSummary from './src/AccountSummary';
import Available from './src/Available';
import LeverageButton from './src/Leverage';
import LimitMarket from './src/LimitMarket';
import MarginModeButton from './src/MarginModeSwitch';
import MarginOverview from './src/MarginOverview';
import MarginSummary from './src/MarginSummary';
import MarketToolbar from './src/MarketToolbar';
import OrderSummary from './src/OrderSummary';
import StopLimitMarket from './src/StopLimitMarket';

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
    <Box className="flex h-full flex-col pb-4">
      <Box className="flex flex-col px-4">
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
        <Box className="mt-4 flex flex-col gap-y-4">
          <Box className="flex justify-stretch gap-x-2">
            <LeverageButton />
            <MarginModeButton />
            <Button color="tertiary" size="small" className="flex-1">
              One-way
            </Button>
          </Box>

          <Available />
        </Box>
        {curTabIndex === TabList.Limit ? <LimitMarket type="limit" /> : null}
        {curTabIndex === TabList.Market ? (
          <>
            <LimitMarket type="market" />
            <MarketToolbar />
          </>
        ) : null}

        {curTabIndex === TabList.Stop ? (
          <>
            <StopLimitMarket type="limit" />
          </>
        ) : null}
      </Box>

      <Box className="px-4">
        <OrderSummary />
      </Box>

      <Divider />

      <Box className="mt-4 flex flex-col gap-y-4 px-4">
        <AccountSummary />
        <Divider className="border-[#6666664D]" />
        <MarginSummary />

        <Divider className="border-[#6666664D]" />

        <MarginOverview />
      </Box>
    </Box>
  );
}
