import type { TypographyVariantsOptions } from '@mui/material/styles';

export const fontFamily = ['"IBM Plex Sans"', '"Helvetica"', '"Arial"', 'sans-serif'].join(', ');

export const lineHeight = 1.28 as const;

declare module '@mui/material/styles' {
  interface TypographyVariants {
    tag: React.CSSProperties;
    body3: React.CSSProperties;
  }

  // allow configuration using `createTheme()`
  interface TypographyVariantsOptions {
    tag?: React.CSSProperties;
    body3?: React.CSSProperties;
  }
}

// Update the Typography's variant prop options
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    tag: true;
    body3: true;
  }
  interface TypographyClasses {
    tag: string;
    body3: true;
  }
}

export const typography: TypographyVariantsOptions = {
  fontFamily,
  body1: {
    fontSize: '16px',
    lineHeight,
  },
  body2: {
    fontSize: '14px',
    lineHeight,
  },
  body3: {
    fontSize: '12px',
    fontFamily,
    lineHeight,
    fontWeight: 400,
  },
  tag: {
    fontSize: '10px',
    fontFamily,
    lineHeight,
    fontWeight: 400,
  },
  button: {
    fontWeight: 700,
    fontSize: '14px',
    lineHeight,
    textTransform: 'none',
  },
  caption: {
    fontSize: '18px',
    lineHeight,
    fontWeight: 500,
  },
  subtitle1: {
    fontSize: '16px',
    lineHeight,
    fontWeight: 500,
  },
  subtitle2: {
    fontSize: '14px',
    lineHeight,
    fontWeight: 500,
  },
  h1: {
    lineHeight,
  },
  h2: {
    lineHeight,
  },
  h3: {
    lineHeight,
  },
  h4: {
    fontSize: '2rem',
    lineHeight,
  },
  // 24px
  h5: {
    lineHeight,
  },
  // 20px
  h6: {
    lineHeight,
  },
};
