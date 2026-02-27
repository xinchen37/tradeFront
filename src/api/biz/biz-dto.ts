export interface BizWithdrawRequest {
  amount: string; //	提现金额
  signHash: string; //	签名hash
  originMsg: string; //签名原始数据
  assetAddr: string; //提现币种合约地址
  chainId: string; //链id
  extra?: string; //扩展参数
}

export interface BizWithdrawResponse {
  amount: string; //	提现金额
  signHash: string[]; //	确认哈希	List< String >
  expireTime: string; //	过期时间
  salt: string; //盐值
}

export interface BizWithdrawLimitInfoRequest {
  coin: string; //	币种
  networkId: string; //网络id
}

export interface BizWithdrawLimitInfoResponse {
  withdrawLowerLimit: string; //	提币下限
  withdrawUpperLimit: string; //	提币上限
  withdrawRemain: string; //每日提币限额：剩余额度
  withdrawSingleLimit: string; //	单笔提币限制
  withdrawTimesLimit: number; //每日提币次数限制
}

export interface BizChainHistoryRequest {
  type?: number; //	类型(1-充值 2-提现)
  startTime?: number; //	开始时间戳(毫秒)
  endTime?: number; //结束时间戳(毫秒)
  pageSize?: number; //页大小;
  pageNo?: number; //页编号
}

export interface BizChainHistoryResponse {
  total: string; //	总条数
  pageSize: string; //	本页条数
  pageNo: string; //本页编号
  records: chainHistoryRecords[]; //	数据列表	List< T >
}

export interface chainHistoryRecords {
  address: string; //		地址
  amount: string; //		金额
  createTime: number; //		创建时间(毫秒时间戳)
  transHash: string; //		交易哈希
  status: number; //		状态：0-已签名 1-成功 2-失败
  type: number; //	1-充值 2-提现
  network: string; //		网络
  chainCoinId: string; //		链上币种id
  coin: string; //		币种名称
  chainId: number; //		链id
}

export interface BizAssetHistoryRequest {
  symbol?: string; //			交易对
  fromDate?: number | null; //			开始时间(时间戳)
  toDate?: number | null; //			截止时间(时间戳)
  recordType: number; //			记录类型 0.不限; 1.充值 2.提币 3.手续费 4.强平结算 5.自动减仓结算 6.平仓结算
  coin?: string; //			币种
  pageSize?: number; //页大小;
  pageNo?: number; //页编号
}

export interface BizAssetHistoryResponse {
  total: string; //	总条数
  pageSize: string; //	本页条数
  pageNo: string; //本页编号
  records: assetsRecords[]; //	数据列表	List< T >
}
export interface assetsRecords {
  id: string; //	记录id
  createTime: number; //	创建时间(时间戳)
  logType: string; //日志类型
  operateAmount: string; //	操作金额
  positive: boolean; //是否是+
  coin: string; //币种符号
  settleDecimal: string; //结算精度
  symbol: string; //	交易对
  accountAmount: string; //	账户金额
  chainId: number; //	链id		充提有值
  chainCoinId: number; //	网络币种id
  txHash: string; //	交易哈希		充提有值
}

export type BizBalanceDetails = {
  accountType: number; // 账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户
  avbAmount: string; // 可用金额
  frozenAmount: string; // 冻结金额
};

export type BizBalancesMenu = {
  coin: string; // 币种
  crossOverMarginLoss: string; // 全仓超过初始保证金的亏损
  unrealizedPnl: string; // 帐户未实现盈亏
  balanceDetails: BizBalanceDetails[]; // 账户类型详情
};
export interface BizOwnerAllBalancesResponse {
  userName: string; //	用户名称(子用户有值)
  userType: number; //用户类型 1-主用户 2-子用户
  balances: BizBalancesMenu[];
}

export interface BizAssetBalancesRequest {
  accountType?: number; // 账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户
  coin?: string; //币种coin
}
export interface BizAssetBalancesResponse {
  coin: string; // 币种
  crossOverMarginLoss: string; // 全仓超过初始保证金的亏损
  unrealizedPnl: string; // 帐户未实现盈亏
  balanceDetails: BizBalanceDetails[]; // 账户类型详情
}

export interface BizTransferListRequest {
  transferSide?: string; //	划转方向 1-划出 2-划入
  startTime?: string; //开始时间(毫秒时间戳)
  endTime?: string; //结束时间(毫秒时间戳)
  pageSize?: number; //页大小;
  pageNo?: number; //页编号
}

