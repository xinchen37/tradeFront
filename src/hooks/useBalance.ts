import { useCallback } from 'react';

import { erc20Abi, formatUnits } from 'viem';
import type { Address } from 'viem';

import { useContract } from '@/hooks/useContract';

/**
 * 获取代币余额
 * @returns
 */
export const useTokenBalance = () => {
  const { readContractAsync } = useContract();
  const getTokenBalance = useCallback(
    async ({
      accountAddress,
      tokenAddress,
      chainDecimals,
    }: {
      accountAddress: Address;
      tokenAddress: Address;
      chainDecimals: number;
    }) => {
      const balance = await readContractAsync({
        address: tokenAddress,
        abi: erc20Abi,
        functionName: 'balanceOf',
        args: [accountAddress],
      });
      const balanceStr = formatUnits(balance as bigint, chainDecimals);
      return balanceStr;
    },
    [readContractAsync],
  );

  return {
    getTokenBalance,
  };
};
