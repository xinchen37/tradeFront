import type { SideType } from '@/types/common';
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
  { name: 'USD1', value: 1 },
  { name: '%', value: 2 },
];

// 有效期类型
export const timeInForceMenus = [
  { name: 'GTC', value: 'GTC' },
  { name: 'IOC', value: 'IOC' },
  { name: 'FOK', value: 'FOK' },
];

export const SIDE_TYPE = {
  long: 1,
  short: 2,
};

export type TpSlType = 'tp' | 'sl';

// 保证金模式 1: 全仓 2: 逐仓
export const MARGIN_TYPE = {
  iso: 1,
  cross: 2,
};

// 维持保证金率
export const MMR = 0.005;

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
  entryPrice: string;
  leverage: number;
  side: SideType;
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
  const isUp =
    (side === SIDE_TYPE.long && type === 'tp') || (side === SIDE_TYPE.short && type === 'sl');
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
  entryPrice: string;
  leverage: number;
  side: SideType;
  type: TpSlType;
  price: string;
};
export function tpSlPriceToPercent({
  entryPrice,
  leverage,
  side,
  type,
  price,
}: TpSlPriceToPercentParams): string {
  const isUp =
    (side === SIDE_TYPE.long && type === 'tp') || (side === SIDE_TYPE.short && type === 'sl');
  const priceDiff = isUp ? Decimal.sub(price, entryPrice) : Decimal.sub(entryPrice, price);
  const round = isUp ? Decimal.ROUND_UP : Decimal.ROUND_DOWN;
  const percent = Decimal.div(priceDiff, entryPrice).mul(leverage).toFixed(2, round); // (priceDiff / entryPrice) * leverage * 100;
  return percent;
}

/**
 * calcPriceFromPnl
 * - 止损/止盈价格计算
 *
 * params:
 * - entryPrice: 开仓价格 (Decimal.Value)
 * - targetPnl: 目标盈亏 (Decimal.Value)
 * - side: "long" | "short"
 * - quantity: 基础资产数量（size），例如 0.1 BTC (Decimal.Value)
 *
 * 返回 exitPrice 字符串（使用 Decimal 精确计算）
 */
export function calcPriceFromPnl({
  entryPrice,
  targetPnl,
  side,
  quantity,
  priceDecimal = 2,
}: {
  entryPrice: Decimal.Value;
  targetPnl: Decimal.Value;
  side: SideType;
  quantity: Decimal.Value;
  priceDecimal?: number;
}): string {
  // 必须明确判断 null/undefined，而不是使用 falsy 判断
  if (entryPrice == null || targetPnl == null || quantity == null) return '';

  const entry = new Decimal(entryPrice);
  const size = new Decimal(quantity); // quantity 当作基础资产数量
  const pnl = new Decimal(targetPnl);
  const sign = side === SIDE_TYPE.long ? new Decimal(1) : new Decimal(-1);

  // 基本校验
  if (!entry.isFinite() || !size.isFinite() || size.isZero()) return '';

  // exitPrice = entry + targetPnl / (size * sign)
  const denom = size.mul(sign);
  if (denom.isZero()) return '';

  const round = side === SIDE_TYPE.long ? Decimal.ROUND_UP : Decimal.ROUND_DOWN;

  const exitPrice = entry.plus(pnl.div(denom)).toFixed(priceDecimal, round);
  return exitPrice;
}

/**
 * calcPnlFromPrice
 * - 盈亏 金额计算
 *
 * params:
 * - entryPrice: 开仓价格 (Decimal.Value)
 * - exitPrice: 平仓价格 (Decimal.Value)
 * - side: "long" | "short"
 * - quantity: 基础资产数量，例如 0.1 BTC (Decimal.Value)
 *
 * 返回 pnl 字符串
 */
