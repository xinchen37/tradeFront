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

export default function FundingHistoryTable() {
  const { fundingHistory } = useTradeRecord();

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Coin</StyleThCell>
              <StyleThCell>Funding Rate</StyleThCell>
              <StyleThCell>Funding Fee</StyleThCell>
            </TableRow>
          </TableHead>
          {fundingHistory.length > 0 ? (
            <TableBody
              sx={{
                '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              }}
            >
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
              {fundingHistory.map((item) => (
                <TableRow>
                  <StyleTbCell key={item.id}>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.fundingTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{safeSplit(item.symbol, { index: 0 })}</StyleTbCell>

                  <StyleTbCell>
                    <Typography
                      variant="subtitle1"
                      color={Number(item.fundingFee) > 0 ? 'long' : 'short'}
                    >
                      {Number(item.fundingRate) * 100}%
                    </Typography>
                  </StyleTbCell>
                  <StyleTbCell>
                    <Typography
                      variant="subtitle1"
                      color={Number(item.fundingFee) > 0 ? 'long' : 'short'}
                    >
                      {formatNumber(item.fundingFee, { showPlus: true })}
                    </Typography>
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
