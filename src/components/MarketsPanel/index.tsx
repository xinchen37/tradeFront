import { type ReactNode, useCallback, useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Popover, { type PopoverProps } from '@mui/material/Popover';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { type TableCellProps } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tabs from '@mui/material/Tabs';
import { styled } from '@mui/material/styles';

import IconChevronSolid from '@/assets/icons/icon-chevron-solid.svg?react';
import IconSearch from '@/assets/icons/icon-search.svg?react';
import IconStarOutline from '@/assets/icons/icon-star-outline.svg?react';
import IconStarSolid from '@/assets/icons/icon-star-solid.svg?react';
import BtcTradingPair from '@/assets/images/btcTradingPair.svg';
import ClearableTextfield from '@/components/ClearableTextField';

const StyleThCell = styled(TableCell)((t) => ({
  ...t.theme.typography.body3,
  height: '40px',
  fontWeight: 500,
  paddingBlock: '0',
  color: t.theme.palette.text.disabled,
  borderBottom: 'none',
}));

const StyleTbCell = styled(TableCell)((t) => ({
  ...t.theme.typography.body2,
  height: '36px',
  fontWeight: 500,
  paddingBlock: '0',
  color: t.theme.palette.text.primary,
  borderBottom: 'none',
}));

type TradingPairProps = {
  isFavorite?: boolean;
  label: ReactNode;
  icon: string;
  leverage: NumberLike;
};

type Order = 'desc' | 'asc';

function TradingPair({ isFavorite = false, label, icon }: TradingPairProps) {
  const handleToggleFavorite = useCallback(() => {
    console.log('ToggleFavorite');
  }, []);

  return (
    <Box className="flex items-center">
      <Box className="mr-4 cursor-pointer" onClick={handleToggleFavorite}>
        {isFavorite ? <IconStarSolid /> : <IconStarOutline />}
      </Box>
      <Box component={'img'} src={icon} className="mr-1 h-4 w-4"></Box>
      <Box component={'span'}>{label}</Box>
    </Box>
  );
}

function ShortHandler({ order }: { order: Order | null }) {
  return (
    <Box className="inline-flex h-3 w-3 cursor-pointer flex-col items-center justify-center">
      <IconChevronSolid
        className={`flex-1 rotate-180 ${order === 'desc' ? 'fill-secondary' : 'fill-text-disabled'}`}
      />
      <IconChevronSolid
        className={`flex-1 ${order === 'asc' ? 'fill-secondary' : 'fill-text-disabled'}`}
      />
    </Box>
  );
}

function MarketSearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <Box className="p-4">
      <ClearableTextfield
        label={
          <Box className="flex items-center gap-x-2">
            <IconSearch className="stroke-current!" />
            Search
          </Box>
        }
        fullWidth
        value={value}
        onChange={onChange}
      />
    </Box>
  );
}

type MarketTablesProps = {
  ths: {
    label: ReactNode;
    align?: TableCellProps['align'];
    sortable?: boolean;
  }[];
  data: ReactNode[][];
  onRequestSort?: (order: Order | null, orderBy: number | null) => void;
};

function MarketTables({ ths, data, onRequestSort }: MarketTablesProps) {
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
          <TableRow>
            {ths.map((th, i) => (
              <StyleThCell key={i} align={th.align}>
                <Box
                  className="flex cursor-pointer items-center"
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

type Props = PopoverProps & {};

export default function MarketsPanel(props: Props) {
  const TabList = {
    'All Markets': 0,
    Favorite: 1,
    'New Listing': 2,
    Defi: 3,
  };

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['All Markets']);

  const [searchKey, setSearchKey] = useState('');

  return (
    <Popover {...props}>
      <Box className="border-layer h-[618px] w-[640px] rounded-2xl border">
        <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
          {Object.entries(TabList).map(([label, value]) => (
            <Tab key={label} label={label} value={value} />
          ))}
        </Tabs>
        <MarketSearchBox value={searchKey} onChange={setSearchKey} />
        <MarketTables
          ths={[
            { label: 'Markets', sortable: true },
            { label: 'Last Price', align: 'right', sortable: true },
            { label: '24H %', align: 'right', sortable: true },
            { label: 'Volume', align: 'right', sortable: true },
          ]}
          data={[
            [
              <TradingPair
                isFavorite={true}
                icon={BtcTradingPair}
                label="BTC-USD1"
                leverage={'20'}
              />,
              '28,256.53',
              <Box component={'span'} className="text-short">
                -0.07%
              </Box>,
              '$2,256.53',
            ],
          ]}
          onRequestSort={console.log}
        />
      </Box>
    </Popover>
  );
}
