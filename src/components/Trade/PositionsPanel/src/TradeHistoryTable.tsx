import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import NoTableData from '@/components/NoTableData';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { formatDate } from '@/utils/date';
import { formatNumber } from '@/utils/number';

export default function TradeHistoryTable() {
  const { orderTradeHistory } = useTradeRecord();

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Role</StyleThCell>
              <StyleThCell>Symbol</StyleThCell>
              <StyleThCell>Side</StyleThCell>
              <StyleThCell>Filled Size</StyleThCell>
              <StyleThCell>Filled Price</StyleThCell>
              <StyleThCell>Fee</StyleThCell>
            </TableRow>
          </TableHead>
          {orderTradeHistory.length > 0 ? (
            <TableBody
              sx={{
                '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              }}
            >
              {orderTradeHistory.map((item) => (
                <TableRow key={`${item.orderId}_${item.fillTime}`}>
                  <StyleTbCell>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.fillTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{item.isTaker ? 'Taker' : 'Maker'}</StyleTbCell>
                  <StyleTbCell>{item.symbol}</StyleTbCell>

                  <StyleTbCell>
                    <Typography variant="subtitle1" color={item.isLong ? 'long' : 'short'}>
                      {item.isLong ? 'Long' : 'Short'}
                    </Typography>
                  </StyleTbCell>
                  <StyleTbCell>{formatNumber(item.quantity) || '-'}</StyleTbCell>

                  <StyleTbCell>{formatNumber(item.averagePrice) || '-'}</StyleTbCell>
                  <StyleTbCell>{formatNumber(item.feeAmount) || '-'}</StyleTbCell>
                </TableRow>
              ))}
            </TableBody>
          ) : (
            <caption>
              {' '}
              <NoTableData />
            </caption>
          )}
        </Table>
      </TableContainer>
    </StyledPaper>
  );
}
