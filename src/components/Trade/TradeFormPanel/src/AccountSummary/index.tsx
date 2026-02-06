import { Box, Typography } from '@mui/material';

import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';
import DisplayValue from '@/components/DisplayValue';
import { useAccount } from '@/hooks/useAccount';
import { formatNumber } from '@/utils/number';

const AccountSummary = ({
  amountDecimal = 2,
  settleCoin,
}: {
  amountDecimal?: number;
  settleCoin: string;
}) => {
  const { totalEquity, totalPnl } = useAccount();

  return (
    <Box className="flex flex-col gap-y-4">
      <Box className="flex justify-between">
        <Typography variant="button">account</Typography>
        <Box className="flex gap-x-2">
          <DepositBtn />
          <WithdrawalBtn />
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Total Equity
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={totalEquity}>
            {formatNumber(totalEquity ?? '0', { decimals: amountDecimal })} {settleCoin}
          </DisplayValue>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Unrealized P&L
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={totalPnl}>
            <Typography
              component={'span'}
              variant="subtitle2"
              color={Number(totalPnl) > 0 ? 'long' : Number(totalPnl) < 0 ? 'short' : ''}
            >
              {formatNumber(totalPnl ?? '0', { decimals: amountDecimal })}{' '}
            </Typography>
            {settleCoin}
          </DisplayValue>
        </Box>
      </Box>
    </Box>
  );
};
export default AccountSummary;
