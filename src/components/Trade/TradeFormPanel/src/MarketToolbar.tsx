import {
  type PropsWithChildren,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { debounce, throttle } from 'radash';

import IconChevron from '@/assets/icons/icon-chevron-outline.svg?react';
import IconClose from '@/assets/icons/icon-close-dialog.svg?react';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useTradeData } from '@/hooks/market/useTradeData';
import { useOpenOrder } from '@/hooks/trade/useOpenOrder';
import { inputNumberFormat } from '@/utils';

function togglePx(v: number): string;
function togglePx(v: string): number;
function togglePx(v: string | number) {
  if (typeof v === 'string') {
    return Number(v.replace('px', ''));
  } else {
    return v + 'px';
  }
}

function MarketBuy({ price, onClick }: { price: ReactNode; onClick(): void }) {
  return (
    <Box
      className="flex cursor-pointer flex-col justify-center bg-[#204D2F] px-4"
      onClick={() => onClick()}
    >
      <Typography>Market Buy</Typography>
      <Typography className="text-center">{price}</Typography>
    </Box>
  );
}

function MarketQuantity({ value, onChange }: { value?: string; onChange(v: string): void }) {
  return (
    <Box className="flex w-38.5 flex-col justify-center px-8">
      <Typography>Quantity(BTC)</Typography>
      <input
        type="text"
        placeholder="Qty"
        className="text-center outline-0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Box>
  );
}

function MarketSell({ price, onClick }: { price: ReactNode; onClick(): void }) {
  return (
    <Box
      className="flex cursor-pointer flex-col justify-center bg-[#4D242F] px-4"
      onClick={onClick}
    >
      <Typography>Market Sell</Typography>
      <Typography className="text-center">{price}</Typography>
    </Box>
  );
}
const PositionStoreKey = 'MarketToolbarPosition';
const IsHideStoreKey = 'MarketToolbarIsHide';

function DragBar({ children }: PropsWithChildren) {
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
      let x: number | string = '0';
      let y: number | string = '0';
      try {
        const parsed = JSON.parse(
          localStorage.getItem(PositionStoreKey) ?? '{"x":"0","y":"0"}',
        ) as {
          x?: number | string;
          y?: number | string;
        };
        x = parsed.x ?? '0';
        y = parsed.y ?? '0';
      } catch {
        x = '0';
        y = '0';
      }
      $toolBarRef.current.style.left = togglePx(isHide ? 0 : Number(x));
      $toolBarRef.current.style.top = togglePx(Number(y));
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
              <Box key={i} className="bg-layer-light h-0.75 w-0.75 shrink-0 rounded-2xl"></Box>
            ))}
        </Box>
        {children}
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

export default function MarketToolbar() {
  const { askPrice, bidPrice } = useTradeData();
  const { handleOpenOrder } = useOpenOrder();
  const [quantity, setQuantity] = useState<string>();
  const { quantityDecimal } = useTradePerpSymbol();

  const handleInput = useCallback(
    (v: string) => {
      setQuantity(inputNumberFormat(v, { decimals: quantityDecimal }));
    },
    [quantityDecimal],
  );

  const handlePlaceOrder = useCallback(
    (isLong: boolean) => {
      try {
        handleOpenOrder({
          isLong,
          quantity: quantity,
        });
      } catch (error) {
        console.log('error:', error);
      }
    },
    [quantity, handleOpenOrder],
  );

  return (
    <DragBar>
      <MarketBuy price={bidPrice} onClick={() => handlePlaceOrder(true)} />
      <MarketQuantity value={quantity} onChange={handleInput} />
      <MarketSell price={askPrice} onClick={() => handlePlaceOrder(false)} />
    </DragBar>
  );
}
