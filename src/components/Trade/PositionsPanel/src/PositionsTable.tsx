import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import IconEditPencil from '@/assets/icons/icon-edit-pencil.svg?react';
import IconPlus from '@/assets/icons/icon-plus.svg?react';
import { MARGIN_TYPE } from '@/common/trade';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import { useTradeRecord } from '@/stores/useTradeRecord';

export default function PositionsTable() {
  const { activePositions } = useTradeRecord();
  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Symbol</StyleThCell>
              <StyleThCell>Size</StyleThCell>
              <StyleThCell>Position Value</StyleThCell>
              <StyleThCell>Entry Price</StyleThCell>
              <StyleThCell>Mark Price</StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                PnL(%)
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Liq. Price
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Margin
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Funding
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                TP/SL
              </StyleThCell>
              <StyleThCell align="right">
                <Button color="tertiary" size="small" className="text-text-primary">
                  Close All
                </Button>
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
            {activePositions.map((item) => (
              <TableRow>
                <StyleTbCell key={item.posId}>
                  <Box className="flex flex-col gap-y-1">
                    <Box className="flex items-center gap-x-1">
                      <Typography variant="subtitle1">{item.symbol}</Typography>
                      <Typography variant="tag" color="textDisabled">
                        {item.marginType === MARGIN_TYPE.iso ? 'Iso.' : 'Cro.'}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color={item.side === 1 ? 'long' : 'short'}>
                      {item.side === 1 ? 'long' : 'short'} {item.leverage}x
                    </Typography>
                  </Box>
                </StyleTbCell>
                <StyleTbCell>{item.aviQty}</StyleTbCell>
                <StyleTbCell>{item.posValue}</StyleTbCell>
                <StyleTbCell>{item.entryPrice}</StyleTbCell>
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
                <StyleTbCell>{item.liqPrice}</StyleTbCell>
                <StyleTbCell>{item.margin}</StyleTbCell>
                <StyleTbCell>0</StyleTbCell>
                <StyleTbCell>
                  <Box className="flex">
                    <Box className="flex flex-col">
                      <Box className="flex flex-col">
                        <Typography variant="body2" color={'long'} className="font-medium">
                          {'3700.76'}
                        </Typography>
                        <Typography variant="body2" color={'short'} className="font-medium">
                          {'3850'}
                        </Typography>
                      </Box>
                    </Box>
                    <IconButton>
                      <IconEditPencil className="inline-block" />
                    </IconButton>
                  </Box>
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
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </StyledPaper>
  );
}
