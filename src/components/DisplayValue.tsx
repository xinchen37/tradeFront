import { Typography } from '@mui/material';

type Props = {
  placeholder?: string;
  value?: string | number;
  color?: string;
  children?: React.ReactNode;
};
export default function DisplayValue({ placeholder = '-', value, color, children }: Props) {
  return (
    <Typography variant="subtitle2" color={color} className="text-[14px] font-medium">
      {value ? children : placeholder}
    </Typography>
  );
}
