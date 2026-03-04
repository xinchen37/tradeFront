import Decimal from 'decimal.js';

import type { InputNumberFormat } from '@/types/common';

Decimal.set({ precision: 30, rounding: Decimal.ROUND_DOWN });

/**
 * toFixed
 * @param value
 * @param opts
 * @returns
 */
export const toFixed = (
  value: string | number,
  opts?: { decimals?: number; fixedDecimals?: boolean; rounding?: 'down' | 'up' },
) => {
  const { decimals = 2, fixedDecimals = true, rounding = 'down' } = opts ?? {};
  if (new Decimal(value).isNaN() || new Decimal(value).isZero()) return '0';
  const roundingMode = rounding === 'down' ? Decimal.ROUND_DOWN : Decimal.ROUND_UP;
  const amt = new Decimal(value).toFixed(decimals, roundingMode);
  return fixedDecimals ? amt : amt.replace(/\.?0+$/, '');
};

/**
 * 验证输入值是否为有效的十进制数
 * @param val - 需要验证的未知类型值
 * @returns 如果值是有效的十进制数则返回 true，否则返回 false
 */
const isValidDecimal = (val: unknown) => {
  try {
    // 检查值是否为 null 或 undefined
    if (val === null || val === undefined) return false;
    // 检查值是否为 string 或 number 类型
    if (typeof val !== 'string' && typeof val !== 'number' && !(val instanceof Decimal))
      return false; // 显式类型检查
    // 检查值是否为空字符串（去除空格后）
    if (String(val).trim() === '') return false;

    // 尝试将值转换为 Decimal 对象，如果失败则抛出异常
    new Decimal(val); // 此时 val 已确保为 string 或 number
    // 如果成功创建 Decimal 对象，则返回 true
    return true;
  } catch {
    // 捕获任何异常并返回 false
    return false;
  }
};

/**
 * 输入的必须为整数或者小数，小数在指定精度
 * @param value
 * @param precision
 * @returns
 */
export const inputFixedNumber = (value: string, precision: number) => {
  if (value) {
    return precision
      ? value
          .replace(/[^\d.]/g, '')
          .replace(/\.{2,}/g, '.')
          .replace('.', '$#$')
          .replace(/\./g, '')
          .replace('$#$', '.')
          .replace(new RegExp('^(\\d+)((\\.\\d{1,' + precision + '})(\\d)*)?$'), '$1$3')
      : value.replace(/[^\d.]/g, '').replace(/\./g, '');
  } else {
    return '';
  }
};

/**
 * input 输入 number 格式化
 * @param value
 * @param opts
 * @returns
 */
export const inputNumberFormat = (value: string | number, opts: InputNumberFormat) => {
  const { min, max, decimals = 2 } = opts;
  // 非法输入直接返回空字符串（适合输入框场景）
  if (value === '' || value === null || value === undefined) return '';
  const val = inputFixedNumber(`${value}`, decimals);
  if (max && Decimal(val).gt(max)) {
    return toFixed(max, { decimals, fixedDecimals: false });
  }
  if (min && Decimal(val).lt(min)) {
    return toFixed(min, { decimals, fixedDecimals: false });
  }
  return val;
};

/**
 * 将数值转换为百分比字符串
 * @param value - 要转换的数值
 * @param fractionDigits - 保留的小数位数，默认为2位
 * @returns 返回格式化后的百分比字符串
 */
export const formatPercent = (value: number, fractionDigits = 2): string => {
  return (value * 100).toFixed(fractionDigits) + '%';
};

/**
 * 将数值转换为百分比字符串（基于总数）
 * @param value - 要转换的数值
 * @param total - 总数，用于计算百分比
 * @param decimal - 保留的小数位数，默认为2位
 * @returns 返回格式化后的百分比字符串
 */
export const toPercent = (value: number, total: number, decimal = 2): string => {
  if (!total) return (0).toFixed(decimal);

  const percent = (value / total) * 100;
  return percent.toFixed(decimal);
};

/**
 * 获取数值的小数位数
 * @param value - 输入的数值，可以是数字或字符串类型
 * @returns 返回小数部分的位数，如果没有小数部分则返回0
 */
export const getDecimalPlaces = (value: number | string): number => {
  const str = String(value); // 将输入值转换为字符串，便于处理

  // 检查字符串中是否包含小数点，如果没有则直接返回0
  if (!str.includes('.')) return 0;

  // 如果有小数点，则分割字符串并返回小数部分的长度
  return str.split('.')[1].length;
};

