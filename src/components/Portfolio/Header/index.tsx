import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';
import TransferDialog from '@/components/subAccount/subList/TransferDialog.tsx';
import { useCommon } from '@/stores/common';

export default function PortfolioHeader() {
  const { hasNonMainUser } = useCommon();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedItem] = useState(null);

  return (
    <>
      <Box className="flex items-end justify-between pt-8 pb-4">
        <Typography variant="h5" className="font-bold">
          Portfolio
        </Typography>
        <Box className="flex gap-x-2">
          <DepositBtn />
          <WithdrawalBtn />
          {hasNonMainUser ? (
            // <Button size="small" color="tertiary">
            //   Transfer
            // </Button>
            <Button
              size="small"
              color="tertiary"
              onClick={() => {
                setIsDialogOpen(true); // 打开 Popover
              }}
            >
              Transfer
            </Button>
          ) : null}
        </Box>
      </Box>
      <TransferDialog
        open={isDialogOpen}
        title={'Transfer'}
        data={selectedItem}
        onClose={() => {
          setIsDialogOpen(false);
        }}
      />
    </>
  );
}
