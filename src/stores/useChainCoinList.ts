import { tryit } from 'radash';
import { create } from 'zustand';

import { commonChainCoinList, commonCoinList } from '@/api/common';
import type { CommonChainCoinResponse, CommonCoinResponse } from '@/api/common/common-dto';

// 获取链及链币种列表
type ChainCoinList = {
  /**
   * @description 链及链币种列表
   */
  chainCoinList: CommonChainCoinResponse[];
  /**
   * @description 币种列表
   * @key 币种简称
   */
  coinMap: Map<CommonCoinResponse['coin'], CommonCoinResponse>;
  updateChainCoinList: () => Promise<CommonChainCoinResponse[]>;
  updateCoinList: () => Promise<CommonCoinResponse[]>;
};
export const useChainCoinList = create<ChainCoinList>()((set) => ({
  chainCoinList: [],
  coinMap: new Map(),
  updateChainCoinList: async () => {
    const [err, res] = await tryit(commonChainCoinList)();
    if (err) return [];
    set({ chainCoinList: res?.data ?? [] });
    return res?.data ?? [];
  },
  updateCoinList: async () => {
    const [err, res] = await tryit(commonCoinList)();
    if (err) return [];
    set({ coinMap: new Map(res.data.map((coin) => [coin.coin, coin])) });
    return res?.data ?? [];
  },
}));
