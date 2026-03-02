// import { useState } from 'react';
import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
// import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { orderCancel } from '@/api/order';
import type { orderActiveOrderListResponse } from '@/api/order/order-dto';
import NoTableData from '@/components/NoTableData';
// import IconEditPencil from '@/assets/icons/icon-edit-pencil.svg?react';
// import IconPlus from '@/assets/icons/icon-plus.svg?react';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { formatDate } from '@/utils/date';
import { formatNumber } from '@/utils/number';
import { safeSplit } from '@/utils/string';

import { CancelAllOrdersBtn } from './CloseCancelAll/CancelAllOrders';

export default function PositionsTable() {
  const activeOrders = useTradeRecord((s) => s.activeOrders);
  const [cancelLoading, setCancelLoading] = useState<{ [key: string]: boolean }>({});

  /*
   * 订单取消
   */
  const handleCancel = async (orders: orderActiveOrderListResponse) => {
    try {
      setCancelLoading((prev) => ({ ...prev, [orders.orderId]: true }));
      await orderCancel({ orderId: orders.orderId });
    } catch (error) {
      console.log(error);
    } finally {
      setCancelLoading((prev) => ({ ...prev, [orders.orderId]: false }));
    }
  };

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Coin</StyleThCell>
              <StyleThCell>Type</StyleThCell>
              <StyleThCell>Side</StyleThCell>
              <StyleThCell>Filled/Size</StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Price
              </StyleThCell>
              {/* <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Trigger Conditions
              </StyleThCell> */}
              {/* <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Reduce Only
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Post Only
              </StyleThCell> */}
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                TP/SL
              </StyleThCell>
              <StyleThCell align="right">
                <CancelAllOrdersBtn />
              </StyleThCell>
            </TableRow>
          </TableHead>
          {activeOrders.length > 0 ? (
            <TableBody
              sx={{
                '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                  borderBottom: 'none',
                },
              }}
            >
              {activeOrders.map((item) => (
                <TableRow key={item.orderId}>
                  <StyleTbCell key={item.orderId}>
                    <Box className="flex flex-col gap-y-1">
                      <Typography variant="subtitle1">
                        {formatDate(Number(item.createTime), 'YYYY-MM-DD HH:mm:ss')}
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{safeSplit(item.symbol, { index: 0 })}</StyleTbCell>
                  <StyleTbCell>{item.isMarket ? 'Market' : 'Limit'}</StyleTbCell>
                  <StyleTbCell>
                    <Typography variant="subtitle1" color={item.isLong ? 'long' : 'short'}>
                      {item.isLong ? 'Long' : 'Short'}
                    </Typography>
                  </StyleTbCell>
                  <StyleTbCell>
                    {formatNumber(item.dealQuantity)}/{formatNumber(item.quantity)}
                  </StyleTbCell>
                  <StyleTbCell>
                    <Box className="flex flex-col">
                      {item.isMarket ? 'Market' : formatNumber(item.price)}
                    </Box>
                  </StyleTbCell>
                  {/* <StyleTbCell>
                  {item.tpslTriggerType === 1 ? 'Last Price≥' : 'Mark Price≥'}
                </StyleTbCell> */}
                  {/* <StyleTbCell>No</StyleTbCell>
                <StyleTbCell>NO</StyleTbCell> */}
                  <StyleTbCell>
                    <Box className="flex">
                      <Box className="flex flex-col">
                        <Box className="flex flex-col">
                          <Typography variant="body2" color={'long'} className="font-medium">
                            {formatNumber(item.tpTriggerPrice) || '-'}
                          </Typography>
                          <Typography variant="body2" color={'short'} className="font-medium">
                            {formatNumber(item.slTriggerPrice) || '-'}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </StyleTbCell>
                  {activeOrders.length > 0 && (
                    <StyleTbCell align="right">
                      <Button
                        color="tertiary"
                        size="small"
                        loading={cancelLoading[item.orderId]}
                        onClick={() => handleCancel(item)}
                      >
                        cancel
                      </Button>
                    </StyleTbCell>
                  )}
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
