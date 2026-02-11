import { type MouseEventHandler, useCallback, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';

import { useLocalStorageState } from 'ahooks';

import IconDiscord from '@/assets/icons/icon-discord.svg?react';
import IconMedium from '@/assets/icons/icon-medium.svg?react';
import IconStreamLineSetting from '@/assets/icons/icon-stream-line-setting.svg?react';
import IconTwitter from '@/assets/icons/icon-twitter.svg?react';
import { getPositionUnrealized } from '@/common/trade';
import { usePerpSymbol } from '@/stores';
import { useMarketPubData } from '@/stores/useMarketPubData';
import { useTradeRecord } from '@/stores/useTradeRecord';

function ToggleDisplayTypeMenu<T>({
  value,
  menus,
  onChange,
}: {
  value: T;
  menus: Record<string, T>;
  onChange(v: T): void;
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleOpen: MouseEventHandler<HTMLButtonElement> = useCallback((event) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const open = useMemo(() => !!anchorEl, [anchorEl]);
  return (
    <>
      <IconButton className="ml-2" onClick={handleOpen}>
        <IconStreamLineSetting />
      </IconButton>
      <Menu open={open} onClose={handleClose}>
        {Object.entries(menus).map(([k, v]) => (
          <MenuItem
            key={k}
            selected={v === value}
            onClick={() => {
              onChange(v);
              handleClose();
            }}
          >
            {k}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

function HoldPositions() {
  const { activePositions } = useTradeRecord();
  const { allTickersData } = useMarketPubData();

  const displayList = useMemo(() => {
    return activePositions.map((item) => {
      return {
        ...item,
        ...getPositionUnrealized({
          entryPrice: item.entryPrice,
          markPrice: allTickersData.get(item.symbol)?.markPrice.toString() ?? '0',
          quantity: item.posQty,
          side: item.side,
        }),
      };
    });
  }, [activePositions, allTickersData]);
  return (
    <>
      {displayList.map((item) => (
        <Box className="flex gap-x-1" key={item.symbol}>
          <Box
            component={'span'}
            className={`typography-body3 font-medium whitespace-nowrap uppercase ${item.isProfit ? 'text-long' : 'text-short'}`}
          >
            {item.symbol}
          </Box>
          <Typography variant="body3" color="textSecondary" className="font-medium">
            {item.posQty}
          </Typography>
          <Typography
            variant="body3"
            color={item.isProfit ? 'long' : 'short'}
            className="font-medium"
          >
            P&L
          </Typography>
          <Box
            component={'span'}
            className="typography-body3 text-text-secondary font-medium whitespace-nowrap"
          >
            {item.pnlAmt}
          </Box>
          <Box
            component={'span'}
            className={`typography-body3 font-medium whitespace-nowrap ${item.isProfit ? 'text-long' : 'text-short'}`}
          >
            {item.isProfit ? '+' : ''}({Number(item.pnlRate)})
          </Box>
        </Box>
      ))}
    </>
  );
}

function Favorites() {
  const { userFavoriteSymbolList } = usePerpSymbol();
  const { allTickersData } = useMarketPubData();
  const displayList = useMemo(() => {
    return userFavoriteSymbolList.map((item) => ({
      ...item,
      price: allTickersData.get(item.symbol)?.lastPrice,
      changeRate: allTickersData.get(item.symbol)?.change24h ?? 0,
    }));
  }, [userFavoriteSymbolList, allTickersData]);
  return (
    <>
      {displayList.map((item) => (
        <Box className="flex gap-x-1" key={item.symbol}>
          <Box
            component={'span'}
            className={`typography-body3 font-medium whitespace-nowrap uppercase ${item.changeRate >= 0 ? 'text-long' : 'text-short'}`}
          >
            {item.symbol}
          </Box>
          <Box
            component={'span'}
            className="typography-body3 text-text-secondary font-medium whitespace-nowrap"
          >
            {item.price}
          </Box>
          <Box
            component={'span'}
            className={`typography-body3 font-medium whitespace-nowrap ${item.changeRate >= 0 ? 'text-long' : 'text-short'}`}
          >
            {item.changeRate >= 0 ? '+' : ''}({item.changeRate})
          </Box>
        </Box>
      ))}
    </>
  );
}

function PopularPerp() {
  const { recommendSymbolList } = usePerpSymbol();
  const { allTickersData } = useMarketPubData();
  const displayList = useMemo(() => {
    return recommendSymbolList.map((item) => ({
      ...item,
      price: allTickersData.get(item.symbol)?.lastPrice,
      changeRate: allTickersData.get(item.symbol)?.change24h ?? 0,
    }));
  }, [recommendSymbolList, allTickersData]);
  return (
    <>
      {displayList.map((item) => (
        <Box className="flex gap-x-1" key={item.symbol}>
          <Box
            component={'span'}
            className={`typography-body3 font-medium whitespace-nowrap uppercase ${item.changeRate >= 0 ? 'text-long' : 'text-short'}`}
          >
            {item.symbol}
          </Box>
          <Box
            component={'span'}
            className="typography-body3 text-text-secondary font-medium whitespace-nowrap"
          >
            {item.price}
          </Box>
          <Box
            component={'span'}
            className={`typography-body3 font-medium whitespace-nowrap ${item.changeRate >= 0 ? 'text-long' : 'text-short'}`}
          >
            {item.changeRate >= 0 ? '+' : ''}({item.changeRate})
          </Box>
        </Box>
      ))}
    </>
  );
}

export default function Header() {
  const DisplayTypeMap = {
    'Hold Positions': 0,
    'Do Not Display': 1,
    'Popular Perp': 2,
    Favorites: 3,
  };
  const [displayType, displayTypeToggle] = useLocalStorageState('user-display-type', {
    defaultValue: DisplayTypeMap['Hold Positions'],
  });

  return (
    <Box className="flex h-9 items-center">
      <ToggleDisplayTypeMenu
        value={displayType}
        menus={DisplayTypeMap}
        onChange={displayTypeToggle}
      />
      <Box className="flex h-full flex-1 items-center gap-x-8 overflow-hidden">
        {displayType === DisplayTypeMap['Hold Positions'] ? <HoldPositions /> : null}
        {displayType === DisplayTypeMap['Favorites'] ? <Favorites /> : null}
        {displayType === DisplayTypeMap['Popular Perp'] ? <PopularPerp /> : null}
      </Box>
      <Box className="flex h-full items-center gap-x-2 px-4">
        <Box component={'span'} className="text-text-secondary cursor-pointer">
          Help&Support
        </Box>

        <IconDiscord className="cursor-pointer" />
        <IconMedium className="cursor-pointer" />
        <IconTwitter className="cursor-pointer" />
      </Box>
    </Box>
  );
}
