export type WsAccountAssets = {
  availableAmount: string; // 可用余额
  coinId: string; // 币种ID
  frozenMargin: string; // 冻结保证金
  logId: number; // 日志ID
  realizedPnl: string; // 已实现盈亏
  symbol: string; // 结算货币
  totalAssets: string; // 总资产
  unrealizedPnl: string; // 未实现盈亏

  // 全仓持仓比例
  fullPositionRatio: {
    balance: string; // 余额
    maintain: string; // 维持保证金
    ratio: string; // 持仓比例
  };
};

export type WsUserMessage = {
  title: string;
  time: number;
  content: string;
  status: 'success' | 'fail' | 'warn' | 'wait';
  hash?: string;
  confirm?: number;
  confirmType?: number /* 1: Deposit, 2: WithDraw  */;
  readed: boolean;
  successText?: string;
};

// 用户消息通知类型 1:充值 10:提现 11:合约开仓 12:合约平仓 13:合约交割 1000:合约爆仓 111:合约强平
export type WsUserContractNotify = 1 | 10 | 11 | 12 | 13 | 1000 | 111;