/**
 * 高性能数字格式化工具（TypeScript）
 *
 * 增强点：
 * - 自动在 Number 快速路径 与 decimal.js 精度路径之间分流，以兼顾性能与准确性
 * - 支持货币：'CNY' | 'USD' | 'EUR'（简单前缀符号）
 * - 默认千分位分隔符为 ','，小数点分隔符为 '.'
 * - 舍入模式：
 *    - 'down' => 向 0 截断（truncate toward zero）
 *    - 'up'   => 四舍五入（round half up）
 * - 可选固定小数位（fixedDecimals），否则去掉末尾 0
 * - 可选在正数前显示 '+'（showPlus），默认不显示
 * - 新增：当 decimals === -1 时，自动检测当前数据的小数位数作为 decimals（检测结果限制为 0..18）
 *
 * 依赖：
 *   npm install decimal.js
 */

export type Currency = 'CNY' | 'USD' | 'EUR';

export interface FormatOptions {
  /**
   * 小数位数（展示/截断/四舍五入）
   * 默认：2
   * 特殊值 -1：自动根据输入数据检测小数位数
   */
  decimals?: number;

  /**
   * 货币代码。如果提供则在结果前添加对应符号（简单前缀）
   * 支持 'CNY' | 'USD' | 'EUR'
   */
  currency?: Currency | null;

  /**
   * 是否固定保留小数位数（显示末尾 0）
   * true: 1.5 -> "1.50"（假设 decimals=2）
   * false: 1.5 -> "1.5"
   * 默认：true
   */
  fixedDecimals?: boolean;

  /**
   * 千分位分隔符，默认 ','
   */
  thousandsSeparator?: string;

  /**
   * 小数点分隔符，默认 '.'
   */
  decimalSeparator?: string;

  /**
   * 舍入方式：
   * - 'down' => 向 0 截断（truncate）
   * - 'up'   => 四舍五入（round half up）
   * 默认：'down'
   */
  rounding?: 'down' | 'up';

  /**
   * 是否在正数前显示 '+' 符号（仅在 > 0 的数时显示）
   * 默认：false
   */
  showPlus?: boolean;
}

/**
 * 货币符号映射（简单前缀）
 */
const CURRENCY_SYMBOL: Record<Currency, string> = {
  USD: '$',
  CNY: '¥',
  EUR: '€',
};

const DEFAULTS: Required<
  Pick<
    FormatOptions,
    | 'decimals'
    | 'fixedDecimals'
    | 'thousandsSeparator'
    | 'decimalSeparator'
    | 'rounding'
    | 'showPlus'
  >
> = {
  decimals: -1,
  fixedDecimals: true,
  thousandsSeparator: ',',
  decimalSeparator: '.',
  rounding: 'down',
  showPlus: false,
};

/**
 * 缓存 10^n 的值，避免频繁调用 Math.pow
 */
const POW10_CACHE: number[] = [1];
for (let i = 1; i <= 18; i++) POW10_CACHE[i] = POW10_CACHE[i - 1] * 10;

/**
 * 将整数部分字符串插入千分位分隔符
 * 例: "1234567" -> "1,234,567"
 */
function insertThousandsSeparator(intStr: string, sep: string): string {
  if (intStr.length <= 3) return intStr;
  let res = '';
  let count = 0;
  for (let i = intStr.length - 1; i >= 0; i--) {
    res = intStr[i] + res;
    count++;
    if (count === 3 && i !== 0) {
      res = sep + res;
      count = 0;
    }
  }
  return res;
}

/**
 * 判断字符串是否为简单的十进制数表示（不含指数 e/E）
 * 允许前导 +/-
 */
function isSimpleNumericString(s: string): boolean {
  return /^[+-]?\d+(\.\d+)?$/.test(s.trim());
}

// 直接转成字符串再获取小数位数
function detectDecimalPlaces(value: Decimal.Value): number {
  const MAX_DETECT = 18;

  let s: string;

  if (typeof value === 'string') {
    s = value.trim();
  } else if (typeof value === 'number') {
    if (!isFinite(value)) return 0;
    s = String(value);
    // 若为指数形式则展开到固定小数位，避免 "1e-7" 这类表示被错误计数
    if (s.includes('e') || s.includes('E')) {
      s = value.toFixed(MAX_DETECT);
    }
  } else {
    // Decimal 或其它可由 Decimal 构造的值
    try {
      const dec = new Decimal(value);
      if (!dec.isFinite()) return 0;
      s = dec.toString();
      if (s.includes('e') || s.includes('E')) {
        s = dec.toFixed(MAX_DETECT);
      }
    } catch {
      return 0;
    }
  }

  // 移除符号和可能的前后空白
  s = s.replace(/^[+-]/, '').trim();

  const idx = s.indexOf('.');
  if (idx < 0) return 0;

  const fracLen = s.length - idx - 1;
  return Math.min(MAX_DETECT, Math.max(0, fracLen));
}

