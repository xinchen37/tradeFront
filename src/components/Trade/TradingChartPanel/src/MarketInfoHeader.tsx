import {
  type MouseEventHandler,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useParams } from 'react-router';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { interval, throttleTime } from 'rxjs';

import IconChevron from '@/assets/icons/icon-chevron-solid.svg?react';
// import btcTradingPair from '@/assets/images/btcTradingPair.svg';
import MarketsPanel from '@/components/Trade/MarketsPanel';
import { useDecimalFormat } from '@/hooks/useDecimalFormate';
import { marketDataService } from '@/lib/ws/market-data';
import type {
  AllTickersData,
  MarkPriceData,
  Ticker24hData,
  TradeDealData,
} from '@/lib/ws/market-data-dto';
import { useChainCoinList, usePerpSymbol } from '@/stores';
import { calcTariffRate } from '@/utils';
import { calcRemainingTime } from '@/utils/date';

function TradingPair() {
  const { symbol } = useParams();

  const { list } = usePerpSymbol();
  const { coinMap } = useChainCoinList();

  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);

  const handleClick: MouseEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      setAnchorEl(e.currentTarget);
    },
    [setAnchorEl],
  );

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, [setAnchorEl]);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  const tradingPairIcon = useMemo(() => {
    if (symbol) {
      const symbolInfo = list.find((item) => item.symbol === symbol);
      return symbolInfo?.tradeCoin ? coinMap.get(symbolInfo.tradeCoin)?.icon : undefined;
    }
  }, [symbol, list, coinMap]);

  return (
    <>
      <Box className="flex cursor-pointer items-center" onClick={handleClick}>
        <Box component={'img'} src={tradingPairIcon} className="h-8 w-8" />
        <Typography variant="caption" className="ml-2 font-bold">
          {symbol}
        </Typography>
        <IconButton>
          <IconChevron className="fill-secondary h-4 w-4" />
        </IconButton>
      </Box>
      <MarketsPanel anchorEl={anchorEl} open={open} onClose={handleClose} />
    </>
  );
}

function TradingPairPrice({ price, amplitude = 0 }: { price?: string; amplitude?: number }) {
  return (
    <Box
      className="flex flex-col justify-center gap-y-0.5"
      sx={(t) => ({
        color: amplitude >= 0 ? t.palette.long.main : t.palette.short.main,
      })}
    >
      <Typography variant="caption" className="font-bold text-inherit">
        {price}
      </Typography>
      <Typography variant="body3" className="font-normal text-inherit">
        {amplitude >= 0 ? '+' : ''}
        {amplitude.toPercent()}
      </Typography>
    </Box>
  );
}

function MarkItemInfo({ label, value }: { label: ReactNode; value: ReactNode }) {
  return (
    <Box className="flex flex-col justify-center gap-y-0.5">
      <Typography variant="body3" color="textSecondary" className="font-medium whitespace-nowrap">
        {label}
      </Typography>
      <Typography variant="subtitle2" className="whitespace-nowrap">
        {value ?? '-'}
      </Typography>
    </Box>
  );
}

export default function MarketInfoHeader() {
  const { symbol: symbolName } = useParams();

  const [markPrice, setMarkPrice] = useState<MarkPriceData>();
  const [latestTrade, setLatestTrade] = useState<TradeDealData>();
  const [ticker24h, setTicker24h] = useState<Ticker24hData>();
  const [allTickersMap, setAllTickersMap] =
    useState<Map<AllTickersData['symbol'], AllTickersData>>();
  const [timeRemain, setTimeRemain] = useState('-');

  const tariffRate = useMemo(() => {
    return ticker24h ? calcTariffRate(ticker24h.tariffRate) : '';
  }, [ticker24h]);

  const {
    latestPriceFormatted,
    markPriceFormatted,
    ticker24hHighPriceFormatted,
    ticker24hLowPriceFormatted,
    ticker24hAmountFormatted,
  } = useDecimalFormat({
    latestPrice: latestTrade?.price,
    markPrice: markPrice?.markPrice,
    ticker24hHighPrice: ticker24h?.high,
    ticker24hLowPrice: ticker24h?.low,
    ticker24hAmount: ticker24h?.amount,
  });

  useEffect(() => {
    const subscriptions = [
      marketDataService.markPrice$
        .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setMarkPrice(data)),
      marketDataService.latestTradeDeal$
        .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setLatestTrade(data)),
      marketDataService.ticker24h$
        .pipe(throttleTime(100, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setTicker24h(data)),
      marketDataService.allTickers$
        .pipe(throttleTime(1000, undefined, { leading: true, trailing: true }))
        .subscribe((data) => setAllTickersMap(data)),
      interval(1000).subscribe(() => setTimeRemain(calcRemainingTime())),
    ];
    return () => subscriptions.forEach((sub) => sub.unsubscribe());
  }, []);

  return (
    <Box className="flex h-18 shrink-0 gap-x-8 px-4">
      <TradingPair />
      <TradingPairPrice price={latestPriceFormatted} amplitude={ticker24h?.changeRate} />
      <Box className="flex flex-1 gap-x-8 overflow-hidden">
        <MarkItemInfo label={'Mark Price'} value={markPriceFormatted} />
        {/* tariffRate */}
        <MarkItemInfo
          label={'Next Funding'}
          value={
            <>
              {tariffRate}%
              <Box component={'span'} className="text-text-secondary ml-0.5 font-medium">
                {timeRemain}
              </Box>
            </>
          }
        />
        <MarkItemInfo label={'24h High'} value={ticker24hHighPriceFormatted} />
        <MarkItemInfo label={'24h Low'} value={ticker24hLowPriceFormatted} />
        <MarkItemInfo label={'24h Volume(USD1) '} value={ticker24hAmountFormatted} />
        <MarkItemInfo
          label={'Open Interest(USD1)'}
          value={allTickersMap?.get(symbolName!)?.openInterest}
        />
      </Box>
    </Box>
  );
}
