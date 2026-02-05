import { tryit } from 'radash';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { bizAssetBalances } from '@/api/biz';
import type { BizAssetBalancesResponse } from '@/api/biz/biz-dto';

interface UserData {
  token: string | null;
  accountAssetList: BizAssetBalancesResponse[]; //主帐户和子帐户资产信息列表
  accountInfo: BizAssetBalancesResponse | null; // 当前帐户信息
  accountAvbAmount: string | null; // 当前帐户可用余额
  userName: string | null;
  setToken: (token: string | null) => void;
  setUserName: (userName: string | null) => void;
  setAccountAvbAmount: (accountAvbAmount: string | null) => void;
  setAccountInfo: (accountInfo: BizAssetBalancesResponse | null) => void;
  updateAccountAssetList: () => Promise<void>;
  reset: () => void;
}
export const useUserData = create<UserData>()(
  persist(
    (set) => ({
      token: null,
      userName: null,
      accountInfo: null,
      accountAvbAmount: null,
      accountAssetList: [],
      setToken: (token) => set({ token }),
      setAccountAvbAmount: (accountAvbAmount) => set({ accountAvbAmount }),
      updateAccountAssetList: async () => {
        const [err, res] = await tryit(bizAssetBalances)({ accountType: 1, coin: 'USD1' });
        if (err) return;
        const data = res.data;
        set({ accountAssetList: data });
        // const curAccountInfo =
        //   data.find((item) => item.userName === get()?.userName) || data[0];
        // if (curAccountInfo) {
        //   set({ accountInfo: curAccountInfo, accountAvbAmount: curAccountInfo.avbAmount });
        // }
      },
      setUserName: (userName) => set({ userName }),
      setAccountInfo: (accountInfo) => set({ accountInfo }),
      reset: () =>
        set({ token: null, accountAssetList: [], accountInfo: null, accountAvbAmount: null }),
    }),
    {
      version: 1,
      name: 'user-info-storage',
      partialize: (state) => ({
        token: state.token,
        accountInfo: state.accountInfo,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
