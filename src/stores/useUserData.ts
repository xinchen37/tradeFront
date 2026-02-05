import { tryit } from 'radash';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { bizAssetBalances, bizOwnerAllBalances } from '@/api/biz';
import type {
  BizAssetBalancesResponse,
  BizBalanceDetails,
  BizOwnerAllBalancesResponse,
} from '@/api/biz/biz-dto';
import { commonUserList } from '@/api/common';
import type { CommonUserListResponse } from '@/api/common/common-dto';
import { COIN, USER_ACCOUNT_TYPE } from '@/common/config';

interface UserData {
  token: string | null;
  // 当前用户资产 - (accountType: 1, coin: 'USD1')
  accountAssetList: BizAssetBalancesResponse[];
  userList: CommonUserListResponse[]; // 用户主帐记 和 子帐集合列表
  accountInfo: BizAssetBalancesResponse | null; // 当前帐户信息
  userName: string | null;
  subAccountBalanceList: BizOwnerAllBalancesResponse[];
  curAccountAsset: BizBalanceDetails | null;
  setToken: (token: string | null) => void;
  setUserName: (userName: string | null) => void;
  setAccountInfo: (accountInfo: BizAssetBalancesResponse | null) => void;
  setCurAccountAsset: (curAccountAsset: BizBalanceDetails | null) => void;
  updateAccountAssetList: () => Promise<void>;
  updateSubAccountBalanceList: () => Promise<void>;
  updateUserList: () => Promise<void>;
  reset: () => void;
}
export const useUserData = create<UserData>()(
  persist(
    (set, get) => ({
      token: null,
      userName: null,
      accountInfo: null,
      curAccountAsset: null,
      accountAssetList: [],
      userList: [],
      subAccountBalanceList: [],
      setUserName: (userName) => set({ userName }),
      setToken: (token) => set({ token }),
      setCurAccountAsset: (curAccountAsset) => set({ curAccountAsset }),
      updateAccountAssetList: async () => {
        const [err, res] = await tryit(bizAssetBalances)({
          accountType: USER_ACCOUNT_TYPE,
          coin: COIN,
        });
        if (err) return;
        const data = res.data;
        set({ accountAssetList: data });
        const curAccountInfo = data[0];

        if (curAccountInfo) {
          const balanceDetails = curAccountInfo.balanceDetails ?? [];
          const curAccountAsset = balanceDetails.find(
            (item) => item.accountType === USER_ACCOUNT_TYPE,
          );
          set({ accountInfo: curAccountInfo, curAccountAsset: curAccountAsset });
        }
      },
      updateUserList: async () => {
        const [err, res] = await tryit(commonUserList)();
        if (err) return;
        const data = res.data;
        const curUser = data.find((item) => item.name === get().userName);
        set({ userList: data, userName: curUser?.name });
      },
      updateSubAccountBalanceList: async () => {
        const [err, res] = await tryit(bizOwnerAllBalances)({
          accountType: USER_ACCOUNT_TYPE,
          coin: COIN,
        });
        if (err) return;
        const data = res.data;
        set({ subAccountBalanceList: data });
      },

      setAccountInfo: (accountInfo) => set({ accountInfo }),
      reset: () =>
        set({
          token: null,
          accountAssetList: [],
          userList: [],
          accountInfo: null,
          curAccountAsset: null,
        }),
    }),
    {
      version: 1,
      name: 'user-info-storage',
      partialize: (state) => ({
        token: state.token,
        userName: state.userName,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
