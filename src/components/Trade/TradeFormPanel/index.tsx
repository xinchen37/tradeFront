import { useState } from 'react';

import { Tooltip, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import { theme } from '@/theme/mui-theme';

import Limit from './src/Limit';
import MarketToolbar from './src/MarketToolbar';

type ThemeType = typeof theme;
const tabHover = (t: ThemeType) => {
  return {
    '&:hover': {
      color: t.palette.text.primary,
    },
    paddingLeft: 0,
    paddingRight: 0,
    minWidth: '20px',
  };
};

const StopTypes = ({
  stopType = 2,
  onChange,
}: {
  stopType?: number;
  onChange?: (type: number) => void;
}) => {
  const [type, setType] = useState(stopType);
  const typeS = [
    { name: 'Stop Limit', value: 2 },
    { name: 'Stop Market', value: 3 },
  ];
  return (
    <Box className="px-4">
      {typeS.map((item) => {
        return (
          <Box
            key={item.value}
            className="flex min-h-8 min-w-15 cursor-pointer items-center"
            sx={(t) => {
              return {
                color: type === item.value ? t.palette.text.primary : t.palette.text.secondary,
                '&:hover': {
                  color: t.palette.text.primary,
                },
              };
            }}
            onClick={() => {
              setType(item.value);
              onChange?.(item.value);
            }}
          >
            <Typography component={'span'} className="text-[12px]">
              {item.name}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

export default function TradeFormPanel() {
  const TabList = {
    Limit: 0,
    Market: 1,
    Stop: 2,
  } as const;

  const [curTabIndex, setCurTabIndex] = useState<EnumValue<typeof TabList>>(TabList['Limit']);

  return (
    <Box className="flex h-full flex-col px-4">
      <Tabs
        value={curTabIndex}
        onChange={(_, v) => {
          setCurTabIndex(v);
        }}
        sx={{
          '& .MuiTabs-list': {
            columnGap: '32px',
          },
        }}
      >
        <Tab
          label={'Limit'}
          value={TabList['Limit']}
          sx={(t) => {
            return {
              ...tabHover(t),
            };
          }}
        />
        <Tab
          label={'Market'}
          value={TabList['Market']}
          sx={(t) => {
            return {
              ...tabHover(t),
            };
          }}
        />
        <Tab
          label={
            <Tooltip
              title={<StopTypes />}
              arrow={false}
              placement="bottom"
              slotProps={{
                popper: {
                  modifiers: [
                    {
                      name: 'offset',
                      options: {
                        offset: [0, -8],
                      },
                    },
                  ],
                  sx: () => ({
                    '& .MuiTooltip-tooltip': {
                      padding: 0,
                    },
                  }),
                },
              }}
            >
              <Box className="flex items-center gap-x-1">
                Stop Limit
                <Box className="flex h-4 w-4 items-center justify-center">
                  <IconChevronOutline />
                </Box>
              </Box>
            </Tooltip>
          }
          value={TabList['Stop']}
          sx={(t) => {
            return {
              ...tabHover(t),
            };
          }}
        />
      </Tabs>
      {curTabIndex === TabList.Limit ? <Limit /> : null}
      {curTabIndex === TabList.Market ? (
        <>
          <Limit />
          <MarketToolbar />
        </>
      ) : null}
    </Box>
  );
}
