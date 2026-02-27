import { CommonPerpSymbolResponse } from '@/api/common/common-dto';
import { MARGIN_TYPE, SIDE_TYPE } from '@/common/trade';

export interface InputNumberFormat {
  min?: number;
  max?: number;
  decimals?: number;
}

// Margin Mode: 2-Cross, 1-Isolated
export type MarginType = (typeof MARGIN_TYPE)[keyof typeof MARGIN_TYPE];

// Side: 1-Long, 2-Short
export type SideType = (typeof SIDE_TYPE)[keyof typeof SIDE_TYPE];

// Time In Force: GTC, IOC, FOK
export type TimeInForceType = 'GTC' | 'IOC' | 'FOK';

// Trigger Price Type: 1-Last Price, 2-Mark Price
export type TpslTriggerType = 1 | 2;

export type TooltipSelectMenu = {
  name: string;
  value: number | string;
  icon?: string;
};

// Open Order Props
export interface OpenOrderProps {
  type?: 'limit' | 'market';
  isLogin: boolean;
  price: string;
  size: string;
  perpSymbolInfo?: CommonPerpSymbolResponse; // 当前交易对信息
  tpslTriggerType?: TpslTriggerType;
  timeInForce?: TimeInForceType;
  tpTriggerPrice?: string;
  slTriggerPrice?: string;
  accountAvbAmount?: string | null; // 可用余额
  quantity: string; // Quantity
  isTPSLChecked: boolean; // 是否勾选止盈止损
  marginAmount: string; // 保证金
  symbolCoins: TooltipSelectMenu[];
  sizeType: string; // 金额/数量
  lever: number;
  tradeFeeRate: string;
  markPrice: string;
  orderLiqPrice: {
    longLiqPrice: string | null;
    shortLiqPrice: string | null;
  };
  setSizeType?: (v: string) => void;
  setIsTPSLChecked: (v: boolean) => void;
  handleOpenOrder: ({ isLong }: { isLong: boolean }) => Promise<void>; // Handle open order
  setSize?: (v: string) => void;
  setPrice?: (v: string) => void;
  setTpslTriggerType?: (v: TpslTriggerType) => void;
  setTimeInForce?: (v: TimeInForceType) => void;
  setTpTriggerPrice?: (v: string) => void;
  setSlTriggerPrice?: (v: string) => void;
}

export type PageResponse<T> = {
  total: number;
  hasNext: boolean;
  hasPrevious: boolean;
  isFirst: boolean;
  isLast: boolean;
  pageSize: number;
  pageNo: number;
  records: T[];
};
