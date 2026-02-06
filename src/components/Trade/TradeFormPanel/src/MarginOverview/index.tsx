import { Box, Typography } from '@mui/material';

type Props = {
  isLogin: boolean;
};
const MarginOverview = ({ isLogin }: Props) => {
  const isPosition = true;
  return (
    <Box className="flex flex-col gap-y-4">
      <Box className="flex justify-between">
        {isLogin && isPosition ? (
          <Typography variant="button">USD1 Cross</Typography>
        ) : (
          <Typography variant="button">Margin</Typography>
        )}
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Margin Ratio
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Maintenance Margin
        </Typography>
        <Box className="flex gap-x-1">
          <Typography variant="subtitle2" color="long">
            -
          </Typography>
        </Box>
      </Box>
      <Box className="flex justify-between">
        <Typography variant="subtitle2" color="textSecondary">
          Margin balance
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
export default MarginOverview;
