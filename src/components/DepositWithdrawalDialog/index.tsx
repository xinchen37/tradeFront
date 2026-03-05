import { type MouseEventHandler, memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';

import { CircularProgress } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

import { min, tryit } from 'radash';
import type { Address } from 'viem';

import type { CommonChainCoinResponse, chainCoinListInfo } from '@/api/common/common-dto';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
// import IconSolana from '@/assets/icons/icon-solana.svg';
// import IconUSD1 from '@/assets/icons/icon-usd1.png';
import ClearableTextfield from '@/components/ClearableTextField';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useAccount } from '@/hooks';
import { useToast } from '@/hooks/ui/useToast';
import { useBalance } from '@/hooks/user/useBalance';
import { useDeposit, useDepositAsset } from '@/hooks/user/useDeposit';
import { useWithdraw, useWithdrawAsset } from '@/hooks/user/useWithdraw';
import { Decimal, formatNumber } from '@/utils';

function StyledTabs({
  tabs,
  value,
  onChange,
}: {
  tabs: { [x: string]: number };
  value: number;
  onChange(v: number): void;
}) {
  return (
    <Box className="flex items-end gap-x-4">
      {Object.entries(tabs).map(([l, v]) => (
        <Box className="cursor-pointer" onClick={() => onChange(v)} key={v}>
          {value === v ? (
            <Typography variant="caption" color="primary" className="font-semibold">
              {l}
            </Typography>
          ) : (
            <Typography variant="subtitle2">{l}</Typography>
          )}
        </Box>
      ))}
    </Box>
  );
}
const TabList = {
  Deposit: 0,
  Withdraw: 1,
};

type FormValues = {
  amount: string;
};

type Props = Pick<DialogProps, 'open' | 'onClose'> & { type?: keyof typeof TabList };

