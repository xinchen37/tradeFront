export const mqttUserName = 'pub-quote';
export const mqttPassword = 'pub-quote';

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
