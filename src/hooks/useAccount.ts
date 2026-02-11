import { useCallback, useMemo } from 'react';

import { sleep } from 'radash';
import { useConnection, useDisconnect } from 'wagmi';

import { useUserData } from '@/stores/useUserData';
import { Decimal } from '@/utils/number';

export const useAccount = () => {
  const disconnect = useDisconnect();

  // 当前连接信息，包括地址、链等信息
  const connection = useConnection();

  const {
    reset,
    token,
    setToken,
    setAccountInfo,
    wsCurAccountAsset,
    accountInfo,
    updateAccountAssetList,
    setUserName,
    userName,
    curAccountAsset,
    marginType,
    lever,
  } = useUserData();
  const logout = useCallback(async () => {
    reset();
    await disconnect.mutateAsync();
    await sleep(1000);
  }, [disconnect, reset]);

  const accountCoinName = useMemo(() => {
    return accountInfo?.coin;
  }, [accountInfo]);

  const isLogin = useMemo(() => {
    return !!token && connection.isConnected;
  }, [token, connection]);

  /**
   * 当前账户可用余额
   */
  const accountAvbAmount = useMemo(() => {
    const avbAmount = curAccountAsset?.avbAmount || wsCurAccountAsset?.availableAmount;
    return avbAmount || '0';
  }, [curAccountAsset?.avbAmount, wsCurAccountAsset?.availableAmount]);

  /**
   * 当前账户冻结保证金
   
   */
  const frozenMargin = useMemo(() => {
    const frozenAmount = curAccountAsset?.frozenAmount || wsCurAccountAsset?.frozenMargin;
    return frozenAmount || '0';
  }, [curAccountAsset?.frozenAmount, wsCurAccountAsset?.frozenMargin]);

  const accountAddress = useMemo(() => {
    return connection.address;
  }, [connection]);

  /**
   * 当前账户未实现盈亏 PNL
   */

  const unrealizedPnl = useMemo(() => {
    if (!isLogin) return '0';
    const unrealizedPnl = curAccountAsset?.unrealizedPnl || wsCurAccountAsset?.unrealizedPnl;
    return unrealizedPnl || '0';
  }, [isLogin, curAccountAsset?.unrealizedPnl, wsCurAccountAsset?.unrealizedPnl]);

  /**
   * 当前账户总权益 可用余额 + 持仓价值 + 冻结金额
   */
  const totalEquity = useMemo(() => {
    if (!isLogin) return '';
    if (!curAccountAsset) return '';
    const total = Decimal.add(
      curAccountAsset?.avbAmount || '0',
      curAccountAsset?.frozenAmount || '0',
    )
      .add(unrealizedPnl || '0')
      .toFixed();
    return total;
  }, [isLogin, curAccountAsset, unrealizedPnl]);
  return {
    logout,
    setToken,
    updateAccountAssetList,
    setAccountInfo,
    setUserName,
    userName,
    frozenMargin,
    unrealizedPnl,
    totalEquity,
    marginType,
    lever,
    accountCoinName,
    accountInfo,
    accountAvbAmount,
    connection,
    curAccountAsset,
    accountAddress,
    isLogin,
  };
};
