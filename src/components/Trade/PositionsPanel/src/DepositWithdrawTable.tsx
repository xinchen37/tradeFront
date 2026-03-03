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

const status = new Map([
  [0, 'Signing'],
  [1, 'Success'],
  [2, 'Fail'],
]);

export default function TransactionHistoryTable() {
  const { chainHistory } = useTradeRecord();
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
              <StyleThCell>Status</StyleThCell>
              <StyleThCell>Network</StyleThCell>
              <StyleThCell>Txid</StyleThCell>
            </TableRow>
          </TableHead>
          {chainHistory.length > 0 ? (
            <TableBody
              sx={{
                '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              }}
            >
              {chainHistory.map((item) => (
                <TableRow key={item.transHash}>
                  <StyleTbCell>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.createTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{item.type === 1 ? 'Deposit' : 'Withdraw'}</StyleTbCell>

                  <StyleTbCell>
                    <Typography variant="subtitle1" color={item.type === 1 ? 'long' : 'short'}>
                      {item.type === 1 ? '+' : '-'}
                      {formatNumber(item.amount)} {item.coin}
                    </Typography>
                  </StyleTbCell>

                  <StyleTbCell>{status.get(item.status) || '-'}</StyleTbCell>

                  <StyleTbCell>{chainCoinMap.get(item.chainId)?.chainShowName || '-'} </StyleTbCell>

                  <StyleTbCell>
                    {chainCoinMap.get(item.chainId)?.explorerUrl ? (
                      <Link
                        href={`${chainCoinMap.get(item.chainId)?.explorerUrl}/tx/${item.transHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {limitWords(item.transHash)}
                      </Link>
                    ) : (
                      <Typography variant="subtitle1">{limitWords(item.transHash)}</Typography>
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
