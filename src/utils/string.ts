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