export function calcPnlFromPrice({
  entryPrice,
  exitPrice,
  side,
  quantity,
}: {
  entryPrice: Decimal.Value;
  exitPrice: Decimal.Value;
  side: SideType;
  quantity: Decimal.Value;
}): string {
  if (entryPrice == null || exitPrice == null || quantity == null) return '';

  const entry = new Decimal(entryPrice);
  const exit = new Decimal(exitPrice);
  const size = new Decimal(quantity); // 基础资产数量
  const sign = side === SIDE_TYPE.long ? new Decimal(1) : new Decimal(-1);

  if (!entry.isFinite() || !exit.isFinite() || !size.isFinite()) return '';

  // pnl = (exitPrice - entryPrice) * size * sign
  const pnl = exit.minus(entry).mul(size).mul(sign).toFixed();
  return pnl;
}

/**
 * 计算逐仓模式（Isolated）的爆仓价
 *
 * @param params.entryPrice 开仓价 P0
 * @param params.qty        仓位数量（基础资产数量）
 * @param params.side       "long" 或 "short"
 * @param params.leverage   杠杆（>0）
 * @param params.maintenanceRate 维持保证金率（小数，例如 0.005）
 * @param params.fee       绝对费用（计价货币），默认 0，可与 feeRate 二选一使用
 * @param params.feeRate   按名义价值的费用比例（可选），将计算 fee = feeRate * entryPrice * qty
 *
 * @returns 爆仓价（number），若无法计算或输入非法则返回 null
 */

export function calcIsolatedLiquidationPrice(params: {
  entryPrice: string;
  qty: string;
  side: SideType;
  leverage: number;
  maintenanceRate: number;
  fee?: string;
  feeRate?: number;
}): string | null {
  try {
    const ONE = new Decimal(1);
    const P0 = new Decimal(params.entryPrice);
    const q = new Decimal(params.qty);
    const leverage = new Decimal(params.leverage);
    const mm = new Decimal(params.maintenanceRate);
    const feeAbs = new Decimal(params.fee ?? 0);
    const feeRate = params.feeRate != null ? new Decimal(params.feeRate) : null;

    // 基本输入校验
    if (P0.lte(0) || q.lte(0) || leverage.lte(0) || mm.isNegative()) return null;

    // 计算手续费（绝对值 + 按名义比例）
    const fee = feeRate ? feeAbs.plus(feeRate.times(P0).times(q)) : feeAbs;

    // 逐仓的初始保证金（margin = entryPrice * qty / leverage）
    const margin = P0.times(q).div(leverage);

    if (params.side === SIDE_TYPE.long) {
      // 分母 q * (1 - mm)
      const denom = q.times(ONE.minus(mm));
      if (denom.lte(0)) return null;
      // P_liq = (q*P0 - margin - fee) / ( q*(1 - maintenanceRate) )
      const numerator = q.times(P0).minus(margin).minus(fee);
      const P_liq = numerator.div(denom);
      return P_liq.toFixed();
    } else {
      // short
      // denom = q * (1 + mm)
      const denom = q.times(ONE.plus(mm));
      if (denom.lte(0)) return null;
      // P_liq = (margin + q*P0 - fee) / ( q*(1 + maintenanceRate) )
      const numerator = margin.plus(q.times(P0)).minus(fee);
      const P_liq = numerator.div(denom);
      return P_liq.toFixed();
    }
  } catch {
    // 任何运算异常返回 null
    return null;
  }
}

/**
 * 计算全仓模式（Cross）的爆仓价
 *
 * @param params.entryPrice 开仓价 P0
 * @param params.qty        仓位数量（基础资产数量）
 * @param params.side       "long" 或 "short"
 * @param params.totalEquity 全仓账户可用权益（计价货币），用于抵御亏损
 * @param params.maintenanceRate 维持保证金率（小数，例如 0.005）
 * @param params.fee       绝对费用（计价货币），默认 0，可与 feeRate 二选一使用
 * @param params.feeRate   按名义价值的费用比例（可选），将计算 fee = feeRate * entryPrice * qty
 *
 * @returns 爆仓价（number），若无法计算或输入非法则返回 null
 */
