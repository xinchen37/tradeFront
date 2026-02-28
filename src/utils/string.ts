/**
 * 字符串截取 省略号拼接
 * @param {string} str
 * @param {number} start
 * @param {number} end
 * @returns
 */
export const limitWords = (str: string, start = 10, end = -5) => {
  if (!str) return;
  const preText = str.slice(0, start);
  const nextText = str.slice(end);
  return `${preText}...${nextText}`;
};

const ToggleMap = {
  // TV to server
  '1': '1MIN',
  '5': '5MIN',
  '15': '15MIN',
  '30': '30MIN',
  '60': '1HOUR',
  '360': '4HOUR',
  '1D': '1DAY',
  '1W': '1WEEK',
  // server to TV
  '1MIN': '1',
  '5MIN': '5',
  '15MIN': '15',
  '30MIN': '30',
  '1HOUR': '60',
  '4HOUR': '360',
  '1DAY': 'D',
  '1WEEK': 'W',
};

export const toggleResolution = (key: string) => {
  return ToggleMap[key as keyof typeof ToggleMap];
};

/**
 * 安全地分割字符串并返回指定索引的元素或整个数组。
 *
 * @param value - 要分割的字符串，如果为 null 或 undefined，则根据 index 参数返回空字符串或空数组。
 * @param options - 分割选项对象。
 * @param options.separator - 分割符，默认为 '-'。
 * @param options.index - 指定要返回的元素索引，如果未提供则返回整个分割后的数组。
 * @returns 如果提供了 index 参数，则返回对应索引的元素（如果不存在则返回空字符串）；否则返回分割后的字符串数组。
 */
type SafeSplitOptions = {
  separator?: string;
  index?: number;
};

export const safeSplit = (
  value?: string | null,
  { separator = '-', index }: SafeSplitOptions = {},
): string | string[] => {
  if (!value) return index !== undefined ? '' : [];

  const data = value
    .split(separator)
    .map((v) => v.trim())
    .filter(Boolean);

  if (index === undefined) {
    return data;
  }

  return data[index] ?? '';
};
