import { useCallback } from 'react';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import type { PosPositionResponse } from '@/api/position/position-dto';
import { MARGIN_TYPE } from '@/common/trade';
import { SIDE_TYPE } from '@/common/trade';
import { getPositionUnrealized } from '@/common/trade';
// import IconEditPencil from '@/assets/icons/icon-edit-pencil.svg?react';
import NoTableData from '@/components/NoTableData';
import { StyleTbCell, StyleThCell, StyledPaper } from '@/components/StyledTableComponents';
import { useTradeData } from '@/hooks/useTradeData';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { formatNumber } from '@/utils/number';

import { CancelAllPositionsBtn } from './CloseCancelAll/CloseAllPositions';
import { ClosePositionBtn } from './ClosePosition';
import { PositionTpSlBtn } from './PositionMarketTPSL';

export default function PositionsTable({ pnlShowDecimal = 2 }: { pnlShowDecimal?: number }) {
  const { activePositions } = useTradeRecord();
  const { allTickers } = useTradeData();

  /**
   * 获取持仓的标记价格
   */
  const positionsMarkPrice = useCallback(
    (symbol: string) => {
      const ticker = allTickers.get(symbol);
      return `${ticker?.markPrice || 0}`;
    },
    [allTickers],
  );

  // 爆仓价展示
  const liqPriceShow = useCallback((liqPrice: string) => {
    return Number(liqPrice) < 0 && Math.abs(Number(liqPrice)) < 999999999999999;
  }, []);

  /**
   *  Pnl计算 展示
   */

  const PnlElem = useCallback(
    ({ position }: { position: PosPositionResponse }) => {
      const markPrice = positionsMarkPrice(position.symbol);
      const { pnlAmt, pnlRate } = getPositionUnrealized({
        markPrice,
        entryPrice: position.entryPrice,
        quantity: position.posQty,
        side: position.side,
      });

      // const isZero = pnlAmt === '0';

      const pnlAmtFormat = formatNumber(pnlAmt, { decimals: pnlShowDecimal });

      return (
        <Box className="flex flex-col">
          <Typography variant="body2" color={'long'} className="font-medium">
            {pnlAmtFormat}
          </Typography>
          <Typography variant="body2" color={'long'} className="font-medium">
            {Number(pnlRate) * 100}%
          </Typography>
        </Box>
      );
    },
    [positionsMarkPrice, pnlShowDecimal],
  );

  return (
    <StyledPaper>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <StyleThCell>Symbol</StyleThCell>
              <StyleThCell>Size</StyleThCell>

              <StyleThCell>Entry Price</StyleThCell>
              <StyleThCell>Mark Price</StyleThCell>

              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Liq. Price
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                Margin
              </StyleThCell>
              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                PnL(%)
              </StyleThCell>

              <StyleThCell className="underline decoration-dotted underline-offset-[3px]">
                TP/SL
              </StyleThCell>

              {activePositions.length > 0 && (
                <StyleThCell align="right">
                  <CancelAllPositionsBtn />
                </StyleThCell>
              )}
            </TableRow>
          </TableHead>
          {activePositions.length > 0 ? (
            <TableBody>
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
                        {item.side === SIDE_TYPE.long ? 'long' : 'short'} {item.leverage}x
                      </Typography>
                    </Box>
                  </StyleTbCell>
                  <StyleTbCell>{formatNumber(item.aviQty)}</StyleTbCell>
                  <StyleTbCell>{formatNumber(item.entryPrice)}</StyleTbCell>

                  <StyleTbCell>{formatNumber(positionsMarkPrice(item.symbol))}</StyleTbCell>

                  <StyleTbCell>
                    {liqPriceShow(item.liqPrice) ? (
                      <Typography variant="body2">{formatNumber(item.liqPrice)}</Typography>
                    ) : (
                      <Typography variant="body2" color="textSecondary">
                        -
                      </Typography>
                    )}
                  </StyleTbCell>
                  <StyleTbCell>{formatNumber(item.margin)}</StyleTbCell>
                  <StyleTbCell>
                    <PnlElem position={item} />
                  </StyleTbCell>

                  <StyleTbCell>
                    <PositionTpSlBtn
                      price="3850"
                      markPrice="45454"
                      quantityDecimal={3}
                      priceDecimal={4}
                      amountDecimal={3}
                      lastPrice="4444"
                      position={item}
                    />
                  </StyleTbCell>
                  <StyleTbCell align="right">
                    <ClosePositionBtn
                      price="3850"
                      markPrice="45454"
                      quantityDecimal={3}
                      priceDecimal={4}
                      amountDecimal={3}
                      lastPrice="4444"
                      position={item}
                    />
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
