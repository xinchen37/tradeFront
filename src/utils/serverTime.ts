import { Decimal } from 'decimal.js';

import { bizPlatformTime } from '@/api/biz';

export const serverTime = async () => {
  const localInitTime = Date.now();
  try {
    const { data: serverInitTime } = await bizPlatformTime();
    return {
      serverInitTime,
      localInitTime,
    };
  } catch {
    return Promise.resolve({ serverInitTime: Date.now(), localInitTime });
  }
};

// 创建订单签名过期时间

const expireDate = 60 * 1000; // 60 秒
export const signExpire = async (time = expireDate) => {
  const { serverInitTime, localInitTime } = await serverTime();

  const localCurrentTime = Date.now();
  const withdrawExpiresTime = Number(serverInitTime) + (localCurrentTime - localInitTime) + time;
  const expireTime = new Decimal(withdrawExpiresTime).toFixed(0);
  return expireTime;
};
