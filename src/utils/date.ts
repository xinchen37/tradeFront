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
/**
 * @description 计算剩余距下一小时剩余时间，返回 mm:ss
 */
export const calcRemainingTime = () => {
  const now = new Date();
  const nextHour = new Date(now);
  nextHour.setHours(nextHour.getHours() + 1);
  nextHour.setMinutes(0, 0, 0);
  const remaining = nextHour.getTime() - now.getTime();
  const m = Math.floor(remaining / 60000);
  const s = Math.floor((remaining - m * 60000) / 1000);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};
