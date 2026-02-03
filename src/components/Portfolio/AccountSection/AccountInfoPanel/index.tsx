import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import { useAccount } from '@/hooks/useAccount';
import { useCommon } from '@/stores/common';
import { usePortfolio } from '@/stores/usePortfolio';
import { limitWords } from '@/utils';
import { formatNumber } from '@/utils';

export default function AccountInfoPanel() {
  // const { connection, isLogin, accountAddress, logout } = useAccount();
  const { accountAddress } = useAccount();
  const { hasNonMainUser } = useCommon();
  const { userOwnPortfolioInfo } = usePortfolio();
  const navigate = useNavigate();

  const changeRouter = () => {
    navigate({ pathname: '/subAccount' }, { replace: true });
  };
  return (
    <Box className="flex w-[480px] flex-col gap-y-6 p-6">
      <Box className="flex justify-between">
        <Box className="flex flex-col gap-y-2">
          <Typography variant="subtitle2">Account Balance</Typography>
          <Box className="flex gap-x-1">
            <Typography variant="h4" className="font-bold" color="primary">
              600.00
            </Typography>
            <Typography variant="h4" className="font-bold">
              USD1
            </Typography>
          </Box>
          <Typography color="long" variant="subtitle1">
            +0.00 (+0.00%)
          </Typography>
        </Box>
        {hasNonMainUser ? (
          <Button size="small" color="tertiary">
            {limitWords(accountAddress as string, 6, -4)}
            <Box className="ml-1 flex h-4 w-4 items-center justify-center">
              <IconChevronOutline />
            </Box>
          </Button>
        ) : (
          <Button size="small" color="tertiary" onClick={() => changeRouter()}>
            <Box className="ml-1 flex h-4 items-center justify-center">Create Sub Account</Box>
          </Button>
        )}
      </Box>
      <Divider className="border-[#6666664D]" />
      <Box className="flex flex-col gap-y-2">
        <Box className="flex items-center gap-x-1">
          <Typography variant="subtitle2" color="textSecondary">
            Fee (Maker / Taker)
          </Typography>

          <Typography variant="tag" color="primary" className="font-medium">
            VIP
          </Typography>
        </Box>
        <Typography variant="h5" className="font-medium">
          {formatNumber(userOwnPortfolioInfo?.makerFee ?? '0', {
            decimals: 2,
          })}
          % /{' '}
          {formatNumber(userOwnPortfolioInfo?.takerFee ?? '0', {
            decimals: 2,
          })}
          %
        </Typography>
      </Box>

      <Divider className="border-[#6666664D]" />
      <Box>
        <Box className="flex flex-col gap-y-4">
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              PnL(7D)
            </Typography>
            <Typography variant="subtitle2">
              +
              {formatNumber(userOwnPortfolioInfo?.pnl7Day ?? '0', {
                decimals: 2,
              })}{' '}
              (+
              {formatNumber(userOwnPortfolioInfo?.pnlChangeRate ?? '0', {
                decimals: 2,
              })}
              %)
            </Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Volume(7D)
            </Typography>
            <Typography variant="subtitle2">
              {formatNumber(userOwnPortfolioInfo?.volume7Day ?? '0', {
                decimals: 2,
              })}{' '}
              USD1
            </Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Volume(14D)
            </Typography>
            <Typography variant="subtitle2">
              {' '}
              {formatNumber(userOwnPortfolioInfo?.volume14Day ?? '0', {
                decimals: 2,
              })}{' '}
              USD1
            </Typography>
          </Box>
          <Divider className="border-[#6666664D]" />
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Total Volume
            </Typography>
            <Typography variant="subtitle2">
              {' '}
              {formatNumber(userOwnPortfolioInfo?.totalVolume ?? '0', {
                decimals: 2,
              })}{' '}
              USD1
            </Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Total Deposit
            </Typography>
            <Typography variant="subtitle2">
              {formatNumber(userOwnPortfolioInfo?.totalDeposit ?? '0', {
                decimals: 2,
              })}{' '}
              USD1
            </Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Total Withdraw
            </Typography>
            <Typography variant="subtitle2">
              {formatNumber(userOwnPortfolioInfo?.totalWithdraw ?? '0', {
                decimals: 2,
              })}{' '}
              USD1
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