/**
 * 判断是否适合使用 Number 快速路径：
 * - 输入是 number 或简单数值字符串（无指数表示）
 * - decimals 不超过阈值（避免 pow 导致浮点精度问题）
 * - 绝对值 * 10^decimals 小于安全阈值（防止超出 Number.MAX_SAFE_INTEGER）
 *
 * 该阈值可以根据需要调整。这里取安全因子 0.25 * MAX_SAFE_INTEGER。
 */
function canUseNumberPath(val: number | string, decimals: number): boolean {
  let n: number;
  if (typeof val === 'number') {
    if (!isFinite(val)) return false;
    n = val;
  } else {
    if (!isSimpleNumericString(val)) return false;
    // 解析为 number（如果字符串过长或含指数则已拒绝）
    n = Number(val);
    if (!isFinite(n)) return false;
  }

  // 限制 decimals（快速路径可支持的最大小数位数）
  const MAX_FAST_DECIMALS = 12; // 可以适当调整（12 在大多数场景下兼顾精度与性能）
  if (decimals > MAX_FAST_DECIMALS) return false;

  // pow
  const pow = POW10_CACHE[decimals] ?? Math.pow(10, decimals);

  // 使用一个保守阈值，避免放大后超出安全整数范围
  const SAFE_LIMIT = Number.MAX_SAFE_INTEGER * 0.25;
  return Math.abs(n) * pow <= SAFE_LIMIT;
}

/**
 * Number 快速路径���式化（针对常见、范围安全的数值）
 * - 使用整数缩放 + Math.trunc / Math.round 提高速度
 * - 不依赖 decimal.js
 *
 * 返回的字符串包含符号（可能是 '-', '+', 或无符号）但不包含货币符号（货币符号由上层统一处理）
 */
function formatNumberFast(
  rawValue: number | string,
  decimals: number,
  fixedDecimals: boolean,
  thousandsSeparator: string,
  decimalSeparator: string,
  rounding: 'down' | 'up',
  showPlus: boolean,
): string {
  // 转为 number
  const n = typeof rawValue === 'number' ? rawValue : Number(rawValue);
  if (!isFinite(n)) return '';

  const negative = n < 0;
  const abs = Math.abs(n);

  const pow = POW10_CACHE[decimals] ?? Math.pow(10, decimals);
  // 处理舍入 / 截断
  let scaled: number;
  if (rounding === 'down') {
    // 向 0 截断：对正负数均用 Math.trunc(abs * pow)（再保留符号）
    // 注意：直接用 Math.trunc(n * pow) 也可以，但为了避免 -0 的问题，使用 abs 再加符号
    scaled = Math.trunc(abs * pow + 1e-12); // 加一个很小的 eps ��免浮点临界误差
  } else {
    // 四舍五入
    scaled = Math.round(abs * pow);
  }

  // scaled 是非负整数表示 abs(n) * pow 的整数部分（根据 rounding）
  const intPartNum = Math.trunc(scaled / pow);
  const fracNum = scaled % pow; // 0 .. pow-1

  // 整数部分字符串并插入千分位
  let intStr = String(intPartNum);
  intStr = insertThousandsSeparator(intStr, thousandsSeparator);

  // 小数部分处理
  let fracStr = '';
  if (decimals > 0) {
    // pad 左侧 0 到 decimals 长度
    fracStr = String(fracNum).padStart(decimals, '0');
    if (!fixedDecimals) {
      // 去掉末尾 0
      fracStr = fracStr.replace(/0+$/, '');
    }
  }

  // 组装
  const hasPlus = showPlus && !negative && abs !== 0;
  const sign = negative ? '-' : hasPlus ? '+' : '';
  const numberStr = fracStr.length > 0 ? `${intStr}${decimalSeparator}${fracStr}` : intStr;

  return sign + numberStr;
}

/**
 * decimal.js 路径格式化（用于高精度或超出 Number 安全范围的情况）
 *
 * 返回包含符号和货币符号的完整字符串（例如 "-¥1,234.56" 或 "+¥1,234.56" 或 "¥1,234.56"）
 */
