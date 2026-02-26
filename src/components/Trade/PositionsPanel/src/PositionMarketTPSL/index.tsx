import { useCallback, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

// import { Checkbox, FormControlLabel, FormGroup } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
// import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useSignMessage } from 'wagmi';

import { orderPositionTpSl } from '@/api/order';
import type { PosPositionResponse } from '@/api/position/position-dto';
// import IconEditPencil from '@/assets/icons/icon-edit-pencil.svg?react';
import IconPlus from '@/assets/icons/icon-plus.svg?react';
import { MARGIN_TYPE } from '@/common/trade';
import { TpSlTriggerGainMenus, TpSlTriggerMenus } from '@/common/trade';
// import { orderCancelAll } from '@/api/order';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
// import LeverageSlider from '@/components/LeverageSlider';
import TradeInput from '@/components/Trade/TradeInput';
import { useToast } from '@/hooks/useToast';
import type { TpslTriggerType } from '@/types/common';
import {
  // Decimal,
  formatNumber,
} from '@/utils/number';
import { signExpire } from '@/utils/serverTime';

// import { useTradeOrder } from '@/stores/useTradeOrder';

type CloseBtnProps = {
  price: string;
  markPrice: string;
  quantityDecimal?: number;
  priceDecimal?: number;
  amountDecimal?: number;
  lastPrice: string; // 最新价格
  position: PosPositionResponse;
};
type Props = DialogProps &
  CloseBtnProps & {
    onFinish?(): void;
    onCancel(): void;
  };

type FormValues = {
  price: string; // 买入价格
  slTriggerPrice: string; // 止损触发价格
  tpTriggerPrice: string; // 止盈触发价格
  size: string; // 买入数量
};

export function PositionTpSlDialog({
  onCancel,
  // quantityDecimal = 3,
  priceDecimal = 4,
  amountDecimal = 2,
  position,
  markPrice,
  onFinish,
  ...props
}: Props) {
  // const [sizePct, setSizePct] = useState(100);

  const {
    control,
    // trigger,
    // setValue,
    getValues,
    // clearErrors,
    // reset,
    // formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      tpTriggerPrice: '',
      slTriggerPrice: '',
      size: position.aviQty,
    },
  });

  const signMessage = useSignMessage();

  const [tpslTriggerType, setTpslTriggerType] = useState(1);

  // const [checked, setChecked] = useState(false);

  const { openToast } = useToast();

  const [tpGain, setTpGain] = useState('');
  const [slGain, setSlGain] = useState('');
  const [gainType, setGainType] = useState(1);

  // const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   setChecked(event.target.checked);
  // };

  const gainDecimal = useMemo(() => {
    return gainType === 1 ? amountDecimal : 2;
  }, [amountDecimal, gainType]);
  // 验证size
  // const validateSize = useCallback((v: string) => {
  //   if (!v) return 'Size is required.';
  //   return true;
  // }, []);

  const [loading, setLoading] = useState(false);

  /**
   *  输入当前的size 计算总size 的占比
   */

  // const handleInputSize = useCallback(
  //   (v: string) => {
  //     const size = position.aviQty;
  //     if (!v || Decimal(v).lte(0)) return 0;
  //     if (!size || Decimal(size).lte(0)) return 100;

  //     if (Decimal(v).gte(size)) {
  //       setSizePct(100);
  //     } else {
  //       const pct = Decimal(v).div(size).mul(100).toNumber();
  //       setSizePct(pct);
  //     }
  //   },
  //   [position],
  // );

  /***
   * 滑动比例计算当前size的值
   */

  // const handleSliderChange = useCallback(
  //   (v: number) => {
  //     const size = position.aviQty;
  //     if (!size || Decimal(size).lte(0)) return;
  //     if (v <= 0) {
  //       setValue('size', '');
  //     } else if (v >= 100) {
  //       setValue('size', size);
  //     } else {
  //       const sizeVal = Decimal(size).mul(v).div(100).toFixed(quantityDecimal);
  //       setValue('size', sizeVal);
  //     }
  //   },
  //   [quantityDecimal, setValue, position],
  // );

  /**
   * Submit Close Position
   */
  const submitClosePosition = useCallback(async () => {
    // if (!(await trigger('size', { shouldFocus: true }))) return;

    setLoading(true);
    try {
      const expireTime = await signExpire();
      const signMsg = JSON.stringify({
        expireTime,
      });
      const signHash = await signMessage.mutateAsync({ message: signMsg });
      const params = {
        positionId: position.posId,

        signHash,
        signMsg,

        tpslList: [
          {
            quantity: getValues('size'),
            tpslTriggerType,
            tpTriggerPrice: getValues('tpTriggerPrice'),
            slTriggerPrice: getValues('slTriggerPrice'),
          },
        ],
      };
      await orderPositionTpSl(params);
      onFinish?.();
    } catch (error) {
      const err = error as ServerError;
      const msg = err?.message || err.msg;
      openToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [signMessage, position.posId, getValues, tpslTriggerType, onFinish, openToast]);
  return (
    <Dialog
      {...props}
      title={`Position Market TP/SL`}
      footer={
        <Box className="flex gap-x-4">
          <Button size="large" onClick={onCancel} color="tertiary">
            Cancel
          </Button>
          <Button size="large" loading={loading} onClick={submitClosePosition}>
            Confirm
          </Button>
        </Box>
      }
    >
      <Box className="flex w-90 flex-col gap-y-4 py-4">
        <Box className="flex justify-between gap-x-2">
          <Typography variant="body2" className="font-medium">
            {position.symbol}
          </Typography>

          <Typography variant="body2" className="font-medium">
            <Typography variant="body2" component="span" className="font-medium">
              {position.marginType === MARGIN_TYPE.cross ? 'Cross' : 'Isolated'}{' '}
            </Typography>
            <Typography
              variant="body2"
              component="span"
              color={position.side === 1 ? 'long' : 'short'}
              className="font-medium"
            >
              {position.side === 1 ? 'Long' : 'Short'}{' '}
            </Typography>
            <Typography
              variant="body2"
              component="span"
              color={position.side === 1 ? 'long' : 'short'}
              className="font-medium"
            >
              {position.leverage}x
            </Typography>
          </Typography>
        </Box>

        <Box className="flex justify-between gap-x-2">
          <Typography variant="body2" color="textSecondary" className="font-medium">
            Entry Price
          </Typography>

          <Typography variant="body2" className="font-medium">
            {formatNumber(position.entryPrice || '0', { decimals: priceDecimal })}
          </Typography>
        </Box>

        <Box className="flex justify-between gap-x-2">
          <Typography variant="body2" color="textSecondary" className="font-medium">
            Mark Price
          </Typography>

          <Typography variant="body2" className="font-medium">
            {formatNumber(markPrice || '0', { decimals: priceDecimal })}
          </Typography>
        </Box>

        <Box className="mt-2 flex flex-col gap-y-4">
          <Box>
            <Box className="flex gap-x-4">
              <Box className={`flex-1`}>
                <Controller
                  name="tpTriggerPrice"
                  control={control}
                  rules={{}}
                  render={({ field }) => (
                    <TradeInput
                      value={field.value}
                      onChange={(v) => {
                        field.onChange(Number(v));
                      }}
                      label="TP Trigger Price"
                      numberOpts={{
                        decimals: priceDecimal,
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

              <Box className={`} w-[36%] flex-none`}>
                <TradeInput
                  value={tpGain}
                  onChange={(v) => {
                    setTpGain(v);
                  }}
                  numberOpts={{
                    decimals: gainDecimal,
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
              <Box className={`flex-1`}>
                <Controller
                  name="tpTriggerPrice"
                  control={control}
                  rules={{}}
                  render={({ field }) => (
                    <TradeInput
                      value={field.value}
                      onChange={(v) => {
                        field.onChange(v);
                      }}
                      numberOpts={{
                        decimals: priceDecimal,
                      }}
                      selectProps={{
                        value: tpslTriggerType,
                        menus: TpSlTriggerMenus,
                        onChange: (v) => {
                          setTpslTriggerType?.(v as TpslTriggerType);
                        },
                      }}
                      label="SL Trigger Price"
                    />
                  )}
                />
              </Box>
              <Box className={`w-[36%]`}>
                <TradeInput
                  value={slGain}
                  onChange={(v) => {
                    setSlGain(v);
                  }}
                  numberOpts={{
                    decimals: gainDecimal,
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

        {/** 暂时不支持部分平仓  */}
        {/* <Box>
          <FormGroup>
            <FormControlLabel
              sx={(t) => {
                return {
                  marginLeft: '-6px',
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
              label="Don‘t remind me again"
            />
          </FormGroup>
        </Box>

        {checked && (
          <>
            <Box className="flex flex-col gap-y-1">
              <Controller
                name="size"
                control={control}
                rules={{
                  validate: validateSize,
                }}
                render={({ field }) => (
                  <TradeInput
                    label="Close Size"
                    value={field.value}
                    numberOpts={{
                      decimals: quantityDecimal,
                    }}
                    onFocus={() => {
                      clearErrors();
                    }}
                    onChange={(v) => {
                      field.onChange(v);
                      handleInputSize(v);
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

            <Box className="mx-auto w-[96%]">
              <LeverageSlider
                min={0}
                onChange={(_, v) => {
                  setSizePct(Number(v));

                  handleSliderChange(Number(v));
                }}
                value={sizePct}
                max={100}
                step={1}
                marks={[
                  { value: 0, label: '0' },
                  { value: 25, label: '25%' },
                  { value: 50, label: '50%' },
                  { value: 75, label: '75%' },
                  { value: 100, label: '100%' },
                ]}
              />
            </Box>
          </>
        )} */}
      </Box>
    </Dialog>
  );
}

export const PositionTpSlBtn = ({ ...props }: CloseBtnProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button color="tertiary" size="small">
        <IconPlus onClick={() => setOpen(true)} />
      </Button>
      {/* <Box className="flex">
        <Box className="flex flex-col">
          <Box className="flex flex-col">
            <Typography variant="body2" color={'long'} className="font-medium">
              {'3700.76'}
            </Typography>
            <Typography variant="body2" color={'short'} className="font-medium">
              {'3850'}
            </Typography>
          </Box>
        </Box>
        <IconButton>
          <IconEditPencil className="inline-block" />
        </IconButton>
      </Box> */}

      <PositionTpSlDialog
        {...props}
        open={open}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};
