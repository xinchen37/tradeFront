import { tryit } from 'radash';
import { create } from 'zustand';

import {
  commonClassifyAll,
  commonPerpSymbolList,
  commonPerpSymbolRecommendList,
  commonSymbolList,
  commonUserPositionTierConfigs,
} from '@/api/common';
import type {
  CommonClassifyAllResponse,
  CommonPerpSymbolRecommendResponse,
  CommonPerpSymbolResponse,
  CommonPerpSymbolSettingResponse,
  CommonPositionTierConfigsRequest,
} from '@/api/common/common-dto';

interface PerpSymbolStore {
  /**
   * @description 交易对所有分类
   */
  classifyAll: CommonClassifyAllResponse[];
  /**
   * @description 更新交易对所有分类
   */
  updateClassify(): Promise<CommonClassifyAllResponse[]>;
  /**
   * @description 所有交易对列表
   */
  list: CommonPerpSymbolResponse[];
  /**
   * @description 交易对Map表
   */
  symbolMap: Map<CommonPerpSymbolResponse['symbol'], CommonPerpSymbolResponse>;
  /**
   * @description 更新所有交易对列表
   */
  updatePerpSymbolList(): Promise<CommonPerpSymbolResponse[]>;
  /**
   * @description 用户自选交易对
   */
  userFavoriteSymbolList: CommonPerpSymbolSettingResponse[];
  /**
   *  @description 更新用户自选交易对
   */
  updateUserFavoriteSymbolList(): Promise<CommonPerpSymbolSettingResponse[]>;
  /**
   * @description 推荐的交易对
   */
  recommendSymbolList: CommonPerpSymbolRecommendResponse[];
  /**
   * @description 更新推荐的交易对
   */
  updateRecommendSymbolList(): Promise<CommonPerpSymbolRecommendResponse[]>;

  /**
   * @description 获取交易对仓位等级配置
   */
  positionTierConfigs: CommonPositionTierConfigsRequest | null;
  updatePositionTierConfigs: (params: {
    symbol: string;
  }) => Promise<CommonPositionTierConfigsRequest | null>;
}
/**
 * @description 交易对 store
 */
export const usePerpSymbol = create<PerpSymbolStore>()((set) => ({
  classifyAll: [],
  list: [],
  symbolMap: new Map(),
  userFavoriteSymbolList: [],
  recommendSymbolList: [],
  positionTierConfigs: null,

  async updateClassify() {
    try {
      const { data: classifyAll } = await commonClassifyAll();
      set({ classifyAll });
      return classifyAll;
    } catch (error) {
      console.log('error:', error);
      return [];
    }
  },
  async updatePerpSymbolList() {
    try {
      const { data: list } = await commonPerpSymbolList();
      set({ list, symbolMap: new Map(list.map((item) => [item.symbol, item])) });
      return list;
    } catch (error) {
      console.log('error:', error);
      return [];
    }
  },
  async updateUserFavoriteSymbolList() {
    try {
      const { data: userFavoriteSymbolList } = await commonSymbolList();
      set({ userFavoriteSymbolList });
      return userFavoriteSymbolList;
    } catch (error) {
      console.log('error:', error);
      return [];
    }
  },
  async updateRecommendSymbolList() {
    try {
      const { data: recommendSymbolList } = await commonPerpSymbolRecommendList();
      set({ recommendSymbolList });
      return recommendSymbolList;
    } catch (error) {
      console.log('error:', error);
      return [];
    }
  },
  async updatePositionTierConfigs(params: { symbol: string }) {
    const [err, res] = await tryit(commonUserPositionTierConfigs)(params);
    if (err) return null;
    set({ positionTierConfigs: res.data });
    return res.data;
  },
}));
