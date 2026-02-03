// import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';

import LeverageSlider from '@/components/LeverageSlider';
import TradeInput from '@/components/Trade/TradeInput';
import WalletButton from '@/components/WalletButton';

type LimitMarketProps = {
  type?: 'limit' | 'market';
};

export default function LimitMarket({ type = 'limit' }: LimitMarketProps) {
  const isConnected = true;
  return (
    <>
      <Box component={FormControl} className="flex flex-col">
        <Box className="flex flex-col gap-y-4 py-4">
          <Box className="flex flex-col gap-y-2">
            <TradeInput label="Trigger Price" />

            {type === 'limit' && <TradeInput label="Price" />}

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
              <FormGroup>
                <FormControlLabel
                  sx={(t) => {
                    return {
                      color: t.palette.text.secondary,
                      '& .MuiCheckbox-root': {
                        borderRadius: '50%',
                      },
                      '& .MuiCheckbox-root.Mui-checked + .MuiFormControlLabel-label': {
                        color: '#fff',
                      },
                    };
                  }}
                  control={
                    <Checkbox
                      icon={
                        <Box
                          sx={(t) => {
                            return {
                              borderColor: t.palette.layer.light,
                            };
                          }}
                          className="h-5 w-5 rounded-full border-2"
                        />
                      }
                      checkedIcon={
                        <Box
                          className="flex h-5 w-5 items-center justify-center rounded-full border-2"
                          sx={(t) => {
                            return {
                              borderColor: t.palette.primary.main,
                            };
                          }}
                        >
                          <Box
                            className="h-2.5 w-2.5 rounded-full"
                            sx={(t) => {
                              return {
                                backgroundColor: t.palette.primary.main,
                              };
                            }}
                          />
                        </Box>
                      }
                    />
                  }
                  label="Reduce-Only"
                />
              </FormGroup>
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
