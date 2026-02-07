// import { useState } from 'react';
import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import { orderCancel } from '@/api/order';
import type { orderActiveOrderListResponse } from '@/api/order/order-dto';
import IconEditPencil from '@/assets/icons/icon-edit-pencil.svg?react';
import IconPlus from '@/assets/icons/icon-plus.svg?react';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { formatDate } from '@/utils/date';

import { CancelAllOrdersBtn } from './CloseCancelAll/CancelAllOrders';

export default function PositionsTable() {
  const { activeOrders } = useTradeRecord();
  const [cancelLoading, setCancelLoading] = useState<{ [key: string]: boolean }>({});

  /*
   * 订单取消
   */
  const handleCancel = async (orders: orderActiveOrderListResponse) => {
    try {
      setCancelLoading({ ...cancelLoading, [orders.orderId]: true });
      await orderCancel({ orderId: orders.orderId });
    } catch (error) {
      console.log(error);
    } finally {
      setCancelLoading({ ...cancelLoading, [orders.orderId]: false });
    }
  };

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Time</StyleThCell>
              <StyleThCell>Type</StyleThCell>
              <StyleThCell>Symbol</StyleThCell>
              <StyleThCell>Side</StyleThCell>
              <StyleThCell>Filled/Size</StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Price
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Trigger Conditions
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Reduce Only
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Post Only
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                TP/SL
              </StyleThCell>
              <StyleThCell align="right">
                <CancelAllOrdersBtn />
              </StyleThCell>
            </TableRow>
          </TableHead>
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
              <StyleTbCell>23,325.1</StyleTbCell>
              <StyleTbCell>0</StyleTbCell>
              <StyleTbCell>
                <Button color="tertiary" size="small">
                  <IconPlus />
                </Button>
              </StyleTbCell>
              <StyleTbCell align="right">
                <Button color="tertiary" size="small">
                  Limit
                </Button>
                <Button color="tertiary" size="small" className="ml-2">
                  Market
                </Button>
              </StyleTbCell>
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
              <StyleTbCell>23,325.1</StyleTbCell>
              <StyleTbCell>0</StyleTbCell>
              <StyleTbCell>
                <Button color="tertiary" size="small">
                  <IconPlus />
                </Button>
              </StyleTbCell>
              <StyleTbCell align="right">
                <Button color="tertiary" size="small">
                  Limit
                </Button>
                <Button color="tertiary" size="small" className="ml-2">
                  Market
                </Button>
              </StyleTbCell>
            </TableRow>

            {activeOrders.map((item) => (
              <TableRow>
                <StyleTbCell key={item.orderId}>
                  <Box className="flex flex-col gap-y-1">
                    <Typography variant="subtitle1">
                      {formatDate(Number(item.createTime), 'YYYY-MM-DD HH:mm:ss')}
                    </Typography>
                  </Box>
                </StyleTbCell>
                <StyleTbCell>{item.isMarket ? 'Market' : 'Limit'}</StyleTbCell>
                <StyleTbCell>{item.symbol}</StyleTbCell>
                <StyleTbCell>
                  <Typography variant="subtitle1" color={item.isLong ? 'long' : 'short'}>
                    {item.isLong ? 'Long' : 'Short'}
                  </Typography>
                </StyleTbCell>
                <StyleTbCell>
                  {'0'}/{'0'}
                </StyleTbCell>
                <StyleTbCell>
                  <Box className="flex flex-col">{item.isMarket ? 'Market' : item.price}</Box>
                </StyleTbCell>
                <StyleTbCell>{'Mark Price≥0'}</StyleTbCell>
                <StyleTbCell>No</StyleTbCell>
                <StyleTbCell>NO</StyleTbCell>
                <StyleTbCell>
                  <Box className="flex">
                    <Box className="flex flex-col">
                      <Box className="flex flex-col">
                        <Typography variant="body2" color={'long'} className="font-medium">
                          {item.tpTriggerPrice ?? '-'}
                        </Typography>
                        <Typography variant="body2" color={'short'} className="font-medium">
                          {item.slTriggerPrice ?? '-'}
                        </Typography>
                      </Box>
                    </Box>
                    <IconButton>
                      <IconEditPencil className="inline-block" />
                    </IconButton>
                  </Box>
                </StyleTbCell>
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
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </StyledPaper>
  );
}
