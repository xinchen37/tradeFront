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
import type { WsAccountAssets } from '@/lib/ws/web-socket-manager.dto';
import type { MarginType } from '@/types/common';

// import { usePerpSymbol } from '@/stores/usePerpSymbol'

interface UserData {
  token: string | null;
  setToken: (token: string | null) => void;

  /**
   * accountType: 1-资金账户, coin: 'USD1' 用户的资产列表
   */

  accountAssetList: BizAssetBalancesResponse[];
  updateAccountAssetList: () => Promise<BizAssetBalancesResponse[]>;

  /**
   *   用户主帐记 和 子帐集合列表
   */
  userList: CommonUserListResponse[];
  updateUserList: () => Promise<CommonUserListResponse[]>;

  /**
   * 当前用户 1-资金账户, coin: 'USD1' 用户的资产
   */
  accountInfo: BizAssetBalancesResponse | null;
  setAccountInfo: (accountInfo: BizAssetBalancesResponse | null) => void;

  /**
   * 当前用户名称
   */
  userName: string | null;
  setUserName: (userName: string | null) => void;
  /**
   * 当前用户币种设置状态
   */
  userSymbolSettings: CommonSymbolSettingsResponse | null;
  updateUserSymbolSettings: (
    params: CommonPerpSymbolSettingRequest,
  ) => Promise<CommonSymbolSettingsResponse | null>;

  /**
   * 当前用户币种设置状态
   */
  modifyUserSymbolSettings: (params: CommonSettingModifyRequest) => Promise<void>;

  /**
   * 当前用户所有币种资产
   */
  subAccountBalanceList: BizOwnerAllBalancesResponse[];
  updateSubAccountBalanceList: () => Promise<BizOwnerAllBalancesResponse[]>;

  /**
   * 当前用户币种资产
   */
  curAccountAsset: BizBalanceDetails | null;
  setCurAccountAsset: (curAccountAsset: BizBalanceDetails | null) => void;

  /**
   * 当前用户杠杆
   */
  lever: number;
  setLever: (lever: number) => void;
  /**
   * 当前用户保证金类型
   */
  marginType: MarginType;
  setMarginType: (marginType: MarginType) => void;

  /**
   * ws 推送用户资产信息
   */
  wsCurAccountAsset: WsAccountAssets | null;
  setWsCurAccountAsset: (wsAccountInfo: WsAccountAssets | null) => void;

  reset: () => void;
}
export const useUserData = create<UserData>()(
  persist(
    (set, get) => ({
      token: null,
      userName: null,
      accountInfo: null,
      curAccountAsset: null,
      wsCurAccountAsset: null,
      userSymbolSettings: null,
      marginType: MARGIN_TYPE.iso as MarginType,
      lever: 10,
      accountAssetList: [],
      userList: [],
      subAccountBalanceList: [],
      setWsCurAccountAsset: (wsAccountInfo) => set({ wsCurAccountAsset: wsAccountInfo }),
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
        if (err) return [];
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
        return data;
      },
      updateUserList: async () => {
        const [err, res] = await tryit(commonUserList)();
        if (err) return [];
        const data = res.data;
        const curUser = data.find((item) => item.name === get().userName);
        set({ userList: data, userName: curUser?.name });
        return data;
      },
      updateSubAccountBalanceList: async () => {
        const [err, res] = await tryit(bizOwnerAllBalances)({
          accountType: USER_ACCOUNT_TYPE,
          coin: COIN,
        });
        if (err) return [];
        const data = res.data;
        set({ subAccountBalanceList: data });
        return data;
      },

      modifyUserSymbolSettings: async (params: CommonSettingModifyRequest) => {
        await commonSettingModify(params);
        await get().updateUserSymbolSettings({ symbol: params.symbol });
      },

      updateUserSymbolSettings: async (params: CommonPerpSymbolSettingRequest) => {
        const [err, res] = await tryit(commonSymbolSettings)(params);
        if (err) return null;
        set({
          userSymbolSettings: res.data,
          marginType: res.data.marginType || MARGIN_TYPE.iso,
          lever: res.data.lever ?? 10,
        });
        return res.data;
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
