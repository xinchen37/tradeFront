import { type ReactNode, useCallback, useEffect, useState } from 'react';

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
  onRequestSort?: (order: Order | null, orderBy: number | null) => void;
};

export default function MarketTables({ ths, data, onRequestSort }: MarketTablesProps) {
  const [order, setOrder] = useState<Order | null>(null);

  const [orderBy, setOrderby] = useState<number | null>(null);

  const handleToggleOrder = useCallback(
    (i: number) => {
      setOrderby((orderBy) => {
        if (orderBy !== i) {
          return i;
        } else {
          setOrder((order) => {
            switch (order) {
              case 'asc':
                return 'desc';
              case 'desc':
                return null;
              default:
                return 'asc';
            }
          });
          return orderBy;
        }
      });
    },

    [setOrder, setOrderby],
  );

  useEffect(() => {
    onRequestSort?.(order, orderBy);
  }, [order, orderBy, onRequestSort]);

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow className="select-none">
            {ths.map((th, i) => (
              <StyleThCell key={i} align={th.align}>
                <Box
                  className="inline-flex cursor-pointer items-center"
                  onClick={() => handleToggleOrder(i)}
                >
                  <Box component={'span'}>{th.label}</Box>
                  {th.sortable ? <ShortHandler order={orderBy === i ? order : null} /> : <></>}
                </Box>
              </StyleThCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((tds, i) => (
            <TableRow key={i}>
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
