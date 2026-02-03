import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import change from '@/assets/images/change.png';
import ClearableTextfield from '@/components/ClearableTextField';
// import IconBrand from '@/assets/icons/icon-brand.svg?react';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';

type Props = DialogProps;

export default function AddSubAccount({ ...props }: Props) {
  const [inputValue, setInputValue] = useState('');
  const handleChange = (value: string) => {
    setInputValue(value);
  };
  return (
    <Dialog {...props}>
      <Box
        className="flex w-[360px] flex-col gap-y-2 pt-4 pb-4"
        style={{
          position: 'relative',
        }}
      >
        <Box className="border-layer flex h-[63px] w-full flex-col justify-center gap-y-2 rounded-lg border pl-4">
          <Typography className="text-[12px] text-[#999999]">From</Typography>
          <Typography className="text-[14px]">Main Account</Typography>
        </Box>
        <Box
          className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-lg"
          style={{
            backgroundColor: '#FDDF1C',
            position: 'absolute',
            right: 24,
            top: 60,
          }}
        >
          <Box component={'img'} src={change} className="w-[20px] shrink-0 grow-0 select-none" />
        </Box>
        <Box className="border-layer flex h-[63px] w-full flex-col justify-center gap-y-2 rounded-lg border pl-4">
          <Typography className="text-[12px] text-[#999999]">To</Typography>
          <Box className="flex gap-x-2">
            <Box className="border-layer flex w-[32px] items-center justify-center rounded-sm border">
              <Typography className="text-[10px] text-[#999999]">Sub1</Typography>
            </Box>
            <Typography className="text-[14px]">Main Account</Typography>
          </Box>
        </Box>
        <Typography className="item-center mt-4 flex gap-x-1 text-[14px] text-[#999999]">
          Available: <Typography className="text-[#fff]"> 100,000 USD1</Typography>
        </Typography>

        <ClearableTextfield
          label={<Box className="flex items-center gap-x-2">Amount</Box>}
          fullWidth
          value={inputValue}
          onChange={handleChange}
          slotProps={{
            input: {
              endAdornment: (
                <Box className="cursor-pointer">
                  <Typography className="text-[14px] text-[#FDDF1C]">Max</Typography>
                </Box>
              ),
            },
          }}
        />
      </Box>
      <Box className="flex gap-x-4">
        <Button color="primary" className="flex-1" size="large">
          Confirm
        </Button>
      </Box>
    </Dialog>
  );
}
