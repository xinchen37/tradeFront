import { isValidElement, memo, useCallback, useState } from 'react';

import { Box, Tooltip, Typography } from '@mui/material';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import type { TooltipProps } from '@mui/material/Tooltip';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import type { TooltipSelectMenu } from '@/types/common';

type Trigger = 'hover' | 'click';

type TooltipSelectProps = {
  value: number | string | undefined;
  onChange?: (v: number | string) => void;
  children?: React.ReactNode;
  menus: TooltipSelectMenu[];
  trigger?: Trigger;
} & Omit<TooltipProps, 'title' | 'children' | 'onChange'>;
function TooltipSelect({
  value,
  onChange,
  menus,
  children,
  placement = 'bottom',
  trigger = 'click',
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
          minWidth: '30px',
        },
      }),
    },
  },
  ...props
}: TooltipSelectProps) {
  const [open, setOpen] = useState(false);
  const selected = menus.find((item) => item.value === value);

  const handleTooltipClose = () => {
    setOpen(false);
  };

  const handleTooltipOpen = () => {
    setOpen(true);
  };
  const List = useCallback(() => {
    return (
      <Box className="px-4">
        {menus.map((item) => {
          return (
            <Box
              key={item.value}
              className="flex min-h-8 cursor-pointer items-center gap-x-2"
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

  const TooltipHover = useCallback(() => {
    return (
      <Tooltip
        {...props}
        title={<List />}
        arrow={arrow}
        placement={placement}
        slotProps={slotProps}
      >
        {children && isValidElement(children) ? (
          children
        ) : (
          <Box
            className="flex min-w-2.5 cursor-pointer items-center gap-x-1"
            onClick={handleTooltipOpen}
          >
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
  }, [List, arrow, children, placement, props, selected?.name, slotProps]);
  return (
    <>
      {trigger === 'hover' ? (
        <TooltipHover />
      ) : (
        <ClickAwayListener onClickAway={handleTooltipClose}>
          <Tooltip
            {...props}
            title={<List />}
            arrow={arrow}
            placement={placement}
            slotProps={slotProps}
            onClose={handleTooltipClose}
            open={open}
          >
            {children && isValidElement(children) ? (
              <Box onClick={handleTooltipOpen}>{children}</Box>
            ) : (
              <Box
                className="flex min-w-2.5 cursor-pointer items-center gap-x-0"
                onClick={handleTooltipOpen}
              >
                <Typography component={'span'} className="text-[14px] font-medium">
                  {selected?.name}
                </Typography>
                <Box className="flex h-4 w-4 items-center justify-center">
                  <IconChevronOutline />
                </Box>
              </Box>
            )}
          </Tooltip>
        </ClickAwayListener>
      )}
    </>
  );
}

export default memo(TooltipSelect);
