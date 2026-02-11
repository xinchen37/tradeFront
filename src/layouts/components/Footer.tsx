import { useMemo } from 'react';

import { Box, IconButton } from '@mui/material';

import IconDiscord from '@/assets/icons/icon-discord.svg?react';
import IconMedium from '@/assets/icons/icon-medium.svg?react';
import IconStreamLineSetting from '@/assets/icons/icon-stream-line-setting.svg?react';
import IconTwitter from '@/assets/icons/icon-twitter.svg?react';
import { usePerpSymbol } from '@/stores';
import { useMarketPubData } from '@/stores/useMarketPubData';

export default function Header() {
  const { recommendSymbolList } = usePerpSymbol();
  const { allTickersData } = useMarketPubData();

  const filledRecommendSymbolList = useMemo(() => {
    return recommendSymbolList.map((item) => ({
      ...item,
      price: allTickersData.get(item.symbol)?.lastPrice,
      changeRate: allTickersData.get(item.symbol)?.change24h ?? 0,
    }));
  }, [recommendSymbolList, allTickersData]);

  return (
    <Box className="flex h-9 items-center">
      <IconButton className="ml-2">
        <IconStreamLineSetting />
      </IconButton>
      <Box className="flex h-full flex-1 items-center gap-x-8 overflow-hidden">
        {filledRecommendSymbolList.map(({ symbol, price, changeRate }, i) => (
          <Box className="flex gap-x-1" key={i}>
            <Box
              component={'span'}
              className={`typography-body3 font-medium whitespace-nowrap uppercase ${changeRate >= 0 ? 'text-long' : 'text-short'}`}
            >
              {symbol}
            </Box>
            <Box
              component={'span'}
              className="typography-body3 text-text-secondary font-medium whitespace-nowrap"
            >
              {price}
            </Box>
            <Box
              component={'span'}
              className={`typography-body3 font-medium whitespace-nowrap ${changeRate >= 0 ? 'text-long' : 'text-short'}`}
            >
              {changeRate >= 0 ? '+' : '-'}({changeRate})
            </Box>
          </Box>
        ))}
      </Box>
      <Box className="flex h-full items-center gap-x-2 px-4">
        <Box component={'span'} className="text-text-secondary cursor-pointer">
          Help&Support
        </Box>

        <IconDiscord className="cursor-pointer" />
        <IconMedium className="cursor-pointer" />
        <IconTwitter className="cursor-pointer" />
      </Box>
    </Box>
  );
}
