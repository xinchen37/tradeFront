import type { PropsWithChildren } from 'react';

import { Button } from '@mui/material';

import { useWallet } from './useWallet';

export default function ConnectWalletButton({ children }: PropsWithChildren) {
  const { handleConnectWallet } = useWallet();

  return (
    <Button size="medium" onClick={handleConnectWallet}>
      {children ?? 'Connect Wallet'}
    </Button>
  );
}
