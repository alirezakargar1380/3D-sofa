'use client';

import rtlPlugin from 'stylis-plugin-rtl';
import type { ReactNode } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';

export default function RightToLeft({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ key: 'mui-rtl', stylisPlugins: [rtlPlugin] }}>
      {children}
    </AppRouterCacheProvider>
  );
}
