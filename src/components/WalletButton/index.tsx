import Button, { type ButtonProps } from '@mui/material/Button';

import RequestConnectWalletDialog from './src/RequestConnectWalletDialog';
import RequestPending from './src/RequestPending';
import WalletListDialog from './src/WalletListDialog';
import { StepList, useWallet } from './useWallet';

export default function WalletButton({ children, ...props }: Omit<ButtonProps, 'onClick'>) {
  const { step, setStep, selectWallet, walletConnect } = useWallet();

  return (
    <>
      <Button {...props} onClick={() => setStep(StepList.WalletList)}>
        {children ?? 'Connect Wallet'}
      </Button>
      <WalletListDialog
        open={step === StepList.WalletList}
        onClose={() => setStep(null)}
        onWalletSelect={(wallet) => selectWallet({ wallet })}
      />
      <RequestConnectWalletDialog
        open={step === StepList.requestConnect}
        onClose={() => setStep(null)}
        onRequest={walletConnect}
      />
      <RequestPending open={step === StepList.requestPending} onClose={() => setStep(null)} />
    </>
  );
}
