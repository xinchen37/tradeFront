export interface MarkKlineRequest {
  symbol: string; //			合约交易对
  period: string; //			K线周期，可选值：1MIN, 5MIN, 15MIN, 30MIN, 1HOUR, 4HOUR, 1DAY, 1WEEK
  endTime?: string | number; //		结束时间，ISO 8601格式，默认当前时间
  limit: number; //			查询数量，范围：1-10000
}

export interface MarkKlineResponse {
  id: string; //	K线柱子ID
  symbolId: string; //		合约交易对ID
  period: string; //		K线周期
  time: number; //		柱子时间，毫秒级 Unix 时间戳
  open: string; //		开盘价，字符串格式，保留精度
  close: string; //	收盘价，字符串格式，保留精度
  high: string; //		最高价，字符串格式，保留精度
  low: string; //		最低价，字符串格式，保留精度
  count: string; //		成交笔数
  quantity: string; //		成交量，字符串格式，保留精度
  amount: string; //		成交额，字符串格式，保留精度
}

export interface MarkTradesRequest {
  symbol: string; //		合约交易对
  limit: string; //			查询数量，范围：1-30
  tick?: string; //  聚合颗粒度
}
export interface MarkTradesResponse {
  matchId: number; //			taker撮合记录ID
  symbolId: string; //		合约交易对ID
  symbol: string; //		交易对名称
  price: string; //			成交价格，字符串格式，保留精度
  quantity: string; //		成交量，字符串格式，保留精度
  amount: string; //		成交金额，字符串格式，保留精度
  isLong: boolean; //	Boolean	taker下单类型，true: 多头; false: 空头
  time: string; //		创建时间，ISO 8601格式
  timestamp: number; //			时间戳，毫秒级 Unix 时间戳
}

export interface MarkOrderBookRequest {
  symbol: string; //	合约交易对
  limit?: string; //		查询深度档数，范围：1-30
}
export interface MarkOrderBookResponse {
  bids: {
    price: number; //		委托价格，字符串格式，保留精度
    quantity: number; //		委托数量，字符串格式，保留精度
  }[]; //	List<OrderBookItem>	买盘深度列表，按价格从高到低排序
  asks: {
    price: number; //	委托价格，字符串格式，保留精度
    quantity: number; //
  }[]; //	List<OrderBookItem>	卖盘深度列表，按价格从低到高排序
}

export interface markTickerResponse {
  symbolId: string; //		交易对ID
  symbol: string; //		交易对
  indexPrice: string; //		指数价格
  markPrice: string; //	标记价格
  changePrice: string; //		24H 涨跌价格
  changeRate: string; //		24H 涨跌幅
  tariffRate: string; //		资金费率
  open: string; //	24H 开盘价
  close: string; //		24H 收盘价（最新成交价）
  low: string; //		24H 最低价
  high: string; //		24H 最高价
  count: string; //	24H 成交笔数
  quantity: string; //		24H 成交量
  amount: string; //		24H 成交额
  openInterest: string; //	持仓量
  timestamp: string; //	更新时间戳（毫秒）
}

export interface markPubTickerResponse {
  symbolId: string; //		交易对ID
  symbol: string; //		交易对
  lastPrice: string; //		最新价格
  markPrice: string; //		标记价格
  open24h: string; //		24小时开盘价格
  high24h: string; //		24小时最高价格
  low24h: string; //		24小时最低价格
  change24h: string; //	24 小时涨跌幅（百分比）
  volume24h: string; //		24 小时成交量
  amount24h: string; //	24 小时成交额
  openInterest: string; //		持仓量
  timestamp: string; //		更新时间戳（毫秒）
}
