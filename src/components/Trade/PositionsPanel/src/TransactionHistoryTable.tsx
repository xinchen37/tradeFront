import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import NoTableData from '@/components/NoTableData';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import { useChainCoinList } from '@/stores/useChainCoinList';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { formatDate } from '@/utils/date';
import { formatNumber } from '@/utils/number';
import { limitWords } from '@/utils/string';

export default function TransactionHistoryTable() {
  const { transactionHistory } = useTradeRecord();

  const { chainCoinList } = useChainCoinList();

  const chainCoinMap = useMemo(() => {
    return new Map(chainCoinList.map((item) => [item.chainId, item]));
  }, [chainCoinList]);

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
            <TableBody
              sx={{
                '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              }}
            >
              {transactionHistory.map((item) => (
                <TableRow key={item.id}>
                  <StyleTbCell>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.createTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{item.logType}</StyleTbCell>

                  <StyleTbCell>
                    <Typography variant="subtitle1" color={item.positive ? 'long' : 'short'}>
                      {formatNumber(item.operateAmount, { showPlus: true })} {item.coin}
                    </Typography>
                  </StyleTbCell>

                  <StyleTbCell>{formatNumber(item.accountAmount)}</StyleTbCell>

                  <StyleTbCell>
                    {item.txHash && chainCoinMap.get(item.chainId)?.explorerUrl ? (
                      <Link
                        href={`${chainCoinMap.get(item.chainId)?.explorerUrl}/tx/${item.txHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {limitWords(item.txHash)}
                      </Link>
                    ) : (
                      <Typography variant="subtitle1">
                        {item.txHash ? limitWords(item.txHash) : item.symbol}
                      </Typography>
                    )}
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
