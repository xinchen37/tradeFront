import { memo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { useTradePrice } from '@/hooks/market/useTradePrice';
import { orderTabs, useOpenOrder } from '@/hooks/trade/useOpenOrder';
import { theme } from '@/theme/mui-theme';

import AccountSummary from './src/AccountSummary';
import Available from './src/Available';
import LeverageButton from './src/Leverage';
import LimitMarket from './src/LimitMarket';
import MarginModeButton from './src/MarginModeSwitch';
import MarginOverview from './src/MarginOverview';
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

function TradeFormPanel() {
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
    handleOpenOrder,
    setSize,
    setOrderType,
    setPrice,
    setTpslTriggerType,
    setTimeInForce,
  } = useOpenOrder();

  const { markPrice } = useTradePrice();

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
              <MenuSelect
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
            <LeverageButton symbol={symbol} settleCoin={perpSymbolInfo?.settleCoin} />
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
          perpSymbolInfo={perpSymbolInfo}
          size={size}
          markPrice={markPrice}
          quantity={quantity}
          symbolCoins={symbolCoins}
          slTriggerPrice={slTriggerPrice}
          tpTriggerPrice={tpTriggerPrice}
          isTPSLChecked={isTPSLChecked}
          timeInForce={timeInForce}
          accountAvbAmount={accountAvbAmount}
          sizeType={sizeType}
          marginAmount={marginAmount}
          orderLiqPrice={orderLiqPrice}
          lever={lever}
          tradeFeeRate={'0'}
          setIsTPSLChecked={setIsTPSLChecked}
          setPrice={setPrice}
          setTpslTriggerType={setTpslTriggerType}
          setTimeInForce={setTimeInForce}
          setSize={setSize}
          handleOpenOrder={handleOpenOrder}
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
          symbol={symbol}
        />
      </Box>

      <Divider />

      <Box className="mt-4 flex flex-col gap-y-4 px-4">
        <AccountSummary
          settleCoin={perpSymbolInfo?.settleCoin ?? ''}
          amountDecimal={amountDecimal}
        />
        <Divider className="border-[#6666664D]" />

        <MarginOverview isLogin={isLogin} />
      </Box>
    </Box>
  );
}

export default memo(TradeFormPanel);
