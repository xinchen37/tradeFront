import { tryit } from 'radash';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { bizOwnerAllBalances } from '@/api/biz';
import type { BizOwnerAllBalancesResponse } from '@/api/biz/biz-dto';

interface UserData {
  token: string | null;
  accountAssetList: BizOwnerAllBalancesResponse[]; //主帐户和子帐户资产信息列表
  setToken: (token: string | null) => void;
  updateAccountAssetList: () => Promise<void>;
  reset: () => void;
}
export const useUserData = create<UserData>()(
  persist(
    (set) => ({
      token: null,
      accountAssetList: [],
      setToken: (token) => set({ token }),
      updateAccountAssetList: async () => {
        const [err, res] = await tryit(bizOwnerAllBalances)();
        if (err) return;
        set({ accountAssetList: res.data });
      },
      reset: () => set({ token: null, accountAssetList: [] }),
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
