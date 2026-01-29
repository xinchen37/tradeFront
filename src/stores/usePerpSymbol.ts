import { create } from 'zustand';

import { commonClassifyAll, commonPerpSymbolList } from '@/api/common';
import type { CommonClassifyAllResponse, CommonPerpSymbolResponse } from '@/api/common/common-dto';

interface PerpSymbolStore {
  /**
   * @description 交易对所有分类
   */
  classifyAll: CommonClassifyAllResponse[];
  /**
   * @description 更新交易对所有分类
   */
  updateClassify(): Promise<void>;
  /**
   * @description 所有交易对列表
   */
  list: CommonPerpSymbolResponse[];
  /**
   * @description 更新所有交易对列表
   */
  updatePerpSymbolList(): Promise<void>;
}
/**
 * @description 交易对 store
 */
export const usePerpSymbol = create<PerpSymbolStore>()((set) => ({
  classifyAll: [],
  list: [],
  async updateClassify() {
    try {
      const { data: classifyAll } = await commonClassifyAll();
      set({ classifyAll });
    } catch (error) {
      console.log('error:', error);
    }
  },
  async updatePerpSymbolList() {
    try {
      const { data: list } = await commonPerpSymbolList();
      set({ list });
    } catch (error) {
      console.log('error:', error);
    }
  },
}));
