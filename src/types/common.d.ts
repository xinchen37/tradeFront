import { MARGIN_TYPE, SIDE_TYPE } from '@/common/trade';

export interface InputNumberFormat {
  min?: number;
  max?: number;
  decimals?: number;
}

// 保证金模式：2-全仓、1-逐仓
export type MarginType = (typeof MARGIN_TYPE)[keyof typeof MARGIN_TYPE];

// 多空方向：1-多、2-空
export type SideType = (typeof SIDE_TYPE)[keyof typeof SIDE_TYPE];

// 限价有效时间：GTC-永久有效、IOC-立即成交或取消、FOK-立即全部成交或取消
export type TimeInForceType = 'GTC' | 'IOC' | 'FOK';

//触发价格类型:1-最新成交价、2-标记价
export type TpslTriggerType = 1 | 2;

export type TooltipSelectMenu = {
  name: string;
  value: number | string;
  icon?: string;
};

// 下单
export interface OpenOrderProps {
  type?: 'limit' | 'market';
  isLogin: boolean;
  price: string;
  size: string;
  tpslTriggerType?: TpslTriggerType;
  timeInForce?: TimeInForceType;
  tpTriggerPrice?: string;
  slTriggerPrice?: string;
  priceDecimals: number; // 价格小数位数
  quantityDecimals: number; // 数量小数位数
  amountDecimals: number; // 交易数额小数位数
  accountAvbAmount?: string | null; // 可用余额
  quantity: string; // 数量
  isTPSLChecked: boolean; // 是否勾选止盈止损
  marginAmount: string; // 保证金
  symbolCoins: TooltipSelectMenu[];
  sizeType: string;
  lever: number;
  tradeFeeRate: string;
  orderLiqPrice: {
    longLiqPrice: string | null;
    shortLiqPrice: string | null;
  };
  setSizeType?: (v: string) => void;
  setIsTPSLChecked: (v: boolean) => void;
  handelOpenOrder: ({ isLong }: { isLong: boolean }) => Promise<void>; // 下单
  setSize?: (v: string) => void;
  setPrice?: (v: string) => void;
  setTpslTriggerType?: (v: TpslTriggerType) => void;
  setTimeInForce?: (v: TimeInForceType) => void;
  setTpTriggerPrice?: (v: string) => void;
  setSlTriggerPrice?: (v: string) => void;
}

export type PageCommon = {
  total: number;
  pageSize: number;
  pageNo: number;
  records: T[];
};
