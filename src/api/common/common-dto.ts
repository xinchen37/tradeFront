// import { commonLoginNonce } from '.';

export interface CommonClassifyAllResponse {
  id: string; //分类id
  classifyName: string; //分类名称
  showOrder: number; //展示排序
  containAll: boolean; //	是否包含所有分类
  classifyDesc: string; //	分类描述
  platform: string; //平台
}

export interface CommonPerpSymbolResponse {
  id: string; //交易对id
  symbol: string; //	交易对符号
  showSymbol: string; //	交易对展示名称
  tradeCoin: string; //	交易币种id
  settleCoin: string; //	结算币种id
  priceDecimal: number; //	价格精度
  quantityDecimal: number; //	数量精度
  amountDecimal: number; //amount精度
  categoryIds: string; //	分类id列表，多个,隔开
  maxPosition: string; //	最大持仓数量
  tariffInterestRate: string; //	资金费利率%
  ticks: string; //订单簿聚合ticks,多个用,隔开，空为不聚合
  priceLimitRate: string; //	下单价格限制率(高于或低于这个rate就不能下单)
  priceAlarmRate: string; //	下单价格限制率提醒(高于或低于这个rate就提醒)
  tradable: boolean; //	是否可交易：true是;false否;
  visible: boolean; //	前端交易面板可见状态 1.可见 2不可见
  status: number; //	状态： 0-暂存，1-可用，2-下线
  sort: number; //	排序：从小到大；
  platform: string; //	平台
  releaseTime: string; //	发布时间
  takerFeeRate: string; // taker费率
  makerFeeRate: string; // maker费率
  leverMin: number; //	最小杠杆倍数
  leverMax: number; //最大杠杆倍数
  leverDefault: number; //	默认杠杆倍数
  quantityMin: string; //	最小交易数量
  quantityMax: string; //	最大交易数量
  amountMin: string; //	最小挂单交易额
  amountMax: string; //	最大挂单交易额
  maxPrice: string; //	最高挂单价
  minPrice: string; //	最低挂单价
  positionWayMax: string; //	单人单向最大持仓金额
  marginTypeLimitEnabled: boolean; //	是否限制保证金类型
  marginTypeLimit: string; //	允许保证金类型(多个用,隔开) 1-全仓 2-逐仓
  marginTypeDefault: number; //	默认的保证金类型 1-全仓 2-逐仓
}

export interface CommonPerpSymbolSettingRequest {
  symbol: string; //交易对符号
}

export interface CommonPerpSymbolSettingResponse {
  symbol: string; //交易对符号
  priceDecimal: string; //	价格精度
  quantityDecimal: string; //	数量精度
  amountDecimal: string; //	amount精度
  maxPosition: string; //	最大持仓数量
  tariffInterestRate: string; //	资金费利率%
  ticks: string; //	订单簿聚合ticks,多个用,隔开，空为不聚合
  priceLimitRate: string; //下单价格限制率(高于或低于这个rate就不能下单)
  priceAlarmRate: string; //下单价格限制率提醒(高于或低于这个rate就提醒)
  takerFeeRate: string; // taker费率
  makerFeeRate: string; // maker费率
  leverMin: number; //	最小杠杆倍数
  leverMax: number; //最大杠杆倍数
  leverDefault: number; //默认杠杆倍数
  quantityMin: string; //最小交易数量
  quantityMax: string; //最大交易数量
  amountMin: string; //最小挂单交易额
  amountMax: string; //最大挂单交易额
  maxPrice: string; //最高挂单价
  minPrice: string; //最低挂单价
  positionWayMax: string; //单人单向最大持仓金额
  marginTypeLimitEnabled: boolean; //是否限制保证金类型
  marginTypeLimit: string; //允许保证金类型(多个用,隔开) 1-全仓 2-逐仓
  marginTypeDefault: number; //默认的保证金类型 1-全仓 2-逐仓
}

export interface CommonPerpSymbolInfoResponse {
  id: string; //	交易对id
  symbol: string; //交易对符号
  showSymbol: string; //	交易对展示名称
  tradeCoin: string; //	交易币种
  settleCoin: string; //	结算币种
  categoryIds: string; //	分类id列表，多个,隔开
  tradable: boolean; //	是否可交易：true是;false否;
  visible: boolean; //	前端交易面板可见状态 1.可见 2不可见
  sort: string; //	排序：从小到大；
  platform: string; //	平台
  releaseTime: string; //发布时间
}

