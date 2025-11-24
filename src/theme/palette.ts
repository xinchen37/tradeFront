// import type { ButtonPropsColorOverrides } from '@mui/material/Button';
import type { PaletteColor, PaletteColorOptions, PaletteOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface PaletteOptions {
    long: PaletteColorOptions;
    short: PaletteColorOptions;
    tertiary: PaletteColorOptions;
  }
  interface Palette {
    tertiary: PaletteColor;
    long: PaletteColor;
    short: PaletteColor;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    long: true;
    short: true;
    tertiary: true;
  }
}

export const palette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: '#FDDF1C',
    dark: '#EDC405',
  },
  secondary: {
    main: '#FFFFFF',
    dark: '#DCDCDC',
  },
  tertiary: {
    main: '#333333',
    dark: '#262626',
  },
  success: {
    main: '#2ABF5C',
  },
  error: {
    main: '#FF507E',
  },
  text: {
    primary: '#fff',
    secondary: '#999999',
    disabled: '#666666',
  },
  background: {
    default: '#111111',
    paper: '#111111',
  },
  action: {
    disabledOpacity: 0.2,
    selected: '#FDDF1C',
  },
  long: {
    main: '#30D968',
    dark: '#2ABF5C',
    contrastText: '#111111',
  },
  short: {
    main: '#FF507E',
    dark: '#CC4065',
    contrastText: '#111111',
  },
};
