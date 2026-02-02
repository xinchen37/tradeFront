// import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import LeverageSlider from '@/components/LeverageSlider';
import TradeInput from '@/components/Trade/TradeInput';
import WalletButton from '@/components/WalletButton';

export default function Limit() {
  const isConnected = true;

  return (
    <>
      <Box component={FormControl} className="flex flex-col">
        <Box className="flex flex-col gap-y-4 py-4">
          {/* <Box className="flex justify-stretch gap-x-2">
            <Button color="tertiary" size="small" className="flex-1">
              Cross
            </Button>
            <Button color="tertiary" size="small" className="flex-1">
              10x
            </Button>
            <Button color="tertiary" size="small" className="flex-1">
              One-way
            </Button>
          </Box> */}
          <Box className="flex flex-col gap-y-2">
            {/* <Box className="flex gap-x-1">
              <Typography variant="body3" className="text-text-secondary font-medium">
                Available:
              </Typography>
              <Typography variant="body3" className="font-medium">
                100 USD1
              </Typography>
              <IconClearTextField className="rotate-45 cursor-pointer" />
            </Box> */}
            <TradeInput label="Price" />
            <TradeInput label="Qty" />
          </Box>
          <Box className="flex flex-col">
            <LeverageSlider
              min={0}
              max={1}
              step={0.01}
              marks={[
                { label: '', value: 0 },
                { label: '', value: 0.2 },
                { label: '', value: 0.4 },
                { label: '', value: 0.6 },
                { label: '', value: 0.8 },
                { label: '', value: 1 },
              ]}
            />

            <Box className="relative">
              <RadioGroup defaultValue={1}>
                <FormControlLabel value={1} control={<Radio />} label="Reduce-Only" />
                <FormControlLabel value={0} control={<Radio />} label="TP/SL" />
              </RadioGroup>
              <Box className="absolute top-2 right-2 flex cursor-pointer items-center gap-x-1">
                GTC
                <IconChevronOutline />
              </Box>
            </Box>
            {/**  TP/SL  */}
            <Box className="mt-2 flex flex-col gap-y-4">
              <Box className="flex gap-x-4">
                <Box className="flex-1">
                  <TradeInput label="TP Trigger Price" />
                </Box>
                <Box className="w-[36%] flex-none">
                  <TradeInput label="Gain" />
                </Box>
              </Box>
              <Box className="flex gap-x-4">
                <Box className="flex-1">
                  <TradeInput label="SL Trigger Price" />
                </Box>
                <Box className="w-[36%] flex-none">
                  <TradeInput label="Gain" />
                </Box>
              </Box>
            </Box>
            <Box className="mt-4 flex justify-between gap-x-4">
              {!isConnected ? (
                <WalletButton size="large" fullWidth />
              ) : (
                <>
                  <Button color="long" size="large">
                    Buy/Long
                  </Button>
                  <Button color="short" size="large">
                    Sell/Short
                  </Button>
                </>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
