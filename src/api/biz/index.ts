import { http } from '@/lib/http';

import type {
  BizAssetBalancesRequest,
  BizAssetBalancesResponse,
  BizAssetHistoryRequest,
  BizAssetHistoryResponse,
  BizAssetTransferRequest,
  BizAwardRecordResponse,
  BizChainHistoryRequest,
  BizChainHistoryResponse,
  BizInviteInfoResponse,
  BizInviteRecordResponse,
  BizNoticeListRequest,
  BizNoticeListResponse,
  BizOverviewResponse,
  BizOwnerAllBalancesResponse,
  BizPlatformTimeResponse,
  BizPriStatisticsRequest,
  BizPriStatisticsResponse,
  BizPriTotalResponse,
  BizTransferListRequest,
  BizTransferListResponse,
  BizWithdrawLimitInfoRequest,
  BizWithdrawLimitInfoResponse,
  BizWithdrawRequest,
  BizWithdrawResponse,
} from './biz-dto';

const prefix = '/api/biz';

/**
 * @接口地址  /api/biz/pri/user/asset/withdraw
 * @method GET
 * @description 提现申请
 */
export const bizWithdraw = (params: BizWithdrawRequest) => {
  return http.get<BizWithdrawResponse>(`${prefix}/pri/user/asset/withdraw`, { params });
};

/**
 * @接口地址  /api/biz/pri/user/asset/withdraw/limit-info
 * @method GET
 * @description 查询提币限制信息
 */
export const bizWithdrawLimitInfo = (params: BizWithdrawLimitInfoRequest) => {
  return http.get<BizWithdrawLimitInfoResponse>(`${prefix}/pri/user/asset/withdraw/limit-info`, {
    params,
  });
};

/**
 * @接口地址 /api/biz/pri/user/asset/chain-history
 * @method GET
 * @description 查询充提记录【分页】
 */
export const bizChainHistory = (params: BizChainHistoryRequest) => {
  return http.get<BizChainHistoryResponse>(`${prefix}/pri/user/asset/chain-history`, {
    params,
  });
};

/**
 * @接口地址 /api/biz/pri/user/asset/history
 * @method GET
 * @description 查询账务历史【分页】
 */
export const bizAssetHistory = (params: BizAssetHistoryRequest) => {
  return http.get<BizAssetHistoryResponse>(`${prefix}/pri/user/asset/history`, {
    params,
  });
};
/**
 * @接口地址 /api/biz/pri/user/asset/owner-all-balances
 * @method GET
 * @description 查询主子用户余额(包含主子用户)
 */
export const bizOwnerAllBalances = (params: BizAssetBalancesRequest) => {
  return http.get<BizOwnerAllBalancesResponse[]>(`${prefix}/pri/user/asset/owner-all-balances`, {
    params,
  });
};

/**
 * @接口地址 /api/biz/pri/user/asset/balances
 * @method GET
 * @description  查询余额信息
 */
export const bizAssetBalances = (params: BizAssetBalancesRequest) => {
  return http.get<BizAssetBalancesResponse[]>(`${prefix}/pri/user/asset/balances`, { params });
};
/**
 * @接口地址 /api/biz/pri/user/asset/transfer-list
 * @method GET
 * @description 查询资金划转记录【分页】
 */
export const bizTransferList = (params: BizTransferListRequest) => {
  return http.get<BizTransferListResponse>(`${prefix}/pri/user/asset/transfer-list`, {
    params,
  });
};

/**
 * @接口地址 /api/biz/pri/user/asset/transfer
 * @method POST
 * @description 资金划转
 */
export const bizAssetTransfer = (data: BizAssetTransferRequest) => {
  return http.post<void>(`${prefix}/pri/user/asset/transfer`, data);
};

/**
 * @接口地址 /api/biz/pub/platform/notice-list
 * @method GET
 * @description  查询公告列表【分页】
 */
export const bizNoticeList = (params: BizNoticeListRequest) => {
  return http.get<BizNoticeListResponse>(`${prefix}/pub/platform/notice-list`, {
    params,
  });
};

/**
 * @接口地址 /api/biz/pri/invite/user/award-record
 * @method GET
 * @description  查询邀请奖励记录列表【分页】
 */
export const bizAwardRecord = () => {
  return http.get<BizAwardRecordResponse>(`${prefix}/pri/invite/user/award-record`);
};

/**
 * @接口地址 /api/biz/pub/invite/info
 * @method GET
 * @description   查询邀请活动信息
 */
export const bizInviteInfo = () => {
  return http.get<BizInviteInfoResponse>(`${prefix}/pub/invite/info`);
};

/**
 * @接口地址 /api/biz/pri/invite/user/invite-record
 * @method GET
 * @description   查询邀请记录列表【分页】
 */
export const bizInviteRecord = () => {
  return http.get<BizInviteRecordResponse>(`${prefix}/pri/invite/user/invite-record`);
};

/**
 * @接口地址  /api/biz/pri/invite/user/overview
 * @method GET
 * @description  查询用户邀请详情
 */
export const bizOverview = () => {
  return http.get<BizOverviewResponse>(`${prefix}/pri/invite/user/overview`);
};

/**
 * @接口地址 /api/biz/pri/user/notice/send-email
 * @method POST
 * @description 发送邮箱验证码
 */
export const bizSendEmail = (data: { email: string }) => {
  return http.post<void>(`${prefix}/pri/user/notice/send-email`, data);
};

/**
 * @接口地址 /api/biz/pub/platform/time
 * @method GET
 * @description  获取交易所时间
 */
export const bizPlatformTime = () => {
  return http.get<BizPlatformTimeResponse>(`${prefix}/pub/platform/time`);
};

/**
 * @接口地址 /api/biz/user/portfolio/pri/total
 * @method GET
 * @description  获取所有用户的总数据
 */
export const bizPriTotal = () => {
  return http.get<BizPriTotalResponse>(`${prefix}/user/portfolio/pri/total`);
};

/**
 * @接口地址 /api/biz/user/portfolio/pri/statistics
 * @method GET
 * @description  获取单个用户的数据
 */
export const bizPriStatistics = (params: BizPriStatisticsRequest) => {
  return http.get<BizPriStatisticsResponse>(`${prefix}/user/portfolio/pri/statistics`, { params });
};
