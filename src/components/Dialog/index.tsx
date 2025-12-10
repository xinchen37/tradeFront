import type { PropsWithChildren, ReactNode } from 'react';

import MuiDialog, { type DialogProps } from '@mui/material/Dialog';
import MuiDialogContent from '@mui/material/DialogContent';
import MuiDialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';

import IconCloseDialog from '@/assets/icons/icon-close-dialog.svg?react';

export type Props = {
  title?: ReactNode;
  footer?: ReactNode;
  onClose?: () => void | DialogProps['onClose'];
} & DialogProps;

export default function Dialog({
  onClose,
  title,
  children,
  footer,
  ...props
}: PropsWithChildren<Props>) {
  return (
    <MuiDialog onClose={() => onClose?.()} {...props}>
      <IconButton className="absolute top-2 right-2" onClick={() => onClose?.()}>
        <IconCloseDialog />
      </IconButton>
      <MuiDialogTitle>{title}</MuiDialogTitle>
      <MuiDialogContent>{children}</MuiDialogContent>
      {footer}
    </MuiDialog>
  );
}
