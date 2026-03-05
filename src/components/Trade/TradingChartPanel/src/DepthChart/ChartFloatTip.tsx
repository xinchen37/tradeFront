import Box, { type BoxProps } from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function TipItem({ label, value }: { label: string; value: string }) {
  return (
    <Box className="flex w-[120px] items-center justify-between">
      <Typography variant="body3"> {label} </Typography>
      <Typography variant="body3" color={label === '价格' ? 'secondary' : 'text.primary'}>
        {value}
      </Typography>
    </Box>
  );
}

type Props = BoxProps<'div'> & {
  price: string;
  cumulative: string;
  cumulativeLabel?: string;
  priceColor?: string;
};
export default function ChartFloatTip({
  cumulative,
  price,
  cumulativeLabel = '累计数量',
  priceColor,
  className,
  ...props
}: Props) {
  return (
    <Box
      {...props}
      className={`bg-layer-dark absolute flex w-max -translate-y-1/2 flex-col gap-y-1 rounded-md p-2 ${className}`}
    >
      <Box className="flex w-[120px] items-center justify-between">
        <Typography variant="body3"> 价格 </Typography>
        <Typography variant="body3" color={priceColor ?? 'secondary'}>
          {price}
        </Typography>
      </Box>
      <TipItem label={cumulativeLabel} value={cumulative} />
    </Box>
  );
}
