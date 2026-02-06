import { create } from 'zustand';

import type { CommonUserListResponse } from '@/api/common/common-dto';
// import { createJSONStorage, persist } from 'zustand/middleware';
import { commonUserList } from '@/api/common/index';

interface userCommon {
  userListData: CommonUserListResponse[] | null;
  userName: string;
  hasNonMainUser: boolean; // 新增字段：判断是否存在 isMain 为 false 的用户
  updateUserList: () => void;
  updateUsername: (name: string) => void;
  // reset: () => void;
}
export const useCommon = create<userCommon>((set) => ({
  userListData: [],
  hasNonMainUser: true, // 默认值为 false
  userName: '',
  updateUsername: async (name: string) => {
    set({ userName: name });
  },
  updateUserList: async () => {
    try {
      const response = await commonUserList();
      const userList = response.data || [];
      // 计算是否存在 isMain 为 false 的用户
      const hasNonMain = userList.some((user) => user.isMain === false);
      // 假设API返回格式为 { data: CommonUserListResponse[] }
      set({ userListData: response.data || [] });
      set({ userListData: userList, hasNonMainUser: hasNonMain });
      const mainUser = userList.find((user) => user.isMain === true);
      if (mainUser) {
        set({ userName: mainUser.name }); // 假设主账户用户名需要同步到全局状态
      }
      console.log(response);
    } catch (error) {
      console.error('获取用户列表失败:', error);
      set({ userListData: [], hasNonMainUser: false });
    }
  },
}));
