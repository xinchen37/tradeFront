import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import 'react-router';

import {
  Avatar,
  Box,
  Button,
  // InputLabel,
  // OutlinedInput,
  Tooltip,
} from '@mui/material';

import ClearableTextfield from '@/components/ClearableTextField';
import DepositWithdrawalDialog from '@/components/DepositWithdrawalDialog';
import LeverageSlider from '@/components/LeverageSlider';
import RiskRate from '@/components/RiskRate';

export default function Demo() {
  const { t, i18n } = useTranslation('trade');

  const [value, setValue] = useState('demo');

  const [show, toggleShow] = useState(false);

  const [leverage, setLeverage] = useState(5);

  const [percent, setPercent] = useState(0.5);

  return (
    <>
      <p className="typography-h2">Vite + React</p>
      <Avatar>N</Avatar>
      <Box
        sx={{
          display: 'flex',
          flexDirection: {
            md: 'row',
            sm: 'column',
          },
          justifyContent: {
            sm: 'flex-start',
            md: 'space-between',
          },
          alignItems: 'center',
        }}
      >
        <Button onClick={() => i18n.changeLanguage('zh-Hans')} color="long" size="large">
          Buy/Long
        </Button>
        <Box component={'span'} className="typography-h5">
          {t('Welcome to React')}
        </Box>

        <Button color="short" onClick={() => i18n.changeLanguage('en')} size="medium">
          Sell/Short
        </Button>
        <Button color="short" onClick={() => i18n.changeLanguage('en')} size="small">
          Sell/Short
        </Button>
      </Box>

      <ClearableTextfield
        label="Amount"
        value={value}
        onChange={(v) => setValue(v)}
        className="w-full"
        slotProps={{
          input: {
            endAdornment: (
              <Box component={'span'} className="text-primary">
                Max
              </Box>
            ),
          },
        }}
      />

      <Box className="mx-10">
        <LeverageSlider
          min={1}
          max={20}
          defaultValue={5}
          marks={[
            {
              value: 1,
              label: '1x',
            },
            {
              value: 5,
              label: '5x',
            },
            {
              value: 10,
              label: '10x',
            },
            {
              value: 15,
              label: '15x',
            },
            {
              value: 20,
              label: '20x',
            },
          ]}
          onChange={(_, v) => setLeverage(v as number)}
        />
        <Box component={'span'}>leverage:{leverage}</Box>
      </Box>
      <Box className="mx-10">
        <LeverageSlider
          min={0}
          max={1}
          step={0.25}
          defaultValue={0.5}
          marks={[
            {
              value: 0,
              label: '0%',
            },
            {
              value: 0.25,
              label: '25%',
            },
            {
              value: 0.5,
              label: '50%',
            },
            {
              value: 0.75,
              label: '75%',
            },
            {
              value: 1,
              label: '100%',
            },
          ]}
          onChange={(_, v) => setPercent(v as number)}
        />
        <Box component={'span'}>percent:{percent}</Box>
      </Box>
      <Tooltip title=" Open dialog">
        <Button onClick={() => toggleShow(true)} color="secondary">
          Open dialog
        </Button>
      </Tooltip>

      <DepositWithdrawalDialog
        open={show}
        onClose={() => toggleShow(false)}
      ></DepositWithdrawalDialog>
      {/* <Dialog
        title={'Dialog'}
        footer={
          <Button size="large" onClick={() => toggleShow(false)}>
            Close Dialog
          </Button>
        }
        open={show}
        onClose={() => toggleShow(false)}
      >
        <h6>DialogDialogDialog</h6>
        <h6>DialogDialogDialog</h6>
        <h6>DialogDialogDialog</h6>
      </Dialog> */}

      <RiskRate rate={0} />
      <RiskRate rate={0.5} />
      <RiskRate rate={11} />
    </>
  );
}
