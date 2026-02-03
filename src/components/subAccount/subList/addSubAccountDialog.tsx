import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import ClearableTextfield from '@/components/ClearableTextField';
// import Typography from '@mui/material/Typography';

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
      <Box className="flex w-[360px] flex-col items-center gap-y-2 pt-4 pb-4">
        <ClearableTextfield
          label={<Box className="flex items-center gap-x-2">Sub1's name</Box>}
          fullWidth
          value={inputValue}
          onChange={handleChange}
        />
      </Box>
      <Box className="flex gap-x-4">
        <Button color="inherit" size="large">
          Cancel
        </Button>
        <Button color="primary" size="large">
          Confirm
        </Button>
      </Box>
    </Dialog>
  );
}
