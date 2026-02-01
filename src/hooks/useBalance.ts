import { useCallback } from 'react';

import { erc20Abi, formatUnits } from 'viem';
import type { Address } from 'viem';
import { useConfig } from 'wagmi';
import { getBalance } from 'wagmi/actions';

import { bizAssetBalances } from '@/api/biz';
import type { BizAssetBalancesRequest } from '@/api/biz/biz-dto';
import { useContract } from '@/hooks/useContract';

export const useBalance = () => {
  const config = useConfig();
  const { readContractAsync } = useContract();

  /**
   * 获取代币余额
   * @returns
   */
  const getTokenBalance = useCallback(
    async ({
      accountAddress,
      tokenAddress,
      tokenDecimals,
      chainId,
    }: {
      accountAddress: Address;
      tokenAddress: Address;
      tokenDecimals: number;
      chainId: number;
    }) => {
      const balance = await readContractAsync({
        address: tokenAddress,
        abi: erc20Abi,
        functionName: 'balanceOf',
        chainId,
        args: [accountAddress],
      });
      const balanceStr = formatUnits(balance as bigint, tokenDecimals);
      return balanceStr;
    },
    [readContractAsync],
  );

  /**
   * 获取链上余额
   * @returns
   */
  const getChainBalance = useCallback(
    async ({ accountAddress, chainId = 18 }: { accountAddress: Address; chainId: number }) => {
      const balance = await getBalance(config, {
        address: accountAddress,
        chainId,
      });
      const balanceStr = formatUnits(balance.value, balance.decimals);
      return balanceStr;
    },
    [config],
  );

  /**
   *  获取交易余额信息
   */
  const getPerpBalance = useCallback(async (params: BizAssetBalancesRequest) => {
    const info = await bizAssetBalances(params);
    return info;
  }, []);

  return {
    getTokenBalance,
    getChainBalance,
    getPerpBalance,
  };
};
