import { useMemo } from 'react';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

import IconCloseDialog from '@/assets/icons/icon-close-dialog.svg?react';
import { type UiSettingKey, useUiSettings } from '@/stores/useUiSettings';

type SettingsDrawerProps = {
  open: boolean;
  onClose: () => void;
};

type SettingItem = {
  key: UiSettingKey;
  label: string;
};

type SettingGroup = {
  title: string;
  items: SettingItem[];
};

const groups: SettingGroup[] = [
  {
    title: 'Transaction Signature',
    items: [{ key: 'enableSignature', label: 'Enable Signature' }],
  },
  {
    title: 'Unrealized P&L Settings',
    items: [
      { key: 'midPrice', label: 'Mid Price' },
      { key: 'lastPrice', label: 'Last Price' },
      { key: 'oraclePrice', label: 'Oracle Price' },
      { key: 'indexPrice', label: 'Index Price' },
    ],
  },
  {
    title: 'K Line Display Options',
    items: [
      { key: 'displayQuickTrading', label: 'Display Quick Trading' },
      { key: 'showPositions', label: 'Show Positions' },
      { key: 'showActiveOrders', label: 'Show Active Orders' },
      { key: 'showConditionalOrders', label: 'Show Conditional Orders' },
      { key: 'showTpSl', label: 'Show TP/SL' },
    ],
  },
  {
    title: 'Pop-up Display Options',
    items: [
      {
        key: 'orderPlacementConfirmation',
        label: 'Order Placement Confirmation Pop-up',
      },
      { key: 'reverseConfirmation', label: 'Reverse Confirmation Pop-up' },
      {
        key: 'createTpSlInKline',
        label: 'Create TP/SL Order Pop-up in K Line Area',
      },
      {
        key: 'closePositionInKline',
        label: 'Close Position Pop-up in K Line Area',
      },
      {
        key: 'changeTpSlTriggerInKline',
        label: 'Change TP/SL Trigger Price Pop-up in K Line Area',
      },
      {
        key: 'changeOrderPriceInKline',
        label: 'Change Order Price Pop-up in K Line Area',
      },
      {
        key: 'changeOrderTriggerPriceInKline',
        label: 'Change Order Trigger Price Pop-up in K Line Area',
      },
      {
        key: 'cancelOrderInKline',
        label: 'Cancel Order Pop-up in K Line Area',
      },
    ],
  },
];

function SettingToggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  const theme = useTheme();
  const switchSx = useMemo(
    () => ({
      width: 32,
      height: 18,
      p: 0,
      '& .MuiSwitch-switchBase': {
        p: 0,
        transform: 'translateX(2px) translateY(2px)',
        '&.Mui-checked': {
          transform: 'translateX(16px) translateY(2px)',
          color: theme.palette.secondary.main,
        },
      },
      '& .MuiSwitch-thumb': {
        width: 14,
        height: 14,
        borderRadius: '50%',
        backgroundColor: theme.palette.secondary.main,
        boxShadow: checked ? '0px 0px 4px rgba(0,0,0,0.2)' : 'none',
      },
      '& .MuiSwitch-track': {
        borderRadius: '999px',
        opacity: '1 !important',
        backgroundColor: `${checked ? theme.palette.primary.main : theme.palette.tertiary.main} !important`,
      },
    }),
    [
      checked,
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.tertiary.main,
    ],
  );

  return <Switch checked={checked} onChange={onChange} sx={switchSx} />;
}

export default function SettingsDrawer({ open, onClose }: SettingsDrawerProps) {
  const { settings, setSetting } = useUiSettings();

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      slotProps={{
        paper: {
          sx: (t) => ({
            width: '420px',
            top: '56px',
            height: 'calc(100% - 56px)',
            backgroundColor: t.palette.background.default,
            backgroundImage: 'none',
            opacity: 1,
            color: t.palette.text.primary,
            overflow: 'hidden',
          }),
        },
        backdrop: {
          sx: {
            top: '56px',
            height: 'calc(100% - 56px)',
            backgroundColor: 'rgba(0, 0, 0, 0.72)',
          },
        },
      }}
    >
      <Box className="flex items-center justify-between px-4 py-4">
        <Typography
          sx={(t) => ({
            fontSize: 18,
            fontWeight: 600,
            lineHeight: '23px',
            color: t.palette.text.primary,
          })}
        >
          Settings
        </Typography>
        <IconButton onClick={onClose} sx={(t) => ({ color: t.palette.text.disabled, p: 0.5 })}>
          <IconCloseDialog />
        </IconButton>
      </Box>

      <Box
        sx={{
          px: 2,
          pt: 2,
          pb: 3,
          backgroundColor: 'background.default',
          overflowY: 'auto',
          height: '100%',
        }}
      >
        {groups.map((group, groupIndex) => (
          <Box key={group.title}>
            {groupIndex > 0 && (
              <Box
                sx={(t) => ({
                  my: 2,
                  borderTop: `1px solid ${t.palette.layer.main}`,
                  opacity: 0.35,
                })}
              />
            )}

            <Typography
              sx={(t) => ({
                fontSize: 14,
                lineHeight: '18px',
                color: t.palette.text.secondary,
                mb: 2,
              })}
            >
              {group.title}
            </Typography>

            <Box className="flex flex-col gap-y-4">
              {group.items.map((item) => (
                <Box key={item.key} className="flex items-center justify-between gap-x-3">
                  <Typography
                    sx={(t) => ({
                      fontSize: 14,
                      lineHeight: '18px',
                      color: t.palette.text.primary,
                    })}
                  >
                    {item.label}
                  </Typography>
                  <SettingToggle
                    checked={settings[item.key]}
                    onChange={() => setSetting(item.key)}
                  />
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Drawer>
  );
}