function formatNumberDecimal(
  rawValue: Decimal.Value,
  decimals: number,
  fixedDecimals: boolean,
  thousandsSeparator: string,
  decimalSeparator: string,
  rounding: 'down' | 'up',
  showPlus: boolean,
  currency?: Currency | null,
): string {
  let decValue: Decimal;
  try {
    decValue = new Decimal(rawValue);
  } catch {
    return '';
  }
  if (!decValue.isFinite()) return '';

  const roundingMode = rounding === 'down' ? Decimal.ROUND_DOWN : Decimal.ROUND_HALF_UP;

  // 使用 toFixed 产生固定小数位字符串（decimal.js 保证正确性）
  let fixedStr = decValue.toFixed(decimals, roundingMode); // 可能带符号前缀

  // 拆分符号、整数、小数
  let sign = '';
  if (fixedStr[0] === '-') {
    sign = '-';
    fixedStr = fixedStr.slice(1);
  } else if (fixedStr[0] === '+') {
    // 虽然通常 toFixed 不会产生 '+', 但保留处理
    sign = '+';
    fixedStr = fixedStr.slice(1);
  }

  const [intPartRaw, fracPartRaw = ''] = fixedStr.split('.');

  const intPart = insertThousandsSeparator(intPartRaw, thousandsSeparator);

  let frac = fracPartRaw;
  if (!fixedDecimals) {
    frac = frac.replace(/0+$/, '');
  }

  const numberStr = frac.length > 0 ? `${intPart}${decimalSeparator}${frac}` : intPart;
  const symbol = currency ? (CURRENCY_SYMBOL[currency] ?? '') : '';

  // 若没有负号且需要显示 '+'，且不为零，则添加 '+'
  if (sign === '' && showPlus && !decValue.isZero()) {
    sign = '+';
  }

  return sign + symbol + numberStr;
}

/**
 * 对外主函数：自动分流 Number 快速路径 或 decimal.js 精度路径
 *
 * 参数 value 支持 number|string|Decimal
 */
export function formatNumber(value: Decimal.Value, opts: FormatOptions = {}): string {
  if (!isValidDecimal(value)) return '';

  const {
    decimals: optDecimals,
    fixedDecimals,
    thousandsSeparator,
    decimalSeparator,
    rounding,
    showPlus,
  } = {
    ...DEFAULTS,
    ...opts,
  };

  const currency = opts.currency ?? null;

  // 处理 decimals === -1 的自动检测
  let dPlaces: number;
  if (typeof optDecimals === 'number' && optDecimals === -1) {
    dPlaces = detectDecimalPlaces(value);
  } else {
    dPlaces = Math.max(
      0,
      Math.floor(
        Number.isFinite(optDecimals as number) ? (optDecimals as number) : DEFAULTS.decimals,
      ),
    );
  }

  // 决定是否走快速路径
  let useFastPath = false;
  if (typeof value === 'number') {
    useFastPath = canUseNumberPath(value, dPlaces);
  } else if (typeof value === 'string') {
    useFastPath = canUseNumberPath(value, dPlaces);
  } else {
    // value 为 Decimal 实例或其它对象，优先��� decimal.js 路径
    useFastPath = false;
  }

  if (useFastPath) {
    try {
      // Number 快速路径返回包含符号（可能为 '+', '-', 或无符号）的字符串，但不包含货币符号
      const s = formatNumberFast(
        value as number | string,
        dPlaces,
        fixedDecimals,
        thousandsSeparator,
        decimalSeparator,
        rounding,
        showPlus,
      );
      // 添加货币符号（前缀）
      const symbol = currency ? (CURRENCY_SYMBOL[currency] ?? '') : '';
      // 保持符号在开始处：若原字符串以 '-' 或 '+' 开头，symbol 应在符号之后
      if (s[0] === '-' || s[0] === '+') {
        return s[0] + symbol + s.slice(1);
      } else {
        return symbol + s;
      }
    } catch {
      // 若快速路径出错，fallback 到 decimal 路径
      return formatNumberDecimal(
        value,
        dPlaces,
        fixedDecimals,
        thousandsSeparator,
        decimalSeparator,
        rounding,
        showPlus,
        currency,
      );
    }
  } else {
    // 使用 decimal.js 路径（更安全、支持大数与高精度）
    return formatNumberDecimal(
      value,
      dPlaces,
      fixedDecimals,
      thousandsSeparator,
      decimalSeparator,
      rounding,
      showPlus,
      currency,
    );
  }
}

/**
 * 资金费率 * 8 小时
 */
export function calcTariffRate(rate: string | number, h = 8, decimal = 6): number {
  let result = 0;
  if (rate) {
    const num = new Decimal(rate).div(h).toFixed(decimal);
    result = new Decimal(new Decimal(num).valueOf()).toNumber();
  }
  return result;
}

export { Decimal };
