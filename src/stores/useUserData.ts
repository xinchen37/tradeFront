import { tryit } from 'radash';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { commonUserList } from '@/api/common';
import type { CommonUserListResponse } from '@/api/common/common-dto';

interface UserData {
  token: string | null;
  accountList: CommonUserListResponse[]; // 帐户列表
  setToken: (token: string | null) => void;
  updateAccountList: () => Promise<void>;
  reset: () => void;
}
export const useUserData = create<UserData>()(
  persist(
    (set) => ({
      token: null,
      accountList: [],
      setToken: (token) => set({ token }),
      updateAccountList: async () => {
        const [err, res] = await tryit(commonUserList)();
        if (err) return;
        set({ accountList: res.data });
      },
      reset: () => set({ token: null, accountList: [] }),
    }),
    {
      version: 1,
      name: 'user-info-storage',
      partialize: (state) => ({
        token: state.token,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
