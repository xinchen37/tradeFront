import { type MouseEventHandler, useCallback, useEffect, useMemo, useState } from 'react';

import { CircularProgress } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

import { tryit } from 'radash';
import type { Address } from 'viem';

import type { CommonChainCoinResponse, chainCoinListInfo } from '@/api/common/common-dto';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import IconSolana from '@/assets/icons/icon-solana.svg';
// import IconUSD1 from '@/assets/icons/icon-usd1.png';
import ClearableTextfield from '@/components/ClearableTextField';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useAccount } from '@/hooks';
import { useBalance } from '@/hooks/useBalance';
import { useDepositAsset } from '@/hooks/useDeposit';
import { useWithdrawAsset } from '@/hooks/useWithdraw';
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
            <Box component={'img'} src={IconSolana} className="h-6 w-6" />
            <Typography variant="subtitle2">Solana</Typography>
          </Box>
          <IconChevronOutline />
        </Box>
      </Box>
      <Popover anchorEl={anchorEl} open={open} onClose={handleClose}>
        <Box className="bg-layer-dark flex flex-col rounded-lg px-4 py-2">
          <Box>1.111</Box>
          <Box>1.111</Box>
          {chainCoinList.map((el) => (
            <Box
              key={el.chainId}
              onClick={() => {
                onChainChange(el);
              }}
            >
              <Box component={'img'} src={IconSolana} className="h-6 w-6" />
              <Typography variant="subtitle2">Solana</Typography>
            </Box>
          ))}
        </Box>
      </Popover>
    </Box>
  );
};

export default function DepositWithdrawalDialog({ type, ...props }: Props) {
  const { depositList, depositFirstChain } = useDepositAsset();
  const { withdrawList, withdrawFirstChain } = useWithdrawAsset();
  const [amount, setAmount] = useState('');
  const { accountAddress } = useAccount();
  const { getTokenBalance } = useBalance();
  const [curTabIndex, setCurTabIndex] = useState(TabList['Deposit']);
  const [curCoin, setCurCoin] = useState({} as chainCoinListInfo);
  const [chainId, setChainId] = useState(() => {
    if (type === 'Deposit') return depositFirstChain.chainId;
    return withdrawFirstChain.chainId;
  });

  const [balance, setBalance] = useState<string | null>(null);
  const [balanceLoading, setBalanceLoading] = useState(false);

  // 最大值
  const handlerMax = useCallback(() => {
    if (!!balance && Decimal(balance).gt(0)) {
      setAmount(balance);
    }
  }, [balance]);

  // 获取余额
  const updateBalance = useCallback(
    async ({ chainId }: { chainId: number }) => {
      setBalanceLoading(true);
      const [err, res] = await tryit(getTokenBalance)({
        chainId,
        accountAddress: accountAddress as Address,
        tokenAddress: curCoin.contractAddr as Address,
        tokenDecimals: curCoin.coinSettleShowDecimal,
      });
      if (err) setBalance(null);
      else setBalance(res);
      setBalanceLoading(false);
    },
    [curCoin, accountAddress, getTokenBalance],
  );

  useEffect(() => {
    if (type) {
      setCurTabIndex(TabList[type]);
      setAmount('');
    }
  }, [type]);

  useEffect(() => {
    updateBalance({ chainId });
  }, [chainId, updateBalance]);

  return (
    <Dialog
      {...props}
      footer={Object.entries(TabList).map(([label, value]) =>
        curTabIndex === value ? <Button size="large">{label}</Button> : null,
      )}
    >
      <StyledTabs value={curTabIndex} onChange={setCurTabIndex} tabs={TabList} />
      <Box className="flex w-90 flex-col gap-y-4 py-4">
        {type === 'Deposit' ? (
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
            }}
            onCoinChange={(coin) => {
              setCurCoin(coin);
            }}
          />
        )}

        <Box className="flex gap-x-1">
          <Typography variant="body3" className="font-medium" color="textSecondary">
            Wallet Balance:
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
        <ClearableTextfield
          label="Amount"
          value={amount}
          numberOpts={{
            decimals: curCoin?.coinSettleShowDecimal ?? 4,
          }}
          inputMode="decimal"
          onChange={(v) => {
            setAmount(v);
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
        <Box className="flex justify-between">
          <Typography color="textSecondary" variant="subtitle2">
            Arrival Time
          </Typography>
          <Typography variant="subtitle2">≈3 min</Typography>
        </Box>
      </Box>
    </Dialog>
  );
}
