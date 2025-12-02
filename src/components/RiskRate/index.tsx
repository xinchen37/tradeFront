import Box from '@mui/material/Box';

import IconRatePie from '@/assets/icons/icon-rate-pie.svg?react';
import IconRatePin from '@/assets/icons/icon-rate-pin.svg?react';

const Range = {
  start: -24,
  end: 204,
};

export default function RiskRate({ rate = 0 }: { rate: number }) {
  const boundRate = Math.min(Math.max(rate, 0), 1);
  const calculatedDeg = boundRate * (Range.end - Range.start) + Range.start;

  return (
    <Box className="relative h-4 w-4">
      <IconRatePie />
      <IconRatePin
        className="absolute bottom-[5px] left-[5px] origin-[3px_1.5px]"
        style={{
          transform: `rotate(${calculatedDeg}deg)`,
        }}
      />
    </Box>
  );
}
