import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

type Props<T = number> = {
  options: { [x: string]: T };
  value: T;
  onChange(v: T): void;
};

export default function TimeRangeSelector<T>({ value, options, onChange }: Props<T>) {
  return (
    <Box className="flex items-center gap-x-2">
      {Object.entries(options).map(([label, v]) => (
        <Typography
          className="cursor-pointer"
          variant="body2"
          color={value === v ? 'textPrimary' : 'textSecondary'}
          onClick={() => onChange(v)}
          key={label}
        >
          {label}
        </Typography>
      ))}
    </Box>
  );
}
