import { useCallback, useMemo } from 'react';

import { sleep } from 'radash';
import { useConnection, useDisconnect } from 'wagmi';

import { useUserData } from '@/stores/useUserData';

export const useAccount = () => {
  const disconnect = useDisconnect();

  // 当前连接信息，包括地址、链等信息
  const connection = useConnection();

  const { reset, token, setToken } = useUserData();
  const logout = useCallback(async () => {
    reset();
    await disconnect.mutateAsync();
    await sleep(1000);
  }, [disconnect, reset]);

  const isLogin = useMemo(() => {
    return !!token && connection.isConnected;
  }, [token, connection]);

  const accountAddress = useMemo(() => {
    return connection.address;
  }, [connection]);
  return {
    logout,
    setToken,
    connection,
    accountAddress,
    isLogin,
  };
};
