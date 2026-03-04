import { useQuery } from '@tanstack/react-query';

import { useChainCoinList } from '@/stores/useChainCoinList';
import { usePerpSymbol } from '@/stores/usePerpSymbol';

export const useGlobalConfig = () => {
  const { updateChainCoinList, updateCoinList } = useChainCoinList();
  const { updateClassify, updatePerpSymbolList, updateRecommendSymbolList } = usePerpSymbol();

  const globalConfigQueries = [
    useQuery({
      queryKey: ['globalConfig', 'chainCoinList'],
      queryFn: updateChainCoinList,
      staleTime: Infinity,
      gcTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    }),
    useQuery({
      queryKey: ['globalConfig', 'coinList'],
      queryFn: updateCoinList,
      staleTime: Infinity,
      gcTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    }),
    useQuery({
      queryKey: ['globalConfig', 'classify'],
      queryFn: updateClassify,
      staleTime: Infinity,
      gcTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    }),
    useQuery({
      queryKey: ['globalConfig', 'perpSymbolList'],
      queryFn: updatePerpSymbolList,
      staleTime: Infinity,
      gcTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    }),
    useQuery({
      queryKey: ['globalConfig', 'recommendSymbolList'],
      queryFn: updateRecommendSymbolList,
      staleTime: Infinity,
      gcTime: Infinity,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    }),
  ];

  const isLoading = globalConfigQueries.some((query) => query.isLoading);
  const isError = globalConfigQueries.some((query) => query.isError);

  return { isLoading, isError };
};
