export interface InputNumberFormat {
  min?: number;
  max?: number;
  decimals?: number;
}

// 保证金模式：1-全仓、2-逐仓
export type MarginType = 1 | 2;

// 限价有效时间：GTC-永久有效、IOC-立即成交或取消、FOK-立即全部成交或取消
export type TimeInForceType = 'GTC' | 'IOC' | 'FOK';

//触发价格类型:1-最新成交价、2-标记价
export type TpslTriggerType = 1 | 2;
