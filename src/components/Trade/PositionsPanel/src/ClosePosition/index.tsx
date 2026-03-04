import { useCallback, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { Divider } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { useSignMessage } from 'wagmi';

import { orderClose } from '@/api/order';
import type { PosPositionResponse } from '@/api/position/position-dto';
import { MARGIN_TYPE } from '@/common/trade';
import { estimateClosePositionPnl } from '@/common/trade';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import LeverageSlider from '@/components/LeverageSlider';
import TradeInput from '@/components/Trade/TradeInput';
import { useToast } from '@/hooks/ui/useToast';
import { Decimal, formatNumber } from '@/utils/number';
import { signExpire } from '@/utils/serverTime';
import { safeSplit } from '@/utils/string';

// import { useTradeOrder } from '@/stores/useTradeOrder';

type CloseBtnProps = {
  midPrice: string;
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
    isMarket: boolean;
  };

type FormValues = {
  price: string; // 买入价格
  size: string; // 买入数量
};

// const useCancelAllOrders = ({ onFinish }: { onFinish?(): void }) => {
//   const [loading, setLoading] = useState(false);
//   const { cancelAllOrderNoConfirmed, setCancelAllOrderNoConfirmed } = useTradeOrder();

//   const handleConfirm = async () => {
//     try {
//       setLoading(true);
//       await orderCancelAll({});
//       onFinish?.();
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   return {
//     handleConfirm,
//     setCancelAllOrderNoConfirmed,
//     cancelAllOrderNoConfirmed,
//     loading,
//   };
// };

export function ClosePositionDialog({
  onCancel,
  midPrice,
  quantityDecimal = 3,
  priceDecimal = 4,
  amountDecimal = 2,
  position,
  isMarket,
  markPrice,
  lastPrice,
  onFinish,
  ...props
}: Props) {
  const [sizePct, setSizePct] = useState(100);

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
      size: position.aviQty,
      price: midPrice,
    },
  });

  const { openToast } = useToast();

  const signMessage = useSignMessage();

  // const [curPrice, curSize] = useWatch({
  //   control,
  //   name: ['size', 'price'],
  // });

  // 验证价格
  const validatePrice = useCallback(
    (v: string) => {
      if (isMarket) return true;
      if (!v) return 'Price is required.';
      return true;
    },
    [isMarket],
  );

  // 验证size
  const validateSize = useCallback((v: string) => {
    if (!v) return 'Size is required.';
    return true;
  }, []);

  const [loading, setLoading] = useState(false);

  /**
   *  输入当前的size 计算总size 的占比
   */

  const handleInputSize = useCallback(
    (v: string) => {
      const size = position.aviQty;
      if (!v || Decimal(v).lte(0)) return 0;
      if (!size || Decimal(size).lte(0)) return 100;

      if (Decimal(v).gte(size)) {
        setSizePct(100);
      } else {
        const pct = Decimal(v).div(size).mul(100).toNumber();
        setSizePct(pct);
      }
    },
    [position],
  );

  /***
   * 滑动比例计算当前size的值
   */

  const handleSliderChange = useCallback(
    (v: number) => {
      const size = position.aviQty;
      if (!size || Decimal(size).lte(0)) return;
      if (v <= 0) {
        setValue('size', '');
      } else if (v >= 100) {
        setValue('size', size);
      } else {
        const sizeVal = Decimal(size).mul(v).div(100).toFixed(quantityDecimal);
        setValue('size', sizeVal);
      }
    },
    [quantityDecimal, setValue, position],
  );

  /**
   *  计算平仓 PNL
   */

  const ClosePosPNlEmmet = useCallback(() => {
    const openPrice = position.entryPrice;
    const currentPrice = isMarket ? markPrice : getValues('price');
    const closeQuantity = getValues('size');

    if (!openPrice || !currentPrice || !closeQuantity)
      return (
        <Typography component="span" variant="body2" className="font-medium">
          {'-'}{' '}
        </Typography>
      );
    const pnl = estimateClosePositionPnl({
      entryPrice: openPrice,
      currentPrice,
      size: closeQuantity,
      side: position.side,
    });
    const pnlFormat = formatNumber(pnl || '0', { decimals: amountDecimal, showPlus: true });

    return (
      <Typography
        component="span"
        variant="body2"
        color={Number(pnl) === 0 ? '' : Number(pnl) > 0 ? 'long' : 'short'}
        className="font-medium"
      >
        {pnlFormat}{' '}
      </Typography>
    );
  }, [position.entryPrice, position.side, isMarket, markPrice, getValues, amountDecimal]);

  /**
   * Submit Close Position
   */
  const submitClosePosition = useCallback(async () => {
    if (!(await trigger('price', { shouldFocus: true }))) return;
    if (!(await trigger('size', { shouldFocus: true }))) return;

    setLoading(true);
    try {
      const expireTime = await signExpire();
      const signMsg = JSON.stringify({
        expireTime,
      });
      const signHash = await signMessage.mutateAsync({ message: signMsg });
      const params = {
        positionId: position.posId,
        isMarket: isMarket,
        price: getValues('price'),
        quantity: getValues('size'),
        signHash,
        signMsg,
        clientFrom: 1,
      };
      await orderClose(params);
      onFinish?.();
    } catch (error) {
      const err = error as ServerError;
      const msg = err?.message || err.msg;
      openToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [trigger, signMessage, position.posId, isMarket, getValues, onFinish, openToast]);
  return (
    <Dialog
      {...props}
      title={`Close Position`}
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
            Last Price
          </Typography>

          <Typography variant="body2" className="font-medium">
            {formatNumber(lastPrice || '0', { decimals: priceDecimal })}
          </Typography>
        </Box>

        {!isMarket && (
          <Box className="flex flex-col gap-y-1">
            <Controller
              name="price"
              control={control}
              rules={{
                validate: validatePrice,
              }}
              render={({ field }) => (
                <TradeInput
                  label="Close Price"
                  value={field.value}
                  onFocus={() => {
                    clearErrors();
                  }}
                  onChange={(v) => {
                    field.onChange(v);
                  }}
                  numberOpts={{
                    decimals: priceDecimal,
                  }}
                  priceMenu={{
                    midText: 'Mid',
                    onMid: () => {
                      setValue('price', midPrice);
                    },
                    symbol: '',
                  }}
                />
              )}
            />
            {errors.price?.message && (
              <Box>
                <Typography color="error" className="text-[12px] font-normal" variant="subtitle2">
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
        <Divider />

        <Box className="flex justify-between gap-x-2">
          <Typography variant="body2" color="textSecondary" className="font-medium">
            Est. Closed PnL
          </Typography>

          <Typography variant="body2" className="font-medium">
            <ClosePosPNlEmmet />
            <Typography component="span" variant="body2" className="font-medium">
              {safeSplit(position.symbol, { index: 0 })}
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
}

export const ClosePositionBtn = ({ ...props }: CloseBtnProps) => {
  const [open, setOpen] = useState(false);
  const [isMarket, setIsMarket] = useState(true);
  return (
    <>
      <Box className="flex justify-end gap-x-2">
        <Button
          color="tertiary"
          size="small"
          onClick={() => {
            setOpen(true);
            setIsMarket(false);
          }}
        >
          Limit
        </Button>
        <Button
          color="tertiary"
          size="small"
          className="ml-2"
          onClick={() => {
            setOpen(true);
            setIsMarket(true);
          }}
        >
          Market
        </Button>
      </Box>

      <ClosePositionDialog
        {...props}
        open={open}
        isMarket={isMarket}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};