export interface CommonPerpSymbolRecommendResponse {
  symbol: string; //	交易对
  isHot: boolean; //	是否热门：0否;1是;
  isNewest: boolean; //	是否最新：0否;1是;
  isRecommend: boolean; //	是否推荐：0-不推荐 1-推荐
  recommendSort: string; //	推荐排序
  platform: string; //	平台
}

export interface CommonPerpSymbolPositionTierResponse {
  symbol: string; //	交易对符号
  tierLevel: number; //	等级
  lowerLimit: string; //	额度范围下限
  upperLimit: string; //	额度范围上限
  maxPosLevel: number; //	最大仓位杠杆
  holdMarginRate: string; //	维持保证金率
}

export interface CommonSymbolSettingsResponse {
  symbol: string; //	交易对
  marginType: number; //	保证金模式(1-逐仓 2-全仓)
  lever: number; //	杠杆
  // slippageTolerance: string; //	可接受的滑点
  takerFeeRate: string; // taker费率
  makerFeeRate: string; // maker费率
}

export interface CommonSettingModifyRequest {
  symbol: string; //	交易对
  marginType?: number; //	保证金模式(1-逐仓 2-全仓)
  lever?: number; //	杠杆
  slippageTolerance?: string; //	可接受的滑点
}

export interface CommonChainCoinResponse {
  chainName: string; //	链名称
  chainShowName: string; //链展示名称
  chainId: number; //	链id	Long
  icon: string; //	链图标
  proxyAddr: string; //	代理合约地址
  walletAddr: string; //	热钱包地址
  explorerUrl: string; //	浏览器URL
  chainCoinList: chainCoinListInfo[]; //	链币种列表	List
}

export interface chainCoinListInfo {
  chainCoinId: string; //	链币种id
  fullName: string; //	链币种全名
  showName: string; //链币种展示名
  chainCoin: string; //链币种简写名称
  icon: string; //	网络币种图标
  contractAddr: string; //	网络币种合约地址
  chainDecimal: number; //	链上币种精度
  canDeposit: boolean; //是否可充值
  canWithdraw: boolean; //是否可提币
  coinId: string; //币种id
  coinIcon: string; //	币种图标
  coinFullName: string; //币种全名
  coinShowName: string; //	币种展示名称
  coin: string; //币种简写名
  coinSettleDecimal: number; //币种结算精度
  coinSettleShowDecimal: number; //	币种结算展示精度
  sortWeight: string; //排序权重
}

export interface CommonCoinResponse {
  id: string; //	币种id
  icon: string; //	图标
  fullName: string; //	币种全名
  showName: string; //	币种展示名
  coin: string; //	币种简写名
  settleDecimal: string; //	结算精度
  settleShowDecimal: string; //结算展示精度
  issueQty: string; //	发行数量
  issuePrice: string; //	发行价
  coinInfo: string; //币种详情简绍
  websiteUrl: string; //	官网地址
  whitePaperUrl: string; //	白皮书地址
  sortWeight: string; //	排序权重
}

export interface CommonLoginNonceRequest {
  address: string; // 地址
}

export interface CommonLoginNonceResponse {
  address: string; // 地址
  nonce: string; //随机数，用于签名
}

export interface CommonLoginTokenRequest {
  address: string; //地址
  signature: string; //	签名
}

export interface CommonLoginTokenResponse {
  token: string;
}

export interface CommonSubAddRequest {
  name: string; //子用户名称
}

export interface CommonUserListResponse {
  name: string; //用户名称
  isMain: boolean; // 是否是主用户
  userLevel: string; // 用户等级
}

export interface CommonUserChangeUserRequest {
  name?: string; //	子账户名称			toMain为false时，name必传
  toMain: boolean; //是否切换到主账户	默认false
}

export interface CommonUserChartSetRequest {
  klinePositionsSwitch?: boolean; //k线仓位展示开关
  klineOrdersSwitch?: boolean; //	k线订单展示开关
  klineFillsSwitch?: boolean; //	k线成交展示开关
}

export interface CommonPositionTierConfigsRequest {
  symbol: string; //	交易对
  tierLevel: string; //	等级
  lowerLimit: number; //	额度范围下限
  upperLimit: number; // 额度范围上限
  maxPosLevel: number; //	最大可开杠杆
  holdMarginRate: number; // 维持保证金率
}

export interface CommonFeeRateTierConfigsResponse {
  tier: string; //	等级
  lowerLimit: string; //	额度下限范围
  upperLimit: string; //	额度上限范围
  makerFeeRate: string; //	Maker费率（没乘100%）
  takerFeeRate: string; //	Maker费率（没乘100%）
}
