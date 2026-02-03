import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';
import { useCommon } from '@/stores/common';

export default function PortfolioHeader() {
  const { hasNonMainUser } = useCommon();

  return (
    <Box className="flex items-end justify-between pt-8 pb-4">
      <Typography variant="h5" className="font-bold">
        Portfolio
      </Typography>
      <Box className="flex gap-x-2">
        <DepositBtn />
        <WithdrawalBtn />
        {hasNonMainUser ? (
          <Button size="small" color="tertiary">
            Transfer
          </Button>
        ) : null}
      </Box>
    </Box>
  );
}
