import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import TransferDialog from '@/components/subAccount/subList/TransferDialog.tsx';
import { useUserData } from '@/stores/useUserData';
import { formatNumber } from '@/utils';

export default function SubAccountList() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { subAccountBalanceList } = useUserData();
  // 判断是否有数据
  const hasNonPrimaryUser = subAccountBalanceList.some((item) => item.userType !== 1);
  const nonPrimaryUsers = subAccountBalanceList.filter((item) => item.userType !== 1);

  const [selectedItem, setSelectedItem] = useState(null);
  return (
    <>
      <Box className="border-layer flex flex-col overflow-hidden rounded-2xl border">
        {hasNonPrimaryUser ? (
          <StyledPaper className="px-2">
            <TableContainer>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <StyleThCell width={'25%'}>Account Name</StyleThCell>
                    <StyleThCell width={'25%'}>Account Balance</StyleThCell>
                    <StyleThCell width={'25%'}>Available Balance</StyleThCell>
                    <StyleThCell width={'25%'} align="right">
                      Actions
                    </StyleThCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {nonPrimaryUsers.map((item, index) => (
                    <TableRow key={index}>
                      <StyleTbCell>
                        <Box className="flex gap-x-2">
                          <Box className="border-layer flex w-[32px] items-center justify-center rounded-sm border">
                            <Typography className="text-[10px] text-[#999999]">
                              sub{index + 1}
                            </Typography>
                          </Box>
                          <Typography className="">{item.userName}</Typography>
                        </Box>
                      </StyleTbCell>
                      <StyleTbCell>
                        {formatNumber(
                          item.balances?.reduce(
                            (total, balance) =>
                              total +
                              balance.balanceDetails.reduce(
                                (sum, detail) =>
                                  sum +
                                  (Number(detail.avbAmount) || 0) +
                                  (Number(detail.frozenAmount) || 0),
                                0,
                              ),
                            0,
                          ) || 0,
                          { decimals: 0 },
                        )}
                      </StyleTbCell>
                      <StyleTbCell>
                        {' '}
                        {formatNumber(
                          item.balances?.reduce(
                            (total, balance) =>
                              total +
                              balance.balanceDetails.reduce(
                                (sum, detail) => sum + (Number(detail.avbAmount) || 0),
                                0,
                              ),
                            0,
                          ) || 0,
                          { decimals: 0 },
                        )}
                      </StyleTbCell>
                      <StyleTbCell>
                        <Box className="flex justify-end gap-x-2">
                          <Button
                            size="small"
                            color="tertiary"
                            onClick={() => {
                              setSelectedItem(item); // 将当前 item 保存到状态中
                              setIsDialogOpen(true); // 打开 Popover
                            }}
                          >
                            Transfer
                          </Button>
                        </Box>
                      </StyleTbCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </StyledPaper>
        ) : (
          <Box className="w-full p-10 text-center text-[#999]"> No data available.</Box>
        )}
      </Box>
      <TransferDialog
        open={isDialogOpen}
        title={'Transfer'}
        data={selectedItem}
        onClose={() => {
          setIsDialogOpen(false);
          setSelectedItem(null);
        }}
      />
    </>
  );
}
