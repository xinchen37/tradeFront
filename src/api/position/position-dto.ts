export interface PosPositionRequest {
  symbol?: string; //	否	合约交易对标识
  pageSize?: number; //	否	每页数量，默认 10
  // userId: string; //	是	用户ID
  pageNo?: number; //	否	页码，默认 1
}

export interface PosPositionResponse {
  posId: number; //	仓位ID
  symbol: string; //交易对唯一标识
  tradeCoinIcon: string; //标的币种图标
  // showSymbol: string; //合约交易对符号
  side: number; //	 方向：1 多 -1 空
  marginType: number; //	保证金类型：1逐仓；2全仓
  posQty: string; //	持仓数量
  frozenQty: string; //冻结中数量
  aviQty: string; //	可平仓数量
  entryPrice: string; //	开仓价格
  posValue: string; //	持仓金额
  margin: string; //	初始保证金金额
  marginExtra: string; //	追加保证金
  // fundingFee: string; //	资金费
  leverage: number; //	杠杆倍数
  liqPrice: string; //	强平价格
  createTime: string; //	创建时间
}

export interface PositionCallMarginAmtRequest {
  posId: string; //	仓位 ID
  adjustType: string; // 调整类型：ADD(追加) REDUCE(减持)
  margin: string; //保证金金额
  // call: boolean; //	操作类型：true=追加保证金；false=减持保证金
  // marginAmt: string; //	保证金金额
  // timestamp?: string; //	操作时间戳（毫秒字符串）
}

export interface PositionCallMarginAmtResponse {
  result: boolean;
}

export interface PositionFundingsRequest {
  fromTime?: string; //	开始日期
  toTime?: string; //	截止日期
  symbol?: string; //	币对符号，如 BTC/USDT
  pageNo?: string; //	页码，默认 1
  pageSize?: string; //	每页记录数，默认 10
}

export interface PositionFundingsResponse {
  total: number;
  pageSize: number;
  pageNo: number;
  records: fundingsRecords[];
}

export interface fundingsRecords {
  id: string; //资费记录 ID
  symbol: string; //	交易对
  fundingTime: string; //资费执行时间（格式 yyyy-MM-dd HH:mm:ss）
  fundingRate: string; //	费率
  fundingFee: string; //	资金费用

  // fundingTimeStamp: string; //	执行时间戳（毫秒）
  // isLong: boolean; //true=多头；false=空头
  // openingPrice: string; //开仓价格
  // quantity: string; //持仓数量
  // settledRate: string; //	费率，正为多头扣费、负为多头奖励
  // tariffAmount: string; //	实际结算的资金费金额
  // isDelivery: boolean; //	是否交割合约
  // deliveryTime: string; //交割时间
  // deliveryTimeStamp: string; //	交割时间戳
  // oraclePrice: string; //结算时预言机价格
  // settleCoinName: string; //结算币种名称
}

export interface PositionSelectProfitRecordRequest {
  symbol?: string; //	交易对符号（如 BTCUSDT）
  fromTime?: string; //	开始时间
  toTime?: string; //	结束时间
  pageNo?: string; //	页码，默认 1
  pageSize?: string; //	每页条数，默认 10
}

export interface PositionSelectProfitRecordResponse {
  total: number;
  pageSize: number;
  pageNo: number;
  records: ProfitRecords[];
}

export interface ProfitRecords {
  id: string; //	盈亏记录 ID
  symbol: string; //	交易对符号
  positionId: string; //	仓位 ID
  closeEventId: string; //	平仓事件 ID
  direction: number; //	1=多仓；-1=空仓
  quantity: string; //	平仓数量
  openPrice: string; //	开仓价格
  closePrice: string; //	平仓价格
  profitLoss: string; //	本次已实现盈亏
  fee: string; //	手续费（负数）
  realizedTime: string; //	盈亏生成时间（平仓时间）
}
