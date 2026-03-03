import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router';

import { parallel } from 'radash';

import { useCommon, usePerpSymbol, useUserData } from '@/stores';
import { useChainCoinList } from '@/stores/useChainCoinList';
import { useGlobalData } from '@/stores/useGlobalData';

import { useTradePerpSymbol } from './usePerpSymbol';

export const useInitialize = () => {
  const { symbol } = useParams();

  const [initLoading, setInitLoading] = useState(false);
  const { perpSymbolInfo } = useTradePerpSymbol();

  const initPublData = useCallback(async () => {
    return [
      useChainCoinList.getState().updateChainCoinList,
      useChainCoinList.getState().updateCoinList,
      usePerpSymbol.getState().updateClassify,
      usePerpSymbol.getState().updatePerpSymbolList,
      usePerpSymbol.getState().updateRecommendSymbolList,
    ];
  }, []);

  const initUserData = useCallback(async () => {
    const token = useUserData.getState().token;
    if (!token) return [];
    return [
      useUserData.getState().updateAccountAssetList,
      useUserData.getState().updateUserList,
      useCommon.getState().updateFeeRateConfig,
      usePerpSymbol.getState().updateUserFavoriteSymbolList,
    ];
  }, []);

  const initialize = useCallback(async () => {
    try {
      setInitLoading(true);
      const publicData = await initPublData();
      const userData = await initUserData();
      await parallel(6, [...publicData, ...userData], async (item) => await item());
    } finally {
      setInitLoading(false);
    }
  }, [initPublData, initUserData]);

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

  useEffect(() => {
    initialize();
  }, [initialize]);

  return { initLoading };
};