export function calcCrossLiquidationPrice(params: {
  entryPrice: string;
  qty: string;
  side: SideType;
  totalEquity: string;
  maintenanceRate: number;
  fee?: string;
  feeRate?: number;
}): string | null {
  try {
    const ONE = new Decimal(1);
    const P0 = new Decimal(params.entryPrice);
    const q = new Decimal(params.qty);
    const W = new Decimal(params.totalEquity ?? 0);
    const mm = new Decimal(params.maintenanceRate);
    const feeAbs = new Decimal(params.fee ?? 0);
    const feeRate = params.feeRate != null ? new Decimal(params.feeRate) : null;

    // 校验输入
    if (P0.lte(0) || q.lte(0) || mm.isNegative()) return null;

    // 计算手续费（绝对值 + 按名义比例）
    const fee = feeRate ? feeAbs.plus(feeRate.times(P0).times(q)) : feeAbs;

    if (params.side === SIDE_TYPE.long) {
      // 推导: W + q*(P_liq - P0) = mm * q * P_liq + fee
      // => q*P_liq*(1 - mm) = q*P0 - W + fee
      const denom = q.times(ONE.minus(mm));
      if (denom.lte(0)) return null;
      const numerator = q.times(P0).minus(W).plus(fee);
      const P_liq = numerator.div(denom);
      return P_liq.toFixed();
    } else {
      // short:
      // 推导: W + q*(P0 - P_liq) = mm * q * P_liq + fee
      // => q*P_liq*(1 + mm) = W + q*P0 - fee
      const denom = q.times(ONE.plus(mm));
      if (denom.lte(0)) return null;
      const numerator = W.plus(q.times(P0)).minus(fee);
      const P_liq = numerator.div(denom);
      return P_liq.toFixed();
    }
  } catch {
    return null;
  }
}

// 预算仓位盈亏
/**
 * 1. 市价平仓，预估PnL：按实际成交最优价计算，资金费用为根据平仓数量等分仓位资金费用
 *    做多：（预估成交均价- 开仓价）*平仓数量＋资金费用
 *    做空：（开仓价-预估成交均价）*平仓数量＋资金费用
 *  2. 限价平仓，预估PnL：按填写的价格计算
 *    做多：（限定价-开仓价）*平仓数量＋资金费用
 *    做空：（开仓价 -限定价）*平仓数量＋资金费用
 */

export type EstimatePositionPnlParams = {
  // 开仓价
  entryPrice: string;
  // 当前价格
  currentPrice: string;

  // 数量
  size: string;

  side: SideType;
};

export const estimateClosePositionPnl = (params: EstimatePositionPnlParams) => {
  const { entryPrice, currentPrice, size, side } = params;

  if (!size || !currentPrice) return '';
  const isLong = side === SIDE_TYPE.long;
  const price = isLong
    ? Decimal.sub(currentPrice, entryPrice).toFixed()
    : Decimal.sub(entryPrice, currentPrice).toFixed();

  const pnl = Decimal.mul(price, size).toFixed();
  return pnl;
};

// 仓位未实现盈亏和未实现收益率
export type IUnrealized = {
  markPrice: string;
  entryPrice: string; // 开仓价格
  quantity: string; // 开仓数量
  side: SideType; // 多| 空
  marginAmount?: string; // 保证金
};
export function getPositionUnrealized(params: IUnrealized) {
  // 盈利利润 =（markPrice - 开仓价）* 持仓数量 + 资金费用
  const profit = Decimal.sub(params.markPrice || 0, params.entryPrice || 0)
    .mul(params.quantity || 0)
    .toFixed();

  const pnlAmt = params.side === SIDE_TYPE.long ? profit : Decimal.sub(0, profit).toFixed();

  let pnlRate = '0';
  if (!!params.marginAmount && Decimal(params.marginAmount || '0').lte(0)) {
    pnlRate = Decimal.div(pnlAmt, params.marginAmount).toFixed(2);
  }

  return {
    pnlAmt,
    pnlRate,
    isProfit: !pnlRate.includes('-'),
  };
}
