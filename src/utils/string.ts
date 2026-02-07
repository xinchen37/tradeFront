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
