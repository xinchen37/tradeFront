import Box, { type BoxProps } from '@mui/material/Box';

type Props = BoxProps<'div'>;
export default function ChartFloatTip({ children, className, ...props }: Props) {
  return (
    <Box
      {...props}
      className={`bg-layer-dark absolute flex w-max -translate-y-[calc(100%+10px)] flex-col rounded-lg p-2.5 ${className}`}
    >
      {children}
    </Box>
  );
}
