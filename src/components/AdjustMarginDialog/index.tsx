import { type PropsWithChildren, useCallback, useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import IconHook from '@/assets/icons/icon-hook.svg?react';
import { MARGIN_TYPE } from '@/common/trade';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useToast } from '@/hooks/ui/useToast';
import { useUserData } from '@/stores/useUserData';
import type { MarginType } from '@/types/common';

function ContentWrap({
  children,
  isActive,
  onClick,
}: PropsWithChildren<{ isActive?: boolean; onClick?(): void }>) {
  return (
    <Box
      onClick={onClick}
      className={`relative flex cursor-pointer flex-col gap-y-2 overflow-hidden rounded-lg border p-4 ${isActive ? 'border-text-primary' : 'border-layer'}`}
    >
      {isActive ? (
        <Box className="bg-text-primary absolute top-0 right-0 flex h-8 w-8 items-center justify-center rounded-bl-lg">
          <IconHook />
        </Box>
      ) : null}
      {children}
    </Box>
  );
}

type Props = DialogProps & {
  marginType: number;
  setMarginType: (marginType: MarginType) => void;
  symbol: string;
  onFinish?(): void;
};

export default function AdjustMarginDialog({
  marginType,
  symbol,
  setMarginType,
  onFinish,
  ...props
}: Props) {
  const { modifyUserSymbolSettings } = useUserData();
  const OptionMap = { 'Cross Margin': MARGIN_TYPE.cross, 'Isolated Margin': MARGIN_TYPE.iso };

  const { openToast } = useToast();

  const [curSelect, setCurSelect] = useState<EnumValue<typeof OptionMap>>(marginType);

  useEffect(() => {
    setCurSelect(marginType);
  }, [marginType]);

  const [loading, setLoading] = useState(false);
  const handleConfirm = useCallback(async () => {
    try {
      setLoading(true);
      await modifyUserSymbolSettings({ symbol, marginType: curSelect });
      setMarginType(curSelect as MarginType);
      onFinish?.();
    } catch (error) {
      const err = error as ServerError;
      const msg = err?.message || err.msg;
      openToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [curSelect, modifyUserSymbolSettings, onFinish, openToast, setMarginType, symbol]);
  return (
    <Dialog
      {...props}
      title={`${symbol} Margin Mode`}
      footer={
        <Button size="large" loading={loading} onClick={handleConfirm}>
          Confirm
        </Button>
      }
    >
      <Box className="flex w-90 flex-col gap-y-4 py-4">
        <ContentWrap
          isActive={curSelect === OptionMap['Cross Margin']}
          onClick={() => setCurSelect(OptionMap['Cross Margin'])}
        >
          <Typography variant="subtitle2">Cross Margin</Typography>
          <Typography variant="body3" color="textSecondary">
            All cross positions under the same margin asset share the same asset cross margin
            balance. In the event of liquidation, your assets full margin balance along with any
            remaining open positions under the asset may be forfeited.
          </Typography>
        </ContentWrap>
        <ContentWrap
          isActive={curSelect === OptionMap['Isolated Margin']}
          onClick={() => setCurSelect(OptionMap['Isolated Margin'])}
        >
          <Typography variant="subtitle2">Isolated Margin</Typography>
          <Typography variant="body3" color="textSecondary">
            Manage your risk on individual positions by restricting the amount of margin allocated
            to each. If the margin ratio of a position reached 100%, the position will be
            liquidated. Margin can be added or removed to positions using this mode.
          </Typography>
        </ContentWrap>
        <Typography color="error" variant="body2">
          Adjusting the margin mode will only apply it to the current contract.
        </Typography>
      </Box>
    </Dialog>
  );
}
