import { type MouseEventHandler, type ReactNode, useCallback, useMemo, useState } from 'react';
import { useParams } from 'react-router';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import IconChevron from '@/assets/icons/icon-chevron-solid.svg?react';
// import btcTradingPair from '@/assets/images/btcTradingPair.svg';
import MarketsPanel from '@/components/Trade/MarketsPanel';
import { useChainCoinList, usePerpSymbol } from '@/stores';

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

function TradingPairPrice({ price, amplitude }: { price: NumberLike; amplitude: number }) {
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
        {value}
      </Typography>
    </Box>
  );
}

export default function MarketInfoHeader() {
  return (
    <Box className="flex h-18 shrink-0 gap-x-8 px-4">
      <TradingPair />
      <TradingPairPrice price={89475.56} amplitude={-0.006} />
      <Box className="flex flex-1 gap-x-8 overflow-hidden">
        <MarkItemInfo label={'Mark Price'} value={1.65} />
        <MarkItemInfo
          label={'Next Funding'}
          value={
            <>
              0.00125%
              <Box component={'span'} className="text-text-secondary ml-0.5 font-medium">
                12.37
              </Box>
            </>
          }
        />
        <MarkItemInfo label={'24h High'} value={1.65} />
        <MarkItemInfo label={'24h Low'} value={1.65} />
        <MarkItemInfo label={'24h Volume(USD1) '} value={1.65} />
        <MarkItemInfo label={'open interest(USD1)'} value={1.65} />
      </Box>
    </Box>
  );
}
