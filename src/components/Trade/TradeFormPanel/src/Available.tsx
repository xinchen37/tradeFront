import { useMemo } from 'react';

import { Typography } from '@mui/material';
import Box from '@mui/material/Box';

import IconClearTextField from '@/assets/icons/icon-clear-text-field.svg?react';
import { formatNumber } from '@/utils/number';

type AvailableProps = {
  availableAmt?: string | null;
  isLogin: boolean;
  decimals?: number;
  iconName?: string;
};

const Available = ({ availableAmt, isLogin, iconName, decimals = 2 }: AvailableProps) => {
  const avbAmtFormat = useMemo(() => {
    if (!isLogin) return;
    const amt = formatNumber(availableAmt ?? '0', { decimals: decimals });
    return amt;
  }, [availableAmt, isLogin, decimals]);
  return (
    <Box className="flex gap-x-1">
      <Typography variant="body3" className="text-text-secondary font-medium">
        Available:
      </Typography>
      {isLogin ? (
        <>
          {' '}
          <Typography variant="body3" className="font-medium">
            {avbAmtFormat} {iconName}
          </Typography>
          <IconClearTextField className="rotate-45 cursor-pointer" />
        </>
      ) : (
        <Typography variant="body3" className="text-text-secondary font-medium">
          -
        </Typography>
      )}
    </Box>
  );
};
export default Available;
