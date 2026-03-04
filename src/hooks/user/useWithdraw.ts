import { useCallback, useMemo, useState } from 'react';

import { tryit } from 'radash';
import { erc20Abi, formatUnits } from 'viem';
import type { Address } from 'viem';
import { useSignMessage, useSwitchChain } from 'wagmi';

import DepositWithdrawAbi from '@/abi/DepositWithdraw.json';
import { bizWithdraw, bizWithdrawLimitInfo } from '@/api/biz';
import type { BizWithdrawLimitInfoRequest, BizWithdrawLimitInfoResponse } from '@/api/biz/biz-dto';
import type { chainCoinListInfo } from '@/api/common/common-dto';
import { useContract } from '@/hooks/utils/useContract';
import { useChainCoinList } from '@/stores';
import { Decimal, signExpire, unpackEIP712 } from '@/utils';

type WithdrawProps = {
  coinInfo: chainCoinListInfo;
  amount: string;
  proxyAddr: Address; // 代理地址
  accountAddress: Address;
  hotWalletAddr: Address; // 热钱包地址
  chainId: number;
};

type HotBalanceParams = Omit<WithdrawProps, 'amount' | 'proxyAddr' | 'accountAddress'> & {};

export const useWithdraw = () => {
  const { writeContractAsync, readContractAsync } = useContract();

  const [withdrawLimitInfo, setWithdrawLimitInfo] = useState<BizWithdrawLimitInfoResponse | null>(
    null,
  );

  const switchChain = useSwitchChain();

  const signMessage = useSignMessage();

  // 获取热钱包余额
  const getChainHotWalletBalance = useCallback(
    async ({ coinInfo, chainId, hotWalletAddr }: HotBalanceParams) => {
      const [err, res] = await tryit(readContractAsync)({
        chainId,
        address: coinInfo.contractAddr as Address,
        abi: erc20Abi,
        functionName: 'balanceOf',
        args: [hotWalletAddr],
      });
      if (err) return '-1';
      const amt = formatUnits(res as bigint, Number(coinInfo.chainDecimal));
      return amt;
    },
    [readContractAsync],
  );

  // 检查热钱包余额是否足够
  const isHotWalletBalanceInsufficient = useCallback(
    async (params: HotBalanceParams & { amount: string }) => {
      const hotBalance = await getChainHotWalletBalance(params);

      if (hotBalance === '-1') {
        // 获取失败，不拦截
        return false;
      }

      return Decimal(params.amount).gt(hotBalance);
    },
    [getChainHotWalletBalance],
  );

  const geiWithdrawLimitInfo = useCallback(async (params: BizWithdrawLimitInfoRequest) => {
    const [err, res] = await tryit(bizWithdrawLimitInfo)(params);
    if (err) setWithdrawLimitInfo(null);

    if (res?.data) {
      setWithdrawLimitInfo(res.data);
    }
  }, []);

  // 提币
  const handlerWithdraw = useCallback(
    async ({
      coinInfo,
      amount,
      proxyAddr,
      accountAddress,
      chainId,
      hotWalletAddr,
    }: WithdrawProps) => {
      const isHotWalletBalance = await isHotWalletBalanceInsufficient({
        coinInfo,
        chainId,
        hotWalletAddr,
        amount,
      });
      if (isHotWalletBalance) {
        throw new Error('Cannot process your withdrawal amount now. try again later.');
      }
      await switchChain.mutateAsync({ chainId });
      const bizTime = await signExpire();
      const originMsg = JSON.stringify({
        amount: amount,
        address: accountAddress,
        assetAddr: coinInfo.contractAddr,
        expireTime: bizTime,
      });
      const signHash = await signMessage.mutateAsync({
        message: originMsg,
      });

      const { data } = await bizWithdraw({
        amount,
        signHash,
        originMsg,
        assetAddr: coinInfo.contractAddr,
        chainId: `${chainId}`,
        // extra: undefined,
      });

      const rList = [] as Array<string>;
      const vList = [] as Array<string>;
      const sList = [] as Array<string>;
      const rvsList = data.signHash.map((has: string) => {
        const result = unpackEIP712(has);
        return result; // [v, r, s]
      });

      rvsList.forEach((item: (string | number)[]) => {
        rList.push(item[0] as string);
        vList.push(item[1] as string);
        sList.push(item[2] as string);
      });

      const params = [
        data.salt,
        data.expireTime,
        coinInfo.contractAddr,
        accountAddress,
        data.amount,
        vList,
        rList,
        sList,
      ];

      const receipt = await writeContractAsync({
        address: proxyAddr,
        abi: DepositWithdrawAbi,
        functionName: 'authorizedWithdrawCoin',
        args: params,
      });
      await receipt.wait();

      return {
        txHash: receipt.hash,
        chainId: chainId,
      };
    },
    [signMessage, switchChain, writeContractAsync, isHotWalletBalanceInsufficient],
  );

  return {
    handlerWithdraw,
    geiWithdrawLimitInfo,
    withdrawLimitInfo,
  };
};

export const useWithdrawAsset = () => {
  const { chainCoinList } = useChainCoinList();

  const withdrawList = useMemo(() => {
    const list = chainCoinList
      .map((item) => {
        const chainCoinList = item.chainCoinList.filter((el) => el.canWithdraw);
        return {
          ...item,
          chainCoinList,
        };
      })
      .filter((item) => item.chainCoinList.length > 0);
    return list;
  }, [chainCoinList]);

  // 默认第一个链
  const withdrawFirstChain = useMemo(() => {
    return withdrawList[0] ?? {};
  }, [withdrawList]);

  return {
    withdrawList,
    withdrawFirstChain,
  };
};
