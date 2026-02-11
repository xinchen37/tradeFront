export const mqttUserName = 'pub-quote';
export const mqttPassword = 'pub-quote';

export type TopicType =
  | 'kline'
  | 'tradeDeals'
  | 'orderDepth'
  | 'ticker24h'
  | 'allTickers'
  | 'markPrice';

const pubPath = 'pub/market-data';

export const topicPath = {
  // 24 交易对行情 /24hrTicker/1
  data24HTicker: `${pubPath}/24hrTicker`,

  // 订单深度 orderDepth/1
  orderDepth: `${pubPath}/depth`,

  // K线数据 kline/1/1MIN
  kline: `${pubPath}/kline`,

  // 最新成交 trade/deals/1
  tradeDeals: `${pubPath}/trade/deals`,

  // 全部交易对行情
  allTickers: `${pubPath}/allTickers`,

  // 当前标记价格
  markPrice: `${pubPath}/markPrice`,
};

export const topicBuilders: Record<
  TopicType,
  (params: { symbol: string; period?: string; tick?: string }) => string
> = {
  kline: ({ symbol, period }) => `${topicPath.kline}/${symbol}/${period}`,

  tradeDeals: ({ symbol }) => `${topicPath.tradeDeals}/${symbol}`,

  orderDepth: ({ symbol, tick }) => `${topicPath.orderDepth}/${symbol}${tick ? '/' + tick : ''}`,

  ticker24h: ({ symbol }) => `${topicPath.data24HTicker}/${symbol}`,

  allTickers: () => `${topicPath.allTickers}`,

  markPrice: ({ symbol }) => `${topicPath.markPrice}/${symbol}`,
};

// ws 订阅事件
export const socketEvent = {
  contractNotify: 'contract_notify', // 通知
  contractAccount: 'contract_account', // 账户
  // contractPopup: 'contract_popup', // 弹窗
  userMessage: 'user_message', // 用户消息
};
