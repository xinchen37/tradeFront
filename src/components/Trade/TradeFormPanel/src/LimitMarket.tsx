// import { useState } from 'react';
import { useState } from 'react';

import { Checkbox, FormGroup } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';

// import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import { TpSlTriggerGainMenus, TpSlTriggerMenus, timeInForceMenus } from '@/common/trade';
import { SYMBOL_COINS } from '@/common/trade';
import LeverageSlider from '@/components/LeverageSlider';
import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import TradeInput from '@/components/Trade/TradeInput';
import WalletButton from '@/components/WalletButton';
import type { OpenOrderProps, TimeInForceType, TpslTriggerType } from '@/types/common';

type LimitMarketProps = {} & OpenOrderProps;

export default function LimitMarket({
  type = 'limit',
  isLogin,
  price,
  size,
  tpTriggerPrice,
  slTriggerPrice,
  symbolCoins,
  timeInForce,
  setTimeInForce,
  setSlTriggerPrice,
  setTpTriggerPrice,
  tpslTriggerType,
  setTpslTriggerType,
  setSize,
  setPrice,
}: LimitMarketProps) {
  const [checked, setChecked] = useState(false);

  const [gainType, setGainType] = useState(1);

  const [tpGain, setTpGain] = useState('');
  const [slGain, setSlGain] = useState('');

  const [coin, setCoin] = useState<string>(SYMBOL_COINS.coin1);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };
  return (
    <>
      <Box component={FormControl} className="flex flex-col">
        <Box className="flex flex-col gap-y-4 py-4">
          <Box className="flex flex-col gap-y-2">
            {type === 'limit' && (
              <Box>
                <TradeInput
                  label="Price"
                  value={price}
                  onChange={setPrice}
                  priceMenu={{
                    midText: 'Mid',
                    onMid: () => {},
                    symbol: symbolCoins[1]?.name,
                  }}
                />
              </Box>
            )}

            <Box>
              <TradeInput
                label="Qty"
                value={size}
                onChange={setSize}
                selectProps={{
                  value: coin,
                  menus: symbolCoins,
                  onChange: (v) => {
                    setCoin(v as string);
                  },
                }}
              />
            </Box>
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

            <Box className="flex justify-between">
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
                      checked={checked}
                      onChange={handleChange}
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
                  label="TP/SL"
                />
              </FormGroup>

              {type === 'limit' && (
                <TooltipSelect
                  trigger="click"
                  value={timeInForce}
                  menus={timeInForceMenus}
                  onChange={(v) => {
                    setTimeInForce?.(v as TimeInForceType);
                  }}
                />
              )}
            </Box>
            {/**  TP/SL  */}
            {checked && (
              <Box className="mt-2 flex flex-col gap-y-4">
                <Box>
                  <Box className="flex gap-x-4">
                    <Box className="flex-1">
                      <TradeInput
                        value={tpTriggerPrice}
                        onChange={setTpTriggerPrice}
                        label="TP Trigger Price"
                        selectProps={{
                          value: tpslTriggerType,
                          menus: TpSlTriggerMenus,
                          onChange: (v) => {
                            setTpslTriggerType?.(v as TpslTriggerType);
                          },
                        }}
                      />
                    </Box>
                    <Box className="w-[36%] flex-none">
                      <TradeInput
                        value={tpGain}
                        onChange={(v) => {
                          setTpGain(v);
                        }}
                        selectProps={{
                          value: gainType,
                          menus: TpSlTriggerGainMenus,
                          onChange: (v) => {
                            setGainType?.(v as number);
                          },
                        }}
                        label="Gain"
                      />
                    </Box>
                  </Box>
                </Box>

                <Box>
                  <Box className="flex gap-x-4">
                    <Box className="flex-1">
                      <TradeInput
                        value={slTriggerPrice}
                        onChange={setSlTriggerPrice}
                        selectProps={{
                          value: tpslTriggerType,
                          menus: TpSlTriggerMenus,
                          onChange: (v) => {
                            setTpslTriggerType?.(v as TpslTriggerType);
                          },
                        }}
                        label="SL Trigger Price"
                      />
                    </Box>
                    <Box className="w-[36%] flex-none">
                      <TradeInput
                        value={slGain}
                        onChange={(v) => {
                          setSlGain(v);
                        }}
                        selectProps={{
                          value: gainType,
                          menus: TpSlTriggerGainMenus,
                          onChange: (v) => {
                            setGainType?.(v as TpslTriggerType);
                          },
                        }}
                        label="Gain"
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            )}

            <Box className="mt-4 flex justify-between gap-x-4">
              {!isLogin ? (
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
