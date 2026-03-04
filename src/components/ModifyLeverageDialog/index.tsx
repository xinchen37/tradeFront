import { useCallback, useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import IconPush from '@/assets/icons/icon-plus.svg?react';
import IconSub from '@/assets/icons/icon-sub.svg?react';
import ClearableTextField from '@/components/ClearableTextField';
// import { MARGIN_TYPE } from '@/common/trade';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import LeverageSlider from '@/components/LeverageSlider';
import { useTradeData } from '@/hooks/market/useTradeData';
import { usePositionsMargin } from '@/hooks/trade/usePositionsMargin';
import { useToast } from '@/hooks/ui/useToast';
import { useUserData } from '@/stores/useUserData';
import { Decimal, formatNumber } from '@/utils/number';

type Mark = {
  label: string;
  value: number;
};

/**
 * 根据 min / max 自动生成 Slider marks
 *
 * 规则：
 * - max <= 5  → 步长 1
 * - max > 5   → 步长 5
 */
const buildMarks = (max: number): Mark[] => {
  const marks: Mark[] = [{ value: 1, label: '1x' }];

  const step = 5;

  for (let value = step; value <= max; value += step) {
    // 避免重复 1
    if (value === 1) continue;

    marks.push({
      value,
      label: `${value}x`,
    });
  }

  // 如果 max 不是 5 的倍数，确保 max 一定出现
  if (marks[marks.length - 1]?.value !== max) {
    marks.push({
      value: max,
      label: `${max}x`,
    });
  }

  return marks;
};

type Props = DialogProps & {
  symbol: string;
  min?: number;
  max?: number;
  lever: number;
  maxPositionAmt: string;
  amountDecimal: number;
  settleCoin: string;
  onFinish?(): void;
};

export default function ModifyLeverageDialog({
  min = 1,
  max = 25,
  lever,
  amountDecimal,
  settleCoin,
  symbol,
  onFinish,
  ...props
}: Props) {
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState(lever);

  const { modifyUserSymbolSettings } = useUserData();
  const { currentPositions } = usePositionsMargin();
  const { markPrice } = useTradeData();

  const { openToast } = useToast();

  const leverage = useMemo(() => {
    return `${inputValue}X`;
  }, [inputValue]);

  const marks = useMemo(() => {
    const marks = buildMarks(max);
    return marks;
  }, [max]);

  const addIsDisabled = useMemo(() => {
    return inputValue >= max;
  }, [inputValue, max]);

  const minusIsDisabled = useMemo(() => {
    return inputValue <= min;
  }, [inputValue, min]);

  const positionValue = useMemo(() => {
    const positionAmt = Decimal.mul(
      markPrice,
      currentPositions ? currentPositions.posQty : '0',
    ).toFixed();
    return positionAmt;
  }, [currentPositions, markPrice]);

  const addLever = useCallback(() => {
    if (Decimal(inputValue).gte(max)) return;

    setInputValue(inputValue + 1);
  }, [max, inputValue]);

  const minusLever = useCallback(() => {
    if (Decimal(inputValue).lte(min)) return;

    setInputValue(inputValue - 1);
  }, [min, inputValue]);
  const handleConfirm = useCallback(async () => {
    try {
      setLoading(true);
      await modifyUserSymbolSettings({ symbol, lever: inputValue });
      onFinish?.();
    } catch (error) {
      const err = error as ServerError;
      const msg = err?.message || err.msg;
      openToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [inputValue, modifyUserSymbolSettings, onFinish, openToast, symbol]);

  useEffect(() => {
    setInputValue(lever);
  }, [lever]);
  return (
    <Dialog
      {...props}
      title={`${symbol} Leverage`}
      footer={
        <Button size="large" loading={loading} onClick={handleConfirm}>
          Confirm
        </Button>
      }
    >
      <Box className="flex w-90 flex-col gap-y-4 py-4">
        <Box className="flex justify-between gap-x-6">
          <Box className="flex flex-1 flex-col gap-y-2">
            <Typography color="textSecondary" className="text-center text-[12px]" variant="body2">
              Current Leverage
            </Typography>

            <Typography className="text-center text-[14px] font-medium" variant="body2">
              {lever}x
            </Typography>
          </Box>
          <Box className="flex flex-1 flex-col gap-y-2">
            <Typography color="textSecondary" className="text-center text-[12px]" variant="body2">
              Position Value
            </Typography>

            <Typography className="text-center text-[14px] font-medium" variant="body2">
              {formatNumber(positionValue, { decimals: amountDecimal })}
              {settleCoin}
            </Typography>
          </Box>
        </Box>
        {/** input laver */}
        <Box>
          <ClearableTextField
            className="w-full"
            value={leverage}
            isClearable={false}
            sx={(t) => {
              return {
                '& .MuiOutlinedInput-input': {
                  textAlign: 'center',
                  color: t.palette.primary.main,
                },
              };
            }}
            slotProps={{
              input: {
                readOnly: true,
                startAdornment: (
                  <Box
                    className={`pt-1 ${minusIsDisabled ? 'cursor-no-drop opacity-50' : 'cursor-pointer'}`}
                    onClick={() => {
                      minusLever();
                    }}
                  >
                    <IconSub />
                  </Box>
                ),
                endAdornment: (
                  <Box
                    className={`pt-0.5 ${addIsDisabled ? 'cursor-no-drop opacity-50' : 'cursor-pointer'}`}
                    onClick={() => {
                      addLever();
                    }}
                  >
                    <IconPush />
                  </Box>
                ),
              },
            }}
          />
        </Box>

        {/** laver slider */}
        <Box className="mx-auto w-[96%]">
          <LeverageSlider
            min={min}
            onChange={(_, v) => {
              setInputValue(Number(v));
            }}
            value={inputValue}
            max={max}
            marks={marks}
          />
        </Box>

        {/*** leverage slider */}
        {/* <Box className="flex flex-col gap-y-2">
          <Typography color="textSecondary" className="text-[12px]" variant="body2">
            Maximum position at current leverage:
          </Typography>

          <Typography className="text-[14px] font-medium" variant="body2">
            {formatNumber(maxPositionAmt, { decimals: amountDecimal })}
            {settleCoin}
          </Typography>
        </Box> */}

        <Typography color="error" variant="body2">
          Adjusting the leverage will only apply it to your current position and maker order.
        </Typography>
      </Box>
    </Dialog>
  );
}
