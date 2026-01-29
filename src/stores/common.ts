import { create } from 'zustand';

import type { CommonUserListResponse } from '@/api/common/common-dto';
// import { createJSONStorage, persist } from 'zustand/middleware';
import { commonUserList } from '@/api/common/index';

interface userCommon {
  userListData: CommonUserListResponse[] | null;
  updateUserList: () => void;
  // reset: () => void;
}
export const useCommon = create<userCommon>((set) => ({
  userListData: [],
  updateUserList: async () => {
    try {
      const response = await commonUserList();
      // 假设API返回格式为 { data: CommonUserListResponse[] }
      set({ userListData: response.data || [] });
      console.log(response);
    } catch (error) {
      console.error('获取用户列表失败:', error);
      set({ userListData: [] });
    }
  },
}));
