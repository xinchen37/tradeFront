import { useCallback } from 'react';

import { sleep } from 'radash';
import { useDisconnect } from 'wagmi';

import { useStoreUserInfo } from '@/stores/useStoreUserInfo';

export const useAccount = () => {
  const disconnect = useDisconnect();
  const { reset } = useStoreUserInfo();
  const logout = useCallback(async () => {
    reset();
    await disconnect.mutateAsync();
    await sleep(1000);
  }, [disconnect, reset]);
  return {
    logout,
  };
};
