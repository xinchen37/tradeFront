import { useCallback, useMemo } from 'react';

import { sleep } from 'radash';
import { useDisconnect } from 'wagmi';

import { useUserData } from '@/stores/useUserData';

export const useAccount = () => {
  const disconnect = useDisconnect();
  const { reset, token, setToken } = useUserData();
  const logout = useCallback(async () => {
    reset();
    await disconnect.mutateAsync();
    await sleep(1000);
  }, [disconnect, reset]);

  const isLogin = useMemo(() => !!token, [token]);
  return {
    logout,
    setToken,
    isLogin,
  };
};