const SelectChainCard = ({
  chainCoinList,
  chainId,
  onChainChange,
  onCoinChange,
}: {
  chainCoinList: CommonChainCoinResponse[];
  chainId: number;
  onChainChange: (chain: CommonChainCoinResponse) => void;
  onCoinChange: (coin: chainCoinListInfo) => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleOpenMenu: MouseEventHandler<HTMLDivElement> = useCallback((e) => {
    setAnchorEl(e.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, [setAnchorEl]);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);
  const currChain = useMemo(() => {
    const firstChain = chainCoinList[0] || {};
    const info = chainCoinList.find((item) => item.chainId === chainId);
    return info || firstChain;
  }, [chainCoinList, chainId]);

  const curCoin = useMemo(() => {
    const coinList = currChain.chainCoinList || [];
    return coinList[0] || {};
  }, [currChain]);

  useEffect(() => {
    onCoinChange(curCoin);
  }, [onCoinChange, curCoin]);

  useEffect(() => {
    onChainChange(currChain);
  }, [currChain, onChainChange]);
  return (
    <Box className="flex gap-x-4">
      <Box className="border-layer flex flex-1 flex-col gap-y-2 rounded-lg border px-4 py-2">
        <Typography variant="body3" color="textSecondary">
          Asset
        </Typography>
        <Box className="flex items-center gap-x-2">
          <Box component={'img'} src={curCoin?.coin} className="h-6 w-6 rounded-full p-0.5" />
          <Typography variant="subtitle2">{curCoin?.coinShowName}</Typography>
        </Box>
      </Box>
      <Box
        className="border-layer flex flex-1 flex-col gap-y-2 rounded-lg border px-4 py-2"
        onClick={handleOpenMenu}
      >
        <Typography variant="body3" color="textSecondary">
          Asset
        </Typography>
        <Box className="flex cursor-pointer items-center justify-between">
          <Box className="flex items-center gap-x-2">
            <Box
              component={'img'}
              src={currChain?.icon}
              className="border-layer h-6 w-6 rounded-full"
            />
            <Typography variant="subtitle2">{currChain?.chainShowName}</Typography>
          </Box>
          <IconChevronOutline />
        </Box>
      </Box>
      <Popover anchorEl={anchorEl} open={open} onClose={handleClose}>
        <Box className="bg-layer-dark flex min-w-42.5 flex-col rounded-lg px-4 py-2">
          {chainCoinList.map((el) => (
            <Box
              className="flex items-center gap-x-2"
              key={el.chainId}
              onClick={() => {
                onChainChange(el);
              }}
            >
              <Box component={'img'} src={el.icon} className="h-6 w-6 rounded-full" />
              <Typography variant="subtitle2">{el.chainShowName}</Typography>
            </Box>
          ))}
        </Box>
      </Popover>
    </Box>
  );
};

// 最小存款
const minDepositAmount = 1;
function DepositWithdrawalDialog({ type, onClose, ...props }: Props) {
  const { depositList, depositFirstChain } = useDepositAsset();
  const { withdrawList, withdrawFirstChain } = useWithdrawAsset();
  const { handlerDeposit } = useDeposit();
  const { handlerWithdraw, geiWithdrawLimitInfo, withdrawLimitInfo } = useWithdraw();
  const { accountAddress, updateAccountAssetList, accountAvbAmount: perpBalance } = useAccount();
  const { getTokenBalance } = useBalance();
  const [curTabIndex, setCurTabIndex] = useState(TabList['Deposit']);
  const [curCoin, setCurCoin] = useState({} as chainCoinListInfo);
  const [curChain, setChain] = useState(() => {
    if (type === 'Deposit') return depositFirstChain;
    return withdrawFirstChain;
  });
  const [chainId, setChainId] = useState(() => {
    if (type === 'Deposit') return depositFirstChain.chainId;
    return withdrawFirstChain.chainId;
  });

  const { openToast } = useToast();

  const [chainCoinBalance, setChainCoinBalance] = useState<string | null>(null);

  const [balanceLoading, setBalanceLoading] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      amount: '',
    },
  });

  const [amount] = useWatch({
    control,
    name: ['amount'],
  });

  const disabled = useMemo(() => {
    return !amount;
  }, [amount]);

  const balance = useMemo(() => {
    if (curTabIndex === 0) return chainCoinBalance;
    return perpBalance;
  }, [chainCoinBalance, perpBalance, curTabIndex]);

  // 最大值
  const handlerMax = useCallback(() => {
    if (!!balance && Decimal(balance).gt(0)) {
      setValue('amount', balance);
    }
  }, [balance, setValue]);

  const validateAmount = useCallback(
    (v: string) => {
      if (!v) return 'Amount is required';

      if (curTabIndex === 0) {
        if (Decimal(v).lt(minDepositAmount)) return `Minimum deposit amount is ${minDepositAmount}`;
        if (Decimal(v).gt(balance ?? '0')) return `Insufficient balance`;
      } else if (curTabIndex === 1) {
        //  最小提币
        if (withdrawLimitInfo && Decimal(v).lt(withdrawLimitInfo.withdrawLowerLimit))
          return `Minimum withdraw amount is ${withdrawLimitInfo.withdrawLowerLimit}`;

        // 提币上限
        if (withdrawLimitInfo) {
          const { withdrawUpperLimit, withdrawRemain, withdrawSingleLimit } = withdrawLimitInfo;
          const limits = [withdrawUpperLimit, withdrawRemain, withdrawSingleLimit].map((n) =>
            Number(n),
          );
          const minLimit = min(limits);
          if (minLimit && Decimal(v).gt(minLimit)) return `Maximum withdraw amount is ${minLimit}`;
        }

        // 提币余额
        if (Decimal(v).gt(perpBalance ?? '0')) return `Insufficient balance`;
      }
      return true;
    },
    [curTabIndex, balance, withdrawLimitInfo, perpBalance],
  );

  // 获取链上余额
  const updateBalance = useCallback(
    async ({ chainId }: { chainId: number }) => {
      setBalanceLoading(true);
      const [err, res] = await tryit(getTokenBalance)({
        chainId,
        accountAddress: accountAddress as Address,
        tokenAddress: curCoin.contractAddr as Address,
        tokenDecimals: curCoin.chainDecimal,
      });
      if (err) setChainCoinBalance(null);
      else setChainCoinBalance(res);
      setBalanceLoading(false);
    },
    [curCoin, accountAddress, getTokenBalance],
  );

  // 获取perp余额
  const updatePerpBalance = useCallback(async () => {
    setBalanceLoading(true);
    await tryit(updateAccountAssetList)();

    setBalanceLoading(false);
  }, [updateAccountAssetList]);

  /**
   * 提交
   */
  const [btnLoading, setBtnLoading] = useState(false);
  const onSubmit = useCallback(async () => {
    setBtnLoading(true);
    try {
      if (curTabIndex === 0) {
        const params = {
          coinInfo: curCoin,
          amount: amount,
          proxyAddr: curChain.proxyAddr as Address,
          accountAddress: accountAddress as Address,
          chainId: chainId,
        };
        await handlerDeposit(params);
      } else {
        const params = {
          coinInfo: curCoin,
          amount: amount,
          hotWalletAddr: curChain.walletAddr as Address,
          proxyAddr: curChain.proxyAddr as Address,
          accountAddress: accountAddress as Address,
          chainId: chainId,
        };
        await handlerWithdraw(params);
      }
      setValue('amount', '');
      updateBalance({ chainId });
      updatePerpBalance();
      openToast('Success', 'success');
    } catch (error) {
      const err = error as ServerError;
      const msg = err?.message || err.msg;
      openToast(msg, 'error');
    } finally {
      setBtnLoading(false);
    }
  }, [
    updateBalance,
    updatePerpBalance,
    setValue,
    accountAddress,
    amount,
    chainId,
    curChain,
    curCoin,
    handlerDeposit,
    handlerWithdraw,
    curTabIndex,
    openToast,
  ]);

  useEffect(() => {
    if (type) {
      setCurTabIndex(TabList[type]);
    }
  }, [type]);

  useEffect(() => {
    updateBalance({ chainId });
  }, [chainId, updateBalance]);

  useEffect(() => {
    updatePerpBalance();
  }, [updatePerpBalance]);

  useEffect(() => {
    if (!curCoin?.coin) return;
    geiWithdrawLimitInfo({ coin: curCoin.coin, networkId: curCoin.chainCoinId });
  }, [geiWithdrawLimitInfo, curCoin]);

  return (
    <Dialog
      {...props}
      onClose={() => {
        reset();
        setValue('amount', '');
        clearErrors();
        setCurTabIndex(0);
        onClose?.();
      }}
      footer={Object.entries(TabList).map(([label, value]) =>
        curTabIndex === value ? (
          <Button
            size="large"
            type="submit"
            variant="contained"
            disabled={disabled}
            onClick={handleSubmit(onSubmit)}
            loading={btnLoading}
            key={curTabIndex}
          >
            {label}
          </Button>
        ) : null,
      )}
    >
      <StyledTabs
        value={curTabIndex}
        onChange={(i) => {
          setCurTabIndex(i);
          setValue('amount', '');
          clearErrors();
        }}
        tabs={TabList}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <Box className="flex w-90 flex-col gap-y-4 py-4">
          {curTabIndex === 0 ? (
            <SelectChainCard
              chainId={chainId}
              chainCoinList={depositList}
              onChainChange={(chainInfo) => {
                setChainId(chainInfo.chainId);
              }}
              onCoinChange={(coin) => {
                setCurCoin(coin);
              }}
            />
          ) : (
            <SelectChainCard
              chainId={chainId}
              chainCoinList={withdrawList}
              onChainChange={(chainInfo) => {
                setChainId(chainInfo.chainId);
                setChain(chainInfo);
              }}
              onCoinChange={(coin) => {
                setCurCoin(coin);
              }}
            />
          )}

          <Box className="flex gap-x-1">
            <Typography variant="body3" className="font-medium" color="textSecondary">
              {curTabIndex === 0 ? 'Wallet Balance:' : 'Perp Balance:'}
            </Typography>

            {balanceLoading ? (
              <CircularProgress size={16} color="primary" />
            ) : (
              <Typography variant="body3" className="font-medium">
                {formatNumber(balance ?? '0', {
                  decimals: curCoin?.coinSettleShowDecimal,
                })}{' '}
                {curCoin?.coinShowName}
              </Typography>
            )}
          </Box>
          <Box className="flex flex-col gap-y-2">
            <Controller
              name="amount"
              control={control}
              rules={{
                validate: validateAmount,
              }}
              render={({ field }) => (
                <ClearableTextfield
                  label="Amount"
                  value={field.value}
                  numberOpts={{
                    decimals: curCoin?.coinSettleShowDecimal ?? 4,
                  }}
                  inputMode="decimal"
                  onFocus={() => {
                    clearErrors();
                  }}
                  onChange={(v) => {
                    setValue('amount', v);
                  }}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <Typography
                          variant="subtitle2"
                          color="primary"
                          className="cursor-pointer"
                          onClick={handlerMax}
                        >
                          Max
                        </Typography>
                      ),
                    },
                  }}
                />
              )}
            />
            {errors.amount?.message && (
              <Box>
                <Typography color="error" className="text-[12px] font-normal" variant="subtitle2">
                  {errors.amount?.message}
                </Typography>
              </Box>
            )}
          </Box>

          <Box className="flex justify-between">
            <Typography color="textSecondary" variant="subtitle2">
              Arrival Time
            </Typography>
            <Typography variant="subtitle2">≈3 min</Typography>
          </Box>
        </Box>
      </form>
    </Dialog>
  );
}

export default memo(DepositWithdrawalDialog);
