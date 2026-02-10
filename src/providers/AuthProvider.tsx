/**
 *  这个 Provider 的职责只有三件事： 监听 token 变化
 *  设置请求层 token
 *  刷新 / 重置用户数据
 */
import { useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

import 'wagmi';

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
      return;
    } else {
      refreshUserData();
      return;
    }
  }, [token, resetUserDate, refreshUserData]);

  return <>{children}</>;
}
