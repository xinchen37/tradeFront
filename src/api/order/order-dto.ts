import type { MarginType } from '@/types/common';

export interface OrderOpenCheckRequest {
  /**
   * @description 交易对
   */
  symbol: string;
  /**
   * @description true-市价；false-限价
   */
  isMarket: boolean;
  /**
   * @description 保证金模式：1-全仓、2-逐仓
   */
  marginType: number;
  /**
   * @description true-多单；false-空单
   */
  isLong: boolean;
  /**
   * @description 是否止盈止损单
   */
  isTPSL: boolean;

  /**
   * @description 杠杆倍数
   */
  lever: number;
  /**
   * @description 触发价格类型:1-最新成交价、2-标记价
   */
  tpslTriggerType?: 1 | 2;
  /**
   * @description 下单价格，限价需要
   */
  price?: string;
  /**
   * @description 止盈触发价格
   */
  tpTriggerPrice?: string;
  /**
   * @description 止损触发价格
   */
  slTriggerPrice?: string;
  /**
   * @description 下单数量
   */
  quantity: string;
  /**
   * @description 市价需要，可接受的最大滑点，可不设置
   */
  slippage?: string;
  /**
   * @description 有效期：GTC、IOC、FOK
   */
  timeInForce: string;

  /**
   * @description client来源
   */
  // clientFrom?: number;
}

export interface OrderOpenRequest {
  /**
   * @description 交易对
   */
  symbol: string;
  /**
   * @description true-市价；false-限价
   */
  isMarket: boolean;
  /**
   * @description true-多单；false-空单
   */
  isLong: boolean;
  /**
   * @description 是否止盈止损单
   */
  isTPSL: boolean;
  /**
   * @description 杠杆倍数
   */
  lever: number;
  /**
   * @description 保证金模式：1-全仓、2-逐仓
   */
  marginType: MarginType; //1 | 2;
  /**
   * @description 价格，限价需要
   */
  price?: string;
  /**
   * @description 数量
   */
  quantity: string;
  /**
   * @description 市价需要，可接受的最大滑点，可不设置
   */
  slippage?: string;
  /**
   * @description 有效期：GTC、IOC、FOK
   */
  timeInForce: string;
  /**
   * @description 触发价格类型:1-最新成交价、2-标记价
   */
  tpslTriggerType?: 1 | 2;
  /**
   * @description 止盈触发价格
   */
  tpTriggerPrice?: string;
  /**
   * @description /止损触发价格
   */
  slTriggerPrice?: string;
  /**
   * @description 签名Hash
   */
  signHash: string;
  /**
   * @description 原始签名内容
   */
  signMsg: string;
  /**
   * @description client来源
   */
  clientFrom: number;
  /**
   * @description 客户端订单ID
   */
  clientOrderId?: string;
}

export interface OrderOpenResponse {
  /**
   * @description 客户端订单ID
   */
  orderId: number;
  /**
   * @description 客户端订单编号
   */
  clientOrderId: string;
}

export interface OrderCloseRequest {
  positionId: number; //	仓位ID
  isMarket: boolean; //		true-市价；false-限价
  // isLong: boolean; //		true-平空；false-平多
  price?: string; //	价格
  quantity: string; //	数量
  slippage?: string; //	市价需要，可接受的最大滑点，可不设置
  timeInForce?: string; //	有效期：GTC、IOC、FOK
  signHash: string; //	签名Hash
  signMsg: string; //原始签名内容
  // networkId: string; //	链ID
  clientOrderId?: string; //	客户端平仓订单ID
}

export interface OrderCloseResponse {
  orderId: number; //订单ID
  clientOrderId: string; //客户端订单编号
}

export interface OrderCloseAllRequest {
  signHash: string; //	签名Hash
  signMsg: string; //	原始签名内容(时间戳)
  // networkId: string; //	链ID
}

export interface OrderPositionTpSlRequest {
  positionId: number; //	仓位ID
  tpslList: TpslListInfo[]; //	止盈止损列表
  signHash: string; //	签名Hash
  signMsg: string; //	原始签名内容
  // networkId: string; //	链ID
}

export interface TpslListInfo {
  quantity: string; //	数量
  tpslTriggerType: number; //	触发价格类型:1-最新成交价、2-标记价
  tpTriggerPrice?: string; //	止盈触发价格
  slTriggerPrice?: string; //	止损触发价格
}

export interface OrderPositionTpSlResponse {
  triggerId: number;
}

export interface OrderCancelRequest {
  orderId?: string; //订单ID
}
export interface OrderCancelResponse {
  cancelQuantity: string; // 撤单数量
}

export interface OrderCancelAllRequest {
  symbol?: string; //交易对，如不上传则所有交易
}
export interface OrderCancelAllResponse {
  orderId: number; //	订单ID
  cancelQuantity: string; //取消数量
}

export interface OrderInfoRequest {
  orderId?: number; //订单ID
}

