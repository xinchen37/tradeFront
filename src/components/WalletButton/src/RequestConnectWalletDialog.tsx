import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';

import Dialog, { type Props as DialogProps } from '@/components/Dialog';

import { StepList } from '../useWallet';

type Props = DialogProps & {
  onRequest(): void;
  loading: boolean;
  step: EnumValue<typeof StepList> | null;
};

export default function RequestConnectWalletDialog({ onRequest, step, loading, ...props }: Props) {
  return (
    <Dialog
      {...props}
      title={'Connect Wallet'}
      footer={
        <Button size="large" loading={loading} onClick={onRequest}>
          Send Requests
        </Button>
      }
    >
      <Box className="flex w-90 flex-col gap-y-8 p-4">
        <Typography variant="body2">
          You will receive 2 signature requests. Signing is free and will not trigger any
          transaction(s).
        </Typography>
        <Box className="flex gap-x-4">
          <Box className="bg-layer-dark relative flex h-6 w-6 items-center justify-center rounded-full">
            {step === StepList.requestConnect && (
              <CircularProgress size={24} className="absolute top-0 left-0" />
            )}

            <Typography variant="body3" className="font-bold">
              1
            </Typography>
          </Box>
          <Box className="flex flex-col gap-y-2">
            <Typography variant="subtitle1" className="font-bold">
              Verify ownership
            </Typography>
            <Typography variant="body3" color="textSecondary">
              Confirm you are the owner of this wallet
            </Typography>
          </Box>
        </Box>
        <Box className="flex gap-x-4">
          <Box className="bg-layer-dark relative flex h-6 w-6 items-center justify-center rounded-full">
            {step === StepList.requestPending && (
              <CircularProgress size={24} className="absolute top-0 left-0" />
            )}
            <Typography variant="body3" className="font-bold">
              2
            </Typography>
          </Box>
          <Box className="flex flex-col gap-y-2">
            <Typography variant="subtitle1" className="font-bold">
              Enable Trading
            </Typography>
            <Typography variant="body3" color="textSecondary">
              Enable secure access to our API for lightning quick trading
            </Typography>
          </Box>
        </Box>
      </Box>
    </Dialog>
  );
}
