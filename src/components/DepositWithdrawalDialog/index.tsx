import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import IconSolana from '@/assets/icons/icon-solana.svg';
import IconUSD1 from '@/assets/icons/icon-usd1.png';
import ClearableTextfield from '@/components/ClearableTextField';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';

function StyledTabs({
  tabs,
  value,
  onChange,
}: {
  tabs: { [x: string]: number };
  value: number;
  onChange(v: number): void;
}) {
  return (
    <Box className="flex items-end gap-x-4">
      {Object.entries(tabs).map(([l, v]) => (
        <Box className="cursor-pointer" onClick={() => onChange(v)} key={v}>
          {value === v ? (
            <Typography variant="caption" color="primary" className="font-semibold">
              {l}
            </Typography>
          ) : (
            <Typography variant="subtitle2">{l}</Typography>
          )}
        </Box>
      ))}
    </Box>
  );
}
const TabList = {
  Deposit: 0,
  Withdraw: 1,
};

type Props = Pick<DialogProps, 'open' | 'onClose'> & { type?: keyof typeof TabList };

export default function DepositWithdrawalDialog({ type, ...props }: Props) {
  const [curTabIndex, setCurTabIndex] = useState(TabList['Deposit']);
  useEffect(() => {
    if (type) setCurTabIndex(TabList[type]);
  }, [type]);

  return (
    <Dialog
      {...props}
      footer={Object.entries(TabList).map(([label, value]) =>
        curTabIndex === value ? <Button size="large">{label}</Button> : null,
      )}
    >
      <StyledTabs value={curTabIndex} onChange={setCurTabIndex} tabs={TabList} />
      <Box className="flex w-[360px] flex-col gap-y-4 py-4">
        <Box className="flex gap-x-4">
          <Box className="border-layer flex flex-1 flex-col gap-y-2 rounded-lg border px-4 py-2">
            <Typography variant="body3" color="textSecondary">
              Asset
            </Typography>
            <Box className="flex items-center gap-x-2">
              <Box component={'img'} src={IconUSD1} className="h-6 w-6 p-0.5" />
              <Typography variant="subtitle2">USD1</Typography>
            </Box>
          </Box>
          <Box className="border-layer flex flex-1 flex-col gap-y-2 rounded-lg border px-4 py-2">
            <Typography variant="body3" color="textSecondary">
              Asset
            </Typography>
            <Box className="flex cursor-pointer items-center justify-between">
              <Box className="flex items-center gap-x-2">
                <Box component={'img'} src={IconSolana} className="h-6 w-6" />
                <Typography variant="subtitle2">Solana</Typography>
              </Box>
              <IconChevronOutline />
            </Box>
          </Box>
        </Box>
        <Box className="flex gap-x-1">
          <Typography variant="body3" className="font-medium" color="textSecondary">
            Wallet Balance:
          </Typography>
          <Typography variant="body3" className="font-medium">
            100,000 USD1
          </Typography>
        </Box>
        <ClearableTextfield
          label="Amount"
          slotProps={{
            input: {
              endAdornment: (
                <Typography variant="subtitle2" color="primary" className="cursor-pointer">
                  Max
                </Typography>
              ),
            },
          }}
        />
        <Box className="flex justify-between">
          <Typography color="textSecondary" variant="subtitle2">
            Arrival Time
          </Typography>
          <Typography variant="subtitle2">≈3 min</Typography>
        </Box>
      </Box>
    </Dialog>
  );
}
