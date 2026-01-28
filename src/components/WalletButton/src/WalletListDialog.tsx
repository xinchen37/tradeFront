import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import IconBrandLabel from '@/assets/icons/icon-brand-label.svg?react';
import IconBrand from '@/assets/icons/icon-brand.svg?react';
import { walletConnectConfig } from '@/common';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';

export type WalletConnectBtn = (typeof walletConnectConfig)[number];

type Props = DialogProps & { onWalletSelect?(v: WalletConnectBtn): void };

export default function ConnectWalletDialog({ onWalletSelect, ...props }: Props) {
  return (
    <Dialog {...props}>
      <Box className="mb-8 flex w-[360px] items-center justify-center gap-x-1">
        <IconBrand className="h-6 w-6" />
        <IconBrandLabel className="h-10 w-20" />
      </Box>

      <Box className="flex flex-col gap-y-2">
        {walletConnectConfig.map((item, i) => (
          <Box
            className="bg-layer-dark flex cursor-pointer items-center gap-x-4 rounded-lg px-4 py-2"
            key={i}
            onClick={() => onWalletSelect?.(item)}
          >
            <Box component={'img'} src={item.icon} className="h-6 w-6" />
            <Typography variant="subtitle2">{item.name}</Typography>
          </Box>
        ))}
      </Box>
    </Dialog>
  );
}
