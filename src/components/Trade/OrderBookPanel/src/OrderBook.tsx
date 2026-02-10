import { type MouseEventHandler, useCallback, useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

import { useLocalStorageState } from 'ahooks';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import IconFlag from '@/assets/icons/icon-flag.svg?react';
import IconOrderBookGridBoth from '@/assets/icons/icon-order-book-grid-both.svg?react';
import IconOrderBookGridLong from '@/assets/icons/icon-order-book-grid-long.svg?react';
import IconOrderBookGridShort from '@/assets/icons/icon-order-book-grid-short.svg?react';
import skew from '@/assets/images/skew.png';
import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import { useDecimalFormat } from '@/hooks/useDecimalFormate';
import { useOrderBooks } from '@/hooks/useOrderBooks';
import { useTradePerpSymbol } from '@/hooks/usePerpSymbol';
import { marketDataService } from '@/lib/ws/market-data';
import type { MarkPriceData, TradeDealData } from '@/lib/ws/market-data-dto';
import { useGlobalData } from '@/stores/useGlobalData';

export const OrderBookGrid = {
  both: 0,
  long: 1,
  short: 2,
} as const;

const Precision = [0.1, 1, 10, 50, 100] as const;

type OrderBookListProps = {
  orderBookGridType: EnumValue<Omit<typeof OrderBookGrid, 'both'>>;
};

type OrderBookRecord = Record<'price' | 'size' | 'total' | 'totalPrice' | 'percentage', NumberLike>;

function OrderBookGridButtons({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: EnumValue<typeof OrderBookGrid>) => void;
}) {
  const OrderBookGridTypeList = useMemo(
    () => [
      {
        value: OrderBookGrid.both,
        icon: IconOrderBookGridBoth,
      },
      {
        value: OrderBookGrid.long,
        icon: IconOrderBookGridLong,
      },
      {
        value: OrderBookGrid.short,
        icon: IconOrderBookGridShort,
      },
    ],
    [],
  );

  return (
    <Box className="flex items-center gap-x-2">
      {OrderBookGridTypeList.map((i) => (
        <Box
          key={i.value}
          className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-[3.33px]"
          sx={(t) => ({
            bgcolor: value === i.value ? t.palette.layer.dark : '',
          })}
          onClick={() => onChange(i.value)}
        >
          <i.icon />
        </Box>
      ))}
    </Box>
  );
}

function OrderBookHeader() {
  const { isPricedByUSD } = useGlobalData();

  const { perpSymbolInfo } = useTradePerpSymbol();

  return (
    <Box className="flex justify-between">
      <Typography variant="body3" className="w-21.25 font-medium" color="textSecondary">
        Price({perpSymbolInfo?.settleCoin})
      </Typography>
      <Typography variant="body3" className="w-21.25 text-right font-medium" color="textSecondary">
        Size({perpSymbolInfo?.tradeCoin})
      </Typography>
      <Typography variant="body3" className="w-21.25 text-right font-medium" color="textSecondary">
        Total({isPricedByUSD ? perpSymbolInfo?.settleCoin : perpSymbolInfo?.tradeCoin})
      </Typography>
    </Box>
  );
}

