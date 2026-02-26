import { type PaletteOptions, createTheme } from '@mui/material';
import darkScrollbar from '@mui/material/darkScrollbar';

import { palette } from '@/theme/palette';
import { typography } from '@/theme/typography';

export const theme = createTheme({
  defaultColorScheme: 'dark',
  cssVariables: true,
  colorSchemes: {
    dark: {
      palette: palette as PaletteOptions,
    },
  },
  typography: {
    ...typography,
  },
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
          '&.Mui-disabled': {
            '--mui-palette-action-disabledBackground': 'var(--mui-palette-layer-main)',
            '--mui-palette-action-disabled': 'var(--mui-palette-text-secondary)',
          },
          '&.Mui-disabled.MuiButton-loading': {
            '--mui-palette-action-disabledBackground': 'var(--variant-containedBg)',
            '--mui-palette-action-disabled': 'var(--variant-containedColor)',
          },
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
          borderRadius: '16px',
          '.MuiDialogTitle-root': {
            height: '56px',
          },
        },
        paper: {
          padding: '0 16px 16px',
          backgroundImage: 'none',
          borderWidth: 1,
          borderColor: palette.layer.main,
          borderRadius: '16px',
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
          padding: '0 0',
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
          borderRadius: 8,
          maxWidth: 308,
          backgroundColor: palette.layer.dark,
        },
        arrow: {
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
          // borderRadius: 16,
        },
      },
      defaultProps: {
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'left',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        list: {
          backgroundColor: palette.layer.dark,
          padding: 0,
          borderRadius: 8,
          overflow: 'hidden',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: 12,
          fontWeight: 500,
          lineHeight: 1.28,
          color: palette.text.secondary,
          padding: '8px 16px',
          '&.Mui-selected,&.Mui-selected:hover': {
            backgroundColor: `var(--mui-palette-action-hover)`,
            color: palette.text.primary,
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: palette.layer.main,
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        tag: {
          border: `1px solid currentColor`,
          paddingInline: '2px',
          borderRadius: '4px',
          height: '16px',
          lineHeight: '16px',
        },
      },
    },
  },
});
