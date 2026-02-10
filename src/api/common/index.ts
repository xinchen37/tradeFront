import { http } from '@/lib/http';

import type {
  CommonChainCoinResponse,
  CommonClassifyAllResponse,
  CommonCoinResponse,
  CommonFeeRateTierConfigsResponse,
  CommonLoginNonceRequest,
  CommonLoginNonceResponse,
  CommonLoginTokenRequest,
  // CommonLoginTokenResponse,
  CommonPerpSymbolInfoResponse,
  CommonPerpSymbolPositionTierResponse,
  CommonPerpSymbolRecommendResponse,
  CommonPerpSymbolResponse,
  CommonPerpSymbolSettingRequest,
  CommonPerpSymbolSettingResponse,
  CommonPositionTierConfigsRequest,
  CommonSettingModifyRequest,
  CommonSubAddRequest,
  CommonSymbolSettingsResponse,
  CommonUserChangeUserRequest,
  CommonUserChartSetRequest,
  CommonUserListResponse,
} from './common-dto';

const prefix = '/api/common';

/**
 * @接口地址   /api/common/pub/perp-symbol/classify/all
 * @method GET
 * @description 获取交易对所有分类
 */
export const commonClassifyAll = () => {
  return http.get<CommonClassifyAllResponse[]>(`${prefix}/pub/perp-symbol/classify/all`);
};

/**
 * @接口地址   /api/common/pub/perp-symbol/list
 * @method GET
 * @description 获取所有交易对列表
 */
export const commonPerpSymbolList = () => {
  return http.get<CommonPerpSymbolResponse[]>(`${prefix}/pub/perp-symbol/list`);
};

/**
 * @接口地址   /api/common/pub/perp-symbol/setting
 * @method GET
 * @description  获取单个交易对配置
 */
export const commonPerpSymbolSetting = (params: CommonPerpSymbolSettingRequest) => {
  return http.get<CommonPerpSymbolSettingResponse>(`${prefix}/pub/perp-symbol/setting`, { params });
};

/**
 * @接口地址   /api/common/pub/perp-symbol/info
 * @method GET
 * @description  获取单个交易对信息

 */
export const commonPerpSymbolInfo = (params: CommonPerpSymbolSettingRequest) => {
  return http.get<CommonPerpSymbolInfoResponse>(`${prefix}/pub/perp-symbol/info`, { params });
};

/**
 * @接口地址   /api/common/pub/perp-symbol/recommend-list
 * @method GET
 * @description   获取推荐交易对列表

 */
export const commonPerpSymbolRecommendList = () => {
  return http.get<CommonPerpSymbolRecommendResponse[]>(`${prefix}/pub/perp-symbol/recommend-list`);
};

/**
 * @接口地址   /api/common/pub/perp-symbol/position-tier-configs
 * @method GET
 * @description   获取交易对仓位等级配置

 */
export const commonPerpSymbolPositionTier = (params: CommonPerpSymbolSettingRequest) => {
  return http.get<CommonPerpSymbolPositionTierResponse>(
    `${prefix}/pub/perp-symbol/position-tier-configs`,
    { params },
  );
};

/**
 * @接口地址 /api/common/pri/user/favorite/symbol-add
 * @method POST
 * @description 添加用户自选交易对
 */
export const commonSymbolAdd = (data: CommonPerpSymbolSettingRequest) => {
  return http.post<void>(`${prefix}/pri/user/favorite/symbol-add`, data);
};

/**
 * @接口地址 /api/common/pri/user/favorite/symbol-remove
 * @method POST
 * @description 移除用户自选交易对
 */
export const commonSymbolRemove = (data: CommonPerpSymbolSettingRequest) => {
  return http.post<void>(`${prefix}/pri/user/favorite/symbol-remove`, data);
};

/**
 * @接口地址 /api/common/pri/user/favorite/symbol-list
 * @method POST
 * @description 查询用户自选交易对列表
 */
export const commonSymbolList = () => {
  // CommonPerpSymbolSettingResponse
  return http.post<CommonPerpSymbolSettingResponse[]>(`${prefix}/pri/user/favorite/symbol-list`);
};

