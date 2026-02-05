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

export type Side = 'long' | 'short';

export type TpSlType = 'tp' | 'sl';

// 保证金模式 1: 全仓 2: 逐仓
export const MARGIN_TYPE = {
  iso: 2,
  cross: 1,
};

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

export function gainPercentToTpPrice(
  entryPrice: number,
  leverage: number,
  side: 'long' | 'short',
  gainPercent: number,
): number {
  const delta = gainPercent / 100 / leverage;

  return side === 'long' ? entryPrice * (1 + delta) : entryPrice * (1 - delta);
}

/**
 * 根据盈损百分比计算止盈 / 止损价格
 *
 * 公式：
 * price = entryPrice × (1 ± percent / leverage)
 *
 * 方向规则：
 * - 做多（long）
 *   - 止盈（tp）：价格上涨
 *   - 止损（sl）：价格下跌
 *
 * - 做空（short）
 *   - 止盈（tp）：价格下跌
 *   - 止损（sl）：价格上涨
 *
 * 说明：
 * percent 为 Gain / Loss 百分比（如 10 表示 10%）
 * 该百分比 = 价格变动比例 × 杠杆
 * 仅用于风险展示，不等同于实际盈亏
 */

type PercentToTpSlPriceParams = {
  entryPrice: number;
  leverage: number;
  side: Side;
  type: TpSlType;
  percent: number;
  priceDecimal: number;
};
export function percentToTpSlPrice({
  entryPrice,
  leverage,
  side,
  type,
  percent,
  priceDecimal,
}: PercentToTpSlPriceParams): string {
  const delta = Decimal.div(percent, 100).div(leverage);
  const isUp = (side === 'long' && type === 'tp') || (side === 'short' && type === 'sl');
  const priceMultiplier = isUp ? Decimal.add(1, delta) : Decimal.sub(1, delta);
  const round = isUp ? Decimal.ROUND_UP : Decimal.ROUND_DOWN;
  const price = Decimal.mul(entryPrice, priceMultiplier).toFixed(priceDecimal, round);
  return price;
}

/**
 * 根据止盈 / 止损价格反算盈损百分比
 *
 * percent = |priceDiff| / entryPrice × leverage × 100
 */

type TpSlPriceToPercentParams = {
  entryPrice: number;
  leverage: number;
  side: Side;
  type: TpSlType;
  price: number;
};
export function tpSlPriceToPercent({
  entryPrice,
  leverage,
  side,
  type,
  price,
}: TpSlPriceToPercentParams): string {
  const isUp = (side === 'long' && type === 'tp') || (side === 'short' && type === 'sl');
  const priceDiff = isUp ? price - entryPrice : entryPrice - price;
  const round = isUp ? Decimal.ROUND_UP : Decimal.ROUND_DOWN;
  const percent = Decimal.div(priceDiff, entryPrice).mul(leverage).mul(100).toFixed(2, round); // (priceDiff / entryPrice) * leverage * 100;
  return percent;
}
