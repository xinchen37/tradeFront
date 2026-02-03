import { Box, Typography } from '@mui/material';

import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';

const AccountSummary = () => {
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
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Fee Rate
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
export default AccountSummary;
