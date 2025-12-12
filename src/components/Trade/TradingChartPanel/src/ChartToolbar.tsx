import { useCallback, useEffect, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import IconChevron from '@/assets/icons/icon-chevron-outline.svg?react';
import IconClose from '@/assets/icons/icon-close-dialog.svg?react';

function MarketBuy() {
  return (
    <Box className="flex flex-col justify-center bg-[#204D2F] px-4">
      <Typography>Market Buy</Typography>
      <Typography>116,625.6</Typography>
    </Box>
  );
}

function MarketQuantity() {
  return (
    <Box className="flex flex-col justify-center px-8">
      <Typography>Quantity(BTC)</Typography>
      <Typography>116,625.6</Typography>
    </Box>
  );
}

function MarketSell() {
  return (
    <Box className="flex flex-col justify-center bg-[#4D242F] px-4">
      <Typography>Market Sell</Typography>
      <Typography>116,625.6</Typography>
    </Box>
  );
}
const PositionStoreKey = 'MarketToolbarPosition';
export default function MarketToolbar() {
  const [isHide, setIsHide] = useState(false);
  const [isGrabbing, setIsGrabbing] = useState(false);
  const $toolBarRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback(() => {
    setIsGrabbing(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsGrabbing(false);
    const { top, left } = $toolBarRef.current!.style;
    localStorage.setItem(PositionStoreKey, JSON.stringify({ x: left, y: top }));
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isGrabbing && $toolBarRef.current) {
        $toolBarRef.current.style.top = Math.max(e.clientY - 28, 0) + 'px';
        $toolBarRef.current.style.left = Math.max(e.clientX - 12, 0) + 'px';
      }
    },
    [isGrabbing],
  );

  const handleClose = useCallback(() => {
    setIsHide((isHide) => !isHide);
    if ($toolBarRef.current) {
      $toolBarRef.current.style.left = '0px';
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  useEffect(() => {
    if ($toolBarRef.current) {
      const { x, y } = JSON.parse(
        localStorage.getItem(PositionStoreKey) ?? '{"x":"0px","y":"0px"}',
      );
      $toolBarRef.current.style.left = x;
      $toolBarRef.current.style.top = y;
    }
  }, []);

  return (
    <>
      <Box
        ref={$toolBarRef}
        className="bg-layer-dark fixed z-20 flex h-14 w-max overflow-hidden rounded-lg select-none"
        sx={{
          translate: isHide ? `calc(-100% + 24px) 0` : '',
          transition: 'translate ease .3s',
        }}
      >
        <Box
          className="flex w-6 flex-col items-center justify-center"
          onMouseDown={handleMouseDown}
          sx={{ cursor: isGrabbing ? 'grabbing' : 'grab' }}
        >
          <span>...</span>
          <span>...</span>
        </Box>
        <MarketBuy />
        <MarketQuantity />
        <MarketSell />
        <Box className="flex w-6 cursor-pointer items-center justify-center" onClick={handleClose}>
          {isHide ? (
            <IconChevron className="fill-text-disabled stroke-text-disabled -rotate-90" />
          ) : (
            <IconClose className="h-4 w-4" />
          )}
        </Box>
      </Box>
      {isGrabbing ? <Box className="fixed inset-0 z-10"></Box> : null}
    </>
  );
}
