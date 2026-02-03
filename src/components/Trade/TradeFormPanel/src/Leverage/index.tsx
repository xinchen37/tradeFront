import Button from '@mui/material/Button';

import { useTradeOrder } from '@/stores/useTradeOrder';

const LeverageButton = () => {
  const { lever } = useTradeOrder();
  return (
    <Button color="tertiary" size="small" className="flex-1">
      {lever ? lever : 10}
    </Button>
  );
};

export default LeverageButton;
