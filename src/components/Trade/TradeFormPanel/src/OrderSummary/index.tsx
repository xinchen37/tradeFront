import { Box, Typography } from '@mui/material';

import DisplayValue from '@/components/DisplayValue';
import { safeSplit } from '@/utils';
import { Decimal, formatNumber } from '@/utils/number';

type Props = {
  margin: string;
  max: string;
  longLiqPrice: string;
  shortLiqPrice: string;
  takerFeeRate: string;
  markFeeRate: string;
  quantityDecimal: number;
  priceDecimal: number;
  amountDecimal: number;
  symbol: string;
};

const OrderSummary = ({
  margin,
  max,
  longLiqPrice,
  shortLiqPrice,
  takerFeeRate,
  markFeeRate,
  quantityDecimal,
  priceDecimal,
  amountDecimal,
  symbol,
}: Props) => {
  return (
    <Box className="flex flex-col gap-y-4 py-4">
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Margin
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={margin} color="long">
            {formatNumber(margin, { decimals: amountDecimal })} {safeSplit(symbol, { index: 1 })}
          </DisplayValue>
          <Typography variant="subtitle2">/</Typography>

          <DisplayValue value={margin} color="short">
            {formatNumber(margin, { decimals: amountDecimal })} {safeSplit(symbol, { index: 1 })}
          </DisplayValue>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Max
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={max} color="long">
            {formatNumber(max, { decimals: quantityDecimal })} {safeSplit(symbol, { index: 0 })}
          </DisplayValue>
          <Typography variant="subtitle2">/</Typography>

          <DisplayValue value={max} color="short">
            {formatNumber(max, { decimals: quantityDecimal })} {safeSplit(symbol, { index: 0 })}
          </DisplayValue>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Liq. Price
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={longLiqPrice} color="long">
            {formatNumber(longLiqPrice, { decimals: priceDecimal })}
          </DisplayValue>
          <Typography variant="subtitle2">/</Typography>
          <DisplayValue value={shortLiqPrice} color="short">
            {formatNumber(shortLiqPrice, { decimals: priceDecimal })}
          </DisplayValue>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Fee Rate
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={takerFeeRate}>
            Taker {`${Decimal.mul(takerFeeRate || 0, 100).toFixed()}%`}
          </DisplayValue>
          <Typography variant="subtitle2">/</Typography>
          <DisplayValue value={markFeeRate}>
            Maker {`${Decimal.mul(markFeeRate || 0, 100).toFixed()}%`}
          </DisplayValue>
        </Box>
      </Box>
    </Box>
  );
};
export default OrderSummary;
