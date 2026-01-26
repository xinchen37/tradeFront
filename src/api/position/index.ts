import { http } from '@/lib/http';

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

const prefix = '/api/pri/pos';

/**
 * @接口地址   /api/pri/pos/positions
 * @method GET
 * @description 查询合约持仓列表接口
 */
export const getPosition = (params: PosPositionRequest) => {
  return http.get<PosPositionResponse[]>(`${prefix}/positions`, {
    params,
  });
};

/**
 * @接口地址 /api/pri/pos/callMarginAmt
 * @method POST
 * @description 追加 / 减持保证金接口
 */
export const positionCallMarginAmt = (data: PositionCallMarginAmtRequest) => {
  return http.post<PositionCallMarginAmtResponse>(`${prefix}/callMarginAmt`, data);
};

/**
 * @接口地址   /api/pri/pos/fundings
 * @method GET
 * @description 查询资费记录列表接口
 */
export const positionFundings = (params: PositionFundingsRequest) => {
  return http.get<PositionFundingsResponse>(`${prefix}/fundings`, {
    params,
  });
};
/**
 * @接口地址   /api/pri/pos/selectProfitRecordList
 * @method GET
 * @description 查询已实现盈亏记录列表接口
 */
export const positionSelectProfitRecordList = (params: PositionSelectProfitRecordRequest) => {
  return http.get<PositionSelectProfitRecordResponse>(`${prefix}/selectProfitRecordList`, {
    params,
  });
};
