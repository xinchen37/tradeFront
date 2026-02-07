import type { ReactNode } from 'react';

import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField, { type TextFieldProps } from '@mui/material/TextField';

import IconClearTextField from '@/assets/icons/icon-clear-text-field.svg?react';
import type { InputNumberFormat } from '@/types/common';
import { inputNumberFormat } from '@/utils';

export type Props = {
  onChange?: (v: string) => void;
  numberOpts?: InputNumberFormat;
} & Omit<TextFieldProps<'outlined'>, 'variant' | 'onChange'>;

export default function ClearableTextfield({ slotProps, onChange, numberOpts, ...props }: Props) {
  return (
    <TextField
      {...props}
      onChange={(e) => {
        if (numberOpts) {
          const val = inputNumberFormat(e.target.value, numberOpts);
          onChange?.(val);
        } else {
          onChange?.(e.target.value);
        }
      }}
      variant="outlined"
      autoComplete="off"
      slotProps={{
        ...slotProps,
        input: {
          ...slotProps?.input,
          endAdornment: (
            <InputAdornment position="end">
              {props.value ? (
                <IconButton onClick={() => onChange?.('')}>
                  <IconClearTextField />
                </IconButton>
              ) : null}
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
