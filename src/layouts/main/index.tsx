import type { ReactNode } from 'react';
import { Box } from '@mui/material';

import Header from './header';
import Footer from './footer';
import BottomNav from './bottom-nav';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      <Footer />
      <BottomNav />
    </Box>
  );
}
