import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useGlobalData } from '@/stores/useGlobalData';

export function OrderBookHeader() {
  const { isPricedByUSD } = useGlobalData();
  const { perpSymbolInfo } = useTradePerpSymbol();

  return (
    <Box className="flex justify-between">
      <Typography variant="body3" className="w-21.25 font-medium" color="textSecondary">
        Price({perpSymbolInfo?.settleCoin})
      </Typography>
      <Typography variant="body3" className="w-21.25 text-right font-medium" color="textSecondary">
        Size({perpSymbolInfo?.tradeCoin})
      </Typography>
      <Typography variant="body3" className="w-21.25 text-right font-medium" color="textSecondary">
        Total({isPricedByUSD ? perpSymbolInfo?.settleCoin : perpSymbolInfo?.tradeCoin})
      </Typography>
    </Box>
  );
}
