import { type ReactNode, useCallback } from 'react';

import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import { styled } from '@mui/material/styles';

import { useMutation } from '@tanstack/react-query';

import { commonSymbolAdd, commonSymbolRemove } from '@/api/common';
import IconChevronSolid from '@/assets/icons/icon-chevron-solid.svg?react';
import IconSearch from '@/assets/icons/icon-search.svg?react';
import IconStarOutline from '@/assets/icons/icon-star-outline.svg?react';
import IconStarSolid from '@/assets/icons/icon-star-solid.svg?react';
import ClearableTextfield from '@/components/ClearableTextField';
import { usePerpSymbol } from '@/stores';

const StyleThCell = styled(TableCell)((t) => ({
  ...t.theme.typography.body3,
  height: '40px',
  fontWeight: 500,
  paddingBlock: '0',
  color: t.theme.palette.text.disabled,
  borderBottom: 'none',
}));

const StyleTbCell = styled(TableCell)((t) => ({
  ...t.theme.typography.body2,
  height: '36px',
  fontWeight: 500,
  paddingBlock: '0',
  color: t.theme.palette.text.primary,
  borderBottom: 'none',
}));

type TradingPairProps = {
  isFavorite?: boolean;
  label: ReactNode;
  icon?: string;
  leverage: NumberLike;
  symbol: string;
  onSelect?: (symbol: string) => void;
};

function TradingPair({ isFavorite = false, label, icon, symbol, onSelect }: TradingPairProps) {
  const { mutateAsync: addFavoriteSymbol } = useMutation({
    mutationFn: () => commonSymbolAdd({ symbol }),
  });

  const { mutateAsync: removeFavoriteSymbol } = useMutation({
    mutationFn: () => commonSymbolRemove({ symbol }),
  });

  const handleToggleFavorite = useCallback(async () => {
    // console.log('ToggleFavorite');
    try {
      if (isFavorite) {
        await removeFavoriteSymbol();
      } else {
        await addFavoriteSymbol();
      }
      usePerpSymbol.getState().updateUserFavoriteSymbolList();
    } catch (error) {
      console.log('error:', error);
    }
  }, [addFavoriteSymbol, isFavorite, removeFavoriteSymbol]);

  return (
    <Box className="flex cursor-pointer items-center" onClick={() => onSelect?.(symbol)}>
      <Box
        className="mr-4 cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          handleToggleFavorite();
        }}
      >
        {isFavorite ? <IconStarSolid /> : <IconStarOutline />}
      </Box>
      <Box component={'img'} src={icon} className="mr-1 h-4 w-4"></Box>
      <Box component={'span'}>{label}</Box>
    </Box>
  );
}

function MarketSearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <Box className="p-4">
      <ClearableTextfield
        label={
          <Box className="flex items-center gap-x-2">
            <IconSearch className="stroke-current!" />
            Search
          </Box>
        }
        fullWidth
        value={value}
        onChange={onChange}
      />
    </Box>
  );
}

type Order = 'desc' | 'asc';

function ShortHandler({ order }: { order: Order | null }) {
  return (
    <Box className="inline-flex h-3 w-3 cursor-pointer flex-col items-center justify-center">
      <IconChevronSolid
        className={`flex-1 rotate-180 ${order === 'desc' ? 'fill-secondary' : 'fill-text-disabled'}`}
      />
      <IconChevronSolid
        className={`flex-1 ${order === 'asc' ? 'fill-secondary' : 'fill-text-disabled'}`}
      />
    </Box>
  );
}
export { StyleThCell, StyleTbCell, TradingPair, MarketSearchBox, ShortHandler, type Order };
