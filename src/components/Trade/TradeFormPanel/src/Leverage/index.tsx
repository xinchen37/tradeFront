import { useState } from 'react';

import Button from '@mui/material/Button';

import ModifyLeverageDialog from '@/components/ModifyLeverageDialog';
import { useUserData } from '@/stores/useUserData';

const LeverageButton = () => {
  const { lever } = useUserData();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="tertiary" size="small" className="flex-1" onClick={() => setOpen(true)}>
        {lever ? lever : 10}x
      </Button>

      <ModifyLeverageDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default LeverageButton;
