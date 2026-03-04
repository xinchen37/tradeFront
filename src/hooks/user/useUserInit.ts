import { useQuery } from '@tanstack/react-query';

import { useCommon, usePerpSymbol, useUserData } from '@/stores';

export const useUserInit = () => {
  const { token, updateAccountAssetList, updateUserList } = useUserData();
  const { updateFeeRateConfig } = useCommon();
  const { updateUserFavoriteSymbolList } = usePerpSymbol();

  const userQueries = [
    useQuery({
      queryKey: ['userData', 'accountAssetList', token],
      queryFn: updateAccountAssetList,
      enabled: !!token,
      staleTime: 1000 * 60 * 5, // 5 minutes
    }),
    useQuery({
      queryKey: ['userData', 'userList', token],
      queryFn: updateUserList,
      enabled: !!token,
      staleTime: 1000 * 60 * 5, // 5 minutes
    }),
    useQuery({
      queryKey: ['userData', 'feeRateConfig', token],
      queryFn: updateFeeRateConfig,
      enabled: !!token,
      staleTime: 1000 * 60 * 60, // 1 hour
    }),
    useQuery({
      queryKey: ['userData', 'userFavoriteSymbolList', token],
      queryFn: updateUserFavoriteSymbolList,
      enabled: !!token,
      staleTime: 1000 * 60 * 5, // 5 minutes
    }),
  ];

  const isLoading = userQueries.some((query) => query.isLoading && query.fetchStatus !== 'idle');
  const isError = userQueries.some((query) => query.isError);

  return { isLoading, isError };
};
