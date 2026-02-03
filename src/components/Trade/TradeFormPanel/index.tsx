import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import { useAccount } from '@/hooks/useAccount';
import { orderTabs, stopMenus } from '@/hooks/useOpenOrder';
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

type TradeProps = {
  onChangeOrderType: (type: number) => void;
};

export default function TradeFormPanel({ onChangeOrderType }: TradeProps) {
  const { accountAvbAmount, accountCoinName, isLogin } = useAccount();

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof orderTabs>>(orderTabs['Limit']);
  const [stopIndex, setStopIndex] = useState(2);

  return (
    <Box className="flex h-full flex-col pb-4">
      <Box className="flex flex-col px-4">
        <Tabs
          value={curTabIndex}
          onChange={(_, v) => {
            setCurTabIndex(v);
            if (v === 2) {
              onChangeOrderType(stopIndex);
            } else {
              onChangeOrderType(v);
            }
          }}
          sx={{
            '& .MuiTabs-list': {
              columnGap: '32px',
            },
          }}
        >
          <Tab
            label={'Limit'}
            value={orderTabs['Limit']}
            sx={(t) => {
              return {
                ...tabHover(t),
              };
            }}
          />
          <Tab
            label={'Market'}
            value={orderTabs['Market']}
            sx={(t) => {
              return {
                ...tabHover(t),
              };
            }}
          />
          <Tab
            label={
              <TooltipSelect
                value={stopIndex}
                menus={stopMenus}
                onChange={(v) => {
                  setStopIndex(v as number);
                  onChangeOrderType(v as number);
                }}
              />
            }
            value={orderTabs['Stop']}
            sx={(t) => {
              return {
                ...tabHover(t),
              };
            }}
          />
        </Tabs>
        <Box className="mt-4 flex flex-col gap-y-4">
          <Box className="flex justify-stretch gap-x-2">
            <MarginModeButton />
            <LeverageButton />
            <Button color="tertiary" size="small" className="flex-1">
              One-way
            </Button>
          </Box>

          <Available isLogin={isLogin} availableAmt={accountAvbAmount} iconName={accountCoinName} />
        </Box>
        {curTabIndex === orderTabs.Limit ? <LimitMarket type="limit" /> : null}
        {curTabIndex === orderTabs.Market ? (
          <>
            <LimitMarket type="market" />
            <MarketToolbar />
          </>
        ) : null}

        {curTabIndex === orderTabs.Stop ? (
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
