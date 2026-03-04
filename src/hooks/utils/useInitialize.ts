import { useEffect } from 'react';
import { useParams } from 'react-router';

import { useUserInit } from '@/hooks/user/useUserInit';
import { useGlobalConfig } from '@/hooks/utils/useGlobalConfig';
import { usePerpSymbol, useUserData } from '@/stores';
import { useGlobalData } from '@/stores/useGlobalData';

import { useTradePerpSymbol } from '../market/usePerpSymbol';

export const useInitialize = () => {
  const { symbol } = useParams();

  const { perpSymbolInfo } = useTradePerpSymbol();

  const { isLoading: isGlobalConfigLoading } = useGlobalConfig();
  const { isLoading: isUserInitLoading } = useUserInit();

  /**
   * @description 切换交易对需要更新的数据
   */

  useEffect(() => {
    if (!symbol) return;
    const token = useUserData.getState().token;
    const userList = token
      ? [useUserData.getState().updateUserSymbolSettings({ symbol: symbol! })]
      : [];
    Promise.allSettled([
      ...userList,
      usePerpSymbol.getState().updatePositionTierConfigs({ symbol: symbol! }),
    ]);
  }, [symbol]);

  useEffect(() => {
    if (perpSymbolInfo) {
      // symbol updated => update tick
      useGlobalData.getState().curTickToggle(perpSymbolInfo.ticks.split(',').at(0)!);
    }
  }, [perpSymbolInfo]);

  return { initLoading: isGlobalConfigLoading || isUserInitLoading };
};
