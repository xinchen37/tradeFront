import { type ReactNode, useCallback } from 'react';

import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import { type TableCellProps } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import { type Order, ShortHandler, StyleTbCell, StyleThCell } from './StyledComponents';

type MarketTablesProps = {
  ths: {
    label: ReactNode;
    align?: TableCellProps['align'];
    sortable?: boolean;
  }[];
  data: ReactNode[][];
  rowKeys?: Array<string | number>;
  onRequestSort?: (order: Order | null, orderBy: number | null) => void;
  order?: Order | null;
  orderBy?: number | null;
};

export default function MarketTables({
  ths,
  data,
  rowKeys,
  onRequestSort,
  order,
  orderBy,
}: MarketTablesProps) {
  const handleToggleOrder = useCallback(
    (i: number) => {
      if (orderBy !== i) {
        onRequestSort?.('desc', i);
      } else {
        let nextOrder: Order | null = 'asc';
        if (order === 'asc') {
          nextOrder = 'desc';
        } else if (order === 'desc') {
          nextOrder = null;
        }
        onRequestSort?.(nextOrder, i);
      }
    },

    [onRequestSort, order, orderBy],
  );

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow className="select-none">
            {ths.map((th, i) => (
              <StyleThCell key={i} align={th.align}>
                <Box
                  className={`inline-flex items-center ${th.sortable ? 'cursor-pointer' : ''}`}
                  onClick={th.sortable ? () => handleToggleOrder(i) : undefined}
                >
                  <Box component={'span'}>{th.label}</Box>
                  {th.sortable ? (
                    <ShortHandler order={orderBy === i ? (order ?? null) : null} />
                  ) : (
                    <></>
                  )}
                </Box>
              </StyleThCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((tds, i) => (
            <TableRow key={rowKeys?.[i] ?? i}>
              {tds.map((td, j) => (
                <StyleTbCell key={`${i}-${j}`} align={ths[j].align}>
                  {td}
                </StyleTbCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
