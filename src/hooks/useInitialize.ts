import { usePerpSymbol } from '@/stores';

export const useInitialize = () => {
  const initialize = async () => {
    try {
      await Promise.all([
        // 更新交易对相关信息
        usePerpSymbol.getState().updateClassify(),
        usePerpSymbol.getState().updatePerpSymbolList(),
      ]);
    } catch (error) {
      console.log('initialize failed, error:', error);
    }
  };
  return { initialize };
};
