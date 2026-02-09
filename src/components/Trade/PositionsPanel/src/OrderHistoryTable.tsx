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

export default function OrderHistoryTable() {
  const { orderHistory } = useTradeRecord();

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Coin</StyleThCell>
              <StyleThCell>Type</StyleThCell>
              <StyleThCell>Filled/Size</StyleThCell>
              <StyleThCell>Avg/Price</StyleThCell>
              <StyleThCell>Trgger Conditions</StyleThCell>
              <StyleThCell>Reduce Only</StyleThCell>
              <StyleThCell>Post Only</StyleThCell>
              <StyleThCell>Status</StyleThCell>
            </TableRow>
          </TableHead>
          {orderHistory.length > 0 ? (
            <TableBody>
              <TableRow>
                <StyleTbCell>
                  <Box className="flex flex-col gap-y-1">
                    <Box className="flex items-center gap-x-1">
                      <Typography variant="subtitle1">{'BTC'}</Typography>
                      <Typography variant="tag" color="textDisabled">
                        Cro.
                      </Typography>
                    </Box>
                    <Typography variant="body2" color={'long'}>
                      long 10x
                    </Typography>
                  </Box>
                </StyleTbCell>
                <StyleTbCell>2</StyleTbCell>
                <StyleTbCell>233,251.00</StyleTbCell>
                <StyleTbCell>116,018.0</StyleTbCell>
                <StyleTbCell>116,625.5</StyleTbCell>
                <StyleTbCell>
                  <Box className="flex flex-col">
                    <Typography variant="body2" color={'long'} className="font-medium">
                      {'1214.00'}
                    </Typography>
                    <Typography variant="body2" color={'long'} className="font-medium">
                      {'0.52%'}
                    </Typography>
                  </Box>
                </StyleTbCell>
                <StyleTbCell>115,320.3</StyleTbCell>
                <StyleTbCell>23,325.1</StyleTbCell>
                <StyleTbCell>0</StyleTbCell>
              </TableRow>
              <TableRow>
                <StyleTbCell>
                  <Box className="flex flex-col gap-y-1">
                    <Box className="flex items-center gap-x-1">
                      <Typography variant="subtitle1">{'BTC'}</Typography>
                      <Typography variant="tag" color="textDisabled">
                        Cro.
                      </Typography>
                    </Box>
                    <Typography variant="body2" color={'long'}>
                      long 10x
                    </Typography>
                  </Box>
                </StyleTbCell>
                <StyleTbCell>2</StyleTbCell>
                <StyleTbCell>233,251.00</StyleTbCell>
                <StyleTbCell>116,018.0</StyleTbCell>
                <StyleTbCell>116,625.5</StyleTbCell>
                <StyleTbCell>
                  <Box className="flex flex-col">
                    <Typography variant="body2" color={'long'} className="font-medium">
                      {'1214.00'}
                    </Typography>
                    <Typography variant="body2" color={'long'} className="font-medium">
                      {'0.52%'}
                    </Typography>
                  </Box>
                </StyleTbCell>
                <StyleTbCell>115,320.3</StyleTbCell>
                <StyleTbCell>23,325.1</StyleTbCell>
                <StyleTbCell>0</StyleTbCell>
              </TableRow>
              {orderHistory.map((item) => (
                <TableRow>
                  <StyleTbCell key={item.orderId}>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.createTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{item.symbol}</StyleTbCell>
                  <StyleTbCell>{item.isMarket ? 'Market' : 'Limit'}</StyleTbCell>
                  <StyleTbCell>
                    {'0'}/{'0'}
                  </StyleTbCell>
                  <StyleTbCell>116,625.5</StyleTbCell>
                  <StyleTbCell>
                    <Box className="flex flex-col">
                      <Typography variant="body2" color={'long'} className="font-medium">
                        {'1214.00'}
                      </Typography>
                      <Typography variant="body2" color={'long'} className="font-medium">
                        {'0.52%'}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>115,320.3</StyleTbCell>
                  <StyleTbCell>23,325.1</StyleTbCell>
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
