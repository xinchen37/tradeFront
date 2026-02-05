import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Popover, { type PopoverProps } from '@mui/material/Popover';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { useChainCoinList, usePerpSymbol } from '@/stores';

import MarketTables from './src/MarketsTable';
import { MarketSearchBox, type Order, TradingPair } from './src/StyledComponents';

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

  const { list, userFavoriteSymbolList } = usePerpSymbol();
  const { coinMap } = useChainCoinList();

  const [orderParams, setOrderParams] = useState<{ order: Order | null; orderBy: number | null }>({
    order: null,
    orderBy: 0,
  });

  const { userFavoriteSymbolMap } = useMemo(() => {
    return {
      userFavoriteSymbolMap: new Map(
        userFavoriteSymbolList.map((symbol) => [symbol.symbol, symbol]),
      ),
    };
  }, [userFavoriteSymbolList]);

  const combinedList = useMemo(() => {
    return list
      .map((symbol) => {
        return {
          ...symbol,
          sort: userFavoriteSymbolMap.has(symbol.showSymbol) ? symbol.sort - 10 : symbol.sort,
          isFavorite: userFavoriteSymbolMap.has(symbol.showSymbol),
          icon: coinMap.get(symbol.tradeCoin)?.icon,
        };
      })
      .sort((a, b) => {
        if (orderParams.order) {
          switch (orderParams.orderBy) {
            case 0:
              // order by  Markets
              return orderParams.order === 'asc'
                ? a.showSymbol.localeCompare(b.showSymbol)
                : b.showSymbol.localeCompare(a.showSymbol);
            case 1:
              // TODO order by Last Price
              return orderParams.order === 'asc'
                ? a.showSymbol.localeCompare(b.showSymbol)
                : b.showSymbol.localeCompare(a.showSymbol);
            case 2:
              // TODO order by 24H %
              return orderParams.order === 'asc'
                ? a.showSymbol.localeCompare(b.showSymbol)
                : b.showSymbol.localeCompare(a.showSymbol);
            case 3:
              // TODO order by Volume
              return orderParams.order === 'asc'
                ? a.showSymbol.localeCompare(b.showSymbol)
                : b.showSymbol.localeCompare(a.showSymbol);

            default:
              return 0;
          }
        } else {
          return 0;
        }
      })
      .sort((a, b) => a.sort - b.sort);
  }, [list, coinMap, userFavoriteSymbolMap, orderParams]);

  return (
    <Popover {...props}>
      <Box className="border-layer h-154.5 w-160 rounded-2xl border">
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
          data={combinedList.map((symbol) => [
            <TradingPair
              isFavorite={symbol.isFavorite}
              icon={symbol.icon}
              label={symbol.symbol}
              leverage={20}
            />,
            '28,256.53',
            <Box component={'span'} className="text-short">
              -0.07%
            </Box>,
            '$2,256.53',
          ])}
          onRequestSort={(order, orderBy) => setOrderParams({ order, orderBy })}
        />
      </Box>
    </Popover>
  );
}
