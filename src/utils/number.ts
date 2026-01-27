import Decimal from 'decimal.js';

export { Decimal } from 'decimal.js';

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
 * 将数值转换为百分比字符串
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
 * 数字格式化配置选项
 */
interface NumberFormatOptions {
  /**
   * 小数位数
   * @default 2
   */
  decimals?: number;

  /**
   * 货币代码 (ISO 4217)，例如 'CNY', 'USD', 'EUR'
   * 如果提供此参数，将使用货币格式输出（包含符号）
   */
  currency?: 'CNY' | 'USD' | 'EUR';

  /**
   * 是否固定保留小数位数（即是否保留末尾的0）
   * - true: 固定位数，例如 decimals=2 时，1.5 -> 1.50
   * - false: 去除末尾无效的0，例如 decimals=2 时，1.5 -> 1.5
   * @default true
   */
  fixedDecimals?: boolean;

  /**
   * 语言环境
   * @default 'en-US' (通常产生逗号分隔符)
   */
  locale?: string;

  style?: 'decimal' | 'currency' | 'percent';

  /**
   * 舍入模式
   * - 'round': 四舍五入 (默认)
   * - 'floor': 向下截取 (例如 1.239 -> 1.23)
   * @default 'round'
   */
  roundingMode?: 'round' | 'floor';
}

/**
 * 缓存 Intl.NumberFormat 实例以提升性能
 * Key 格式: locale|options_json_string
 */
const formatterCache = new Map<string, Intl.NumberFormat>();

/**
 * 截取指定小数位数（不四舍五入）
 */
const truncateToDecimals = (
  num: number,
  decimals: number,
  roundingMode: 'round' | 'floor',
): number => {
  if (decimals < 0) return num;
  if (!num) return 0;
  const round = roundingMode === 'floor' ? Decimal.ROUND_DOWN : Decimal.ROUND_HALF_UP;
  const n = Decimal.mul(num, 1).toFixed(decimals, round);
  return Number(n);
};

/**
 * 格式化数字工具方法 (基于 Intl.NumberFormat，带缓存优化)
 *
 * @param value - 需要格式化的数值
 * @param options - 配置选项
 * @returns 格式化后的字符串
 */
export const formatNumber = (value: number | string, options: NumberFormatOptions = {}): string => {
  let num = typeof value === 'string' ? Number(value) : value;

  // 处理非数字情况
  if (isNaN(num)) {
    return '';
  }

  const {
    decimals = 2,
    currency = 'USD',
    fixedDecimals = true,
    style = 'decimal',
    locale = 'en-US',
    roundingMode = 'floor',
  } = options;

  // 如果模式是 floor，先对数字进行截取处理
  if (roundingMode === 'floor') {
    num = truncateToDecimals(num, decimals, roundingMode);
  }

  // 是否保留末尾的0
  if (fixedDecimals) {
    num = Number(Decimal.mul(num, 1).toFixed(decimals));
  } else {
    num = Number(Decimal.mul(num, 1).valueOf());
  }

  // 配置 Intl 选项
  const intlOptions: Intl.NumberFormatOptions = {
    minimumFractionDigits: 0, // 最少显示的小数位数
    maximumFractionDigits: 15, // 最多显示的小数位数
    style: style,
    currency: currency,
  };

  try {
    // 生成缓存 Key (确保唯一性)
    // 注意：JSON.stringify 在对象键顺序不同时会生成不同字符串，
    // 但此处 intlOptions 是按固定顺序构建的，通常可以满足需求。
    // 为了更稳健，可以手动拼接 key。
    const cacheKey = `${locale}|${intlOptions.style}|${intlOptions.currency}|${intlOptions.minimumFractionDigits}|${intlOptions.maximumFractionDigits}`;

    let formatter = formatterCache.get(cacheKey);

    if (!formatter) {
      formatter = new Intl.NumberFormat(locale, intlOptions);
      formatterCache.set(cacheKey, formatter);
    }

    return formatter.format(num);
  } catch (error) {
    console.error('Format number error:', error);
    return String(num);
  }
};