function OrderBookRow({
  price,
  size,
  total,
  percentage,
  orderBookGridType,
  totalPrice,
}: OrderBookRecord & {
  orderBookGridType: EnumValue<Omit<typeof OrderBookGrid, 'both'>>;
}) {
  const { priceFormatted, quantityFormatted, totalQuantityFormatted, totalPriceFormatted } =
    useDecimalFormat({
      price: price,
      quantity: size,
      totalQuantity: total,
      totalPrice: totalPrice,
    });

  const { isPricedByUSD } = useGlobalData();

  return (
    <Box className="relative flex h-4 cursor-pointer items-center justify-between hover:brightness-75">
      <Box
        className="pointer-none absolute right-0 z-0 h-full opacity-20"
        sx={(t) => {
          const color =
            orderBookGridType === OrderBookGrid.long ? t.palette.long.main : t.palette.short.main;
          return {
            bgcolor: color,
            boxShadow: `0 2px 0 0 ${color}, 0 -2px 0 0 ${color}`,
            width: `${Number(percentage) * 100}%`,
          };
        }}
      ></Box>
      <Typography
        className="z-10 w-21.25 font-medium"
        variant="body3"
        color={orderBookGridType === OrderBookGrid.long ? 'long' : 'short'}
      >
        {priceFormatted}
      </Typography>
      <Typography className="z-10 w-21.25 text-right font-medium" variant="body3">
        {quantityFormatted}
      </Typography>
      <Typography className="z-10 w-21.25 text-right font-medium" variant="body3">
        {isPricedByUSD ? totalPriceFormatted : totalQuantityFormatted}
      </Typography>
    </Box>
  );
}

function OrderBookList({
  orderBookGridType,
  records,
}: OrderBookListProps & { records: OrderBookRecord[] }) {
  //  formate data when render

  return (
    <Box className="flex w-full flex-col gap-y-2">
      {records.map((props, i) => (
        <OrderBookRow {...props} orderBookGridType={orderBookGridType} key={i} />
      ))}
    </Box>
  );
}

function OrderSpreadLine({ precision }: { precision: (typeof Precision)[number] }) {
  const [latestTradeDeal, setLatestTradeDeal] = useState<TradeDealData>();
  const [markPrice, setMarketPrice] = useState<MarkPriceData>();

  const { markPriceFormatted } = useDecimalFormat({
    markPrice: markPrice?.markPrice,
    spreadPrice:
      latestTradeDeal?.price && markPrice?.markPrice
        ? latestTradeDeal?.price - markPrice?.markPrice
        : '0',
  });

  const spreadPercent = useMemo(() => {
    if (markPrice?.markPrice && latestTradeDeal?.price) {
      return ((latestTradeDeal.price - markPrice.markPrice) / markPrice.markPrice).toPercent();
    } else {
      return '-';
    }
  }, [markPrice, latestTradeDeal]);

  useEffect(() => {
    const subs = [
      marketDataService.latestTradeDeal$.subscribe((data) => setLatestTradeDeal(data)),
      marketDataService.markPrice$.subscribe((data) => {
        setMarketPrice(data);
      }),
    ];
    return () => subs.forEach((sub) => sub.unsubscribe());
  }, []);

  return (
    <Box className="bg-layer-dark flex h-10 items-center justify-between px-4">
      <Typography variant="body3" color="textSecondary" className="font-medium">
        Spread {precision} ({spreadPercent})
      </Typography>
      <Typography variant="body3" color="textSecondary" className="font-medium">
        <IconFlag className="mr-0.5 inline-block" />
        {markPriceFormatted}
      </Typography>
    </Box>
  );
}

function OrderbookCompare({ buyRate }: { buyRate: number }) {
  const { formatBuyRate, formatSellRate } = useMemo(() => {
    return {
      formatBuyRate: (buyRate * 100).toFixed(0) + '%',
      formatSellRate: ((1 - buyRate) * 100).toFixed(0) + '%',
    };
  }, [buyRate]);

  return (
    <Box className="flex h-10 w-[320px] flex-row px-4">
      <Box
        className="flex items-center rounded-lg rounded-r-none"
        sx={{ bgcolor: '#264127', flex: `0 1 calc(${formatBuyRate} + 35px)` }}
      >
        <Box
          className="size-10 shrink-0 rounded-lg text-center leading-10 font-medium"
          sx={(t) => ({
            color: t.palette.long.main,
            border: `1px solid currentColor`,
            opacity: 0.8,
          })}
        >
          B
        </Box>
        <Box
          className="w-full text-center"
          sx={(t) => ({ color: t.palette.long.main, opacity: 0.8 })}
        >
          {formatBuyRate}
        </Box>
      </Box>
      <Box component={'img'} src={skew} className="w-4.75 shrink-0 grow-0 select-none" />
      <Box
        className="flex items-center rounded-lg rounded-l-none"
        sx={{ bgcolor: '#391b23', flex: `0 1 calc(${formatSellRate} + 35px)` }}
      >
        <Box
          className="w-full text-center"
          sx={(t) => ({ color: t.palette.short.main, opacity: 0.8 })}
        >
          {formatSellRate}
        </Box>
        <Box
          className="size-10 shrink-0 rounded-lg text-center leading-10 font-medium"
          sx={(t) => ({
            color: t.palette.short.main,
            border: `1px solid currentColor`,
            opacity: 0.8,
          })}
        >
          S
        </Box>
      </Box>
    </Box>
  );
}