/**
 * @接口地址    /api/common/pri/user/symbol/settings
 * @method GET
 * @description   查询用户单个交易对属性设置

 */
export const commonSymbolSettings = (params: CommonPerpSymbolSettingRequest) => {
  return http.get<CommonSymbolSettingsResponse>(`${prefix}/pri/user/symbol/settings`, {
    params,
  });
};

/**
 * @接口地址 /api/common/pri/user/symbol/setting-modify
 * @method POST
 * @description 修改用户单个交易对属性设置
 */
export const commonSettingModify = (data: CommonSettingModifyRequest) => {
  return http.post<void>(`${prefix}/pri/user/symbol/setting-modify`, data);
};

/**
 * @接口地址    /api/common/pub/chain/chain-coin-list
 * @method GET
 * @description    获取链及链币种列表

 */
export const commonChainCoinList = () => {
  return http.get<CommonChainCoinResponse[]>(`${prefix}/pub/chain/chain-coin-list`);
};

/**
 * @接口地址    /api/common/pub/chain/coin-list
 * @method GET
 * @description     获取币种列表

 */
export const commonCoinList = () => {
  return http.get<CommonCoinResponse[]>(`${prefix}/pub/chain/coin-list`);
};

/**
 * @接口地址 /api/common/pub/user/login/nonce
 * @method POST
 * @description 生成登录nonce
 */
export const commonLoginNonce = (data: CommonLoginNonceRequest) => {
  return http.post<CommonLoginNonceResponse>(`${prefix}/pub/user/login/nonce`, data);
};

/**
 * @接口地址 /api/common/pub/user/login/token
 * @method POST
 * @description 生成token
 */
export const commonLoginToken = (data: CommonLoginTokenRequest) => {
  return http.post<string>(`${prefix}/pub/user/login/token`, data);
};

/**
 * @接口地址 /api/common/pri/user/sub-add
 * @method POST
 * @description 新建子用户
 */
export const commonUserSubAdd = (data: CommonSubAddRequest) => {
  return http.post<void>(`${prefix}/pri/user/sub-add`, data);
};

/**
 * @接口地址 /api/common/pri/user/sub-remove
 * @method POST
 * @description  删除子用户
 */
export const commonUserSubRemove = (data: CommonSubAddRequest) => {
  return http.post<void>(`${prefix}/pri/user/sub-remove`, data);
};

/**
 * @接口地址   /api/common/pri/user/user-list
 * @method GET
 * @description    查询用户列表

 */
export const commonUserList = () => {
  return http.get<CommonUserListResponse[]>(`${prefix}/pri/user/user-list`);
};

/**
 * @接口地址 /api/common/pri/user/change-user
 * @method POST
 * @description  切换用户(主-子-子)
 */
export const commonUserChangeUser = (data: CommonUserChangeUserRequest) => {
  return http.post<string>(`${prefix}/pri/user/change-user`, data);
};

/**
 * @接口地址  /api/common/pri/user/chart-set
 * @method POST
 * @description  图表设置
 */
export const commonUserChartSet = (data: CommonUserChartSetRequest) => {
  return http.post<void>(`${prefix}/pri/user/chart-set`, data);
};

/**
 * @接口地址 /api/common/pri/user/chart-set-list
 * @method GET
 * @description    查询图表设置

 */
export const commonUserChartSetList = () => {
  return http.get<CommonUserChartSetRequest>(`${prefix}/pri/user/chart-set-list`);
};

/**
 * @接口地址 /api/common/pri/user/chart-set-list
 * @method GET
 * @description 获取交易对仓位等级配置

 */
export const commonUserPositionTierConfigs = (params: { symbol: string }) => {
  return http.get<CommonPositionTierConfigsRequest>(
    `${prefix}/pub/perp-symbol/position-tier-configs`,
    {
      params,
    },
  );
};

/**
 * @接口地址 /api/common/pub/config/fee-rate-tier-configs
 * @method GET
 * @description 获取费率等级配置

 */
export const commonFeeRateTierConfigs = () => {
  return http.get<CommonFeeRateTierConfigsResponse>(`${prefix}/pub/config/fee-rate-tier-configs`);
};
