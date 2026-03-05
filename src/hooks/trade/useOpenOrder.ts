import { useCallback, useMemo, useState } from 'react';

import { useSignMessage } from 'wagmi';

import { orderOpen, orderOpenCheck } from '@/api/order';
import {
  MARGIN_TYPE,
  SIDE_TYPE,
  SYMBOL_COINS,
  calcCrossLiquidationPrice,
  calcIsolatedLiquidationPrice,
  getMarginBySize,
} from '@/common/trade';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useOpenOrderLiqPrice } from '@/hooks/trade/useOpenOrderLiqPrice';
import { useAccount } from '@/hooks/user/useAccount';
import { useTradeOrder } from '@/stores/useTradeOrder';
import { useUserData } from '@/stores/useUserData';
import type { TpslTriggerType } from '@/types/common';
import { Decimal } from '@/utils/number';
import { signExpire } from '@/utils/serverTime';

export const orderTabs = {
  Limit: 0,
  Market: 1,
  Stop: 2,
} as const;

export const stopMenus = [
  { name: 'Stop Limit', value: 2 },
  { name: 'Stop Market', value: 3 },
];

export const useOpenOrder = () => {
  const signMessage = useSignMessage();

  const { userSymbolSettings } = useUserData();

  const {
    accountAddress,
    accountAvbAmount,
    accountCoinName,
    isLogin,
    marginType,
    lever,
    frozenMargin,
  } = useAccount();

  const { symbol, amountDecimal, priceDecimal, quantityDecimal, perpSymbolInfo, holdMarginRate } =
    useTradePerpSymbol();

  const { getCrossMarginEquityExclPosition } = useOpenOrderLiqPrice();

  /**
   * marginType: Position type (Cross/Isolated)
   * lever: Leverage
   * timeInForce: Time in force policy (GTC, IOC, FOK)
   */
  const { timeInForce, setTimeInForce } = useTradeOrder();

  /**
   * Order Type
   */
  const [orderType, setOrderType] = useState<number>(orderTabs['Limit']);

  /**
   * Price (Required for Limit orders)
   */
  const [price, setPrice] = useState<string>('');

  /**
   * Take Profit Trigger Price
   */
  const [tpTriggerPrice, setTpTriggerPrice] = useState<string>('');

  /**
   * Stop Loss Trigger Price
   */
  const [slTriggerPrice, setSlTriggerPrice] = useState<string>('');

  /**
   * Order Size/Amount
   */
  const [size, setSize] = useState<string>('');

  /**
   * Size Type (Coin/USDT)
   */
  const [sizeType, setSizeType] = useState(SYMBOL_COINS.coin1);

  /**
   * Calculate Order Quantity
   */
  const getQuantity = useCallback(() => {
    if (sizeType === SYMBOL_COINS.coin1) {
      return size;
    }
    if (!price || Decimal(price).lte(0)) return '0';

    const qty = Decimal.div(size ?? '0', price).toFixed();
    return qty;
  }, [size, sizeType, price]);

  const quantity = useMemo(() => {
    const qty = getQuantity();
    return qty;
  }, [getQuantity]);

  /**
   * Calculate Initial Margin
   */
  const marginAmount = useMemo(() => {
    const marginAmt = getMarginBySize({
      price,
      sizeType,
      size,
      lever,
      amountDecimal,
    });
    return marginAmt;
  }, [size, price, sizeType, amountDecimal, lever]);

  /**
   * Slippage (For Market orders)
   */
  const [slippage, setSlippage] = useState<string>('');

  /**
   * Trigger Price Type: 1-Last Price, 2-Mark Price
   */
  const [tpslTriggerType, setTpslTriggerType] = useState<TpslTriggerType>(2);

  /**
   * Is TP/SL enabled
   */
  const [isTPSLChecked, setIsTPSLChecked] = useState<boolean>(false);
  const isTPSL = useMemo(() => {
    return isTPSLChecked && (!!tpTriggerPrice || !!slTriggerPrice);
  }, [tpTriggerPrice, slTriggerPrice, isTPSLChecked]);

  // Is Market Order
  const isMarket = useMemo(() => {
    const isMark = [1, 3].includes(orderType);
    return isMark;
  }, [orderType]);

  // Is Stop Order
  const isStopOrder = useMemo(() => {
    const isStop = [2, 3].includes(orderType);
    return isStop;
  }, [orderType]);

  // Symbol Coins info
  const symbolCoins = useMemo(() => {
    const coins = symbol?.split('-') || [];
    const coinsInfo = coins.map((coinName, index) => {
      const coin = {
        name: coinName,
        value: index === 0 ? SYMBOL_COINS.coin1 : SYMBOL_COINS.coin2,
      };
      return coin;
    });
    return coinsInfo;
  }, [symbol]);

  // Calculate Liquidation Price
  const liqParams = useMemo(() => {
    return {
      entryPrice: price,
      qty: quantity,
      leverage: lever,
      maintenanceRate: holdMarginRate,
    };
  }, [holdMarginRate, lever, price, quantity]);

  const isoOrderLiqPrice = useMemo(() => {
    const longLiqPrice = calcIsolatedLiquidationPrice({ ...liqParams, side: SIDE_TYPE.long });
    const shortLiqPrice = calcIsolatedLiquidationPrice({ ...liqParams, side: SIDE_TYPE.short });
    return {
      longLiqPrice,
      shortLiqPrice,
    };
  }, [liqParams]);

  const crossEquity = useMemo(() => {
    if (marginType !== MARGIN_TYPE.cross) return null;
    return getCrossMarginEquityExclPosition({
      frozenMargin,
      availableAmount: accountAvbAmount,
    });
  }, [accountAvbAmount, frozenMargin, getCrossMarginEquityExclPosition, marginType]);

  const crossOrderLiqPrice = useMemo(() => {
    if (!crossEquity) return null;
    const longLiqPrice = calcCrossLiquidationPrice({
      ...liqParams,
      side: SIDE_TYPE.long,
      totalEquity: crossEquity.longLongEquity,
    });
    const shortLiqPrice = calcCrossLiquidationPrice({
      ...liqParams,
      side: SIDE_TYPE.short,
      totalEquity: crossEquity.shortLongEquity,
    });
    return {
      longLiqPrice,
      shortLiqPrice,
    };
  }, [crossEquity, liqParams]);

  const orderLiqPrice = useMemo(() => {
    if (marginType === MARGIN_TYPE.cross) {
      return crossOrderLiqPrice ?? { longLiqPrice: '0', shortLiqPrice: '0' };
    }
    return isoOrderLiqPrice;
  }, [crossOrderLiqPrice, isoOrderLiqPrice, marginType]);

  // Trade Fee Rate
  const tradeFeeRate = useMemo(() => {
    if (userSymbolSettings && isLogin) {
      return {
        takerFeeRate: userSymbolSettings.takerFeeRate,
        makerFeeRate: userSymbolSettings.makerFeeRate,
      };
    } else {
      return {
        takerFeeRate: perpSymbolInfo?.takerFeeRate,
        makerFeeRate: perpSymbolInfo?.makerFeeRate,
      };
    }
  }, [userSymbolSettings, perpSymbolInfo, isLogin]);

  const handleOpenOrder = useCallback(
    async ({ isLong, quantity = getQuantity() }: { isLong: boolean; quantity?: string }) => {
      const limitPrice = isMarket ? undefined : price;
      // const quantity = getQuantity();
      const checkParams = {
        symbol,
        isMarket,
        isLong,
        lever,
        marginType,
        isTPSL,
        price: limitPrice,
        quantity,
        slippage: undefined,
        timeInForce,
        tpslTriggerType,
        tpTriggerPrice: tpTriggerPrice || undefined,
        slTriggerPrice: slTriggerPrice || undefined,
      };
      // Check order parameters
      await orderOpenCheck(checkParams);

      const expireTime = await signExpire();

      // Create sign message
      const signMsg = JSON.stringify({
        quantity,
        address: accountAddress as string,
        expireTime,
        symbol,
        isMarket,
        isLong,
      });

      // Wallet signature
      const signHash = await signMessage.mutateAsync({ message: signMsg });

      // Place order
      await orderOpen({
        ...checkParams,
        signMsg,
        signHash: signHash as string,
        clientFrom: 1,
      });
    },
    [
      symbol,
      isMarket,
      slTriggerPrice,
      lever,
      marginType,
      isTPSL,
      price,
      timeInForce,
      tpslTriggerType,
      tpTriggerPrice,
      accountAddress,
      signMessage,
      getQuantity,
    ],
  );

  return {
    orderType,
    marginType,
    lever,
    price,
    quantity,
    slippage,
    isTPSL,
    timeInForce,
    tpslTriggerType,
    tpTriggerPrice,
    slTriggerPrice,
    accountAvbAmount,
    isStopOrder,
    isMarket,
    size,
    symbolCoins,
    amountDecimal,
    priceDecimal,
    quantityDecimal,
    accountCoinName,
    isLogin,
    isTPSLChecked,
    sizeType,
    perpSymbolInfo,
    marginAmount,
    tradeFeeRate,
    symbol,
    orderLiqPrice,
    setSizeType,
    setIsTPSLChecked,
    setSize,
    setSlTriggerPrice,
    setTpTriggerPrice,
    setTpslTriggerType,
    setSlippage,
    setPrice,
    setOrderType,
    setTimeInForce,
    handleOpenOrder,
  };
};
