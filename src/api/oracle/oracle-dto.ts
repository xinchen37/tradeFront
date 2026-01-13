export interface OraclePubPriceRequest {
  symbol: string;
}

export interface OraclePubPriceResponse {
  symbol: string; //		交易对符号
  price: string; //		指数价格，字符串格式，保留精度
  timestamp: string; //	时间戳，毫秒级 Unix 时间戳
}

export interface OracleMarkPriceResponse {
  symbol: string; //		交易对符号
  price: string; //		标记价格，字符串格式，保留精度
  timestamp: string; //		时间戳，毫秒级 Unix 时间戳
  indexPrice: string; //		指数价格，字符串格式，保留精度
  movingAverage: string; //		移动平均值，字符串格式，保留精度
}
