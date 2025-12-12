import { useState } from 'react';

export const StepList = {
  WalletList: 0,
  requestConnect: 1,
  requestPending: 2,
} as const;

export function useWallet() {
  const [step, setStep] = useState<EnumValue<typeof StepList> | null>(null);

  return { step, setStep };
}
