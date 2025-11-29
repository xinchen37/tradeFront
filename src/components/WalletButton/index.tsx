import Button, { type ButtonProps } from '@mui/material/Button';

import { useWallet } from './useWallet';

export default function WalletButton({ children, ...props }: Omit<ButtonProps, 'onClick'>) {
  const { handleConnectWallet } = useWallet();

  return (
    <Button {...props} onClick={handleConnectWallet}>
      {children ?? 'Connect Wallet'}
    </Button>
  );
}
