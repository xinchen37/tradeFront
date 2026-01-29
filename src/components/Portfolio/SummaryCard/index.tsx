import { Typography } from '@mui/material';
import Box from '@mui/material/Box';

export default function Statistics() {
  return (
    <>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2">Total Account Assets</Typography>
        <Typography variant="h4" className="font-bold">
          1,200.00 USD1
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          Total PnL
        </Typography>
        <Typography variant="h6" className="font-medium">
          +$0.00
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          14D Volume
        </Typography>
        <Typography variant="h6" className="font-medium">
          +$0.00
        </Typography>
      </Box>
      <Box className="flex flex-col gap-y-2">
        <Typography variant="subtitle2" color="textSecondary">
          Total Volume
        </Typography>
        <Typography variant="h6" className="font-medium">
          +$0.00
        </Typography>
      </Box>
    </>
  );
}
