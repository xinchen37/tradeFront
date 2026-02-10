/**
 *  这个 Provider 的职责只有三件事： 监听 token 变化
 *  设置请求层 token
 *  刷新 / 重置用户数据
 */
import { useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

import { wsManager } from '@/lib/ws/web-socket-manager';
// import 'wagmi';

import { useUserData } from '@/stores/useUserData';

// import WalletListDialog from '@/components/WalletButton/src/WalletListDialog'

type Props = {
  children: ReactNode;
};

export default function AuthProvider({ children }: Props) {
  const token = useUserData((s) => s.token);

  /**
   * 重置用户数据
   */
  const resetUserDate = useCallback(() => {}, []);

  /**
   * 刷新用户数据
   */
  const refreshUserData = useCallback(() => {}, []);

  useEffect(() => {
    if (!token) {
      resetUserDate();
      wsManager.disconnect();
      return;
    } else {
      refreshUserData();
      // wsManager.sendMessage({
      //   method: 'SUBSCRIBE',
      //   platform: 'soju',
      //   chain: 'base',
      //   event: 'contract_account',
      //   token,
      // });
      wsManager.sendMessage({
        method: 'SUBSCRIBE',
        platform: 'soju',
        chain: 'base',
        event: 'kline',
        period: '15MIN',
        contractPairId: 'BTC-USD1',
      });
      return;
    }
  }, [token, resetUserDate, refreshUserData]);

  return <>{children}</>;
}
