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
import { safeSplit } from '@/utils/string';

// import { formatNumber } from '@/utils/number';

export default function ClosePLTable() {
  const { realizedPnlList } = useTradeRecord();

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>

              <StyleThCell>Symbol</StyleThCell>
              <StyleThCell>Side</StyleThCell>
              <StyleThCell>Filled Size</StyleThCell>
              <StyleThCell>Closed P&L</StyleThCell>
              <StyleThCell>Entry Price</StyleThCell>
              <StyleThCell>Filled Price</StyleThCell>
              <StyleThCell>Open Fee</StyleThCell>
              <StyleThCell>Close Fee</StyleThCell>
              <StyleThCell>Funding Fee</StyleThCell>
            </TableRow>
          </TableHead>
          {realizedPnlList.length > 0 ? (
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
                <StyleTbCell>116,625.5</StyleTbCell>
                <StyleTbCell>116,625.5</StyleTbCell>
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
                <StyleTbCell>233,251.00</StyleTbCell>
                <StyleTbCell>233,251.00</StyleTbCell>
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
              </TableRow>
              {realizedPnlList.map((item) => (
                <TableRow key={item.id}>
                  <StyleTbCell>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.realizedTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{safeSplit(item.symbol, { index: 0 })}</StyleTbCell>
                  <StyleTbCell></StyleTbCell>

                  <StyleTbCell>{item.quantity}</StyleTbCell>

                  <StyleTbCell>{item.profitLoss}</StyleTbCell>
                  <StyleTbCell>{item.openPrice}</StyleTbCell>
                  <StyleTbCell>{item.closePrice}</StyleTbCell>
                  <StyleTbCell>{'open fee'}</StyleTbCell>
                  <StyleTbCell>{item.openPrice}</StyleTbCell>
                  <StyleTbCell>{item.fee}</StyleTbCell>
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
