import { tryit } from 'radash';
import { create } from 'zustand';

import { commonChainCoinList } from '@/api/common';
import type { CommonChainCoinResponse } from '@/api/common/common-dto';

// 获取链及链币种列表
type ChainCoinList = {
  chainCoinList: CommonChainCoinResponse[];
  setChainCoinList: () => Promise<void>;
};
export const useChainCoinList = create<ChainCoinList>()((set) => ({
  chainCoinList: [],
  setChainCoinList: async () => {
    const [err, res] = await tryit(commonChainCoinList)();
    if (err) return;
    set({ chainCoinList: res.data });
  },
}));
