import { useState } from 'react';

import Box from '@mui/material/Box';
import Popover, { type PopoverProps } from '@mui/material/Popover';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import BtcTradingPair from '@/assets/images/btcTradingPair.svg';

import MarketTables from './src/MarketsTable';
import { MarketSearchBox, TradingPair } from './src/StyledComponents';

type Props = PopoverProps & {};

export default function MarketsPanel(props: Props) {
  const TabList = {
    'All Markets': 0,
    Favorite: 1,
    'New Listing': 2,
    Defi: 3,
  };

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['All Markets']);

  const [searchKey, setSearchKey] = useState('');

  return (
    <Popover {...props}>
      <Box className="border-layer h-[618px] w-[640px] rounded-2xl border">
        <Tabs value={curTabIndex} onChange={(_, v) => setCurTabIndex(v)}>
          {Object.entries(TabList).map(([label, value]) => (
            <Tab key={label} label={label} value={value} />
          ))}
        </Tabs>
        <MarketSearchBox value={searchKey} onChange={setSearchKey} />
        <MarketTables
          ths={[
            { label: 'Markets', sortable: true },
            { label: 'Last Price', align: 'right', sortable: true },
            { label: '24H %', align: 'right', sortable: true },
            { label: 'Volume', align: 'right', sortable: true },
          ]}
          data={[
            [
              <TradingPair
                isFavorite={true}
                icon={BtcTradingPair}
                label="BTC-USD1"
                leverage={'20'}
              />,
              '28,256.53',
              <Box component={'span'} className="text-short">
                -0.07%
              </Box>,
              '$2,256.53',
            ],
          ]}
          onRequestSort={console.log}
        />
      </Box>
    </Popover>
  );
}
