import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import IconPush from '@/assets/icons/icon-plus.svg?react';
import IconSub from '@/assets/icons/icon-sub.svg?react';
import ClearableTextField from '@/components/ClearableTextField';
// import { MARGIN_TYPE } from '@/common/trade';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import LeverageSlider from '@/components/LeverageSlider';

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

// import { useUserData } from '@/stores/useUserData';

type Props = DialogProps & {
  symbol?: string;
  min?: number;
  max?: number;
  onFinish?(): void;
};

export default function ModifyLeverageDialog({ min = 1, max = 25, ...props }: Props) {
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('10X');

  const marks = useMemo(() => {
    const marks = buildMarks(max);
    return marks;
  }, [max]);
  const handleConfirm = async () => {
    try {
      setLoading(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog
      {...props}
      title={`SOL-USD1 Leverage`}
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
              10x
            </Typography>
          </Box>
          <Box className="flex flex-1 flex-col gap-y-2">
            <Typography color="textSecondary" className="text-center text-[12px]" variant="body2">
              Position Value
            </Typography>

            <Typography className="text-center text-[14px] font-medium" variant="body2">
              100USDT
            </Typography>
          </Box>
        </Box>
        {/** input laver */}
        <Box>
          <ClearableTextField
            className="w-full"
            value={inputValue}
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
                    className="cursor-pointer pt-1"
                    onClick={() => {
                      setInputValue('1');
                    }}
                  >
                    <IconSub />
                  </Box>
                ),
                endAdornment: (
                  <Box
                    className="cursor-pointer pt-0.5"
                    onClick={() => {
                      setInputValue('1');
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
          <LeverageSlider min={min} onChange={() => {}} max={max} step={0.01} marks={marks} />
        </Box>

        <Box className="flex flex-col gap-y-2">
          <Typography color="textSecondary" className="text-[12px]" variant="body2">
            Maximum position at current leverage:
          </Typography>

          <Typography className="text-[14px] font-medium" variant="body2">
            300,000 USD1
          </Typography>
        </Box>

        <Typography color="error" variant="body2">
          Adjusting the leverage will only apply it to your current position and maker order.
        </Typography>
      </Box>
    </Dialog>
  );
}