function OrderBookLayout({
  orderBookGridType,
  precision,
}: {
  orderBookGridType: EnumValue<typeof OrderBookGrid>;
  precision: (typeof Precision)[number];
}) {
  const { orderBooks, buyRate, asksTotal, bidsTotal } = useOrderBooks();

  if (!orderBooks) {
    return null;
  }

  if (orderBookGridType === OrderBookGrid.both) {
    return (
      <>
        <Box className="flex flex-col gap-y-2 p-4">
          <OrderBookHeader />
          <Box className="h-58">
            <OrderBookList
              orderBookGridType={OrderBookGrid.long}
              records={orderBooks.bids
                .slice(-10)
                .toReversed()
                .map((order) => ({
                  price: order.price,
                  size: order.quantity,
                  total: order.totalQuantity,
                  totalPrice: order.totalPrice,
                  percentage: order.totalQuantity / bidsTotal,
                }))}
            />
          </Box>
        </Box>
        <OrderSpreadLine precision={precision} />
        <Box className="p-4">
          <Box className="h-58">
            <OrderBookList
              orderBookGridType={OrderBookGrid.short}
              records={orderBooks.asks
                .slice(0, 10)
                .toReversed()
                .map((order) => ({
                  price: order.price,
                  size: order.quantity,
                  total: order.totalQuantity,
                  totalPrice: order.totalPrice,
                  percentage: order.totalQuantity / asksTotal,
                }))}
            />
          </Box>
        </Box>
        <OrderbookCompare buyRate={buyRate} />
      </>
    );
  }
  if (orderBookGridType === OrderBookGrid.long) {
    return (
      <Box className="flex flex-col gap-y-2 p-4">
        <OrderBookHeader />
        <OrderBookList
          orderBookGridType={OrderBookGrid.long}
          records={orderBooks.bids
            .slice(0, 22)
            .toReversed()
            .map((order) => ({
              price: order.price,
              size: order.quantity,
              total: order.totalQuantity,
              totalPrice: order.totalPrice,
              percentage: order.totalQuantity / bidsTotal,
            }))}
        />
      </Box>
    );
  }
  if (orderBookGridType === OrderBookGrid.short) {
    return (
      <Box className="flex flex-col gap-y-2 p-4">
        <OrderBookHeader />
        <OrderBookList
          orderBookGridType={OrderBookGrid.short}
          records={orderBooks.asks.map((order) => ({
            price: order.price,
            size: order.quantity,
            total: order.totalQuantity,
            totalPrice: order.totalPrice,
            percentage: order.totalQuantity / asksTotal,
          }))}
        />
      </Box>
    );
  }
}

