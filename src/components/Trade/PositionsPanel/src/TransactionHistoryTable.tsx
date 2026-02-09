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

export default function TransactionHistoryTable() {
  const { transactionHistory } = useTradeRecord();

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>

              <StyleThCell>Type</StyleThCell>
              <StyleThCell>Amount</StyleThCell>
              <StyleThCell>Balance</StyleThCell>
              <StyleThCell>Note</StyleThCell>
            </TableRow>
          </TableHead>
          {transactionHistory.length > 0 ? (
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
              {transactionHistory.map((item) => (
                <TableRow>
                  <StyleTbCell key={item.transferSide}>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {/* {formatDate(Number(item.fundingTime), 'YYYY-MM-DD HH:mm:ss')} */}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{item.fromAccountType}</StyleTbCell>

                  <StyleTbCell>{item.transferAmt}</StyleTbCell>

                  <StyleTbCell>{'Balance'}</StyleTbCell>
                  <StyleTbCell>{'note'}</StyleTbCell>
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
