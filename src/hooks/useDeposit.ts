import { useCallback, useMemo } from 'react';

import { erc20Abi, parseUnits } from 'viem';
import type { Address } from 'viem';
import { useSwitchChain } from 'wagmi';

import DepositWithdrawAbi from '@/abi/DepositWithdraw.json';
import type { chainCoinListInfo } from '@/api/common/common-dto';
import { useContract } from '@/hooks/useContract';
import { useChainCoinList } from '@/stores';
import { signExpire } from '@/utils';
import { Decimal } from '@/utils';

type ApproveParams = {
  tokenAddress: Address; // 代币合约地址
  tokenDecimals: number;
  accountAddress: Address; // 用户地址
  amount: string;
  spender: Address; // 授权给的合约地址
  chainId: number;
};

type DepositParams = {
  coinInfo: chainCoinListInfo;
  amount: string;
  proxyAddr: Address;
  accountAddress: Address;
  chainId: number;
};

export const useDeposit = () => {
  const { writeContractAsync, readContractAsync } = useContract();
  const switchChain = useSwitchChain();

  // erc20 授权
  const approveErc20 = useCallback(
    async ({
      tokenAddress,
      amount,
      spender,
      chainId,
      tokenDecimals,
      accountAddress,
    }: ApproveParams) => {
      await switchChain.mutateAsync({ chainId });
      const allowance = await readContractAsync({
        address: tokenAddress,
        abi: erc20Abi,
        chainId,
        functionName: 'allowance',
        args: [accountAddress, spender],
      });
      const approveAmt = parseUnits(amount, tokenDecimals);

      if (Decimal(allowance as bigint).lt(approveAmt)) {
        const res = await writeContractAsync({
          address: tokenAddress,
          abi: erc20Abi,
          chainId,
          functionName: 'approve',
          args: [spender, approveAmt],
        });
        res.wait();
      }
    },
    [readContractAsync, writeContractAsync, switchChain],
  );

  // 存款合约
  const handlerDepositContract = useCallback(
    async ({ coinInfo, amount, proxyAddr, accountAddress, chainId }: DepositParams) => {
      const chainDecimal = Number(coinInfo.chainDecimal);
      await approveErc20({
        tokenAddress: coinInfo.contractAddr as Address,
        amount,
        tokenDecimals: chainDecimal,
        accountAddress,
        spender: proxyAddr,
        chainId,
      });
      const bizTime = await signExpire();
      const bizNo = crypto.randomUUID();
      const depositAmount = parseUnits(amount, chainDecimal);
      const receipt = await writeContractAsync({
        address: proxyAddr,
        abi: DepositWithdrawAbi,
        functionName: 'depositCoin',
        args: [bizNo, bizTime, coinInfo.contractAddr, depositAmount],
      });
      await receipt.wait();
      return receipt.hash;
    },
    [writeContractAsync, approveErc20],
  );

  return {
    approveErc20,
    handlerDepositContract,
  };
};

export const useDepositAsset = () => {
  const { chainCoinList } = useChainCoinList();

  const depositList = useMemo(() => {
    const list = chainCoinList
      .map((item) => {
        const chainCoinList = item.chainCoinList.filter((el) => el.canDeposit);
        return {
          ...item,
          chainCoinList,
        };
      })
      .filter((item) => item.chainCoinList.length > 0);
    return list;
  }, [chainCoinList]);

  // 默认第一个链
  const firstChain = useMemo(() => {
    return depositList[0];
  }, [depositList]);

  // 默认第一个链的第一个币种
  const firstCoin = useMemo(() => {
    return firstChain.chainCoinList[0];
  }, [firstChain]);

  return {
    depositList,
    firstChain,
    firstCoin,
  };
};
