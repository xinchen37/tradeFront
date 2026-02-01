import { useState } from 'react';

import Button from '@mui/material/Button';

import DepositWithdrawalDialog from '@/components/DepositWithdrawalDialog';

export const DepositBtn = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        size="small"
        color="secondary"
        onClick={() => {
          setOpen(true);
        }}
      >
        Deposit
      </Button>

      <DepositWithdrawalDialog open={open} type={'Deposit'} onClose={() => setOpen(false)} />
    </>
  );
};

export const WithdrawalBtn = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        size="small"
        color="tertiary"
        onClick={() => {
          setOpen(true);
        }}
      >
        withdraw
      </Button>

      <DepositWithdrawalDialog open={open} type={'Withdraw'} onClose={() => setOpen(false)} />
    </>
  );
};
