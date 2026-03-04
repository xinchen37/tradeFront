import { type MouseEventHandler, useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useGlobalData } from '@/stores/useGlobalData';

export function SizeTypePopover() {
  const { isPricedByUSD, isPricedByUSDToggle } = useGlobalData();

  const { perpSymbolInfo } = useTradePerpSymbol();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleOpen: MouseEventHandler<HTMLButtonElement> = useCallback((e) => {
    setAnchorEl(e.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);
  const handleTogglePricedBy = useCallback(
    (v: boolean) => {
      isPricedByUSDToggle(v);
      handleClose();
    },
    [isPricedByUSDToggle, handleClose],
  );

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  return (
    <>
      <Button size="small" color="tertiary" className="rounded-sm" onClick={handleOpen}>
        {isPricedByUSD ? perpSymbolInfo?.settleCoin : perpSymbolInfo?.tradeCoin}
        <Box className="flex w-4 justify-center">
          <IconChevronOutline />
        </Box>
      </Button>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem onClick={() => handleTogglePricedBy(false)} selected={!isPricedByUSD}>
          {perpSymbolInfo?.tradeCoin}
        </MenuItem>
        <MenuItem onClick={() => handleTogglePricedBy(true)} selected={isPricedByUSD}>
          {perpSymbolInfo?.settleCoin}
        </MenuItem>
      </Menu>
    </>
  );
}
