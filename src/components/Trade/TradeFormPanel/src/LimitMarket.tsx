// import { useState } from 'react';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useParams } from 'react-router';

import { Checkbox, FormGroup, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Tooltip from '@mui/material/Tooltip';

import { filter, take } from 'rxjs';

import { COIN } from '@/common/config';
import { SIDE_TYPE, SYMBOL_COINS, getMarginBySize, getSizeByMargin } from '@/common/trade';
import { TpSlTriggerMenus, timeInForceMenus } from '@/common/trade';
import { calcPnlFromPrice } from '@/common/trade';
import LeverageSlider from '@/components/LeverageSlider';
import MenuSelect from '@/components/Menu/MenuSelect';
import OrderConfirmDialog from '@/components/Trade/TradeFormPanel/src/OrderConfirmDialog';
import TradeInput from '@/components/Trade/TradeInput';
import WalletButton from '@/components/WalletButton';
import { useTradePrice } from '@/hooks/market/useTradePrice';
import { useToast } from '@/hooks/ui/useToast';
import { marketDataService } from '@/lib/ws/market-data';
import { useTradeOrder } from '@/stores/useTradeOrder';
import type { OpenOrderProps, TimeInForceType, TpslTriggerType } from '@/types/common';
import { Decimal, formatNumber } from '@/utils/number';

// import { useMarketPubData } from '@/stores/useMarketPubData'

type LimitMarketProps = {} & OpenOrderProps;

type FormValues = {
  price: string; // Entry Price
  size: string; // Order Size
  tpTriggerPrice: string; // Take Profit Trigger Price
  slTriggerPrice: string; // Stop Loss Trigger Price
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

function LimitMarket({
  type = 'limit',
  isLogin,
  price: propsPrice,
  size: propsSize,
  tpTriggerPrice,
  slTriggerPrice,
  symbolCoins,
  timeInForce,
  tpslTriggerType,
  isTPSLChecked,
  sizeType,
  accountAvbAmount,
  marginAmount,
  quantity,
  lever,
  orderLiqPrice,
  perpSymbolInfo,
  markPrice,
  setSizeType,
  setTimeInForce,
  setSlTriggerPrice,
  setTpTriggerPrice,
  setIsTPSLChecked,
  setTpslTriggerType,
  setSize,
  setPrice,
  handleOpenOrder,
}: LimitMarketProps) {
  const { midPrice } = useTradePrice();
  const { symbol } = useParams<{ symbol: string | undefined }>();
  const {
    control,
    trigger,
    setValue,
    getValues,
    clearErrors,
    // reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      size: propsSize,
      price: propsPrice,
      tpTriggerPrice: tpTriggerPrice,
      slTriggerPrice: slTriggerPrice,
    },
  });

  const { openToast } = useToast();

  const { orderNoConfirmed } = useTradeOrder();

  const [avbSlider, setAvbSlider] = useState(0);

  const [openOrderConfirmDialog, setOpenOrderConfirmDialog] = useState(false);

  const [stopPrice, lossPrice, price, size] = useWatch({
    control,
    name: ['tpTriggerPrice', 'slTriggerPrice', 'price', 'size'],
  });

  const quantityDecimals = useMemo(() => {
    return perpSymbolInfo?.quantityDecimal || 2;
  }, [perpSymbolInfo]);

  const amountDecimals = useMemo(() => {
    return perpSymbolInfo?.amountDecimal || 2;
  }, [perpSymbolInfo]);

  const priceDecimals = useMemo(() => {
    return perpSymbolInfo?.priceDecimal || 4;
  }, [perpSymbolInfo]);

  // TP/SL 触发价格和size
  const tpSlInputTooltip = useMemo(() => {
    const priceText = 'Must specify order size and entry price.';
    const sizeText = 'Must specify order size.';

    if (!price) return priceText;

    if (!size) return sizeText;

    return undefined;
  }, [price, size]);

  const tpSlInputDisabled = useMemo(() => {
    return !price || !size;
  }, [price, size]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsTPSLChecked(event.target.checked);
  };

  const sizeDecimals = useMemo(() => {
    return sizeType === SYMBOL_COINS.coin1 ? quantityDecimals : amountDecimals;
  }, [sizeType, quantityDecimals, amountDecimals]);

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

  // 根据保证金金额计算可用资产站比
  const calculateSliderValue = useCallback(
    (marginAmt: string) => {
      const avbAmt = accountAvbAmount ?? '0';
      if (!marginAmt) return 0;
      if (Decimal(marginAmt).gte(avbAmt)) return 1;
      return Decimal.div(marginAmt, avbAmt).toNumber();
    },
    [accountAvbAmount],
  );

  // 当size改变时计算可用资产站比
  const inputSizeCalcAvbSlider = useCallback(
    (v: string) => {
      const marginAmt = getMarginBySize({
        price,
        size: v,
        lever,
        sizeType,
        amountDecimal: amountDecimals,
      });
      setAvbSlider(calculateSliderValue(marginAmt));
    },
    [price, sizeType, lever, amountDecimals, calculateSliderValue],
  );

  // 价格变化计算可用资产站比
  const inputPriceCalcAvbSlider = useCallback(
    (v: string) => {
      if (!v || Decimal(v).lte(0)) return;
      if (!size || Decimal(size).lte(0)) return;
      const marginAmt = getMarginBySize({
        price: v,
        size,
        lever,
        sizeType,
        amountDecimal: amountDecimals,
      });
      setAvbSlider(calculateSliderValue(marginAmt));
    },
    [amountDecimals, lever, size, sizeType, calculateSliderValue],
  );

  // size 类型变化 size 更新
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

  // 止盈价格 展示盈亏
  const [stopPnl, setStopPnl] = useState('');
  const StopSidePnlElem = useMemo(() => {
    const side = Decimal(stopPrice || '0').gt(price || '0') ? SIDE_TYPE.long : SIDE_TYPE.short;
    return (
      stopPnl &&
      Number(stopPnl) !== 0 && (
        <Box className="flex justify-end gap-x-1">
          <Typography variant="body3" component={'span'} color="textSecondary">
            {side === SIDE_TYPE.long ? 'Long' : 'Short'} Expected Profit:
          </Typography>{' '}
          <Typography
            variant="body3"
            component={'span'}
            color={side === SIDE_TYPE.long ? 'long' : 'short'}
          >
            {stopPnl}
          </Typography>
          <Typography variant="body3" component={'span'} color="textSecondary">
            {COIN}
          </Typography>
        </Box>
      )
    );
  }, [stopPrice, price, stopPnl]);

  const handleStopPriceChange = useCallback(
    (v: string) => {
      if (!size || Decimal(size).lte(0)) return setStopPnl('');
      if (!price || Decimal(price).lte(0)) return setStopPnl('');
      if (!v || Decimal(v).lte(0)) {
        setStopPnl('');
        return;
      }
      const side = Decimal(v).gt(price) ? SIDE_TYPE.long : SIDE_TYPE.short;
      const pnl = calcPnlFromPrice({ entryPrice: price, exitPrice: v, quantity, side });
      setStopPnl(pnl);
    },
    [price, quantity, size],
  );

  // 止损价格 展示盈亏
  const [lossPnl, setLossPnl] = useState('');
  const LossSidePnlElem = useMemo(() => {
    const side = Decimal(lossPrice || '0').gt(price || '0') ? SIDE_TYPE.long : SIDE_TYPE.short;
    return (
      lossPnl &&
      Number(lossPnl) !== 0 && (
        <Box className="flex justify-end gap-x-1">
          <Typography variant="body3" component={'span'} color="textSecondary">
            {side === SIDE_TYPE.short ? 'Long' : 'Short'} Expected Profit:
          </Typography>{' '}
          <Typography
            variant="body3"
            component={'span'}
            color={side === SIDE_TYPE.short ? 'long' : 'short'}
          >
            {Decimal(lossPnl).abs().toFixed()}
          </Typography>
          <Typography variant="body3" component={'span'} color="textSecondary">
            {COIN}
          </Typography>
        </Box>
      )
    );
  }, [lossPrice, price, lossPnl]);
  const handleLossPriceChange = useCallback(
    (v: string) => {
      if (!size || Decimal(size).lte(0)) return setStopPnl('');
      if (!price || Decimal(price).lte(0)) return setStopPnl('');
      if (!v || Decimal(v).lte(0)) {
        setStopPnl('');
        return;
      }
      const side = Decimal(v).gt(price) ? SIDE_TYPE.short : SIDE_TYPE.long;
      const pnl = calcPnlFromPrice({ entryPrice: price, exitPrice: v, quantity, side });
      setLossPnl(pnl);
    },
    [price, quantity, size],
  );

  // Validate Price
  const validatePrice = useCallback(
    (v: string) => {
      if (type === 'market') return true;

      if (!v) return 'Price is required.';

      if (!perpSymbolInfo) return true;

      const { maxPrice, minPrice, priceLimitRate } = perpSymbolInfo;

      if (Decimal(v).gt(maxPrice)) return `The maximum order price is ${formatNumber(maxPrice)}`;

      if (Decimal(v).lt(minPrice)) return `The minimum order price is ${formatNumber(minPrice)}`;

      // priceLimitRate 下单价格限制率(高于或低于这个rate就不能下单)
      const priceLimit = Decimal(markPrice).mul(priceLimitRate);
      const highPrice = Decimal(markPrice).add(priceLimit).toFixed();
      const lowPrice = Decimal(markPrice).sub(priceLimit).toFixed();
      if (Decimal(v).gt(highPrice) || Decimal(v).lt(lowPrice))
        return `The order price fluctuation cannot exceed ${Number(priceLimitRate) * 100}% of the current mark price.`;

      return true;
    },
    [type, perpSymbolInfo, markPrice],
  );

  // Validate Size
  const validateSize = useCallback(
    (v: string) => {
      if (!v) return 'Size is required.';
      if (!perpSymbolInfo) return true;

      const { quantityMin, quantityMax, amountMax, amountMin } = perpSymbolInfo;

      if (sizeType === SYMBOL_COINS.coin1) {
        if (Decimal(v).lt(quantityMin))
          return `The minimum order quantity is ${formatNumber(quantityMin)}`;
        if (Decimal(v).gt(quantityMax))
          return `The maximum order quantity is ${formatNumber(quantityMax)}`;
      } else {
        if (Decimal(v).lt(amountMin))
          return `The minimum order amount is ${formatNumber(amountMin)}`;
        if (Decimal(v).gt(amountMax))
          return `The maximum order amount is ${formatNumber(amountMax)}`;
      }

      return true;
    },
    [perpSymbolInfo, sizeType],
  );

  // Validate Take Profit Trigger Price
  const validateTpTriggerPrice = useCallback(() => {
    // if (v) {
    //   if (Decimal(v).lte(price)) return 'Trigger price must be greater than 0.';
    // }
    return true;
  }, []);

  // Validate Stop Loss Trigger Price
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

      // Check if order confirmation dialog is needed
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
        await handleOpenOrder({ isLong: side === 'long' });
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
    [handleOpenOrder, trigger, orderNoConfirmed, openToast],
  );

  useEffect(() => {
    if (!symbol) return;

    const subMarketData = marketDataService.orderDepth$
      .pipe(
        filter((data) => !!data.asks.length && !!data.bids.length),
        take(1), // Take only the first valid data
      )
      .subscribe((data) => {
        const asks = data?.asks || [];
        const down = asks.sort((a, b) => Number(b.price) - Number(a.price));
        const bids = data?.bids || [];
        const up = bids.sort((a, b) => Number(a.price) - Number(b.price));
        const askPrice = down[0]?.price || '0';
        const bidPrice = up[0]?.price || '0';
        const mid = Decimal(askPrice).add(bidPrice).div(2).toFixed();
        setValue('price', mid);
        setPrice?.(mid);
      });

    return () => subMarketData.unsubscribe(); // Cleanup function
  }, [symbol, setValue, setPrice]);

  const handleTimeInForceChange = useCallback(
    (v: number | string) => {
      setTimeInForce?.(v as TimeInForceType);
    },
    [setTimeInForce],
  );

  const sizeSelectProps = useMemo(
    () => ({
      value: sizeType,
      menus: symbolCoins,
      onChange: (v: number | string) => {
        setSizeType?.(v as string);
        handleSizeChange(v as string);
      },
    }),
    [sizeType, symbolCoins, setSizeType, handleSizeChange],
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
                        onMid: () => {
                          setValue('price', midPrice);
                          setPrice?.(midPrice);
                          inputPriceCalcAvbSlider(midPrice);
                        },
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
                    selectProps={sizeSelectProps}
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
                <MenuSelect
                  trigger="click"
                  value={timeInForce}
                  menus={timeInForceMenus}
                  onChange={handleTimeInForceChange}
                />
              )}
            </Box>
            {/**  TP/SL  */}
            {isTPSLChecked && (
              <Box className="mt-2 flex flex-col gap-y-4">
                <Box className="flex flex-col gap-y-2">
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
                                handleStopPriceChange(v);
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
                  </Box>
                  {StopSidePnlElem}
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

                <Box className="flex flex-col gap-y-2">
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
                                handleLossPriceChange(v);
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
                  </Box>
                  {LossSidePnlElem}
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
        stopPrice={getValues('slTriggerPrice')}
        liqPrice={side === 'long' ? orderLiqPrice.longLiqPrice : orderLiqPrice.shortLiqPrice}
        takeProfit={getValues('tpTriggerPrice')}
        stopLoss={'333'}
        marginAmt={marginAmount}
        handelOpenOrder={() => submitOpenOrder({ side, isOrderConfirm: true })}
        onClose={() => setOpenOrderConfirmDialog(false)}
        onFinish={() => setOpenOrderConfirmDialog(false)}
      />
    </>
  );
}

export default memo(LimitMarket);
