import { Box, Typography } from '@mui/material';

import DisplayValue from '@/components/DisplayValue';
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
}: Props) => {
  return (
    <Box className="flex flex-col gap-y-4 py-4">
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Margin
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={margin} color="long">
            {formatNumber(margin, { decimals: amountDecimal })}
          </DisplayValue>
          <Typography variant="subtitle2">/</Typography>

          <DisplayValue value={margin} color="short">
            {formatNumber(margin, { decimals: amountDecimal })}
          </DisplayValue>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Max
        </Typography>
        <Box className="flex gap-x-1">
          <DisplayValue value={max} color="long">
            {formatNumber(max, { decimals: quantityDecimal })}
          </DisplayValue>
          <Typography variant="subtitle2">/</Typography>

          <DisplayValue value={max} color="short">
            {formatNumber(max, { decimals: quantityDecimal })}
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
          <DisplayValue value={takerFeeRate}>
            Maker {`${Decimal.mul(markFeeRate || 0, 100).toFixed()}%`}
          </DisplayValue>
        </Box>
      </Box>
    </Box>
  );
};
export default OrderSummary;
