import { useCallback } from 'react';

import { Box, Tooltip, Typography } from '@mui/material';
import type { TooltipProps } from '@mui/material/Tooltip';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';

type menu = {
  name: string;
  value: number | string;
  icon?: string;
};
type TooltipSelectProps = {
  value: number | string | undefined;
  onChange?: (v: number | string) => void;
  children?: React.ReactNode;
  menus: menu[];
} & Omit<TooltipProps, 'title' | 'children'>;
export default function TooltipSelect({
  value,
  onChange,
  menus,
  children,
  placement = 'bottom',
  arrow = false,
  slotProps = {
    popper: {
      modifiers: [
        {
          name: 'offset',
          options: {
            offset: [0, -8],
          },
        },
      ],
      sx: () => ({
        '& .MuiTooltip-tooltip': {
          padding: 0,
        },
      }),
    },
  },
  ...props
}: TooltipSelectProps) {
  const selected = menus.find((item) => item.value === value);
  const List = useCallback(() => {
    return (
      <Box className="px-4">
        {menus.map((item) => {
          return (
            <Box
              key={item.value}
              className="flex min-h-8 min-w-15 cursor-pointer items-center gap-x-2"
              sx={(t) => {
                return {
                  color: value === item.value ? t.palette.text.primary : t.palette.text.secondary,
                  '&:hover': {
                    color: t.palette.text.primary,
                  },
                };
              }}
              onClick={() => {
                onChange?.(item.value);
              }}
            >
              {item?.icon && (
                <Typography
                  component={'img'}
                  src={item.icon}
                  alt={item.name}
                  sx={{ width: 24, height: 24 }}
                />
              )}

              <Typography component={'span'} className="text-[12px]">
                {item.name}
              </Typography>
            </Box>
          );
        })}
      </Box>
    );
  }, [menus, value, onChange]);
  return (
    <Tooltip {...props} title={<List />} arrow={arrow} placement={placement} slotProps={slotProps}>
      {children ? (
        children
      ) : (
        <Box className="flex min-w-2.5 items-center gap-x-1">
          <Typography component={'span'} className="text-[14px] font-medium">
            {selected?.name}
          </Typography>
          <Box className="flex h-4 w-4 items-center justify-center">
            <IconChevronOutline />
          </Box>
        </Box>
      )}
    </Tooltip>
  );
}
