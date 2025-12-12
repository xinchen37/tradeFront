import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { debounce, throttle } from 'radash';

import IconChevron from '@/assets/icons/icon-chevron-outline.svg?react';
import IconClose from '@/assets/icons/icon-close-dialog.svg?react';

function togglePx(v: number): string;
function togglePx(v: string): number;
function togglePx(v: string | number) {
  if (typeof v === 'string') {
    return Number(v.replace('px', ''));
  } else {
    return v + 'px';
  }
}

function MarketBuy() {
  return (
    <Box className="flex cursor-pointer flex-col justify-center bg-[#204D2F] px-4">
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
    <Box className="flex cursor-pointer flex-col justify-center bg-[#4D242F] px-4">
      <Typography>Market Sell</Typography>
      <Typography>116,625.6</Typography>
    </Box>
  );
}
const PositionStoreKey = 'MarketToolbarPosition';
const IsHideStoreKey = 'MarketToolbarIsHide';

export default function MarketToolbar() {
  const [isHide, setIsHide] = useState(localStorage.getItem(IsHideStoreKey) === 'true');
  const [isGrabbing, setIsGrabbing] = useState(false);
  const $toolBarRef = useRef<HTMLDivElement>(null);

  const storeLatestPosition = useMemo(
    () =>
      debounce({ delay: 100 }, () => {
        const { top, left } = $toolBarRef.current!.style;
        localStorage.setItem(
          PositionStoreKey,
          JSON.stringify({ x: togglePx(left), y: togglePx(top) }),
        );
      }),
    [],
  );

  const handleMouseDown = useCallback(() => {
    setIsGrabbing(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsGrabbing(false);
  }, []);

  const toggleIsHide = useCallback(() => {
    setIsHide((isHide) => !isHide);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isGrabbing && $toolBarRef.current) {
        const min = 0;
        const xMax = window.innerWidth - $toolBarRef.current.clientWidth;
        const yMax = window.innerHeight - $toolBarRef.current.clientHeight;
        const x = Math.max(Math.min(e.clientX - 12, xMax), min);
        const y = Math.max(Math.min(e.clientY - 28, yMax), min);
        $toolBarRef.current.style.left = togglePx(x);
        $toolBarRef.current.style.top = togglePx(y);
        storeLatestPosition();
      }
    },
    [isGrabbing, storeLatestPosition],
  );

  const handleWindowResize = useMemo(() => {
    const callback = () => {
      if ($toolBarRef.current) {
        const xMax = window.innerWidth - $toolBarRef.current.clientWidth;
        const yMax = window.innerHeight - $toolBarRef.current.clientHeight;

        const { top, left } = $toolBarRef.current.style;

        const x = Math.min(xMax, togglePx(left));
        const y = Math.min(yMax, togglePx(top));

        localStorage.setItem(PositionStoreKey, JSON.stringify({ x, y }));
        $toolBarRef.current.style.left = togglePx(x);
        $toolBarRef.current.style.top = togglePx(y);
      }
    };
    return throttle({ interval: 60 }, callback);
  }, []);

  useEffect(() => {
    if ($toolBarRef.current) {
      const { x, y } = JSON.parse(localStorage.getItem(PositionStoreKey) ?? '{"x":"0","y":"0"}');
      $toolBarRef.current.style.left = togglePx(isHide ? 0 : x);
      $toolBarRef.current.style.top = togglePx(y);
    }
    localStorage.setItem(IsHideStoreKey, isHide.toString());
  }, [isHide]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('resize', handleWindowResize);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('resize', handleWindowResize);
    };
  }, [handleMouseMove, handleMouseUp, handleWindowResize]);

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
          className="flex w-6 flex-wrap items-center justify-between gap-x-1 px-1.5 py-4"
          onMouseDown={handleMouseDown}
          sx={{ cursor: isGrabbing ? 'grabbing' : 'grab' }}
        >
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <Box key={i} className="bg-layer-light h-[3px] w-[3px] shrink-0 rounded-2xl"></Box>
            ))}
        </Box>
        <MarketBuy />
        <MarketQuantity />
        <MarketSell />
        <Box className="flex w-6 cursor-pointer items-center justify-center" onClick={toggleIsHide}>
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
