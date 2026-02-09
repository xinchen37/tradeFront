import { Box } from '@mui/material';
import Typography from '@mui/material/Typography';

type Props = {
  children?: React.ReactNode;
  text?: string;
  height?: string;
};
export default function NoTableData({ children, text = 'No data found', height = '150px' }: Props) {
  return (
    <>
      {children ? (
        children
      ) : (
        <Box className="flex w-full items-center justify-center" style={{ height: height }}>
          <Typography variant="body3" color="textDisabled" className="text-center">
            {text}
          </Typography>
        </Box>
      )}
    </>
  );
}
