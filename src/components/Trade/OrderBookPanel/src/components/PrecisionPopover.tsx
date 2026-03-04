import { type MouseEventHandler, useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useGlobalData } from '@/stores/useGlobalData';

export function PrecisionPopover() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const { curTick, curTickToggle } = useGlobalData();

  const { perpSymbolInfo } = useTradePerpSymbol();

  const handleOpen: MouseEventHandler<HTMLButtonElement> = useCallback((e) => {
    setAnchorEl(e.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  const handleTogglePrecision = useCallback(
    (v: string) => {
      curTickToggle(v);
      handleClose();
    },
    [handleClose, curTickToggle],
  );

  return (
    <>
      <Button size="small" color="tertiary" className="rounded-sm" onClick={handleOpen}>
        {curTick}
        <Box className="flex w-4 justify-center">
          <IconChevronOutline />
        </Box>
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {perpSymbolInfo?.ticks.split(',').map((item) => (
          <MenuItem
            onClick={() => handleTogglePrecision(item)}
            selected={curTick === item}
            key={item}
          >
            {item}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
