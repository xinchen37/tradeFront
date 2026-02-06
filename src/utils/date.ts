import dayjs from 'dayjs';

/**
 * 时间格式化
 * @param {date} date
 * @param {string} format
 */
export const formatDate = (date: Date | number, format = 'YYYY-MM-DD') => {
  if (!date) return '-';
  return dayjs(date).format(format);
};
