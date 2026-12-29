import type { Theme, Components } from '@mui/material/styles';

export function componentsOverrides(theme: Theme): Components<Theme> {
  return {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: theme.palette.background.default },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 22, minHeight: 44 },
        sizeLarge: { minHeight: 52, paddingInline: 30, fontSize: 16 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: '0 1px 2px rgba(43,33,24,0.04)',
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 999, fontWeight: 600 } },
    },
    MuiTextField: { defaultProps: { variant: 'outlined' } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 14, backgroundColor: theme.palette.background.paper },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: '14px !important',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: 'none',
          '&:before': { display: 'none' },
        },
      },
    },
    MuiPaginationItem: {
      styleOverrides: { root: { borderRadius: 10, fontWeight: 600 } },
    },
  };
}
