import { createTheme } from '@mui/material';
import darkScrollbar from '@mui/material/darkScrollbar';

import { palette } from '@/theme/palette';
import { typography } from '@/theme/typography';

export const theme = createTheme({
  defaultColorScheme: 'dark',
  typography: {
    ...typography,
  },
  colorSchemes: {
    dark: {
      palette: palette,
    },
  },
  cssVariables: true,
  components: {
    MuiCssBaseline: {
      styleOverrides: (themeParam) => ({
        body: themeParam.palette.mode === 'dark' ? darkScrollbar() : null,
      }),
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-notchedOutline': {
            borderWidth: '1px !important;',
            borderRadius: '8px',
          },
          '& .MuiInputLabel-root': {
            fontWeight: '500',
            '&:not(.Mui-focused)': {
              color: palette.text?.disabled,
            },
          },
          '& .MuiInputBase-input': {
            //@ts-expect-error as SimplePaletteColorOptions
            caretColor: palette.primary.main,
            fontSize: '14px',
            fontWeight: '500',
            height: '23px',
          },
        },
      },
    },
    MuiButton: {
      defaultProps: {
        variant: 'contained',
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
        sizeLarge: {
          height: '40px',
          fontSize: '14px',
          minWidth: '176px',
        },
        sizeMedium: {
          minWidth: '133px',
          height: '32px',
        },
        sizeSmall: {
          fontSize: 12,
          fontWeight: '500',
          height: '24px',
          padding: '0 8px',
          minWidth: 0,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        root: {
          // '&': {
          //   backgroundColor: palette.background?.default,
          // },
        },
        paper: {
          padding: '0 16px 16px',
          backgroundImage: 'none',
          borderWidth: 1,
          borderColor: palette.text?.disabled,
          borderRadius: 16,
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          padding: '16px 0',
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '0 0px 16px',
        },
      },
    },
    MuiTooltip: {
      defaultProps: {
        arrow: true,
        placement: 'top',
      },
      styleOverrides: {
        tooltip: {
          fontSize: 12,
          fontWeight: 400,
          padding: 8,
          lineHeight: 1.28,
          maxWidth: 308,
          //@ts-expect-error as SimplePaletteColorOptions
          backgroundColor: palette.tertiary?.main,
        },
        arrow: {
          //@ts-expect-error as SimplePaletteColorOptions
          color: palette.tertiary?.main,
        },
      },
    },
    MuiTabs: {
      defaultProps: {
        textColor: 'secondary',
        indicatorColor: 'secondary',
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          '&:not(.Mui-selected)': {
            fontWeight: 500,
          },
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundImage: 'none',
        },
      },
      defaultProps: {
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'left',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          //@ts-expect-error default border color
          borderColor: palette.layer.main,
        },
      },
    },
  },
});
