import { memo, useCallback, useMemo } from 'react';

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
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useTradeData } from '@/hooks/market/useTradeData';
import { useTradeRecord } from '@/stores/useTradeRecord';
import { formatNumber } from '@/utils/number';
import { safeSplit } from '@/utils/string';

import { CancelAllPositionsBtn } from './CloseCancelAll/CloseAllPositions';
import { ClosePositionBtn } from './ClosePosition';
import { PositionTpSlBtn } from './PositionMarketTPSL';

const PositionRow = memo(
  ({
    item,
    markPrice,
    lastPrice,
    midPrice,
    quantityDecimal,
    priceDecimal,
    amountDecimal,
    pnlShowDecimal,
  }: {
    item: PosPositionResponse;
    markPrice: string;
    lastPrice: string;
    midPrice: string;
    quantityDecimal: number;
    priceDecimal: number;
    amountDecimal: number;
    pnlShowDecimal: number;
  }) => {
    // 爆仓价展示
    const liqPriceShow = useCallback((liqPrice: string) => {
      return Number(liqPrice) < 0 && Math.abs(Number(liqPrice)) < 999999999999999;
    }, []);

    const { pnlAmt, pnlRate } = useMemo(() => {
      return getPositionUnrealized({
        markPrice,
        entryPrice: item.entryPrice,
        quantity: item.posQty,
        side: item.side,
      });
    }, [markPrice, item.entryPrice, item.posQty, item.side]);

    const pnlAmtFormat = formatNumber(pnlAmt, { decimals: pnlShowDecimal });
    const pnlColor = Number(pnlAmt) > 0 ? 'long' : Number(pnlAmt) < 0 ? 'short' : 'textSecondary';

    return (
      <TableRow>
        <StyleTbCell>
          <Box className="flex flex-col gap-y-1">
            <Box className="flex items-center gap-x-1">
              <Typography variant="subtitle1">{safeSplit(item.symbol, { index: 0 })}</Typography>
              <Typography variant="tag" color="textDisabled">
                {item.marginType === MARGIN_TYPE.iso ? 'Iso.' : 'Cro.'}
              </Typography>
            </Box>
            <Typography variant="body2" color={item.side === 1 ? 'long' : 'short'}>
              {item.side === SIDE_TYPE.long ? 'long' : 'short'} {item.leverage}x
            </Typography>
          </Box>
        </StyleTbCell>
        <StyleTbCell>
          {formatNumber(item.aviQty)} {safeSplit(item.symbol, { index: 0 })}
        </StyleTbCell>
        <StyleTbCell>{formatNumber(item.entryPrice)}</StyleTbCell>

        <StyleTbCell>{formatNumber(markPrice)}</StyleTbCell>

        <StyleTbCell>
          {liqPriceShow(item.liqPrice) ? (
            <Typography variant="body2">{formatNumber(item.liqPrice)}</Typography>
          ) : (
            <Typography variant="body2" color="textSecondary">
              -
            </Typography>
          )}
        </StyleTbCell>
        <StyleTbCell>
          {formatNumber(item.margin)} {safeSplit(item.symbol, { index: 1 })}
        </StyleTbCell>
        <StyleTbCell>
          <Box className="flex flex-col">
            <Typography variant="body2" color={pnlColor} className="font-medium">
              {pnlAmtFormat}
            </Typography>
            <Typography variant="body2" color={pnlColor} className="font-medium">
              {Number(pnlRate) * 100}%
            </Typography>
          </Box>
        </StyleTbCell>

        <StyleTbCell>
          <PositionTpSlBtn
            price={item.entryPrice}
            markPrice={markPrice}
            quantityDecimal={quantityDecimal}
            priceDecimal={priceDecimal}
            amountDecimal={amountDecimal}
            lastPrice={lastPrice}
            position={item}
          />
        </StyleTbCell>
        <StyleTbCell align="right">
          <ClosePositionBtn
            midPrice={midPrice}
            markPrice={markPrice}
            quantityDecimal={quantityDecimal}
            priceDecimal={priceDecimal}
            amountDecimal={amountDecimal}
            lastPrice={lastPrice}
            position={item}
          />
        </StyleTbCell>
      </TableRow>
    );
  },
);

function PositionsTableContent({
  activePositions,
  pnlShowDecimal,
}: {
  activePositions: PosPositionResponse[];
  pnlShowDecimal: number;
}) {
  const { allTickers, midPrice } = useTradeData();
  const { getSymbolInfo } = useTradePerpSymbol();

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

  /**
   * 获取持仓的最新价格
   */
  const positionsLastPrice = useCallback(
    (symbol: string) => {
      const ticker = allTickers.get(symbol);
      return `${ticker?.lastPrice || 0}`;
    },
    [allTickers],
  );

  const quantityDecimal = useCallback(
    (symbol: string) => {
      const symbolInfo = getSymbolInfo(symbol);
      return symbolInfo?.quantityDecimal || -1;
    },
    [getSymbolInfo],
  );

  const priceDecimal = useCallback(
    (symbol: string) => {
      const symbolInfo = getSymbolInfo(symbol);
      return symbolInfo?.priceDecimal || -1;
    },
    [getSymbolInfo],
  );

  const amountDecimal = useCallback(
    (symbol: string) => {
      const symbolInfo = getSymbolInfo(symbol);
      return symbolInfo?.amountDecimal || -1;
    },
    [getSymbolInfo],
  );

  return (
    <TableBody
      sx={{
        '& .MuiTableRow-root:last-child .MuiTableCell-root': {
          borderBottom: 'none',
        },
      }}
    >
      {activePositions.map((item) => (
        <PositionRow
          key={item.posId}
          item={item}
          markPrice={positionsMarkPrice(item.symbol)}
          lastPrice={positionsLastPrice(item.symbol)}
          midPrice={midPrice}
          quantityDecimal={quantityDecimal(item.symbol)}
          priceDecimal={priceDecimal(item.symbol)}
          amountDecimal={amountDecimal(item.symbol)}
          pnlShowDecimal={pnlShowDecimal}
        />
      ))}
    </TableBody>
  );
}

function PositionsTable({ pnlShowDecimal = 2 }: { pnlShowDecimal?: number }) {
  const activePositions = useTradeRecord((s) => s.activePositions);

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
            <PositionsTableContent
              activePositions={activePositions}
              pnlShowDecimal={pnlShowDecimal}
            />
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

export default memo(PositionsTable);
