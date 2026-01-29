// import { erc20Abi } from 'viem';
// import type { Address } from 'viem';
// import { useConfig, useConnection, useWriteContract } from 'wagmi';
// import { readContract } from 'wagmi/actions';

// type ApproveParams = {
//   tokenAddress: Address;
//   amount: string;
//   spender: Address;
//   chainId: number;
// };

export const useDeposit = () => {
  // const writeContract = useWriteContract();
  // const connection = useConnection();
  // const config = useConfig();
  // // erc20 授权
  // const approve = async ({ tokenAddress, amount, spender, chainId }: ApproveParams) => {
  //   const a = await readContract(config, {
  //     address: tokenAddress,
  //     abi: erc20Abi,
  //     functionName: 'allowance',
  //     args: [connection.address, spender],
  //   });
  // };
};
