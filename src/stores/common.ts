import { create } from 'zustand';

import type { CommonUserListResponse } from '@/api/common/common-dto';
// import { createJSONStorage, persist } from 'zustand/middleware';
import { commonUserList } from '@/api/common/index';

interface userCommon {
  userListData: CommonUserListResponse[] | null;
  hasNonMainUser: boolean; // 新增字段：判断是否存在 isMain 为 false 的用户
  updateUserList: () => void;
  // reset: () => void;
}
export const useCommon = create<userCommon>((set) => ({
  userListData: [],
  hasNonMainUser: true, // 默认值为 false
  updateUserList: async () => {
    try {
      const response = await commonUserList();
      const userList = response.data || [];
      // 计算是否存在 isMain 为 false 的用户
      const hasNonMain = userList.some((user) => user.isMain === false);
      // 假设API返回格式为 { data: CommonUserListResponse[] }
      set({ userListData: response.data || [] });
      set({ userListData: userList, hasNonMainUser: hasNonMain });
      console.log(response);
    } catch (error) {
      console.error('获取用户列表失败:', error);
      set({ userListData: [], hasNonMainUser: false });
    }
  },
}));
