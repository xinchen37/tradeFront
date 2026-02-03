import { create } from 'zustand';

import type {
  BizPriStatisticsRequest,
  BizPriStatisticsResponse,
  BizPriTotalResponse,
} from '@/api/biz/biz-dto';
import { bizPriStatistics, bizPriTotal } from '@/api/biz/index';

interface userPortfolio {
  portfolioTotal: BizPriTotalResponse | null; //用户总数据
  userOwnPortfolioInfo: BizPriStatisticsResponse | null; //单个用户的数据
  updatePortfolioTotal: () => void;
  updateUserOwnPortfolioInfo: (info: BizPriStatisticsRequest) => void;
  // reset: () => void;
}
export const usePortfolio = create<userPortfolio>((set) => ({
  portfolioTotal: null,
  userOwnPortfolioInfo: null,

  updatePortfolioTotal: async () => {
    try {
      const res = await bizPriTotal();
      console.log(res);
      // set({ portfolioTotal: res.data });
      const data: BizPriTotalResponse = {
        totalUserAsset: '0', // 总用户资产
        totalPnl: '0', // 总用户pnl
        days14Volume: '0', // 14天交易量
        totalVolume: '0', // 总交易量
      };
      set({ portfolioTotal: data });
    } catch (error) {
      console.log(error);
    }
  },
  updateUserOwnPortfolioInfo: async (info: BizPriStatisticsRequest) => {
    try {
      const res = await bizPriStatistics(info);
      console.log(res);
      set({ userOwnPortfolioInfo: res.data });
    } catch (error) {
      console.log(error);
    }
  },
}));
