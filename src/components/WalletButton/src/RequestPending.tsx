import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import IconBrand from '@/assets/icons/icon-brand.svg?react';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';

type Props = DialogProps;

export default function RequestPending({ ...props }: Props) {
  return (
    <Dialog {...props}>
      <Box className="flex w-[360px] flex-col items-center gap-y-2">
        <Box className="py-[21px]">
          <IconBrand className="h-12 w-12" />
        </Box>
        <Typography alignContent="center" variant="subtitle2">
          Request Connection
        </Typography>
      </Box>
    </Dialog>
  );
}
