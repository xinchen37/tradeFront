import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import ClearableTextField, { type Props } from '@/components/ClearableTextField';

type TradeInputProps = Props;

const TradeInput = ({ ...props }: TradeInputProps) => {
  return (
    <ClearableTextField
      {...props}
      slotProps={{
        input: {
          endAdornment: (
            <Box className="flex items-center">
              <Box className="inline-flex items-center gap-x-2">
                <Typography color="primary" className="cursor-pointer font-medium">
                  Mid
                </Typography>
                <Divider className="border-layer h-3" orientation="vertical" />
                <Typography className="font-medium">USD1</Typography>
              </Box>
              <Box className="inline-flex cursor-pointer items-center gap-x-2">
                <Typography className="font-medium">BTC</Typography>
                <IconChevronOutline />
              </Box>
            </Box>
          ),
        },
      }}
    />
  );
};

export default TradeInput;
