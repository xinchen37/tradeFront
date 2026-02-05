export interface MarkKlineRequest {
  symbol: number; //			合约交易对
  period: string; //			K线周期，可选值：1MIN, 5MIN, 15MIN, 30MIN, 1HOUR, 4HOUR, 1DAY, 1WEEK
  endTime?: string; //		结束时间，ISO 8601格式，默认当前时间
  limit: number; //			查询数量，范围：1-10000
}

export interface MarkKlineResponse {
  period: string; //		K线周期
  id: string; //	K线柱子ID
  symbolId: string; //		合约交易对ID
  open: string; //		开盘价，字符串格式，保留精度
  count: string; //		成交笔数
  quantity: string; //		成交量，字符串格式，保留精度
  amount: string; //		成交额，字符串格式，保留精度
  close: string; //	收盘价，字符串格式，保留精度
  low: string; //		最低价，字符串格式，保留精度
  high: string; //		最高价，字符串格式，保留精度
  time: number; //		柱子时间，毫秒级 Unix 时间戳
}

export interface MarkTradesRequest {
  symbol: string; //		合约交易对
  limit: string; //			查询数量，范围：1-30
}
export interface MarkTradesResponse {
  matchId: string; //			taker撮合记录ID
  symbolId: string; //		合约交易对ID
  symbol: string; //		交易对名称
  price: string; //			成交价格，字符串格式，保留精度
  quantity: string; //		成交量，字符串格式，保留精度
  amount: string; //		成交金额，字符串格式，保留精度
  isLong: boolean; //	Boolean	taker下单类型，true: 多头; false: 空头
  time: string; //		创建时间，ISO 8601格式
  timestamp: string; //			时间戳，毫秒级 Unix 时间戳
}

export interface MarkOrderBookRequest {
  symbol: string; //	合约交易对
  limit: string; //		查询深度档数，范围：1-30
}
export interface MarkOrderBookResponse {
  bids: {
    price: NumberLike; //	String	委托价格，字符串格式，保留精度
    quantity: NumberLike; //	String	委托数量，字符串格式，保留精度
  }[]; //	List<OrderBookItem>	买盘深度列表，按价格从高到低排序
  asks: {
    price: NumberLike; //String	委托价格，字符串格式，保留精度
    quantity: NumberLike; //String
  }[]; //	List<OrderBookItem>	卖盘深度列表，按价格从低到高排序
}
