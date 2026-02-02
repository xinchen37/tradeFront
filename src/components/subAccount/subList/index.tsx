import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import TransferDialog from '@/components/subAccount/subList/TransferDialog.tsx';

export default function SubAccountList() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    // min-h-[253px]

    <>
      <Box className="border-layer flex flex-col overflow-hidden rounded-2xl border">
        <StyledPaper className="px-2">
          <TableContainer>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <StyleThCell width={'25%'}>Account Name</StyleThCell>
                  <StyleThCell width={'25%'}>Account Balance</StyleThCell>
                  <StyleThCell width={'25%'}>Available Balance</StyleThCell>
                  <StyleThCell width={'25%'} align="right">
                    Actions
                  </StyleThCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <StyleTbCell>
                    <Box className="flex gap-x-2">
                      <Box className="border-layer flex w-[32px] items-center justify-center rounded-sm border">
                        <Typography className="text-[10px] text-[#999999]">USD1</Typography>
                      </Box>
                      <Typography className="">Nick'Account1</Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>100,000</StyleTbCell>
                  <StyleTbCell>
                    50,000
                    {/* <Typography>50,000</Typography> */}
                  </StyleTbCell>
                  <StyleTbCell>
                    <Box className="flex justify-end gap-x-2">
                      <Button size="small" color="tertiary" onClick={() => setIsDialogOpen(true)}>
                        Transfer
                      </Button>
                    </Box>
                  </StyleTbCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </StyledPaper>
      </Box>
      <TransferDialog
        open={isDialogOpen}
        title={'Add sub account'}
        onClose={() => setIsDialogOpen(false)}
      />
    </>
  );
}
