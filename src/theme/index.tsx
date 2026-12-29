'use client';

import { useMemo, type ReactNode } from 'react';
import { createTheme, ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material';

import { palette } from './palette';
import { typography } from './typography';
import { componentsOverrides } from './overrides';
import RightToLeft from './options/right-to-left';

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useMemo(() => {
    const base = createTheme({
      direction: 'rtl',
      palette,
      typography,
      shape: { borderRadius: 12 },
      breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1440 } },
    });
    base.components = componentsOverrides(base) as typeof base.components;
    return base;
  }, []);

  return (
    <RightToLeft>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </RightToLeft>
  );
}
