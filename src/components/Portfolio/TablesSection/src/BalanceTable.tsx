import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import IconUSD1 from '@/assets/icons/icon-usd1.png';
import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';

export default function BalanceTable() {
  return (
    <StyledPaper className="px-2">
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell width={'20%'}>Coin</StyleThCell>
              <StyleThCell width={'20%'}>Total Balance</StyleThCell>
              <StyleThCell width={'20%'}>Available Balance</StyleThCell>
              <StyleThCell width={'20%'}>PNL</StyleThCell>
              <StyleThCell width={'20%'} align="right">
                Actions
              </StyleThCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <StyleTbCell>
                <Box className="flex gap-x-2">
                  <Box component={'img'} src={IconUSD1} className="h-4 w-4" />
                  USD1
                </Box>
              </StyleTbCell>
              <StyleTbCell>100,000</StyleTbCell>
              <StyleTbCell>233,251.00</StyleTbCell>
              <StyleTbCell>
                <Typography color="long" className="font-medium" variant="subtitle2">
                  +$116,018.0(2%)
                </Typography>
              </StyleTbCell>
              <StyleTbCell>
                <Box className="flex justify-end gap-x-2">
                  {/* <Button size="small" color="secondary">
                    Deposit
                  </Button> */}
                  <DepositBtn />
                  {/* <Button size="small" color="tertiary">
                    withdraw
                  </Button> */}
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
