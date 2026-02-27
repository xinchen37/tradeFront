import { create } from 'zustand';

import type {
  BizPriStatisticsRequest,
  BizPriStatisticsResponse,
  BizPriTotalResponse,
} from '@/api/biz/biz-dto';
import { bizPriStatistics, bizPriTotal } from '@/api/biz/index';

interface userPortfolio {
  /**
   * 用户的数据统计
   */
  portfolioTotal: BizPriTotalResponse | null; //用户总数据
  updatePortfolioTotal: () => void;

  /**
   * 用户的数据统计
   */
  userOwnPortfolioInfo: BizPriStatisticsResponse | null; //单个用户的数据
  updateUserOwnPortfolioInfo: (info: BizPriStatisticsRequest) => void;

  /**
   *  单个用户的数据 时间线段参数
   */
  startTime: number | undefined;
  setStartTime: (time: number) => void;
  endTime: number | undefined;
  setEndTime: (time: number) => void;

  /**
   * 单个用户的数据 是否是主用户参数
   */
  isMain: boolean;
  setIsMain: (isMain: boolean) => void;

  reset: () => void;
}
export const usePortfolio = create<userPortfolio>((set) => ({
  portfolioTotal: null,
  userOwnPortfolioInfo: null,
  isMain: true,
  startTime: undefined,
  endTime: undefined,

  updatePortfolioTotal: async () => {
    try {
      const res = await bizPriTotal();
      // console.log(res);
      set({ portfolioTotal: res.data });
    } catch (error) {
      console.log(error);
    }
  },
  updateUserOwnPortfolioInfo: async (info: BizPriStatisticsRequest) => {
    try {
      const res = await bizPriStatistics(info);
      // console.log(res);
      set({ userOwnPortfolioInfo: res.data });
    } catch (error) {
      console.log(error);
    }
  },
  setStartTime: (time: number) => {
    set({ startTime: time });
  },
  setEndTime: (time: number) => {
    set({ endTime: time });
  },

  setIsMain: (isMain: boolean) => {
    set({ isMain });
  },

  reset: () => {
    set({
      endTime: undefined,
      startTime: undefined,
      userOwnPortfolioInfo: null,
      portfolioTotal: null,
      isMain: true,
    });
  },
}));
