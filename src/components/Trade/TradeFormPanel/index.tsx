import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { orderTabs, useOpenOrder } from '@/hooks/useOpenOrder';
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

export default function TradeFormPanel() {
  const {
    price,
    tpTriggerPrice,
    timeInForce,
    slTriggerPrice,
    tpslTriggerType,
    isMarket,
    size,
    symbolCoins,
    amountDecimal,
    priceDecimal,
    quantityDecimal,
    accountCoinName,
    accountAvbAmount,
    isLogin,
    isTPSLChecked,
    sizeType,
    marginAmount,
    lever,
    quantity,
    symbol,
    perpSymbolInfo,
    orderLiqPrice,
    tradeFeeRate,
    setSizeType,
    setIsTPSLChecked,
    handlerOpenOrder,
    setSize,
    setOrderType,
    setPrice,
    setTpslTriggerType,
    setTimeInForce,
  } = useOpenOrder();

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof orderTabs>>(orderTabs['Limit']);
  // const [stopIndex, setStopIndex] = useState(2);

  return (
    <Box className="flex h-full flex-col pb-4">
      <Box className="flex flex-col px-4">
        <Tabs
          value={curTabIndex}
          onChange={(_, v) => {
            setCurTabIndex(v);
            setOrderType(v);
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
          {/* <Tab
            label={
              <TooltipSelect
                value={stopIndex}
                menus={stopMenus}
                onChange={(v) => {
                  setStopIndex(v as number);
                  setOrderType(v as number);
                }}
              />
            }
            value={orderTabs['Stop']}
            sx={(t) => {
              return {
                ...tabHover(t),
              };
            }}
          /> */}
        </Tabs>
        <Box className="mt-4 flex flex-col gap-y-4">
          <Box className="flex justify-stretch gap-x-2">
            <MarginModeButton symbol={symbol} />
            <LeverageButton
              symbol={symbol}
              settleCoin={perpSymbolInfo?.settleCoin}
              positionValue={'0'}
            />
            <Button color="tertiary" size="small" className="flex-1">
              One-way
            </Button>
          </Box>

          <Available isLogin={isLogin} availableAmt={accountAvbAmount} iconName={accountCoinName} />
        </Box>

        <LimitMarket
          type={isMarket ? 'market' : 'limit'}
          isLogin={isLogin}
          price={price}
          tpslTriggerType={tpslTriggerType}
          size={size}
          quantity={quantity}
          symbolCoins={symbolCoins}
          slTriggerPrice={slTriggerPrice}
          tpTriggerPrice={tpTriggerPrice}
          isTPSLChecked={isTPSLChecked}
          timeInForce={timeInForce}
          priceDecimals={priceDecimal}
          quantityDecimals={quantityDecimal}
          accountAvbAmount={accountAvbAmount}
          amountDecimals={amountDecimal}
          sizeType={sizeType}
          marginAmount={marginAmount}
          lever={lever}
          tradeFeeRate={'0'}
          setIsTPSLChecked={setIsTPSLChecked}
          setPrice={setPrice}
          setTpslTriggerType={setTpslTriggerType}
          setTimeInForce={setTimeInForce}
          setSize={setSize}
          handelOpenOrder={handlerOpenOrder}
          setSizeType={setSizeType}
        />

        {curTabIndex === orderTabs.Market ? (
          <>
            <MarketToolbar />
          </>
        ) : null}
      </Box>

      <Box className="px-4">
        <OrderSummary
          max={quantity}
          margin={marginAmount}
          longLiqPrice={orderLiqPrice?.longLiqPrice ?? ''}
          shortLiqPrice={orderLiqPrice?.shortLiqPrice ?? ''}
          takerFeeRate={tradeFeeRate?.takerFeeRate ?? ''}
          markFeeRate={tradeFeeRate?.makerFeeRate ?? ''}
          quantityDecimal={quantityDecimal}
          priceDecimal={priceDecimal}
          amountDecimal={amountDecimal}
        />
      </Box>

      <Divider />

      <Box className="mt-4 flex flex-col gap-y-4 px-4">
        <AccountSummary
          settleCoin={perpSymbolInfo?.settleCoin ?? ''}
          amountDecimal={amountDecimal}
        />
        <Divider className="border-[#6666664D]" />
        <MarginSummary />

        <Divider className="border-[#6666664D]" />

        <MarginOverview />
      </Box>
    </Box>
  );
}
