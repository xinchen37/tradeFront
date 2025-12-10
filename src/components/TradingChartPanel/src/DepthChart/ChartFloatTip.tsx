import Box, { type BoxProps } from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function TipItem({ label, value }: { label: string; value: string }) {
  return (
    <Box className="flex w-[120px] items-center justify-between">
      <Typography variant="body3"> {label} </Typography>
      <Typography
        variant="body3"
        color={value.endsWith('%') ? (value.startsWith('-') ? 'short' : 'long') : 'secondary'}
      >
        {value}
      </Typography>
    </Box>
  );
}

type Props = BoxProps<'div'> & {
  range: string;
  price: string;
  amount: string;
};
export default function ChartFloatTip({ range, amount, price, className, ...props }: Props) {
  return (
    <Box
      {...props}
      className={`bg-layer-dark absolute flex w-max -translate-y-1/2 flex-col gap-y-1 rounded-md p-2 ${className}`}
    >
      <TipItem label="Range" value={range} />
      <TipItem label="Price" value={price} />
      <TipItem label="Amount" value={amount} />
    </Box>
  );
}
