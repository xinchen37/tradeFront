import { Box, Typography } from '@mui/material';

const OrderSummary = () => {
  return (
    <Box className="flex flex-col gap-y-4 py-4">
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Margin
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
          <Typography variant="subtitle2">/</Typography>
          <Typography variant="subtitle2" color="short">
            -
          </Typography>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Max
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
          <Typography variant="subtitle2">/</Typography>
          <Typography variant="subtitle2" color="short">
            -
          </Typography>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Liq. Price
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
          <Typography variant="subtitle2">/</Typography>
          <Typography variant="subtitle2" color="short">
            -
          </Typography>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Fee Rate
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
          <Typography variant="subtitle2">/</Typography>
          <Typography variant="subtitle2" color="short">
            -
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
export default OrderSummary;
