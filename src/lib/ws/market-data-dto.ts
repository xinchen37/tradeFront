export type KlineData = {
  id: string; //主键 ID
  symbolId: number; //合约交易对 ID
  symbol: string; //合约交易对（如 BTC-USDT）
  period: string; //K线周期（1MIN, 5MIN, 15MIN, 30MIN, 1HOUR, 4HOUR, 1DAY, 1WEEK）
  time: number; //柱子时间（毫秒时间戳）
  open: number; //开盘价
  close: number; //收盘价
  high: number; //最高价
  low: number; //最低价
  count: number; //成交笔数
  quantity: number; //成交量
  amount: number; //成交额
};

export type TradeDealData = {
  matchId: number; //撮合成交 ID
  symbolId: number; //合约交易对 ID
  symbol: string; //合约交易对（如 BTC-USDT）
  price: number; //成交价
  quantity: number; //成交量
  amount: number; //成交额
  isLong: boolean; //是否多头（taker 下单类型）
  time: string; //成交时间（ISO 8601 格式）
  timestamp: number; //成交时间戳（毫秒）
};

export type DepthData = {
  bids: { price: number; quantity: number }[];
  asks: { price: number; quantity: number }[];
};

export type Ticker24hData = {
  symbolId: number; //交易对 ID
  symbol: string; //交易对符号（如 BTC-USDT）
  indexPrice: number; //指数价格（预言机价格）
  changePrice: number; //24H 涨跌金额
  changeRate: number; //24H 涨跌幅（百分比）
  tariffRate: number; //资金费率
  open: number; //24H 开盘价
  close: number; //24H 收盘价（最新成交价）
  low: number; //24H 最低价
  high: number; //24H 最高价
  count: number; //24H 成交笔数
  quantity: number; //24H 成交量
  amount: number; //24H 成交额
  openInterest: number; //持仓量
  timestamp: number; //更新时间戳（毫秒）
};

export type AllTickersData = {
  symbol: string; //交易对符号（如 BTC-USDT）
  markPrice: number; //标记价格
  lastPrice: number; //最新成交价
  open24h: number; //24 小时开盘价
  high24h: number; //24 小时最高价
  low24h: number; //24 小时最低价
  change24h: number; //24 小时涨跌幅（百分比）
  volume24h: number; //24 小时成交量
  amount24h: number; //24 小时成交额
  openInterest: number; //持仓量
  timestamp: number; //时间戳（毫秒）
};

export type MarkPriceData = {
  symbol: string; //交易对（如 BTC-USDT）
  markPrice: number; //标记价格
  timestamp: number; //时间戳（毫秒）
};
