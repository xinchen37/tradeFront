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
import { usePositionsLiqPrice } from '@/hooks/usePositionsLiqPrice';
import { useTradeOrder } from '@/stores/useTradeOrder';
import { useUserData } from '@/stores/useUserData';
import type { TpslTriggerType } from '@/types/common';
import { Decimal } from '@/utils/number';
import { signExpire } from '@/utils/serverTime';

import { useAccount } from './useAccount';
import { useTradePerpSymbol } from './usePerpSymbol';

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

  const { getCrossMarginEquityExclPosition } = usePositionsLiqPrice();

  /**
   * marginType 仓位类型
   * lever 杠杠倍数
   * timeInForce 限价有效时间：GTC-永久有效、IOC-立即成交或取消、FOK-立即全部成交或取消
   */
  const { timeInForce, setTimeInForce } = useTradeOrder();
  /**
   * @description 订单类型
   */
  const [orderType, setOrderType] = useState<number>(orderTabs['Limit']);

  /**
   * @description 价格，限价需要
   */
  const [price, setPrice] = useState<string>('');

  /**
   * @description 止盈触发价格
   */
  const [tpTriggerPrice, setTpTriggerPrice] = useState<string>('');

  /**
   * @description 止损触发价格
   */
  const [slTriggerPrice, setSlTriggerPrice] = useState<string>('');

  /**
   * @description 下单数量/金额
   */
  const [size, setSize] = useState<string>('');

  /**
   * @description 数量类型/金额类型
   */
  const [sizeType, setSizeType] = useState(SYMBOL_COINS.coin1);

  /**
   * @description 下单数量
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
   * @description 计算初始保证金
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
   * 市价需要，可接受的最大滑点，可不设置
   * @description 滑点
   */
  const [slippage, setSlippage] = useState<string>('');

  /**
   * @description 触发价格类型:1-最新成交价、2-标记价
   */
  const [tpslTriggerType, setTpslTriggerType] = useState<TpslTriggerType>(2);

  /**
   * @description 是否止盈单
   */
  const [isTPSLChecked, setIsTPSLChecked] = useState<boolean>(false);
  const isTPSL = useMemo(() => {
    return isTPSLChecked && (!!tpTriggerPrice || !!slTriggerPrice);
  }, [tpTriggerPrice, slTriggerPrice, isTPSLChecked]);

  // @description 是否市价单
  const isMarket = useMemo(() => {
    const isMark = [1, 3].includes(orderType);
    return isMark;
  }, [orderType]);

  // @description Stop 单
  const isStopOrder = useMemo(() => {
    const isStop = [2, 3].includes(orderType);
    return isStop;
  }, [orderType]);

  // @description 交易对币种
  const symbolCoins = useMemo(() => {
    const coins = symbol.split('-');
    const coinsInfo = coins.map((coinName, index) => {
      const coin = {
        name: coinName,
        value: index === 0 ? SYMBOL_COINS.coin1 : SYMBOL_COINS.coin2,
      };
      return coin;
    });
    return coinsInfo;
  }, [symbol]);

  // @description 计算爆仓价
  const orderLiqPrice = useMemo(() => {
    const params = {
      entryPrice: price,
      qty: quantity,
      leverage: lever,
      maintenanceRate: holdMarginRate,
    };
    const { longLongEquity, shortLongEquity } = getCrossMarginEquityExclPosition({
      frozenMargin,
      availableAmount: accountAvbAmount,
    });
    if (marginType === MARGIN_TYPE.cross) {
      const longLiqPrice = calcCrossLiquidationPrice({
        ...params,
        side: SIDE_TYPE.long,
        totalEquity: longLongEquity,
      });
      const shortLiqPrice = calcCrossLiquidationPrice({
        ...params,
        side: SIDE_TYPE.short,
        totalEquity: shortLongEquity,
      });
      return {
        longLiqPrice,
        shortLiqPrice,
      };
    } else {
      const longLiqPrice = calcIsolatedLiquidationPrice({ ...params, side: SIDE_TYPE.long });
      const shortLiqPrice = calcIsolatedLiquidationPrice({ ...params, side: SIDE_TYPE.short });

      return {
        longLiqPrice,
        shortLiqPrice,
      };
    }
  }, [
    accountAvbAmount,
    frozenMargin,
    getCrossMarginEquityExclPosition,
    holdMarginRate,
    lever,
    marginType,
    price,
    quantity,
  ]);

  // @description 手续费率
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

  const handlerOpenOrder = useCallback(
    async ({ isLong }: { isLong: boolean }) => {
      const limitPrice = isMarket ? undefined : price;
      const quantity = getQuantity();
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
      // 下单检查
      await orderOpenCheck(checkParams);

      const expireTime = await signExpire();

      // 下单 sign msg
      const signMsg = JSON.stringify({
        quantity,
        address: accountAddress as string,
        expireTime,
        symbol,
        isMarket,
        isLong,
      });

      // 钱包 签名
      const signHash = await signMessage.mutateAsync({ message: signMsg });

      // 下单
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
    handlerOpenOrder,
  };
};
