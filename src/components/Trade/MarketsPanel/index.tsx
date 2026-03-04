import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Popover, { type PopoverProps } from '@mui/material/Popover';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { throttleTime } from 'rxjs';

import { marketDataService } from '@/lib/ws/market-data';
import type { AllTickersData } from '@/lib/ws/market-data-dto';
import { useChainCoinList, usePerpSymbol } from '@/stores';
import { formatNumber, formatPercent } from '@/utils';

import MarketTables from './src/MarketsTable';
import { MarketSearchBox, type Order, TradingPair } from './src/StyledComponents';

type Props = PopoverProps & {};

export default function MarketsPanel(props: Props) {
  const navigate = useNavigate();
  const { list, userFavoriteSymbolList, classifyAll } = usePerpSymbol();

  const categories = useMemo(() => {
    const BASE: Record<string, string> = {
      'All Markets': 'all',
      Favorite: 'favorite',
    };
    classifyAll.reduce((pre, cur) => {
      pre[cur.classifyName] = cur.id;
      return pre;
    }, BASE);

    return {
      ...BASE,
    };
  }, [classifyAll]);

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof categories>>(
    categories['All Markets'],
  );

  const [searchKey, setSearchKey] = useState('');

  const { coinMap } = useChainCoinList();

  const [allTickersMap, setAllTickersMap] = useState<Map<AllTickersData['symbol'], AllTickersData>>(
    new Map(),
  );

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
    const normalizedSearch = searchKey.trim().toLowerCase();
    return (
      list
        .filter((symbol) => {
          if (curTabIndex === 'all') {
            return true;
          } else if (curTabIndex === 'favorite') {
            return userFavoriteSymbolMap.has(symbol.symbol);
          } else {
            return symbol.categoryIds.split(',').some((id) => id.trim() === curTabIndex);
          }
        })
        .filter((symbol) => {
          if (!normalizedSearch) return true;
          return (
            symbol.symbol.toLowerCase().includes(normalizedSearch) ||
            symbol.showSymbol.toLowerCase().includes(normalizedSearch) ||
            symbol.tradeCoin.toLowerCase().includes(normalizedSearch) ||
            symbol.settleCoin.toLowerCase().includes(normalizedSearch)
          );
        })
        .map((symbol) => {
          return {
            ...symbol,
            // sort: userFavoriteSymbolMap.has(symbol.symbol) ? symbol.sort - 10 : symbol.sort,
            isFavorite: userFavoriteSymbolMap.has(symbol.symbol),
            icon: coinMap.get(symbol.tradeCoin)?.icon,
            lastPrice: allTickersMap.get(symbol.symbol)?.lastPrice,
            volume: allTickersMap.get(symbol.symbol)?.volume24h,
            change24h: allTickersMap.get(symbol.symbol)?.change24h,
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
                // order by Last Price
                return orderParams.order === 'asc'
                  ? (a.lastPrice ?? 0) - (b.lastPrice ?? 0)
                  : (b.lastPrice ?? 0) - (a.lastPrice ?? 0);
              case 2:
                // order by 24H %
                return orderParams.order === 'asc'
                  ? (a.change24h ?? 0) - (b.change24h ?? 0)
                  : (b.change24h ?? 0) - (a.change24h ?? 0);
              case 3:
                // order by Volume
                return orderParams.order === 'asc'
                  ? (a.volume ?? 0) - (b.volume ?? 0)
                  : (b.volume ?? 0) - (a.volume ?? 0);
              default:
                return a.sort - b.sort;
            }
          } else {
            return a.sort - b.sort;
          }
        })
        // .sort((a, b) => a.sort - b.sort)
        .map((item) => ({
          ...item,
          lastPrice: item.lastPrice ? formatNumber(item.lastPrice) : '-',
          volume: item.volume ? formatNumber(item.volume) : '-',
        }))
    );
  }, [list, coinMap, userFavoriteSymbolMap, allTickersMap, orderParams, curTabIndex, searchKey]);

  useEffect(() => {
    if (!props.open) return;

    const subscriptions = [
      marketDataService.allTickers$
        .pipe(throttleTime(1000, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setAllTickersMap(data)),
    ];
    return () => subscriptions.forEach((sub) => sub.unsubscribe());
  }, [props.open]);

  return (
    <Popover {...props}>
      <Box className="border-layer h-154.5 w-160 rounded-2xl border">
        <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
          {Object.entries(categories).map(([label, value]) => (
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
          rowKeys={combinedList.map((symbol) => symbol.symbol)}
          data={combinedList.map((symbol) => [
            <TradingPair
              isFavorite={symbol.isFavorite}
              symbol={symbol.symbol}
              icon={symbol.icon}
              label={symbol.symbol}
              leverage={20}
              onSelect={(targetSymbol) => {
                navigate({ pathname: `/trade/${targetSymbol}` });
              }}
            />,
            `${symbol.lastPrice}`,
            <Box
              component={'span'}
              className={
                symbol.change24h === undefined
                  ? 'text-text-secondary'
                  : Number(symbol.change24h) >= 0
                    ? 'text-long'
                    : 'text-short'
              }
            >
              {formatPercent(Number(symbol.change24h))}
            </Box>,
            `${symbol.volume}`,
          ])}
          onRequestSort={(order, orderBy) => setOrderParams({ order, orderBy })}
          order={orderParams.order}
          orderBy={orderParams.orderBy}
        />
      </Box>
    </Popover>
  );
}
