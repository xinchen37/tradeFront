// import type { ButtonPropsColorOverrides } from '@mui/material/Button';
import type { PaletteColor, PaletteColorOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface PaletteOptions {
    long: PaletteColorOptions;
    short: PaletteColorOptions;
    tertiary: PaletteColorOptions;
    layer: PaletteColorOptions;
  }
  interface Palette {
    tertiary: PaletteColor;
    long: PaletteColor;
    short: PaletteColor;
    layer: PaletteColor;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsColorOverrides {
    long: true;
    short: true;
    tertiary: true;
    layer: true;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    long: true;
    short: true;
    tertiary: true;
    layer: true;
  }
}

export const palette = {
  mode: 'dark',
  primary: {
    main: '#FDDF1C',
    dark: '#cab216',
    contrastText: '#111111',
  },
  secondary: {
    main: '#FFFFFF',
    dark: '#cccccc',
  },
  tertiary: {
    main: '#333333',
    dark: '#292929',
    contrastText: '#FFFFFF',
  },
  success: {
    main: '#30D968',
  },
  error: {
    main: '#FF507E',
  },
  text: {
    primary: '#fff',
    secondary: '#999999',
    disabled: '#666666',
  },
  layer: {
    light: '#999999',
    main: '#666666',
    dark: '#333333',
    contrastText: '#111111',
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
    dark: '#26ae53',
    contrastText: '#111111',
  },
  short: {
    main: '#FF507E',
    dark: '#cc4065',
    contrastText: '#111111',
  },
};
