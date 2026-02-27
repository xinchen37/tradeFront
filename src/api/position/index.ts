import { http } from '@/lib/http';
import type { PageResponse } from '@/types/common';

import type {
  PosPositionRequest,
  PosPositionResponse,
  PositionCallMarginAmtRequest,
  PositionCallMarginAmtResponse,
  PositionFundingsRequest,
  PositionFundingsResponse,
  PositionSelectProfitRecordRequest,
  PositionSelectProfitRecordResponse,
} from './position-dto';

const prefix = '/api/position';

/**
 * @接口地址  /api/position/pri/positions/list
 * @method POST
 * @description 查询合约持仓列表接口
 */
export const getPosition = (data: PosPositionRequest) => {
  return http.post<PageResponse<PosPositionResponse>>(`${prefix}/pri/positions/list`, {
    data,
  });
};

/**
 * @接口地址 /api/position/pri/margin/adjust
 * @method POST
 * @description 追加 / 减持保证金接口
 */
export const positionCallMarginAmt = (data: PositionCallMarginAmtRequest) => {
  return http.post<PositionCallMarginAmtResponse>(`${prefix}/pri/margin/adjust`, data);
};

/**
 * @接口地址   /api/position/pri/funding-fee/history
 * @method GET
 * @description 查询资费记录列表接口
 */
export const positionFundings = (params: PositionFundingsRequest) => {
  return http.get<PositionFundingsResponse>(`${prefix}/pri/funding-fee/history`, {
    params,
  });
};
/**
 * @接口地址   /api/position/pnl/realized/records
 * @method GET
 * @description 查询已实现盈亏记录列表接口
 */
export const positionSelectProfitRecordList = (params: PositionSelectProfitRecordRequest) => {
  return http.get<PositionSelectProfitRecordResponse>(`${prefix}/pri/pnl/realized/records`, {
    params,
  });
};
