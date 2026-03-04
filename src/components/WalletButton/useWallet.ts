import { useCallback, useMemo, useState } from 'react';

import { useConnect, useConnectors, useSignMessage } from 'wagmi';

import { commonLoginNonce, commonLoginToken } from '@/api/common';
import { walletConnectConfig } from '@/common';
import { useToast } from '@/hooks/ui/useToast';
import { useAccount } from '@/hooks/user/useAccount';

export type WalletConnectBtn = (typeof walletConnectConfig)[number];

export const StepList = {
  WalletList: 0,
  requestConnect: 1,
  requestPending: 2,
} as const;

export function useWallet() {
  const connectors = useConnectors();
  const connect = useConnect();
  const signMessage = useSignMessage();
  const { logout, setToken, updateAccountAssetList } = useAccount();
  const [step, setStep] = useState<EnumValue<typeof StepList> | null>(null);
  const [currentWallet, setCurrentWallet] = useState<WalletConnectBtn | null>(null);
  const { openToast } = useToast();

  // 当前连接的connector
  const connector = useMemo(() => {
    if (!currentWallet) return null;
    const wallet = connectors.find((el) => el.id === currentWallet.id);
    return wallet;
  }, [connectors, currentWallet]);

  // 选择钱包
  const selectWallet = useCallback(
    ({ wallet }: { wallet: WalletConnectBtn }) => {
      if (!wallet) return;
      const walletConnector = connectors.find((el) => el.id === wallet.id);
      if (!walletConnector && wallet.installUrl) {
        window.open(wallet.installUrl, '_blank');
        return;
      }
      setCurrentWallet(wallet);
      setStep(StepList.requestConnect);
    },
    [connectors],
  );

  // 连接钱包
  const [connectLoading, setConnectLoading] = useState(false);
  const walletConnect = useCallback(async () => {
    try {
      if (!connector) return;
      setConnectLoading(true);
      await logout();
      const { accounts } = await connect.mutateAsync({ connector: connector });
      setStep(StepList.requestPending);
      const address = accounts[0];

      const { data } = await commonLoginNonce({ address });
      const sign = await signMessage.mutateAsync({ message: data.nonce });
      const res = await commonLoginToken({ address, signature: sign });
      setToken(res.data);
      updateAccountAssetList();
    } catch (error) {
      const err = error as ServerError;
      const msg = err?.message || err.msg;
      openToast(msg, 'error');
    } finally {
      setConnectLoading(false);
    }
  }, [connector, connect, signMessage, logout, setToken, openToast, updateAccountAssetList]);

  return { step, connectLoading, setStep, walletConnect, selectWallet };
}
