import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import IconBrandLabel from '@/assets/icons/icon-brand-label.svg?react';
import IconBrand from '@/assets/icons/icon-brand.svg?react';
import IconMetaMask from '@/assets/icons/icon-metamask.svg';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';

type Props = DialogProps & { onWalletSelect?(v: number): void };

export default function ConnectWalletDialog({ onWalletSelect, ...props }: Props) {
  return (
    <Dialog {...props}>
      <Box className="mb-8 flex w-[360px] items-center justify-center gap-x-1">
        <IconBrand className="h-6 w-6" />
        <IconBrandLabel className="h-10 w-20" />
      </Box>

      <Box className="flex flex-col gap-y-2">
        {Array(5)
          .fill(0)
          .map((_, i) => (
            <Box
              className="bg-layer-dark flex cursor-pointer items-center gap-x-4 rounded-lg px-4 py-2"
              key={i}
              onClick={() => onWalletSelect?.(i)}
            >
              <Box component={'img'} src={IconMetaMask} className="h-6 w-6" />
              <Typography variant="subtitle2">MetaMask</Typography>
            </Box>
          ))}
      </Box>
    </Dialog>
  );
}
