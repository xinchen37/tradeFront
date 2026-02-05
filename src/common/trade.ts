import { Decimal } from '@/utils/number';

export const SYMBOL_COINS = {
  coin1: 'quantity',
  coin2: 'amount',
};

// 止盈止损触价格触发类型
export const TpSlTriggerMenus = [
  { name: 'Market', value: 2 },
  { name: 'Last', value: 1 },
];

export const TpSlTriggerGainMenus = [
  { name: '$', value: 1 },
  { name: '%', value: 2 },
];

// 有效期类型
export const timeInForceMenus = [
  { name: 'GTC', value: 'GTC' },
  { name: 'IOC', value: 'IOC' },
  { name: 'FOK', value: 'FOK' },
];

/**
 * @description 获取下单所需保证金
 */

type MarginBySizeParams = {
  price: string;
  size: string;
  tradeFeeRate?: string;
  lever: number;
  sizeType: string; // amount or quantity
  amountDecimal: number;
};
export const getMarginBySize = ({
  price,
  size,
  tradeFeeRate = '0',
  lever,
  sizeType,
  amountDecimal,
}: MarginBySizeParams) => {
  if (!price || Decimal(price).lte(0)) return '';
  if (!size || Decimal(size).lte(0)) return '';
  let totalAmt = size;
  if (sizeType === SYMBOL_COINS.coin1) {
    totalAmt = Decimal.mul(size ?? '0', price).toFixed();
  }

  const tradeFee = Decimal.mul(totalAmt, tradeFeeRate).toFixed();

  const marginAmt = Decimal.div(totalAmt, lever).add(tradeFee).toFixed(amountDecimal);
  return new Decimal(marginAmt).valueOf();
};

/**
 * @description 获取下单 size
 */
type SizeByMarginParams = {
  marginAmount: string;
  price: string;
  lever: string | number;
  sizeType: string;
  quantityDecimals?: number;
  amountDecimals?: number;
  tradeFeeRate?: string;
};

export const getSizeByMargin = ({
  marginAmount,
  price,
  lever,
  sizeType,
  quantityDecimals = 4,
  amountDecimals = 2,
  tradeFeeRate = '0',
}: SizeByMarginParams): string => {
  if (!marginAmount || Decimal(marginAmount).lte(0) || !lever || Decimal(lever).lte(0)) {
    return '';
  }

  const divisor = Decimal.div(1, lever).add(tradeFeeRate);

  if (divisor.lte(0)) return '';

  // 🔑严格逆公式
  const totalAmt = Decimal(marginAmount).div(divisor);

  // 按币数下单
  if (sizeType === SYMBOL_COINS.coin1) {
    if (!price || Decimal(price).lte(0)) return '';
    return totalAmt.div(price).toFixed(quantityDecimals);
  }

  // 按金额下单
  return new Decimal(totalAmt.toFixed(amountDecimals)).valueOf();
};
