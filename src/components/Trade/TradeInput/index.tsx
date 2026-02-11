import { useCallback } from 'react';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import ClearableTextField, { type Props } from '@/components/ClearableTextField';
import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import type { TooltipSelectMenu } from '@/types/common';

type TradeInputProps = {
  selectProps?: {
    value?: string | number;
    onChange?: (v: string | number) => void;
    menus: TooltipSelectMenu[];
  };
  priceMenu?: {
    midText?: string;
    onMid?: () => void;
    symbol?: string;
  };
  children?: React.ReactNode;
} & Props;

const TradeInput = ({
  selectProps,
  priceMenu,
  children,
  sx = { width: '100%' },
  numberOpts = {
    decimals: 2,
  },
  ...props
}: TradeInputProps) => {
  const handleSelectChange = useCallback(
    (v: string | number) => {
      selectProps?.onChange?.(v);
    },
    [selectProps],
  );

  return (
    <ClearableTextField
      {...props}
      sx={sx}
      numberOpts={numberOpts}
      title=" "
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
                      className="cursor-pointer text-[14px] font-medium"
                      onClick={priceMenu.onMid}
                    >
                      {priceMenu?.midText || 'Mid'}
                    </Typography>
                    {priceMenu?.midText && priceMenu?.symbol && (
                      <Divider className="border-layer h-3" orientation="vertical" />
                    )}
                    <Typography className="font-medium">{priceMenu?.symbol}</Typography>
                  </Box>
                )}

                {selectProps && (
                  <TooltipSelect
                    trigger="click"
                    value={selectProps.value}
                    menus={selectProps.menus}
                    onChange={handleSelectChange}
                  />
                )}
              </Box>
            </>
          ),
        },
      }}
    />
  );
};

export default TradeInput;
