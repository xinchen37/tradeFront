// import Box from '@mui/material/Box';
import { useEffect, useState } from 'react';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

// BizChainHistoryResponse,
import type { chainHistoryRecords } from '@/api/biz/biz-dto';
import { bizChainHistory } from '@/api/biz/index';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
// import { useAccount } from '@/hooks/useAccount';
import { formatNumber } from '@/utils';

// import Typography from '@mui/material/Typography';
// const { isLogin } = useAccount();

// Decimal,
export default function DepositWithdrawTable() {
  const [historyData, setHistoryData] = useState<chainHistoryRecords[]>([]);
  useEffect(() => {
    const fetchHistoryData = async () => {
      try {
        const response = await bizChainHistory({});
        setHistoryData(response?.data.records || []);
        console.log('historyData', historyData);
      } catch (error) {
        console.error('Failed to fetch history data:', error);
      }
    };

    fetchHistoryData();
  }, []);
  return (
    <StyledPaper className="px-2">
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
          <TableBody>
            {historyData?.map((item) => (
              <TableRow key={item.chainId}>
                <StyleTbCell>{item.createTime}</StyleTbCell>
                <StyleTbCell>{item.type == 1 ? 'Deposit' : 'Withdraw'}</StyleTbCell>
                <StyleTbCell>
                  {' '}
                  {formatNumber(item.amount ?? '0', {
                    decimals: 2,
                  })}
                </StyleTbCell>
                <StyleTbCell>{item.status == 1 ? 'Success' : 'Fail'}</StyleTbCell>
                <StyleTbCell>{item.network}</StyleTbCell>
                <StyleTbCell>{item.transHash}</StyleTbCell>
              </TableRow>
            ))}
            {/* <TableRow>
              <StyleTbCell>2026/02/05 14:52:08{'--createTime--'}</StyleTbCell>
              <StyleTbCell>Deposit{'--type--'}</StyleTbCell>
              <StyleTbCell>48.54{'--amount--'}</StyleTbCell>
              <StyleTbCell>Success{'--status--0-已签名 1-成功 2-失败'}</StyleTbCell>
              <StyleTbCell>Success{'--network--'}</StyleTbCell>
              <StyleTbCell>{'--transHash--'}</StyleTbCell>
            </TableRow> */}
          </TableBody>
        </Table>
      </TableContainer>
    </StyledPaper>
  );
}
