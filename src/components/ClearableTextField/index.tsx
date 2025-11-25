import type { ReactNode } from 'react';

import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField, { type TextFieldProps } from '@mui/material/TextField';

import IconClearTextField from '@/assets/icons/icon-clear-text-field.svg?react';

type Props = {
  onChange?: (v: string) => void;
} & Omit<TextFieldProps<'outlined'>, 'variant' | 'onChange'>;

export default function ClearableTextfield({ slotProps, onChange, ...props }: Props) {
  return (
    <TextField
      {...props}
      onChange={(e) => onChange?.(e.target.value)}
      variant="outlined"
      slotProps={{
        ...slotProps,
        input: {
          endAdornment: (
            <InputAdornment position="end">
              {props.value ? (
                <IconButton onClick={() => onChange?.('')}>
                  <IconClearTextField />
                </IconButton>
              ) : (
                <></>
              )}
              {
                // @ts-expect-error endAdornment
                slotProps?.input?.endAdornment as ReactNode | undefined
              }
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
