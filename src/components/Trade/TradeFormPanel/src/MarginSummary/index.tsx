import { Box, Typography } from '@mui/material';

const MarginSummary = () => {
  return (
    <Box className="flex flex-col gap-y-4">
      <Box className="flex justify-between">
        <Typography variant="button">Margin</Typography>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Fee Rate
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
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
        </Box>
      </Box>
    </Box>
  );
};
export default MarginSummary;
