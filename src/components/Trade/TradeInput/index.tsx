import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import ClearableTextField, { type Props } from '@/components/ClearableTextField';
import TooltipSelect from '@/components/Tooltip/TooltipSelect';

type TradeInputProps = {
  select?: {
    value: string | number;
    menus: {
      name: string;
      value: number | string;
      icon?: string;
    }[];
  };
  priceMenu?: {
    midText: string;
    onMid: () => void;
    symbol: string;
  };
  children?: React.ReactNode;
} & Props;

const TradeInput = ({
  select,
  priceMenu,
  children,
  sx = { width: '100%' },
  numberOpts = {
    decimals: 2,
  },
  ...props
}: TradeInputProps) => {
  return (
    <ClearableTextField
      {...props}
      sx={sx}
      numberOpts={numberOpts}
      slotProps={{
        input: {
          endAdornment: (
            <>
              {children && children}
              <Box className="flex items-center gap-x-2">
                {priceMenu && (
                  <Box className="inline-flex items-center gap-x-2">
                    <Typography
                      color="primary"
                      className="cursor-pointer font-medium"
                      onClick={priceMenu.onMid}
                    >
                      {priceMenu?.midText || 'Mid'}
                    </Typography>
                    <Divider className="border-layer h-3" orientation="vertical" />
                    <Typography className="font-medium">{priceMenu?.symbol}</Typography>
                  </Box>
                )}

                {select && <TooltipSelect value={select.value} menus={select.menus} />}
              </Box>
            </>
          ),
        },
      }}
    />
  );
};

export default TradeInput;
