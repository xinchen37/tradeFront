import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function PortfolioHeader() {
  return (
    <Box className="flex items-end justify-between pt-8 pb-4">
      <Typography variant="h5" className="font-bold">
        Portfolio
      </Typography>
      <Box className="flex gap-x-2">
        <Button size="small" color="secondary">
          Deposit
        </Button>
        <Button size="small" color="tertiary">
          Withdraw
        </Button>
        <Button size="small" color="tertiary">
          Transfer
        </Button>
      </Box>
    </Box>
  );
}
