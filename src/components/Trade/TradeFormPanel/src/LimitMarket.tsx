// import { useState } from 'react';
import { useCallback, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Checkbox, FormGroup, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';

// import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import { TpSlTriggerGainMenus, TpSlTriggerMenus, timeInForceMenus } from '@/common/trade';
import LeverageSlider from '@/components/LeverageSlider';
import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import TradeInput from '@/components/Trade/TradeInput';
import WalletButton from '@/components/WalletButton';
import type { OpenOrderProps, TimeInForceType, TpslTriggerType } from '@/types/common';

type LimitMarketProps = {} & OpenOrderProps;

type FormValues = {
  price: string; // 买入价格
  size: string; // 买入数量
  tpTriggerPrice: string; // 止盈触发价格
  slTriggerPrice: string; // 止损触发价格
};

export default function LimitMarket({
  type = 'limit',
  isLogin,
  price,
  size,
  tpTriggerPrice,
  slTriggerPrice,
  symbolCoins,
  timeInForce,
  tpslTriggerType,
  isTPSLChecked,
  sizeType,
  setSizeType,
  setTimeInForce,
  setSlTriggerPrice,
  setTpTriggerPrice,
  setIsTPSLChecked,
  setTpslTriggerType,
  setSize,
  setPrice,
  handelOpenOrder,
}: LimitMarketProps) {
  const {
    control,
    handleSubmit,
    setValue,
    // clearErrors,
    // reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      size: size,
      price: price,
      // tpTriggerPrice: tpTriggerPrice,
      // slTriggerPrice: slTriggerPrice,
    },
  });

  const [gainType, setGainType] = useState(1);

  const [tpGain, setTpGain] = useState('');
  const [slGain, setSlGain] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsTPSLChecked(event.target.checked);
  };

  const validatePrice = useCallback((v: string) => {
    if (!v) return 'Price is required.';
    return true;
  }, []);

  const validateSize = useCallback((v: string) => {
    if (!v) return 'Size is required.';
    return true;
  }, []);

  const [btnLoading, setBtnLoading] = useState({
    buy: false,
    sell: false,
  });
  const submitOpenOrder = useCallback(
    ({ direction }: { direction: 'buy' | 'sell' }) => {
      handleSubmit(async () => {
        setBtnLoading((prev) => {
          return {
            ...prev,
            [direction]: true,
          };
        });
        try {
          await handelOpenOrder({ isLong: true });
        } catch (error) {
          console.log(error);
        } finally {
          setBtnLoading((prev) => {
            return {
              ...prev,
              [direction]: false,
            };
          });
        }
      });
    },
    [handleSubmit, handelOpenOrder],
  );
  return (
    <>
      <Box component={FormControl} className="flex flex-col">
        <Box className="flex flex-col gap-y-4 py-4">
          <Box className="flex flex-col gap-y-2">
            {type === 'limit' && (
              <Box>
                <Controller
                  name="price"
                  control={control}
                  rules={{
                    validate: validatePrice,
                  }}
                  render={({ field }) => (
                    <TradeInput
                      label="Price"
                      value={field.value}
                      onChange={(v) => {
                        setValue('price', v);
                        setPrice?.(v);
                      }}
                      priceMenu={{
                        midText: 'Mid',
                        onMid: () => {},
                        symbol: symbolCoins[1]?.name,
                      }}
                    />
                  )}
                />

                {errors.price?.message && (
                  <Box>
                    <Typography color="error" variant="subtitle2">
                      {errors.price?.message}
                    </Typography>
                  </Box>
                )}
              </Box>
            )}

            <Box>
              <Controller
                name="size"
                control={control}
                rules={{
                  validate: validateSize,
                }}
                render={({ field }) => (
                  <TradeInput
                    label="Qty"
                    value={field.value}
                    onChange={(v) => {
                      setValue('size', v);
                      setSize?.(v);
                    }}
                    selectProps={{
                      value: sizeType,
                      menus: symbolCoins,
                      onChange: (v) => {
                        setSizeType?.(v as string);
                      },
                    }}
                  />
                )}
              />
              {errors.size?.message && (
                <Box>
                  <Typography color="error" variant="subtitle2">
                    {errors.size?.message}
                  </Typography>
                </Box>
              )}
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
                      checked={isTPSLChecked}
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
            {isTPSLChecked && (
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
                  <Button
                    color="long"
                    size="large"
                    onClick={() => submitOpenOrder({ direction: 'buy' })}
                    loading={btnLoading.buy}
                  >
                    Buy/Long
                  </Button>
                  <Button
                    color="short"
                    size="large"
                    onClick={() => submitOpenOrder({ direction: 'sell' })}
                    loading={btnLoading.sell}
                  >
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
