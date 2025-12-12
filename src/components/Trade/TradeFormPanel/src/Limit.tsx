import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Typography from '@mui/material/Typography';

import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import IconClearTextField from '@/assets/icons/icon-clear-text-field.svg?react';
import ClearableTextField from '@/components/ClearableTextField';
import DepositWithdrawalDialog from '@/components/DepositWithdrawalDialog';
import LeverageSlider from '@/components/LeverageSlider';
import WalletButton from '@/components/WalletButton';

export default function Limit() {
  const isConnected = true;

  const [showDepositWithdrawalDialog, setShowDepositWithdrawalDialog] = useState(false);

  const [type, setType] = useState(0);

  return (
    <>
      <Box component={FormControl} className="flex flex-1 flex-col">
        <Box className="flex flex-1 flex-col gap-y-4 p-4">
          <Box className="flex justify-stretch gap-x-2">
            <Button color="tertiary" size="small" className="flex-1">
              Cross
            </Button>
            <Button color="tertiary" size="small" className="flex-1">
              10x
            </Button>
            <Button color="tertiary" size="small" className="flex-1">
              One-way
            </Button>
          </Box>
          <Box className="flex flex-col gap-y-2">
            <Box className="flex gap-x-1">
              <Typography variant="body3" className="text-text-secondary font-medium">
                Available:
              </Typography>
              <Typography variant="body3" className="font-medium">
                100 USD1
              </Typography>
              <IconClearTextField className="rotate-45 cursor-pointer" />
            </Box>
            <ClearableTextField
              label="Price"
              slotProps={{
                input: {
                  endAdornment: (
                    <Box className="inline-flex items-center gap-x-2">
                      <Typography color="primary" className="cursor-pointer font-medium">
                        Mid
                      </Typography>
                      <Divider className="border-layer h-3" orientation="vertical" />
                      <Typography className="font-medium">USD1</Typography>
                    </Box>
                  ),
                },
              }}
            />
            <ClearableTextField
              label="Qty"
              slotProps={{
                input: {
                  endAdornment: (
                    <Box className="inline-flex cursor-pointer items-center gap-x-2">
                      <Typography className="font-medium">BTC</Typography>
                      <IconChevronOutline />
                    </Box>
                  ),
                },
              }}
            />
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

            <Box className="relative">
              <RadioGroup defaultValue={1}>
                <FormControlLabel value={1} control={<Radio />} label="Reduce-Only" />
                <FormControlLabel value={0} control={<Radio />} label="TP/SL" />
              </RadioGroup>
              <Box className="absolute top-2 right-2 flex cursor-pointer items-center gap-x-1">
                GTC
                <IconChevronOutline />
              </Box>
            </Box>
            <Box className="flex justify-between">
              {!isConnected ? (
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
          <Box className="flex flex-col gap-y-4 py-4">
            <Box className="flex justify-between">
              <Typography variant="subtitle2" color="textSecondary">
                Margin
              </Typography>
              <Box className="flex gap-x-1">
                <Typography variant="subtitle2" color="long">
                  -
                </Typography>
                <Typography variant="subtitle2">/</Typography>
                <Typography variant="subtitle2" color="short">
                  -
                </Typography>
              </Box>
            </Box>
            <Box className="flex justify-between">
              <Typography variant="subtitle2" color="textSecondary">
                Max
              </Typography>
              <Box className="flex gap-x-1">
                <Typography variant="subtitle2" color="long">
                  -
                </Typography>
                <Typography variant="subtitle2">/</Typography>
                <Typography variant="subtitle2" color="short">
                  -
                </Typography>
              </Box>
            </Box>
            <Box className="flex justify-between">
              <Typography variant="subtitle2" color="textSecondary">
                Liq. Price
              </Typography>
              <Box className="flex gap-x-1">
                <Typography variant="subtitle2" color="long">
                  -
                </Typography>
                <Typography variant="subtitle2">/</Typography>
                <Typography variant="subtitle2" color="short">
                  -
                </Typography>
              </Box>
            </Box>
            <Box className="flex justify-between">
              <Typography variant="subtitle2" color="textSecondary">
                Fee Rate
              </Typography>
              <Box className="flex gap-x-1">
                <Typography variant="subtitle2" color="long">
                  -
                </Typography>
                <Typography variant="subtitle2">/</Typography>
                <Typography variant="subtitle2" color="short">
                  -
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        <Divider />
        <Box className="flex shrink-0 basis-[277px] flex-col gap-y-4 p-4">
          <Box className="flex justify-between">
            <Typography variant="button">account</Typography>
            <Box className="flex gap-x-2">
              <Button
                size="small"
                color="secondary"
                onClick={() => {
                  setShowDepositWithdrawalDialog(true);
                  setType(0);
                }}
              >
                Deposit
              </Button>
              <Button
                size="small"
                color="tertiary"
                onClick={() => {
                  setShowDepositWithdrawalDialog(true);
                  setType(1);
                }}
              >
                withdraw
              </Button>
            </Box>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Total Equity
            </Typography>
            <Box className="flex gap-x-1">
              <Typography variant="subtitle2" color="long">
                -
              </Typography>
            </Box>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Fee Rate
            </Typography>
            <Box className="flex gap-x-1">
              <Typography variant="subtitle2" color="long">
                -
              </Typography>
            </Box>
          </Box>
          <Divider className="border-[#6666664D]" />
          <Box className="flex justify-between">
            <Typography variant="button">Margin</Typography>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Fee Rate
            </Typography>
            <Box className="flex gap-x-1">
              <Typography variant="subtitle2" color="long">
                -
              </Typography>
            </Box>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Fee Rate
            </Typography>
            <Box className="flex gap-x-1">
              <Typography variant="subtitle2" color="long">
                -
              </Typography>
            </Box>
          </Box>
          <Box className="flex justify-between">
            <Typography variant="subtitle2" color="textSecondary">
              Fee Rate
            </Typography>
            <Box className="flex gap-x-1">
              <Typography variant="subtitle2" color="long">
                -
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <DepositWithdrawalDialog
        open={showDepositWithdrawalDialog}
        type={type === 0 ? 'Deposit' : 'Withdraw'}
        onClose={() => setShowDepositWithdrawalDialog(false)}
      />
    </>
  );
}