function SizeTypePopover() {
  const { isPricedByUSD, isPricedByUSDToggle } = useGlobalData();

  const { perpSymbolInfo } = useTradePerpSymbol();

  // const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  // const handleOpen: MouseEventHandler<HTMLButtonElement> = useCallback((e) => {
  //   setAnchorEl(e.currentTarget);
  // }, []);

  // const handleClose = useCallback(() => {
  //   setAnchorEl(null);
  // }, []);
  // const handleTogglePricedBy = useCallback(
  //   (v: boolean) => {
  //     isPricedByUSDToggle(v);
  //     handleClose();
  //   },
  //   [isPricedByUSDToggle, handleClose],
  // );

  // const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  // return (
  //   <>
  //     <Button size="small" color="tertiary" className="rounded-sm" onClick={handleOpen}>
  //       {isPricedByUSD ? perpSymbolInfo?.settleCoin : perpSymbolInfo?.tradeCoin}
  //       <Box className="flex w-4 justify-center">
  //         <IconChevronOutline />
  //       </Box>
  //     </Button>
  //     <Menu
  //       anchorEl={anchorEl}
  //       open={open}
  //       onClose={handleClose}
  //       sx={(t) => ({
  //         '.MuiMenu-list': {
  //           background: t.palette.layer.dark,
  //         },
  //       })}
  //     >
  //       <MenuItem onClick={() => handleTogglePricedBy(false)}>{perpSymbolInfo?.tradeCoin}</MenuItem>
  //       <MenuItem onClick={() => handleTogglePricedBy(true)}>{perpSymbolInfo?.settleCoin}</MenuItem>
  //     </Menu>
  //   </>
  // );

  const value = useMemo(() => {
    return isPricedByUSD ? 1 : 0;
  }, [isPricedByUSD]);

  const menus = useMemo(() => {
    if (perpSymbolInfo) {
      return [
        {
          name: perpSymbolInfo.tradeCoin,
          value: 0,
        },
        {
          name: perpSymbolInfo.settleCoin,
          value: 1,
        },
      ];
    } else {
      return [];
    }
  }, [perpSymbolInfo]);

  return (
    <TooltipSelect
      trigger="click"
      value={value}
      menus={menus}
      onChange={(v) => isPricedByUSDToggle(!!v)}
    >
      {/* <Button size="small" color="tertiary" className="rounded-sm">
        {isPricedByUSD ? perpSymbolInfo?.settleCoin : perpSymbolInfo?.tradeCoin}
        <Box className="flex w-4 justify-center">
          <IconChevronOutline />
        </Box>
      </Button> */}
    </TooltipSelect>
  );
}

function PrecisionPopover({
  value,
  onChange,
}: {
  value: (typeof Precision)[number];
  onChange(v: (typeof Precision)[number]): void;
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const handleOpen: MouseEventHandler<HTMLButtonElement> = useCallback((e) => {
    setAnchorEl(e.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  const handleTogglePrecision = useCallback(
    (v: (typeof Precision)[number]) => {
      onChange(v);
      handleClose();
    },
    [onChange, handleClose],
  );

  return (
    <>
      <Button size="small" color="tertiary" className="rounded-sm" onClick={handleOpen}>
        {value}
        <Box className="flex w-4 justify-center">
          <IconChevronOutline />
        </Box>
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        sx={(t) => ({
          '.MuiMenu-list': {
            background: t.palette.layer.dark,
          },
        })}
      >
        {Precision.map((item) => (
          <MenuItem onClick={() => handleTogglePrecision(item)}>{item}</MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default function OrderBook() {
  const [orderBookGridType, setOrderBookGridType] = useState<EnumValue<typeof OrderBookGrid>>(
    OrderBookGrid.both,
  );

  const [precision, setPrecision] = useLocalStorageState<(typeof Precision)[number]>(
    'order-books-precision',
    {
      defaultValue: Precision[0],
      deserializer: (v) => Number(v) as (typeof Precision)[number],
    },
  );

  return (
    <>
      <Box className="flex h-10 flex-col items-center justify-between px-4">
        <Box className="flex h-full w-full items-center justify-between">
          <OrderBookGridButtons value={orderBookGridType} onChange={setOrderBookGridType} />
          <Box className="flex items-center gap-x-2">
            <SizeTypePopover />
            <PrecisionPopover value={precision} onChange={(v) => setPrecision(v)} />
          </Box>
        </Box>
      </Box>
      <OrderBookLayout {...{ orderBookGridType, precision }} />
    </>
  );
}
