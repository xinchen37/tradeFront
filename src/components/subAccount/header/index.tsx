import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import AddSubAccountDialog from '@/components/subAccount/subList/addSubAccountDialog.tsx';

export default function SubAccountHeader() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <Box>
        <Box className="flex items-end justify-between pt-8 pb-4">
          <Typography variant="h5" className="font-bold">
            Sub Account
          </Typography>

          <Box className="flex gap-x-2">
            <Button size="small" color="secondary" onClick={() => setIsDialogOpen(true)}>
              Add sub account
            </Button>
          </Box>
        </Box>
        <Box className="pb-4">
          <Typography className="text-[14px] text-[#999999]">
            You can create up to 10 independent sub-accounts, each supporting separate asset
            management and risk control with customizable leverage ratios and margin parameters.
            Funds can be transferred instantly between accounts, enabling efficient and flexible
            capital allocation.
          </Typography>
        </Box>
      </Box>
      <AddSubAccountDialog
        open={isDialogOpen}
        title={'Add sub account'}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  );
}
