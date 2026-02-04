export const SYMBOL_COINS = {
  coin1: 'trade',
  coin2: 'settle',
};

// 止盈止损触价格触发类型
export const TpSlTriggerMenus = [
  { name: 'Market', value: 2 },
  { name: 'Last', value: 1 },
] as const;

export const TpSlTriggerGainMenus = [
  { name: '$', value: 2 },
  { name: '%', value: 1 },
] as const;

// 有效期类型
export const timeInForceMenus = [
  { name: 'GTC', value: 'GTC' },
  { name: 'IOC', value: 'IOC' },
  { name: 'FOK', value: 'FOK' },
];
