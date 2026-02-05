import Button from '@mui/material/Button';

import { useUserData } from '@/stores/useUserData';

const LeverageButton = () => {
  const { lever } = useUserData();
  return (
    <Button color="tertiary" size="small" className="flex-1">
      {lever ? lever : 10}
    </Button>
  );
};

export default LeverageButton;
