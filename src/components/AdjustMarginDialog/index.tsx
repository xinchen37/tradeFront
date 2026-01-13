import { type PropsWithChildren, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import IconHook from '@/assets/icons/icon-hook.svg?react';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';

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

type Props = DialogProps & {};

export default function AdjustMarginDialog({ ...props }: Props) {
  const OptionMap = { 'Cross Margin': 0, 'Isolated Margin': 1 };

  const [curSelect, setCurSelect] = useState<EnumValue<typeof OptionMap>>(
    OptionMap['Cross Margin'],
  );

  return (
    <Dialog
      {...props}
      title="SOL-USD1 Margin Mode"
      footer={
        <Button size="large" loading>
          Confirm
        </Button>
      }
    >
      <Box className="flex w-[360px] flex-col gap-y-4 py-4">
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