export interface OrderInfoResponse {
  orderId: string; //订单ID
  status: number; //状态：10-新订单、20-部分成交、21-完全成交、30-已取消
  dealQuantity: string; //成交数量
  symbol: string; //交易对
  isMarket: boolean; //true-市价；false-限价
  isLong: boolean; //true-多单；false-空单
  isClose: boolean; //true-平仓单；false-开仓单
  isTPSL: boolean; //是否止盈止损单
  price: string; //下单价格
  quantity: string; //	下单数量
  timeInForce: string; //	有效期：GTC、IOC、FOK
  tpslTriggerType: number; //触发价格类型:1-最新成交价、2-标记价
  tpTriggerPrice: string; //	止盈触发价格
  slTriggerPrice: string; //	止损触发价格
  clientOrderId: string; //客户端订单ID
  marginType: string; //	保证金模式： ISOLATED（逐仓）、CROSSED(全仓)
  leverage: number; //	杠杆倍数
  createTime: string; //下单时间
  finishTime: string; //完成时间：取消或完全成交
}

export interface OrderActiveOrderListRequest {
  symbol?: string; //	交易对，不传查询所有交易对
  previousId: string | number; //	上一页最后一笔订单ID
  limitSize: number; //	查询条数，最大支持50条
}

export interface orderActiveOrderListResponse {
  orderId: string; //	订单ID
  status: number; //	状态：10-新订单、20-部分成交
  dealQuantity: string; //成交数量
  symbol: string; //交易对
  isMarket: boolean; //	true-市价；false-限价
  isLong: boolean; //true-多单；false-空单
  isClose: boolean; //true-平仓单；false-开仓单
  isTPSL: boolean; //是否止盈止损单
  price: string; //下单价格
  quantity: string; //下单数量
  timeInForce: string; //	有效期：GTC、IOC、FOK
  tpslTriggerType: number; //触发价格类型:1-最新成交价、2-标记价
  tpTriggerPrice: string; //止盈触发价格
  slTriggerPrice: string; //止损触发价格
  clientOrderId: string; //客户端订单ID
  marginType: string; //保证金模式： ISOLATED（逐仓）、CROSSED(全仓)
  leverage: number; //杠杆倍数
  createTime: string; //	下单时间
  finishTime: string; //完成时间：取消或完全成交
}

export interface orderHistoryRequest {
  symbol?: string; //	交易对，不传查询所有交易对
  previousId: string; //	上一页最后一笔订单ID
  limitSize: number; //	查询条数，最大支持50条
  startTime?: string; //	开始时间
  endTime?: string; //	结束时间
}

export interface orderHistoryResponse {
  orderId: string; //	订单ID
  status: number; //	状态：21-完全成交、30-已取消
  dealQuantity: string; //成交数量
  symbol: string; //交易对
  isMarket: boolean; //true-市价；false-限价
  isLong: boolean; //true-多单；false-空单
  isClose: boolean; //	true-平仓单；false-开仓单
  isTPSL: boolean; //是否止盈止损单
  price: string; //下单价格
  quantity: string; //下单数量
  timeInForce: string; //有效期：GTC、IOC、FOK
  tpslTriggerType: number; //触发价格类型:1-最新成交价、2-标记价
  tpTriggerPrice: string; //止盈触发价格
  slTriggerPrice: string; //止损触发价格
  clientOrderId: string; //客户端订单ID
  marginType: string; //	保证金模式： ISOLATED（逐仓）、CROSSED(全仓)
  leverage: number; //杠杆倍数
  cancelReason: string; //取消原因
  createTime: string; //下单时间
  finishTime: string; //完成时间：取消或完全成交
}

export interface orderTradeHistoryRequest {
  symbol?: string; //	交易对，不传查询所有交易对
  previousId: string; //	上一页最后一笔订单ID
  limitSize: number; //	查询条数，最大支持50条
  startTime?: string; //	开始时间
  endTime?: string; //	结束时间
}

export interface orderTradeHistoryResponse {
  orderId: string; //	订单ID
  symbol: string; //交易对
  isMarket: boolean; //true-市价；false-限价
  isLong: boolean; //true-多单；false-空单
  isClose: boolean; //true-平仓单；false-开仓单
  isTaker: boolean; //true-taker；false-maker
  averagePrice: string; //成交均价
  quantity: string; //成交数量
  amount: string; //成交金额
  feeRate: string; //手续费率
  feeAmount: string; //手续费金额
  pnlAmount: string; //已实现盈亏
  fillTime: string; //成交时间
}

export interface orderPositionTsSlRequest {
  positionId: string; //仓位ID
}
export interface orderPositionTsSlResponse {
  triggerId: string; //	触发ID
  symbol: string; //	交易对
  tpslType: string; //	TP; SL
  isLong: boolean; //true-平空；false-平多
  quantity: string; //	数量
  tpslTriggerType: string; //	触发价格类型:1-最新成交价、2-标记价
  triggerPrice: string; //	触发价
  isTrigger: boolean; //是否已触发
  createTime: string; //	设置时间
  triggerTime: string; //	触发时间
}
