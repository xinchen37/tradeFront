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
import { safeSplit } from '@/utils/string';

export default function OrderHistoryTable() {
  const orderHistory = useTradeRecord((s) => s.orderHistory);

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Coin</StyleThCell>
              <StyleThCell>Type</StyleThCell>
              <StyleThCell>Side</StyleThCell>
              <StyleThCell>Filled/Size</StyleThCell>
              <StyleThCell>Avg/Price</StyleThCell>
              <StyleThCell>Tagger Conditions</StyleThCell>
              <StyleThCell>Reduce Only</StyleThCell>
              <StyleThCell>Post Only</StyleThCell>
              <StyleThCell>Status</StyleThCell>
            </TableRow>
          </TableHead>
          {orderHistory.length > 0 ? (
            <TableBody
              sx={{
                '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              }}
            >
              {orderHistory.map((item) => (
                <TableRow key={item.orderId}>
                  <StyleTbCell>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.createTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{safeSplit(item.symbol, { index: 0 })}</StyleTbCell>
                  <StyleTbCell>{item.isMarket ? 'Market' : 'Limit'}</StyleTbCell>
                  <StyleTbCell>
                    <Typography variant="subtitle1" color={item.isLong ? 'long' : 'short'}>
                      {item.isLong ? 'Long' : 'Short'}
                    </Typography>
                  </StyleTbCell>
                  <StyleTbCell>
                    {formatNumber(item.dealQuantity)}/{formatNumber(item.quantity)}
                  </StyleTbCell>
                  <StyleTbCell>-/{item.isMarket ? 'Market' : formatNumber(item.price)}</StyleTbCell>

                  <StyleTbCell>
                    <Box className="flex flex-col">
                      <Typography variant="body2" color={'long'} className="font-medium">
                        {formatNumber(item.tpTriggerPrice) || '-'}
                      </Typography>
                      <Typography variant="body2" color={'short'} className="font-medium">
                        {formatNumber(item.slTriggerPrice) || '-'}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>-</StyleTbCell>
                  <StyleTbCell>-</StyleTbCell>
                  <StyleTbCell>
                    {item.status}
                    {/*  21-完全成交、30-已取消*/}
                  </StyleTbCell>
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
