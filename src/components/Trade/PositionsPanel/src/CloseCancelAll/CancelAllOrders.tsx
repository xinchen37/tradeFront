import { useCallback, useState } from 'react';

import { Checkbox, FormControlLabel, FormGroup } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

// import { MARGIN_TYPE } from '@/common/trade';
import { orderCancelAll } from '@/api/order';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useToast } from '@/hooks/ui/useToast';
import { useTradeOrder } from '@/stores/useTradeOrder';

type Props = DialogProps & {
  onFinish?(): void;
  onCancel(): void;
};

const useCancelAllOrders = ({ onFinish }: { onFinish?(): void }) => {
  const [loading, setLoading] = useState(false);
  const { cancelAllOrderNoConfirmed, setCancelAllOrderNoConfirmed } = useTradeOrder();

  const { openToast } = useToast();

  const handleConfirm = useCallback(async () => {
    try {
      setLoading(true);
      await orderCancelAll({});
      onFinish?.();
    } catch (error) {
      const err = error as ServerError;
      const msg = err?.message || err.msg;
      openToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  }, [onFinish, openToast]);
  return {
    handleConfirm,
    setCancelAllOrderNoConfirmed,
    cancelAllOrderNoConfirmed,
    loading,
  };
};

export function CancelAllOrdersDialog({ onFinish, onCancel, ...props }: Props) {
  const { handleConfirm, loading, cancelAllOrderNoConfirmed, setCancelAllOrderNoConfirmed } =
    useCancelAllOrders({ onFinish });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCancelAllOrderNoConfirmed(event.target.checked);
  };

  return (
    <Dialog
      {...props}
      title={`Cancel All Orders`}
      footer={
        <Box className="flex gap-x-4">
          <Button size="large" onClick={onCancel} color="tertiary">
            Cancel
          </Button>
          <Button size="large" loading={loading} onClick={handleConfirm}>
            Confirm
          </Button>
        </Box>
      }
    >
      <Box className="flex w-90 flex-col gap-y-4 py-4">
        <Typography variant="body3">Are you sure to cancel all orders?</Typography>

        <Box>
          <FormGroup>
            <FormControlLabel
              sx={(t) => {
                return {
                  marginLeft: '-6px',
                  color: t.palette.text.secondary,
                  '& .MuiCheckbox-root': {
                    borderRadius: '50%',
                  },
                  '& .MuiCheckbox-root.Mui-checked + .MuiFormControlLabel-label': {
                    color: '#fff',
                  },
                };
              }}
              control={
                <Checkbox
                  checked={cancelAllOrderNoConfirmed}
                  onChange={handleChange}
                  icon={
                    <Box
                      sx={(t) => {
                        return {
                          borderColor: t.palette.layer.light,
                        };
                      }}
                      className="h-5 w-5 rounded-full border-2"
                    />
                  }
                  checkedIcon={
                    <Box
                      className="flex h-5 w-5 items-center justify-center rounded-full border-2"
                      sx={(t) => {
                        return {
                          borderColor: t.palette.primary.main,
                        };
                      }}
                    >
                      <Box
                        className="h-2.5 w-2.5 rounded-full"
                        sx={(t) => {
                          return {
                            backgroundColor: t.palette.primary.main,
                          };
                        }}
                      />
                    </Box>
                  }
                />
              }
              label="Don‘t remind me again"
            />
          </FormGroup>
        </Box>
      </Box>
    </Dialog>
  );
}

export const CancelAllOrdersBtn = () => {
  const [open, setOpen] = useState(false);
  const { handleConfirm, loading, cancelAllOrderNoConfirmed } = useCancelAllOrders({});

  const handleCancel = async () => {
    if (cancelAllOrderNoConfirmed) {
      await handleConfirm();
    } else {
      setOpen(true);
    }
  };
  return (
    <>
      <Button
        color="tertiary"
        size="small"
        className="text-text-primary"
        loading={loading}
        onClick={handleCancel}
      >
        Cancel All
      </Button>

      <CancelAllOrdersDialog
        open={open}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};
