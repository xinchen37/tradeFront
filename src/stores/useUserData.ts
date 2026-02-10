import { tryit } from 'radash';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { bizAssetBalances, bizOwnerAllBalances } from '@/api/biz';
import type {
  BizAssetBalancesResponse,
  BizBalanceDetails,
  BizOwnerAllBalancesResponse,
} from '@/api/biz/biz-dto';
import { commonSettingModify, commonSymbolSettings, commonUserList } from '@/api/common';
import type {
  CommonPerpSymbolSettingRequest,
  CommonSettingModifyRequest,
  CommonSymbolSettingsResponse,
  CommonUserListResponse,
} from '@/api/common/common-dto';
import { COIN, USER_ACCOUNT_TYPE } from '@/common/config';
import { MARGIN_TYPE } from '@/common/trade';
import type { MarginType } from '@/types/common';

// import { usePerpSymbol } from '@/stores/usePerpSymbol'

interface UserData {
  token: string | null;

  /**
   * accountType: 1-资金账户, coin: 'USD1' 用户的资产列表
   */

  accountAssetList: BizAssetBalancesResponse[];

  /**
   *   用户主帐记 和 子帐集合列表
   */
  userList: CommonUserListResponse[];

  /**
   * 当前用户 1-资金账户, coin: 'USD1' 用户的资产
   */
  accountInfo: BizAssetBalancesResponse | null;

  /**
   * 当前用户名称
   */
  userName: string | null;
  /**
   * 当前用户币种设置状态
   */
  userSymbolSettings: CommonSymbolSettingsResponse | null;

  /**
   * 当前用户所有币种资产
   */
  subAccountBalanceList: BizOwnerAllBalancesResponse[];

  /**
   * 当前用户币种资产
   */
  curAccountAsset: BizBalanceDetails | null;

  /**
   * 当前用户杠杆
   */
  lever: number;
  /**
   * 当前用户保证金类型
   */
  marginType: MarginType;
  setToken: (token: string | null) => void;
  setUserName: (userName: string | null) => void;
  setAccountInfo: (accountInfo: BizAssetBalancesResponse | null) => void;
  setCurAccountAsset: (curAccountAsset: BizBalanceDetails | null) => void;
  updateAccountAssetList: () => Promise<void>;
  updateSubAccountBalanceList: () => Promise<void>;
  updateUserList: () => Promise<void>;
  updateUserSymbolSettings: (params: CommonPerpSymbolSettingRequest) => Promise<void>;
  modifyUserSymbolSettings: (params: CommonSettingModifyRequest) => Promise<void>;
  setMarginType: (marginType: MarginType) => void;
  setLever: (lever: number) => void;
  reset: () => void;
}
export const useUserData = create<UserData>()(
  persist(
    (set, get) => ({
      token: null,
      userName: null,
      accountInfo: null,
      curAccountAsset: null,
      userSymbolSettings: null,
      marginType: MARGIN_TYPE.iso as MarginType,
      lever: 10,
      accountAssetList: [],
      userList: [],
      subAccountBalanceList: [],
      setUserName: (userName) => set({ userName }),
      setToken: (token) => set({ token }),
      setMarginType: (marginType) => set({ marginType }),
      setLever: (lever) => set({ lever }),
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

      modifyUserSymbolSettings: async (params: CommonSettingModifyRequest) => {
        await commonSettingModify(params);
        await get().updateUserSymbolSettings({ symbol: params.symbol });
      },

      updateUserSymbolSettings: async (params: CommonPerpSymbolSettingRequest) => {
        const [err, res] = await tryit(commonSymbolSettings)(params);
        if (err) return;
        set({
          userSymbolSettings: res.data,
          marginType: res.data.marginType || MARGIN_TYPE.iso,
          lever: res.data.lever ?? 10,
        });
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
        subAccountBalanceList: state.subAccountBalanceList,
      }),
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
