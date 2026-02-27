import { tryit } from 'radash';
import { create } from 'zustand';

import { bizAssetHistory, bizChainHistory } from '@/api/biz';
import type {
  BizAssetHistoryRequest,
  BizAssetHistoryResponse,
  BizChainHistoryRequest,
  BizChainHistoryResponse,
} from '@/api/biz/biz-dto';
// 假设 tryit 是一个工具函数

import { orderActiveOrderList, orderOrderHistory, orderTradeHistory } from '@/api/order';
import type {
  OrderActiveOrderListRequest,
  orderActiveOrderListResponse,
  orderHistoryRequest,
  orderHistoryResponse,
  orderTradeHistoryRequest,
  orderTradeHistoryResponse,
} from '@/api/order/order-dto';
import { getPosition, positionFundings, positionSelectProfitRecordList } from '@/api/position';
import type {
  PosPositionRequest,
  PosPositionResponse,
  PositionFundingsRequest,
  PositionFundingsResponse,
  PositionSelectProfitRecordRequest,
  PositionSelectProfitRecordResponse,
} from '@/api/position/position-dto';

// const pageNo = 1;
// const pageSize = 100;

type TradeRecord = {
  /**
   * @description 用户仓位列表
   */
  activePositions: PosPositionResponse[];

  /**
   * @description 更新仓位列表
   */
  updatePositions: (params: PosPositionRequest) => Promise<void>;

  /**
   * @description 仓位总数
   */
  totalPost: number;

  /**
   * @description 设置仓位总数
   */
  setTotalPost: (totalPost: number) => void;

  /**
   * @description 当前订单列表
   */
  activeOrders: orderActiveOrderListResponse[];

  /**
   * @description 更新当前订单列表
   */
  updateOpenOrders: (openOrders: OrderActiveOrderListRequest) => Promise<void>;

  /**
   * @description 历史订单
   */
  orderHistory: orderHistoryResponse[];

  /**
   * @description 更新历史订单
   */
  updateOrderHistory: (orderHistory: orderHistoryRequest) => Promise<void>;

  /**
   * @description 订单交易历史
   */
  orderTradeHistory: orderTradeHistoryResponse[];

  updateOrderTradeHistory: (tradeHistory: orderTradeHistoryRequest) => Promise<void>;

  /**
   * @description 实现盈亏列表
   */

  realizedPnlList: PositionSelectProfitRecordResponse['records'];

  updateRealizedPnlList: (params: PositionSelectProfitRecordRequest) => Promise<void>;

  /**
   * @description 资金划转记录
   */

  transactionHistory: BizAssetHistoryResponse['records'];

  updateTransactionHistory: (params: BizAssetHistoryRequest) => Promise<void>;

  /**
   * @description 资费记录列
   */
  fundingHistory: PositionFundingsResponse['records'];

  updateFundingHistory: (params: PositionFundingsRequest) => Promise<void>;

  /**
   *
   * @description 链上充值记录
   */

  chainHistory: BizChainHistoryResponse['records'];

  updateChainHistory: (params: BizChainHistoryRequest) => Promise<void>;

  reset: () => void;
};

export const useTradeRecord = create<TradeRecord>((set) => ({
  // 初始状态
  activePositions: [],
  totalPost: 0,
  activeOrders: [],
  orderHistory: [],
  orderTradeHistory: [],
  realizedPnlList: [],
  transactionHistory: [],
  fundingHistory: [],
  chainHistory: [],

  // 更新仓位列表
  updatePositions: async (params: PosPositionRequest) => {
    const [err, res] = await tryit(getPosition)(params);
    if (err) return;
    const { records, total } = res.data;
    set({ activePositions: records, totalPost: total });
  },

  // 设置仓位总数
  setTotalPost: (totalPost: number) => {
    set({ totalPost });
  },

  // 更新当前订单列表
  updateOpenOrders: async (openOrders: OrderActiveOrderListRequest) => {
    const [err, res] = await tryit(orderActiveOrderList)(openOrders);
    if (err) return;
    set({ activeOrders: res.data });
  },

  updateOrderHistory: async (orderHistory: orderHistoryRequest) => {
    const [err, res] = await tryit(orderOrderHistory)(orderHistory);
    if (err) return;
    set({ orderHistory: res.data });
  },

  updateOrderTradeHistory: async (tradeHistory: orderTradeHistoryRequest) => {
    const [err, res] = await tryit(orderTradeHistory)(tradeHistory);
    if (err) return;
    set({ orderTradeHistory: res.data });
  },

  updateRealizedPnlList: async (realizedPnlList: PositionSelectProfitRecordRequest) => {
    const [err, res] = await tryit(positionSelectProfitRecordList)(realizedPnlList);
    if (err) return;
    set({ realizedPnlList: res.data.records });
  },

  updateTransactionHistory: async (params: BizAssetHistoryRequest) => {
    const [err, res] = await tryit(bizAssetHistory)(params);
    if (err) return;
    set({ transactionHistory: res.data.records });
  },

  updateFundingHistory: async (params: PositionFundingsRequest) => {
    const [err, res] = await tryit(positionFundings)(params);
    if (err) return;
    set({ fundingHistory: res.data.records });
  },

  updateChainHistory: async (params: BizChainHistoryRequest) => {
    const [err, res] = await tryit(bizChainHistory)(params);
    if (err) return;
    set({ chainHistory: res.data.records });
  },
  reset: () => {
    set({
      orderHistory: [],
      orderTradeHistory: [],
      realizedPnlList: [],
      transactionHistory: [],
      fundingHistory: [],
      chainHistory: [],
    });
  },
}));
