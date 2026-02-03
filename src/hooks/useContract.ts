import { useCallback } from 'react';

import { useConfig, useWriteContract } from 'wagmi';
import type {
  ReadContractParameters,
  ReadContractsParameters,
  SimulateContractParameters,
} from 'wagmi/actions';
import {
  readContract,
  readContracts,
  simulateContract,
  waitForTransactionReceipt,
} from 'wagmi/actions';

type WriteParams = Parameters<ReturnType<typeof useWriteContract>['mutateAsync']>[0];

export const useContract = () => {
  const writeContract = useWriteContract();
  const config = useConfig();

  // 模拟/验证合约交互的操作。
  const simulateContractAsync = useCallback(
    async (params: SimulateContractParameters) => {
      await simulateContract(config, params);
    },
    [config],
  );

  // 同步写入合约
  const writeContractAsync = useCallback(
    async (params: WriteParams, isSimulate = true) => {
      if (isSimulate) await simulateContractAsync(params as SimulateContractParameters);
      const hash = await writeContract.mutateAsync(params);
      const wait = async () =>
        await waitForTransactionReceipt(config, {
          hash: hash,
          confirmations: 3,
          chainId: params.chainId,
        });
      return {
        hash,
        wait,
      };
    },
    [writeContract, config, simulateContractAsync],
  );

  // 同步读取合约
  const readContractAsync = useCallback(
    async (params: ReadContractParameters) => {
      const result = await readContract(config, params);
      return result;
    },
    [config],
  );

  // 同步读取多个合约方法
  const readContractsAsync = useCallback(
    async (params: ReadContractsParameters) => {
      const result = await readContracts(config, params);
      return result;
    },
    [config],
  );

  return {
    writeContractAsync,
    readContractAsync,
    readContractsAsync,
    simulateContractAsync,
  };
};
