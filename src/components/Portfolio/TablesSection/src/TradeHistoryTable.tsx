import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

// import Typography from '@mui/material/Typography';

import IconUSD1 from '@/assets/icons/icon-usd1.png';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';

export default function TradeHistoryTable() {
  return (
    <StyledPaper className="px-2">
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Symbol</StyleThCell>
              <StyleThCell>Role</StyleThCell>
              <StyleThCell>Filled Size</StyleThCell>
              <StyleThCell>Filled Price</StyleThCell>
              <StyleThCell>Fee</StyleThCell>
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
              <StyleTbCell>Maker</StyleTbCell>
              <StyleTbCell>1.00 SOL</StyleTbCell>
              <StyleTbCell>233,251.00</StyleTbCell>
              <StyleTbCell>0.0792600 USD1</StyleTbCell>
              <StyleTbCell>
                <Box className="flex justify-end gap-x-2">+0.0792600 USD1</Box>
              </StyleTbCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </StyledPaper>
  );
}
