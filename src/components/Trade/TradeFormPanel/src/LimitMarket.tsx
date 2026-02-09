// import { useState } from 'react';
import { useCallback, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Checkbox, FormGroup, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Tooltip from '@mui/material/Tooltip';

import { SYMBOL_COINS, getMarginBySize, getSizeByMargin } from '@/common/trade';
import { TpSlTriggerGainMenus, TpSlTriggerMenus, timeInForceMenus } from '@/common/trade';
import LeverageSlider from '@/components/LeverageSlider';
import TooltipSelect from '@/components/Tooltip/TooltipSelect';
import OrderConfirmDialog from '@/components/Trade/TradeFormPanel/src/OrderConfirmDialog';
import TradeInput from '@/components/Trade/TradeInput';
import WalletButton from '@/components/WalletButton';
import { useToast } from '@/hooks/useToast';
import { useTradeOrder } from '@/stores/useTradeOrder';
import type { OpenOrderProps, TimeInForceType, TpslTriggerType } from '@/types/common';
import { Decimal } from '@/utils/number';

type LimitMarketProps = {} & OpenOrderProps;

type FormValues = {
  price: string; // 买入价格
  size: string; // 买入数量
  tpTriggerPrice: string; // 止盈触发价格
  slTriggerPrice: string; // 止损触发价格
};

const slotProps = {
  popper: {
    modifiers: [
      {
        name: 'offset',
        options: {
          offset: [0, -12],
        },
      },
    ],
  },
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
  quantityDecimals,
  amountDecimals,
  priceDecimals,
  accountAvbAmount,
  marginAmount,
  quantity,
  lever,
  orderLiqPrice,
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
    trigger,
    setValue,

    clearErrors,
    // reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      size: size,
      price: price,
      tpTriggerPrice: tpTriggerPrice,
      slTriggerPrice: slTriggerPrice,
    },
  });

  const { openToast } = useToast();

  const { orderNoConfirmed } = useTradeOrder();

  const [gainType, setGainType] = useState(1);

  const [tpGain, setTpGain] = useState('');
  const [slGain, setSlGain] = useState('');

  const [avbSlider, setAvbSlider] = useState(0);

  const [openOrderConfirmDialog, setOpenOrderConfirmDialog] = useState(false);

  // 止盈止损触发必须有价格和数量
  const tpSlInputTooltip = useMemo(() => {
    const priceText = 'Must specify order size and entry price.';
    const sizeText = 'Must specify order size.';
    if (gainType === 1) {
      if (!price) return priceText;
      if (!size) return sizeText;
    } else {
      if (!price) return priceText;
    }

    return '';
  }, [size, price, gainType]);

  const tpSlInputDisabled = useMemo(() => {
    if (gainType === 1) {
      return !size || !price;
    } else {
      return !price;
    }
  }, [size, price, gainType]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsTPSLChecked(event.target.checked);
  };

  const sizeDecimals = useMemo(() => {
    return sizeType === SYMBOL_COINS.coin1 ? quantityDecimals : amountDecimals;
  }, [sizeType, quantityDecimals, amountDecimals]);

  const gainInputDecimals = useMemo(() => {
    return gainType === 1 ? amountDecimals : 2;
  }, [gainType, amountDecimals]);

  // Slider可用资产比例的保证金 计算size
  const handleAvbSliderCalcSize = useCallback(
    (v: number) => {
      if (!accountAvbAmount || Decimal(accountAvbAmount).lte(0)) return;
      if (!price || Decimal(price).lte(0)) return;
      const marginAmount = Decimal.mul(accountAvbAmount, v).div(100).toFixed();
      if (sizeType === SYMBOL_COINS.coin1) {
        const qry = getSizeByMargin({
          marginAmount,
          price,
          lever,
          sizeType,
          quantityDecimals,
          amountDecimals,
        });
        setValue('size', qry);
        setSize?.(qry);
      } else {
        const amt = getSizeByMargin({
          marginAmount,
          price,
          lever,
          sizeType,
          quantityDecimals,
          amountDecimals,
        });
        setValue('size', amt);
        setSize?.(amt);
      }
    },
    [accountAvbAmount, quantityDecimals, price, sizeType, setValue, setSize, lever, amountDecimals],
  );

  // 输入size计算 保证金可用资产 slider 比例
  const inputSizeCalcAvbSlider = useCallback(
    (v: string) => {
      const avbAmt = accountAvbAmount ?? '0';
      const marginAmt = getMarginBySize({
        price,
        size: v,

        lever,
        sizeType,
        amountDecimal: amountDecimals,
      });

      if (!marginAmt) return setAvbSlider(0);

      if (Decimal(marginAmt).gte(avbAmt)) return setAvbSlider(1);

      const sliderVal = Decimal.div(marginAmt, avbAmt).toNumber();
      setAvbSlider(sliderVal);
    },
    [price, sizeType, accountAvbAmount, lever, amountDecimals],
  );

  // 输入价格计算保证金可用资产 slider 比例
  const inputPriceCalcAvbSlider = useCallback(
    (v: string) => {
      if (!v || Decimal(v).lte(0)) return;
      if (!size || Decimal(size).lte(0)) return;
      const avbAmt = accountAvbAmount ?? '0';
      const marginAmt = getMarginBySize({
        price,
        size: v,

        lever,
        sizeType,
        amountDecimal: amountDecimals,
      });

      const sliderVal = Decimal.div(marginAmt, avbAmt).toNumber();
      setAvbSlider(sliderVal);
    },
    [accountAvbAmount, amountDecimals, lever, price, size, sizeType],
  );

  // 切换sizeType类型 size 进行换算
  const handleSizeChange = useCallback(
    (sizeType: string) => {
      if (!price || Decimal(price).lte(0) || !size || Decimal(size).lte(0)) {
        setValue('size', '');
        setSize?.('');
      } else {
        if (sizeType === SYMBOL_COINS.coin1) {
          const qty = new Decimal(Decimal.div(size, price).toFixed(quantityDecimals)).valueOf();
          setValue('size', qty);
          setSize?.(qty);
        } else {
          const amt = new Decimal(Decimal.mul(size, price).toFixed(amountDecimals)).valueOf();
          setValue('size', amt);
          setSize?.(amt);
        }
      }
    },
    [price, size, amountDecimals, quantityDecimals, setSize, setValue],
  );

  // 验证价格
  const validatePrice = useCallback((v: string) => {
    if (!v) return 'Price is required.';
    return true;
  }, []);

  // 验证size
  const validateSize = useCallback((v: string) => {
    if (!v) return 'Size is required.';
    return true;
  }, []);

  // 验证 止盈价格
  const validateTpTriggerPrice = useCallback(() => {
    // if (v) {
    //   if (Decimal(v).lte(price)) return 'Trigger price must be greater than 0.';
    // }
    return true;
  }, []);

  // 验证 止损价格
  const validateStTriggerPrice = useCallback(() => {
    return true;
  }, []);

  const [btnLoading, setBtnLoading] = useState({
    long: false,
    short: false,
  });

  const [side, setSide] = useState<'long' | 'short'>('long');
  /**
   * Submit open order
   */
  const submitOpenOrder = useCallback(
    async ({ side, isOrderConfirm }: { side: 'long' | 'short'; isOrderConfirm?: boolean }) => {
      if (!(await trigger('price', { shouldFocus: true }))) return;
      if (!(await trigger('size', { shouldFocus: true }))) return;

      setSide(side);

      // 是否需要确认订单窗口
      if (!orderNoConfirmed && !isOrderConfirm) {
        setOpenOrderConfirmDialog(true);
        return;
      }
      setBtnLoading((prev) => {
        return {
          ...prev,
          [side]: true,
        };
      });
      try {
        await handelOpenOrder({ isLong: true });
      } catch (error) {
        const err = error as ServerError;
        const msg = err?.message || err.msg;
        openToast(msg, 'error');
      } finally {
        setBtnLoading((prev) => {
          return {
            ...prev,
            [side]: false,
          };
        });
      }
    },
    [handelOpenOrder, trigger, orderNoConfirmed, openToast],
  );
  return (
    <>
      <Box component={FormControl} className="flex flex-col">
        <Box className="flex flex-col gap-y-4 py-4">
          <Box className="flex flex-col gap-y-2">
            {type === 'limit' && (
              <Box className="flex flex-col gap-y-1">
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
                      numberOpts={{
                        decimals: priceDecimals,
                      }}
                      onFocus={() => {
                        clearErrors();
                      }}
                      onChange={(v) => {
                        field.onChange(v);
                        setPrice?.(v);
                        inputPriceCalcAvbSlider(v);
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
                    <Typography
                      color="error"
                      className="text-[12px] font-normal"
                      variant="subtitle2"
                    >
                      {errors.price?.message}
                    </Typography>
                  </Box>
                )}
              </Box>
            )}

            <Box className="flex flex-col gap-y-1">
              <Controller
                name="size"
                control={control}
                rules={{
                  validate: validateSize,
                }}
                render={({ field }) => (
                  <TradeInput
                    label="Size"
                    value={field.value}
                    numberOpts={{
                      decimals: sizeDecimals,
                    }}
                    onFocus={() => {
                      clearErrors();
                    }}
                    onChange={(v) => {
                      field.onChange(v);
                      setSize?.(v);
                      inputSizeCalcAvbSlider(v);
                    }}
                    selectProps={{
                      value: sizeType,
                      menus: symbolCoins,
                      onChange: (v) => {
                        setSizeType?.(v as string);
                        handleSizeChange(v as string);
                      },
                    }}
                  />
                )}
              />
              {errors.size?.message && (
                <Box>
                  <Typography color="error" className="text-[12px] font-normal" variant="subtitle2">
                    {errors.size?.message}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>
          <Box className="flex flex-col">
            <LeverageSlider
              min={0}
              value={avbSlider}
              onChange={(_, v) => {
                setAvbSlider(Number(v));
                handleAvbSliderCalcSize(Number(v));
              }}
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
                <Box className="flex flex-col gap-y-1">
                  <Box className="flex gap-x-4">
                    <Tooltip
                      title={tpSlInputTooltip}
                      placement="top"
                      arrow={false}
                      slotProps={slotProps}
                      disableHoverListener={!tpSlInputDisabled}
                      disableFocusListener={!tpSlInputDisabled}
                      disableTouchListener={!tpSlInputDisabled}
                    >
                      <Box className={`flex-1 ${tpSlInputDisabled ? 'cursor-no-drop' : ''}`}>
                        <Controller
                          name="tpTriggerPrice"
                          control={control}
                          rules={{
                            validate: validateTpTriggerPrice,
                          }}
                          render={({ field }) => (
                            <TradeInput
                              value={field.value}
                              onChange={(v) => {
                                field.onChange(v);
                                setTpTriggerPrice?.(v);
                              }}
                              disabled={tpSlInputDisabled}
                              label="TP Trigger Price"
                              numberOpts={{
                                decimals: priceDecimals,
                              }}
                              selectProps={{
                                value: tpslTriggerType,
                                menus: TpSlTriggerMenus,
                                onChange: (v) => {
                                  setTpslTriggerType?.(v as TpslTriggerType);
                                },
                              }}
                            />
                          )}
                        />
                      </Box>
                    </Tooltip>

                    <Box
                      className={`w-[36%] flex-none ${tpSlInputDisabled ? 'cursor-no-drop' : ''}`}
                    >
                      <Tooltip
                        title={tpSlInputTooltip}
                        placement="top"
                        arrow={false}
                        slotProps={slotProps}
                        disableHoverListener={!tpSlInputDisabled}
                        disableFocusListener={!tpSlInputDisabled}
                        disableTouchListener={!tpSlInputDisabled}
                      >
                        <TradeInput
                          value={tpGain}
                          disabled={tpSlInputDisabled}
                          onChange={(v) => {
                            setTpGain(v);
                          }}
                          numberOpts={{
                            decimals: gainInputDecimals,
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
                      </Tooltip>
                    </Box>
                  </Box>
                  {errors.tpTriggerPrice?.message && (
                    <Box>
                      <Typography
                        color="error"
                        className="text-[12px] font-normal"
                        variant="subtitle2"
                      >
                        {errors.tpTriggerPrice?.message}
                      </Typography>
                    </Box>
                  )}
                </Box>

                <Box className="flex flex-col gap-y-1">
                  <Box className="flex gap-x-4">
                    <Tooltip
                      title={tpSlInputTooltip}
                      placement="top"
                      arrow={false}
                      slotProps={slotProps}
                      disableHoverListener={!tpSlInputDisabled}
                      disableFocusListener={!tpSlInputDisabled}
                      disableTouchListener={!tpSlInputDisabled}
                    >
                      <Box className={`flex-1 ${tpSlInputDisabled ? 'cursor-no-drop' : ''}`}>
                        <Controller
                          name="slTriggerPrice"
                          control={control}
                          rules={{
                            validate: validateStTriggerPrice,
                          }}
                          render={({ field }) => (
                            <TradeInput
                              value={field.value}
                              onChange={(v) => {
                                field.onChange(v);
                                setSlTriggerPrice?.(v);
                              }}
                              disabled={tpSlInputDisabled}
                              label="ST Trigger Price"
                              numberOpts={{
                                decimals: priceDecimals,
                              }}
                              selectProps={{
                                value: tpslTriggerType,
                                menus: TpSlTriggerMenus,
                                onChange: (v) => {
                                  setTpslTriggerType?.(v as TpslTriggerType);
                                },
                              }}
                            />
                          )}
                        />
                      </Box>
                    </Tooltip>

                    <Box
                      className={`w-[36%] flex-none ${tpSlInputDisabled ? 'cursor-no-drop' : ''}`}
                    >
                      <Tooltip
                        title={tpSlInputTooltip}
                        placement="top"
                        arrow={false}
                        slotProps={slotProps}
                        disableHoverListener={!tpSlInputDisabled}
                        disableFocusListener={!tpSlInputDisabled}
                        disableTouchListener={!tpSlInputDisabled}
                      >
                        <TradeInput
                          value={slGain}
                          disabled={tpSlInputDisabled}
                          onChange={(v) => {
                            setSlGain(v);
                          }}
                          numberOpts={{
                            decimals: gainInputDecimals,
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
                      </Tooltip>
                    </Box>
                  </Box>
                  {errors.slTriggerPrice?.message && (
                    <Box>
                      <Typography
                        color="error"
                        className="text-[12px] font-normal"
                        variant="subtitle2"
                      >
                        {errors.slTriggerPrice?.message}
                      </Typography>
                    </Box>
                  )}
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
                    onClick={() => submitOpenOrder({ side: 'long' })}
                    loading={btnLoading.long}
                  >
                    Buy/Long
                  </Button>
                  <Button
                    color="short"
                    size="large"
                    onClick={() => submitOpenOrder({ side: 'short' })}
                    loading={btnLoading.short}
                  >
                    Sell/Short
                  </Button>
                </>
              )}
            </Box>
          </Box>
        </Box>
      </Box>

      <OrderConfirmDialog
        open={openOrderConfirmDialog}
        side={side}
        size={quantity}
        price={price}
        lever={lever}
        isTpSp={isTPSLChecked}
        stopPrice={'2323'}
        liqPrice={side === 'long' ? orderLiqPrice.longLiqPrice : orderLiqPrice.shortLiqPrice}
        takeProfit={'222'}
        stopLoss={'333'}
        marginAmt={marginAmount}
        handelOpenOrder={() => submitOpenOrder({ side, isOrderConfirm: true })}
        onClose={() => setOpenOrderConfirmDialog(false)}
        onFinish={() => setOpenOrderConfirmDialog(false)}
      />
    </>
  );
}
