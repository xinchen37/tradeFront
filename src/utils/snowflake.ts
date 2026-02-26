// 当前毫秒内的自增序号（防止同一 ms 内重复）
let seq = 0;

// 上一次生成 ID 时的时间戳（毫秒）
let lastTs = 0;

export const genSnowflake = () => {
  // 获取当前时间戳（毫秒）
  const ts = Date.now();

  // 如果还在同一毫秒内
  if (ts === lastTs) {
    // 自增序号 +1，并限制在 12 bit 范围内（0 ~ 4095）
    // & 0xfff 相当于取低 12 位
    seq = (seq + 1) & 0xfff;
  } else {
    // 进入新的毫秒
    // 序号重置
    seq = 0;
    lastTs = ts;
  }

  return (
    // 时间戳左移 22 位，占据高位（保证时间有序）
    (BigInt(ts) << 22n) |
    // machineId，占 10 位（这里写死为 1）
    // 用于区分不同节点 / 实例
    (1n << 12n) |
    // 同一毫秒内的自增序号，占 12 位
    BigInt(seq)
  );
};
