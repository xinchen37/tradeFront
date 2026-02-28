import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import IconUSD1 from '@/assets/icons/icon-usd1.png';
import { DepositBtn, WithdrawalBtn } from '@/components/DepositWithdrawalDialog/Button';
import NoTableData from '@/components/NoTableData';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import { useUserData } from '@/stores/useUserData';
import { formatNumber } from '@/utils/number';

export default function BalanceTable() {
  const { accountAssetList } = useUserData();
  return (
    <StyledPaper className="px-2">
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell width={'20%'}>Coin</StyleThCell>
              <StyleThCell width={'20%'}>Total Balance</StyleThCell>
              <StyleThCell width={'20%'}>Available Balance</StyleThCell>

              <StyleThCell width={'20%'} align="right">
                Actions
              </StyleThCell>
            </TableRow>
          </TableHead>

          {accountAssetList && accountAssetList.length > 0 ? (
            <TableBody
              sx={{
                '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              }}
            >
              {accountAssetList.map((item) => {
                // 计算总余额：avbAmount + frozenAmount
                const totalBalance = item.balanceDetails.reduce(
                  (sum, detail) =>
                    sum + (Number(detail.avbAmount) || 0) + (Number(detail.frozenAmount) || 0),
                  0,
                );
                const availableBalance = item.balanceDetails.reduce(
                  (sum, detail) => sum + (Number(detail.avbAmount) || 0),
                  0,
                );

                return (
                  <TableRow key={item.coin}>
                    <StyleTbCell>
                      <Box className="flex gap-x-2">
                        <Box component={'img'} src={IconUSD1} className="h-4 w-4" />
                        {item.coin}
                      </Box>
                    </StyleTbCell>
                    <StyleTbCell>{formatNumber(totalBalance)}</StyleTbCell>
                    <StyleTbCell>{formatNumber(availableBalance)}</StyleTbCell>

                    <StyleTbCell>
                      <Box className="flex justify-end gap-x-2">
                        <DepositBtn />
                        <WithdrawalBtn />
                      </Box>
                    </StyleTbCell>
                  </TableRow>
                );
              })}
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
