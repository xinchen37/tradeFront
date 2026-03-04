import { useCallback } from 'react';
import toast from 'react-hot-toast';
import type { ToastOptions } from 'react-hot-toast';

type ToastType = 'default' | 'success' | 'error' | 'loading' | 'custom';

const toastMap = {
  default: toast,
  success: toast.success,
  error: toast.error,
  loading: toast.loading,
  custom: toast.custom,
} as const;

export const useToast = () => {
  const openToast = useCallback(
    (message: string, type: ToastType = 'default', opts?: ToastOptions) => {
      return toastMap[type](message, {
        ...opts,
        style: {
          ...opts?.style,
          fontSize: '14px',
          maxWidth: '300px',
          background: '#333',
          color: '#fff',
        },
      });
    },
    [],
  );

  return {
    openToast,
  };
};
