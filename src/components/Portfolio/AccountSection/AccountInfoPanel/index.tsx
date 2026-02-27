import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

import type { CommonUserListResponse } from '@/api/common/common-dto';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import { COIN, COIN_DECIMAL } from '@/common/config';
import { useAccount } from '@/hooks/useAccount';
import { useCommon } from '@/stores/common';
import { usePortfolio } from '@/stores/usePortfolio';
import { limitWords } from '@/utils';
import { Decimal, formatNumber } from '@/utils';

export default function AccountInfoPanel() {
  const { accountAddress, isLogin } = useAccount();
  const { hasNonMainUser, userListData, updateCurPortfolioInfo } = useCommon();
  const { userOwnPortfolioInfo, updateUserOwnPortfolioInfo } = usePortfolio();

  const navigate = useNavigate();
  // const [toAccount, setToAccount] = useState(accountAddress);
  type AccountIdentifier = `0x${string}` | string;
  const [toAccount, setToAccount] = useState<AccountIdentifier>(accountAddress ?? '');
  const [activeAccount, setActiveAccount] = useState<CommonUserListResponse | null>(null);

  useEffect(() => {
    if (accountAddress) {
      setToAccount(accountAddress);
    }
  }, [accountAddress]);

  useEffect(() => {
    if (accountAddress && Array.isArray(userListData)) {
      const currentUser = userListData.find((user) => user.name === accountAddress);
      setActiveAccount(currentUser || null);
    }
  }, [accountAddress, userListData]);
  //  跳转添加子账户
  const changeRouter = () => {
    navigate({ pathname: '/subAccount' }, { replace: true });
  };
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleSelectSubAccount = async (account: CommonUserListResponse) => {
    setToAccount(account.name);
    await updateUserOwnPortfolioInfo({
      userName: account.name || '',
      isMain: account.isMain,
    }); // 调用异步方法
    handleClose();
    updateCurPortfolioInfo(account);
  };
  const isAddress = (str: string) => /^0x[a-fA-F0-9]{40}$/.test(str);

  return (
    <Box className="flex w-120 flex-col gap-y-6 p-6">
      <Box className="flex justify-between">
        <Box className="flex flex-col gap-y-2">
          <Typography variant="subtitle2">Account Balance</Typography>
          <Box className="flex gap-x-1">
            {isLogin ? (
              <Typography variant="h4" className="font-bold" color="primary">
                {formatNumber(userOwnPortfolioInfo?.accountBalance ?? '0', {
                  decimals: COIN_DECIMAL,
                })}
              </Typography>
            ) : (
              <Typography variant="h4" className="font-bold">
                -
              </Typography>
            )}
            <Typography variant="h4" className="font-bold">
              {COIN}
            </Typography>
          </Box>
          {isLogin ? (
            <Typography
              color={Number(userOwnPortfolioInfo?.dayStartBalance) < 0 ? 'short' : 'long'}
              variant="subtitle1"
            >
              +
              {formatNumber(userOwnPortfolioInfo?.dayStartBalance ?? '0', {
                decimals: COIN_DECIMAL,
              })}{' '}
              (+{' '}
              {formatNumber(
                Decimal.mul(userOwnPortfolioInfo?.accBalChangeRate || '0', 100) ?? '0',
                {
                  decimals: COIN_DECIMAL,
                },
              )}
              %)
            </Typography>
          ) : (
            <Typography variant="subtitle2">-</Typography>
          )}
        </Box>
        {hasNonMainUser ? (
          <Button size="small" color="tertiary" onClick={(event) => handleClick(event)}>
            {/* {limitWords(accountAddress as string, 6, -4)} */}
            {isAddress(toAccount ?? '') ? limitWords(toAccount ?? '', 6, -4) : toAccount}
            <Box className="ml-1 flex h-4 w-4 items-center justify-center">
              <IconChevronOutline />
            </Box>
          </Button>
        ) : (
          <Button disabled={!isLogin} size="small" color="tertiary" onClick={() => changeRouter()}>
            <Box className="ml-1 flex h-4 items-center justify-center">Create Sub Account</Box>
          </Button>
        )}
      </Box>
      <Popover anchorEl={anchorEl} open={open} onClose={handleClose}>
        <Box className="bg-layer-dark flex flex-col rounded-lg px-4 py-2">
          {userListData?.map((account) => (
            <Box
              key={account.name}
              className="cursor-pointer py-2 hover:bg-[#333]"
              onClick={() => {
                handleSelectSubAccount(account);
                handleClose(); // 关闭 Popover
              }}
            >
              <Typography className="text-[12px]">
                {isAddress(account.name ?? '')
                  ? limitWords(account.name ?? '', 6, -4)
                  : account.name}
              </Typography>
            </Box>
          ))}
        </Box>
      </Popover>
      <Divider className="border-[#6666664D]" />
      <Box className="flex flex-col gap-y-2">
        <Box className="flex items-center gap-x-1">
          <Typography variant="subtitle2" color="textSecondary">
            Fee (Maker / Taker)
          </Typography>

          {isLogin && activeAccount?.userLevel ? (
            <Typography variant="tag" color="primary" className="font-medium">
              VIP{activeAccount?.userLevel}
            </Typography>
          ) : null}
        </Box>
        {isLogin ? (
          <Typography variant="h5" className="font-medium">
            {Decimal.mul(userOwnPortfolioInfo?.makerFee || '0', 100).toFixed()}% /{' '}
            {Decimal.mul(userOwnPortfolioInfo?.takerFee || '0', 100).toFixed()}%
          </Typography>
        ) : (
          <Typography variant="h5" className="font-medium">
            - / -
          </Typography>
        )}
      </Box>

      <Divider className="border-[#6666664D]" />
      <Box>
        <Box className="flex flex-col gap-y-4">
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              PnL(7D)
            </Typography>
            {isLogin ? (
              <Typography variant="subtitle2">
                +
                {formatNumber(userOwnPortfolioInfo?.pnl7Day ?? '0', {
                  decimals: COIN_DECIMAL,
                })}{' '}
                (+
                {formatNumber(userOwnPortfolioInfo?.pnlChangeRate ?? '0', {
                  decimals: COIN_DECIMAL,
                })}
                %)
              </Typography>
            ) : (
              <Typography variant="subtitle2">-</Typography>
            )}
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Volume(7D)
            </Typography>
            <Typography variant="subtitle2">
              {isLogin
                ? `${formatNumber(userOwnPortfolioInfo?.volume7Day ?? '0', {
                    decimals: COIN_DECIMAL,
                  })} ${COIN}`
                : '-'}
            </Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Volume(14D)
            </Typography>
            <Typography variant="subtitle2">
              {' '}
              {isLogin
                ? `${formatNumber(userOwnPortfolioInfo?.volume14Day ?? '0', {
                    decimals: COIN_DECIMAL,
                  })} ${COIN}`
                : '-'}
            </Typography>
          </Box>
          <Divider className="border-[#6666664D]" />
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Total Volume
            </Typography>
            <Typography variant="subtitle2">
              {' '}
              {isLogin
                ? `${formatNumber(userOwnPortfolioInfo?.totalVolume ?? '0', {
                    decimals: COIN_DECIMAL,
                  })} ${COIN}`
                : '-'}{' '}
            </Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Total Deposit
            </Typography>
            <Typography variant="subtitle2">
              {isLogin
                ? `${formatNumber(userOwnPortfolioInfo?.totalDeposit ?? '0', {
                    decimals: COIN_DECIMAL,
                  })} ${COIN}`
                : '-'}
            </Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Total Withdraw
            </Typography>
            <Typography variant="subtitle2">
              {isLogin
                ? `${formatNumber(userOwnPortfolioInfo?.totalWithdraw ?? '0', {
                    decimals: COIN_DECIMAL,
                  })} ${COIN}`
                : '-'}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
