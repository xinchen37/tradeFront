import { useState } from 'react';

import Button from '@mui/material/Button';

import ModifyLeverageDialog from '@/components/ModifyLeverageDialog';
import { useUserData } from '@/stores/useUserData';

type Props = {
  max?: number;
  symbol: string;
  settleCoin?: string;
  positionValue?: string;
};

const LeverageButton = ({ max = 25, symbol, settleCoin = 'USDT', positionValue = '0' }: Props) => {
  const { lever } = useUserData();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="tertiary" size="small" className="flex-1" onClick={() => setOpen(true)}>
        {lever ? lever : 10}x
      </Button>

      <ModifyLeverageDialog
        positionValue={positionValue}
        amountDecimal={2}
        max={max}
        maxPositionAmt={'0'}
        settleCoin={settleCoin}
        symbol={symbol}
        lever={lever}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
      />
    </>
  );
};

export default LeverageButton;
