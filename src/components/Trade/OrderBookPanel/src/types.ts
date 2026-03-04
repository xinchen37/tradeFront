import { Decimal } from '@/utils';

import { OrderBookGrid } from './constants';

export type OrderBookRecord = Record<'price' | 'size' | 'total' | 'totalPrice', Decimal.Value> & {
  percentage: string;
};

export type OrderBookGridType = EnumValue<typeof OrderBookGrid>;
