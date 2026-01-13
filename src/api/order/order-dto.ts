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
   * @description true-多单；false-空单
   */
  isLong: boolean;
  /**
   * @description 下单价格，限价需要
   */
  price?: string;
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
  time_in_force: string;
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
  tpslTriggerType: 1 | 2;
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
   * @description 链ID
   */
  networkId: string;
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
