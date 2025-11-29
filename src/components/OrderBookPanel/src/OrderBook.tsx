import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import IconFlag from '@/assets/icons/icon-flag.svg?react';
import IconOrderBookGridBoth from '@/assets/icons/icon-order-book-grid-both.svg?react';
import IconOrderBookGridLong from '@/assets/icons/icon-order-book-grid-long.svg?react';
import IconOrderBookGridShort from '@/assets/icons/icon-order-book-grid-short.svg?react';
import skew from '@/assets/images/skew.png';

export const OrderBookGrid = {
  both: 0,
  long: 1,
  short: 2,
} as const;

const SizeType = {
  btc: 0,
  usd1: 1,
} as const;

type OrderBookListProps = {
  sizeType: EnumValue<typeof SizeType>;
  orderBookGridType: EnumValue<Omit<typeof OrderBookGrid, 'both'>>;
};

type OrderBookRecord = Record<'price' | 'size' | 'total', NumberLike>;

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

function OrderBookHeader({ sizeType }: { sizeType: EnumValue<typeof SizeType> }) {
  return (
    <Box className="flex justify-between">
      <Typography variant="body3" className="w-[85px] font-medium" color="textSecondary">
        Price(USD1)
      </Typography>
      <Typography variant="body3" className="w-[85px] text-right font-medium" color="textSecondary">
        Size({sizeType === SizeType.btc ? 'BTC' : 'USD1'})
      </Typography>
      <Typography variant="body3" className="w-[85px] text-right font-medium" color="textSecondary">
        Total(BTC)
      </Typography>
    </Box>
  );
}

function OrderBookRow({
  price,
  size,
  total,
  orderBookGridType,
}: OrderBookRecord & { orderBookGridType: EnumValue<Omit<typeof OrderBookGrid, 'both'>> }) {
  return (
    <Box className="relative flex h-4 cursor-pointer items-center justify-between hover:brightness-75">
      <Box
        className="pointer-none absolute right-0 z-0 h-full w-[56%] opacity-20"
        sx={(t) => {
          const color =
            orderBookGridType === OrderBookGrid.long ? t.palette.long.main : t.palette.short.main;
          return {
            bgcolor: color,
            boxShadow: `0 2px 0 0 ${color}, 0 -2px 0 0 ${color}`,
          };
        }}
      ></Box>
      <Typography
        className="z-10 w-[85px] font-medium"
        variant="body3"
        color={orderBookGridType === OrderBookGrid.long ? 'long' : 'short'}
      >
        {price}
      </Typography>
      <Typography className="z-10 w-[85px] text-right font-medium" variant="body3">
        {size}
      </Typography>
      <Typography className="z-10 w-[85px] text-right font-medium" variant="body3">
        {total}
      </Typography>
    </Box>
  );
}

function OrderBookList({
  orderBookGridType,
  sizeType,
  records,
}: OrderBookListProps & { records: OrderBookRecord[] }) {
  //  formate data when render
  console.log('sizeType:', sizeType);

  return (
    <Box className="flex w-full flex-col gap-y-2">
      {records.map((props, i) => (
        <OrderBookRow {...props} orderBookGridType={orderBookGridType} key={i} />
      ))}
    </Box>
  );
}

function OrderSpreadLine() {
  return (
    <Box className="bg-layer-dark flex h-10 items-center justify-between px-4">
      <Typography variant="body3" color="textSecondary" className="font-medium">
        Spread 0.1 (0.00%)
      </Typography>
      <Typography variant="body3" color="textSecondary" className="font-medium">
        <IconFlag className="mr-0.5 inline-block" />
        116,625.5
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
      <Box component={'img'} src={skew} className="w-[19px] shrink-0 grow-0 select-none" />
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
  sizeType,
}: {
  sizeType: EnumValue<typeof SizeType>;
  orderBookGridType: EnumValue<typeof OrderBookGrid>;
}) {
  const records = Array(orderBookGridType === OrderBookGrid.both ? 10 : 22).fill({
    price: '124,787,81',
    size: '0.56',
    total: '5.65',
  });

  if (orderBookGridType === OrderBookGrid.both) {
    return (
      <>
        <Box className="flex flex-col gap-y-2 p-4">
          <OrderBookHeader sizeType={sizeType} />
          <OrderBookList
            sizeType={sizeType}
            orderBookGridType={OrderBookGrid.long}
            records={records}
          />
        </Box>
        <OrderSpreadLine />
        <Box className="p-4">
          <OrderBookList
            sizeType={sizeType}
            orderBookGridType={OrderBookGrid.short}
            records={records}
          />
        </Box>
        <OrderbookCompare buyRate={0.29} />
      </>
    );
  }
  if (orderBookGridType === OrderBookGrid.long) {
    return (
      <Box className="flex flex-col gap-y-2 p-4">
        <OrderBookHeader sizeType={sizeType} />
        <OrderBookList
          sizeType={sizeType}
          orderBookGridType={OrderBookGrid.long}
          records={records}
        />
        {/* <OrderSpreadLine /> */}
        {/* <OrderbookCompare buyRate={0.65} /> */}
      </Box>
    );
  }
  if (orderBookGridType === OrderBookGrid.short) {
    return (
      <Box className="flex flex-col gap-y-2 p-4">
        <OrderBookHeader sizeType={sizeType} />
        <OrderBookList
          sizeType={sizeType}
          orderBookGridType={OrderBookGrid.short}
          records={records}
        />
      </Box>
    );
  }
}

export default function OrderBook() {
  const [orderBookGridType, setOrderBookGridType] = useState<EnumValue<typeof OrderBookGrid>>(
    OrderBookGrid.both,
  );

  const [sizeType, setSizeType] = useState<EnumValue<typeof SizeType>>(SizeType.btc);
  console.log('setSizeType:', setSizeType);

  return (
    <>
      <Box className="flex h-10 flex-col items-center justify-between px-4">
        <Box className="flex h-full w-full items-center justify-between">
          <OrderBookGridButtons value={orderBookGridType} onChange={setOrderBookGridType} />
          <Box className="flex items-center gap-x-2">
            <Button size="small" color="tertiary" className="rounded-sm">
              BTC
              <Box className="flex w-4 justify-center">
                <IconChevronOutline />
              </Box>
            </Button>
            <Button size="small" color="tertiary" className="rounded-sm">
              0.1
              <Box className="flex w-4 justify-center">
                <IconChevronOutline />
              </Box>
            </Button>
          </Box>
        </Box>
      </Box>
      <OrderBookLayout {...{ sizeType, orderBookGridType }} />
    </>
  );
}
