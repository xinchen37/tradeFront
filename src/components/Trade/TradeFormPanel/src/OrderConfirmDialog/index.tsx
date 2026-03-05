import { memo, useMemo, useState } from 'react';

import { Checkbox, Divider, FormControlLabel, FormGroup } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useTradePerpSymbol } from '@/hooks/market/usePerpSymbol';
import { useTradeOrder } from '@/stores/useTradeOrder';
import { Decimal, formatNumber } from '@/utils/number';

type Props = DialogProps & {
  side?: 'long' | 'short';
  lever: number;
  price: string;
  size: string;
  stopPrice: string;
  liqPrice: string | null;
  takeProfit: string;
  stopLoss: string;
  marginAmt: string;
  isTpSp: boolean;
  handelOpenOrder: () => Promise<void>; // 下单
  onFinish?(): void;
};

function OrderConfirmDialog({
  side,
  lever,
  price,
  stopPrice,
  marginAmt,
  liqPrice,
  takeProfit,
  stopLoss,
  size,
  isTpSp,
  handelOpenOrder,
  onFinish,
  ...props
}: Props) {
  const [loading, setLoading] = useState(false);
  const { orderNoConfirmed, setOrderNoConfirmed } = useTradeOrder();

  const { amountDecimal, priceDecimal, quantityDecimal, symbol, perpSymbolInfo } =
    useTradePerpSymbol();

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setOrderNoConfirmed(event.target.checked);
  };

  const isLong = useMemo(() => side === 'long', [side]);

  const orderValue = useMemo(() => {
    const amt = Decimal.mul(size || '0', price || '0').toFixed();
    return amt;
  }, [price, size]);

  const handleConfirm = async () => {
    try {
      setLoading(true);
      await handelOpenOrder();
      onFinish?.();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog
      {...props}
      title={`Order Confirmation`}
      footer={
        <Button
          size="large"
          color={isLong ? 'long' : 'short'}
          loading={loading}
          onClick={handleConfirm}
        >
          Confirm
        </Button>
      }
    >
      <Box className="flex w-90 flex-col gap-y-4 py-4">
        <Box className="flex flex-col gap-y-4">
          <Box className="gpa-x-2 flex justify-between">
            <Typography variant="body2">{symbol}</Typography>
            <Typography variant="body2" color={isLong ? 'long' : 'short'}>
              {isLong ? 'Buy/Long' : 'Sell/Short'} {lever}x
            </Typography>
          </Box>

          <Box className="gpa-x-2 flex justify-between font-medium">
            <Typography variant="body2" color="textSecondary">
              Size
            </Typography>
            <Typography variant="body2">
              {formatNumber(size || '0', { decimals: quantityDecimal })} {perpSymbolInfo?.tradeCoin}
            </Typography>
          </Box>

          {isTpSp && (
            <Box className="gpa-x-2 flex justify-between">
              <Typography variant="body2" color="textSecondary">
                Stop Price
              </Typography>
              <Typography variant="body2">
                {formatNumber(stopPrice || '0', { decimals: priceDecimal })}{' '}
                {perpSymbolInfo?.settleCoin}
              </Typography>
            </Box>
          )}

          <Box className="gpa-x-2 flex justify-between">
            <Typography variant="body2" color="textSecondary">
              Price
            </Typography>
            <Typography variant="body2">
              {formatNumber(price || '0', { decimals: priceDecimal })} {perpSymbolInfo?.settleCoin}
            </Typography>
          </Box>

          {isTpSp && (
            <Box className="gpa-x-2 flex justify-between">
              <Typography variant="body2" color="textSecondary">
                Take Profit
              </Typography>
              <Typography variant="body2">
                Mark ≥ {formatNumber(takeProfit || '0', { decimals: amountDecimal })}{' '}
                {perpSymbolInfo?.settleCoin}
              </Typography>
            </Box>
          )}

          {isTpSp && (
            <Box className="gpa-x-2 flex justify-between">
              <Typography variant="body2" color="textSecondary">
                Stop Loss
              </Typography>
              <Typography variant="body2">
                Mark ≤ {formatNumber(stopLoss || '0', { decimals: amountDecimal })}{' '}
                {perpSymbolInfo?.settleCoin}
              </Typography>
            </Box>
          )}

          <Divider />

          <Box className="gpa-x-2 flex justify-between">
            <Typography variant="body2" color="textSecondary">
              Margin
            </Typography>
            <Typography variant="body2">
              {formatNumber(marginAmt || '0', { decimals: amountDecimal })}{' '}
              {perpSymbolInfo?.settleCoin}
            </Typography>
          </Box>

          <Box className="gpa-x-2 flex justify-between">
            <Typography variant="body2" color="textSecondary">
              Order Value
            </Typography>
            <Typography variant="body2">
              {formatNumber(orderValue || '0', { decimals: amountDecimal })}{' '}
              {perpSymbolInfo?.settleCoin}
            </Typography>
          </Box>

          <Box className="gpa-x-2 flex justify-between">
            <Typography variant="body2" color="textSecondary">
              Est. Liq. Price
            </Typography>
            <Typography variant="body2">
              {formatNumber(liqPrice || '0', { decimals: priceDecimal })}{' '}
              {perpSymbolInfo?.settleCoin}
            </Typography>
          </Box>
        </Box>

        <Box className="flex-col gap-y-4">
          <Box>
            <FormGroup>
              <FormControlLabel
                sx={(t) => {
                  return {
                    color: t.palette.text.secondary,
                    '& .MuiCheckbox-root': {
                      borderRadius: '50%',
                    },
                    '& .MuiCheckbox-root.Mui-checked + .MuiFormControlLabel-label': {
                      color: '#fff',
                    },
                    marginLeft: '-6px',
                    marginRight: 0,
                  };
                }}
                control={
                  <Checkbox
                    checked={orderNoConfirmed}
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
      </Box>
    </Dialog>
  );
}

export default memo(OrderConfirmDialog);