export interface BizTransferListResponse {
  total: string; //	总条数
  pageSize: string; //	本页条数
  pageNo: string; //本页编号
  records: TransferRecords[]; //	数据列表	List< T >
}

export interface TransferRecords {
  transferSide: string; //	划转方向 1-划出 2-划入
  fromAccountType: string; //划出账户类型
  toAccountType: string; //	划入账户类型
  subUserName: string; //	子用户名称
  isToMain: boolean; //	是否是划给主用户
  transferAmt: string; //	划转金额
  coin: string; //	划转币种
}

export interface BizAssetTransferRequest {
  fromAccountType: number; //		划出账户类型
  toAccountType: number; //		划入账户类型
  subUserName?: string; //	子用户名称
  isToMain: boolean; //		是否是划给主用户
  transferAmt: string; //		划出金额
  coin: string; //	划出币种
}

export interface BizNoticeListRequest {
  language?: string; //	语言，zh-CN中文， en-US 英文	String
  title?: string; //	标题
  startTime?: string; //	开始时间
  endTime?: string; //	结束时间
  pageSize?: string; //页大小;
  pageNo?: string; //页编号
}

export interface BizNoticeListResponse {
  total: string; //	总条数
  pageSize: string; //	本页条数
  pageNo: string; //本页编号
  records: noticeRecords[]; //	数据列表	List< T >
}

export interface noticeRecords {
  id: string; //	公告id
  title: string; //		标题
  language: string; //		语言，zh-CN中文， en-US 英文
  isOnline: boolean; //		是否发布
  createTime: string; //		创建时间(毫秒时间戳)
  releaseTime: string; //		发布时间(毫秒时间戳)
  info: string; //		内容
  isAuto: boolean; //		是否为定时发布
}

export interface BizAwardRecordResponse {
  awardDate: string; //		发奖日期(毫秒时间戳)
  awardType: string; //	奖励类型：1-交易返佣
  awardAmt: string; //		奖励金额
  awardCoin: string; //	交易币种
  awardStatus: string; //	状态 0-未结算 1-已结算
}

export interface BizInviteInfoResponse {
  commissionRatio: string; //		用户当前返佣比例
  newUserTradeFeeDiscountRatio: string; //		新用户交易费率折扣率
}

export interface BizInviteRecordResponse {
  total: string; //	总条数
  pageSize: string; //	本页条数
  pageNo: string; //本页编号
  records: inviteRecords[]; //	数据列表	List< T >
}

export interface inviteRecords {
  inviteeAddr: string; //	被邀请地址
  inviteTime: string; //邀请时间(毫秒时间戳)
  hasDeposit: boolean; //是否有过充值
  hasTrade: boolean; //是否有过交易
}

export interface BizOverviewResponse {
  inviteCode: string; //邀请码
  inviteUrl: string; //	邀请码链接
  commissionRatio: string; //用户当前返佣比例
  newUserTradeFeeDiscountRatio: string; //	新户交易费折扣率
  totalInviteNum: string; //	累计邀请人数
  totalCommissionAmt: string; //	累计返佣
}

export interface BizPlatformTimeResponse {
  data: string; // 交易时间
}

export interface BizPriTotalResponse {
  totalUserAsset: string; //	总用户资产
  totalPnl: string; //总用户pnl
  days14Volume: string; //	14天交易量
  totalVolume: string; //总交易量
}

export interface BizPriStatisticsRequest {
  userName: string; //	用户名称
  isMain: boolean; //	是否是主用户		默认true
  startTime?: string; //	开始时间(毫秒)
  endTime?: string; //	结束时间(毫秒)
}

export interface BizPriStatisticsResponse {
  accountSnapshotList: {
    time: string; //时间(毫秒时间戳)
    amount: string; //	金额
  }[]; //list
  pnlSnapshotList: {
    time: string; //时间(毫秒时间戳)
    amount: string; //金额
  }[];
  takerFee: string; //	taker费
  makerFee: string; //maker费
  pnl7Day: string; //7天pnl
  pnlChangeRate: string; //	pnl变化率
  volume7Day: string; //	7天交易量
  volume14Day: string; //14天交易量
  totalVolume: string; //总交易量
  totalDeposit: string; //	总充值
  totalWithdraw: string; //	总提币
  accountBalance: string; //	账户余额
  dayStartBalance: string; //	0点的账户余额
  accBalChange: string; // 账户余额变化额
  accBalChangeRate: string; //账户余额变化率(小数)
}
