import { isValidElement, memo, useMemo, useState } from 'react';

import { Box, Menu, Typography } from '@mui/material';
import type { MenuProps } from '@mui/material/Menu';
import type { TooltipProps } from '@mui/material/Tooltip';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import type { TooltipSelectMenu } from '@/types/common';

type Trigger = 'hover' | 'click';

type MenuSelectProps = {
  value: number | string | undefined;
  onChange?: (v: number | string) => void;
  children?: React.ReactNode;
  menus: TooltipSelectMenu[];
  trigger?: Trigger;
  placement?: NonNullable<TooltipProps['placement']>;
} & Omit<MenuProps, 'open' | 'onClose' | 'anchorEl' | 'children' | 'onChange'>;

function getMenuOrigin(placement: NonNullable<TooltipProps['placement']>) {
  if (placement.startsWith('top')) {
    return {
      anchorOrigin: {
        vertical: 'top' as const,
        horizontal: placement.endsWith('start')
          ? ('left' as const)
          : placement.endsWith('end')
            ? ('right' as const)
            : ('center' as const),
      },
      transformOrigin: {
        vertical: 'bottom' as const,
        horizontal: placement.endsWith('start')
          ? ('left' as const)
          : placement.endsWith('end')
            ? ('right' as const)
            : ('center' as const),
      },
    };
  }

  if (placement.startsWith('left')) {
    return {
      anchorOrigin: {
        vertical: placement.endsWith('start')
          ? ('top' as const)
          : placement.endsWith('end')
            ? ('bottom' as const)
            : ('center' as const),
        horizontal: 'left' as const,
      },
      transformOrigin: {
        vertical: placement.endsWith('start')
          ? ('top' as const)
          : placement.endsWith('end')
            ? ('bottom' as const)
            : ('center' as const),
        horizontal: 'right' as const,
      },
    };
  }

  if (placement.startsWith('right')) {
    return {
      anchorOrigin: {
        vertical: placement.endsWith('start')
          ? ('top' as const)
          : placement.endsWith('end')
            ? ('bottom' as const)
            : ('center' as const),
        horizontal: 'right' as const,
      },
      transformOrigin: {
        vertical: placement.endsWith('start')
          ? ('top' as const)
          : placement.endsWith('end')
            ? ('bottom' as const)
            : ('center' as const),
        horizontal: 'left' as const,
      },
    };
  }

  return {
    anchorOrigin: {
      vertical: 'bottom' as const,
      horizontal: placement.endsWith('start')
        ? ('left' as const)
        : placement.endsWith('end')
          ? ('right' as const)
          : ('center' as const),
    },
    transformOrigin: {
      vertical: 'top' as const,
      horizontal: placement.endsWith('start')
        ? ('left' as const)
        : placement.endsWith('end')
          ? ('right' as const)
          : ('center' as const),
    },
  };
}

function MenuSelect({
  value,
  onChange,
  menus,
  children,
  placement = 'bottom',
  trigger = 'click',
  slotProps,
  ...props
}: MenuSelectProps) {
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const selected = menus.find((item) => item.value === value);
  const menuOrigin = useMemo(() => getMenuOrigin(placement), [placement]);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const defaultTrigger = (
    <Box
      className="flex min-w-2.5 cursor-pointer items-center gap-x-0"
      onClick={trigger === 'click' ? handleOpen : undefined}
      onMouseEnter={trigger === 'hover' ? handleOpen : undefined}
    >
      <Typography component={'span'} className="text-[14px] font-medium">
        {selected?.name}
      </Typography>
      <Box className="flex h-4 w-4 items-center justify-center">
        <IconChevronOutline />
      </Box>
    </Box>
  );

  const triggerNode = (
    <Box
      component="span"
      className="inline-flex"
      onClick={trigger === 'click' ? handleOpen : undefined}
      onMouseEnter={trigger === 'hover' ? handleOpen : undefined}
    >
      {children && isValidElement(children) ? children : defaultTrigger}
    </Box>
  );

  return (
    <>
      {triggerNode}
      <Menu
        {...props}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={menuOrigin.anchorOrigin}
        transformOrigin={menuOrigin.transformOrigin}
        slotProps={{
          ...slotProps,
          paper: {
            ...slotProps?.paper,
            sx: {
              minWidth: '30px',
              ...(slotProps?.paper && 'sx' in slotProps.paper ? slotProps.paper.sx : {}),
            },
          },
        }}
      >
        <Box className="px-4" onMouseLeave={trigger === 'hover' ? handleClose : undefined}>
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
                  handleClose();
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
      </Menu>
    </>
  );
}

export default memo(MenuSelect);
