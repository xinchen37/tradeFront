import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

// import Typography from '@mui/material/Typography';

import IconUSD1 from '@/assets/icons/icon-usd1.png';
import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';

export default function OpenOrderTable() {
  return (
    <StyledPaper className="px-2">
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Coin</StyleThCell>
              <StyleThCell>Type</StyleThCell>
              <StyleThCell>Filled/Size</StyleThCell>
              <StyleThCell>Price</StyleThCell>
              <StyleThCell>Trigger Conditions</StyleThCell>
              <StyleThCell>Reduce Only</StyleThCell>
              <StyleThCell>Post Only</StyleThCell>
              <StyleThCell>TP/SL</StyleThCell>
              <StyleThCell align="right">Actions</StyleThCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <StyleTbCell>2021-11-22 13:00:45</StyleTbCell>
              <StyleTbCell>
                <Box className="flex gap-x-2">
                  <Box component={'img'} src={IconUSD1} className="h-4 w-4" />
                  USD1
                </Box>
              </StyleTbCell>
              <StyleTbCell>Limit</StyleTbCell>
              <StyleTbCell>0.00 SOL 10.10 SOL</StyleTbCell>

              <StyleTbCell>198.15</StyleTbCell>
              <StyleTbCell>-</StyleTbCell>
              <StyleTbCell>Yes</StyleTbCell>
              <StyleTbCell>No</StyleTbCell>
              <StyleTbCell>210.00 178.00</StyleTbCell>
              <StyleTbCell>
                <Box className="flex justify-end gap-x-2">
                  <DepositBtn />
                  <WithdrawalBtn />
                </Box>
              </StyleTbCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </StyledPaper>
  );
}
