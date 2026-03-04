import { useState } from 'react';

import Button from '@mui/material/Button';

import DepositWithdrawalDialog from '@/components/DepositWithdrawalDialog';
import { useAccount } from '@/hooks/user/useAccount';

export const DepositBtn = () => {
  const [open, setOpen] = useState(false);
  const { isLogin } = useAccount();
  return (
    <>
      <Button
        size="small"
        color="secondary"
        disabled={!isLogin}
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
  const { isLogin } = useAccount();
  return (
    <>
      <Button
        size="small"
        color="tertiary"
        disabled={!isLogin}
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
