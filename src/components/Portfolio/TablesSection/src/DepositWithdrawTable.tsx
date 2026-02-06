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
// import Typography from '@mui/material/Typography';

// import IconUSD1 from '@/assets/icons/icon-usd1.png';
// import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';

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
              <StyleThCell>Timer</StyleThCell>
              <StyleThCell>User</StyleThCell>
              <StyleThCell>Action</StyleThCell>
              <StyleThCell>Amount</StyleThCell>
              <StyleThCell>Fee</StyleThCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <StyleTbCell>2026/02/05 14:52:08{'--createTime--'}</StyleTbCell>
              <StyleTbCell>0x4D9d08Cb...c23bb{'--address--'}</StyleTbCell>
              <StyleTbCell>Deposit{'--type--'}</StyleTbCell>
              <StyleTbCell>48.54{'--amount--'}</StyleTbCell>
              <StyleTbCell>0</StyleTbCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
    </StyledPaper>
  );
}
