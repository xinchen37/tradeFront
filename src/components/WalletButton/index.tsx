import Button, { type ButtonProps } from '@mui/material/Button';

import RequestConnectWalletDialog from './src/RequestConnectWalletDialog';
import RequestPending from './src/RequestPending';
import WalletListDialog from './src/WalletListDialog';
import { StepList, useWallet } from './useWallet';

export default function WalletButton({ children, ...props }: Omit<ButtonProps, 'onClick'>) {
  const { step, setStep } = useWallet();

  return (
    <>
      <Button {...props} onClick={() => setStep(StepList.WalletList)}>
        {children ?? 'Connect Wallet'}
      </Button>
      <WalletListDialog
        open={step === StepList.WalletList}
        onClose={() => setStep(null)}
        onWalletSelect={() => setStep(StepList.requestConnect)}
      />
      <RequestConnectWalletDialog
        open={step === StepList.requestConnect}
        onClose={() => setStep(null)}
        onRequest={() => setStep(StepList.requestPending)}
      />
      <RequestPending open={step === StepList.requestPending} onClose={() => setStep(null)} />
    </>
  );
}
