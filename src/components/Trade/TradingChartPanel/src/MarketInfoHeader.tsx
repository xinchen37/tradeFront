import Box from '@mui/material/Box';

import { useMarketHeaderData } from '@/hooks/market/useMarketHeaderData';

import { MarkItemInfo } from './components/MarkItemInfo';
import { TradingPair } from './components/TradingPair';
import { TradingPairPrice } from './components/TradingPairPrice';

export default function MarketInfoHeader() {
  const {
    symbolName,
    ticker24h,
    allTickersMap,
    timeRemain,
    tariffRate,
    latestPriceFormatted,
    markPriceFormatted,
    ticker24hHighPriceFormatted,
    ticker24hLowPriceFormatted,
    ticker24hAmountFormatted,
  } = useMarketHeaderData();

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
