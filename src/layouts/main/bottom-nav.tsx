'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Badge, Box, Stack, Typography } from '@mui/material';

import { useCart } from 'src/contexts/cart-context';

import Iconify from 'src/components/iconify';

import { bottomNavItems } from './config-navigation';

export default function BottomNav() {
  const pathname = usePathname();
  const { count } = useCart();
  const isActive = (path: string) => (path === '/' ? pathname === '/' : pathname.startsWith(path));

  return (
    <Box
      component="nav"
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'fixed',
        bottom: 0,
        insetInline: 0,
        zIndex: 1100,
        bgcolor: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid',
        borderColor: 'divider',
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <Stack direction="row">
        {bottomNavItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Stack
              key={item.path}
              component={Link}
              href={item.path}
              alignItems="center"
              spacing={0.25}
              sx={{
                flex: 1,
                py: 1.25,
                color: active ? 'primary.main' : 'text.secondary',
                textDecoration: 'none',
              }}
            >
              {item.title === 'سبد خرید' ? (
                <Badge badgeContent={count} color="primary">
                  <Iconify icon={item.icon} width={24} />
                </Badge>
              ) : (
                <Iconify icon={item.icon} width={24} />
              )}
              <Typography variant="caption" sx={{ fontWeight: active ? 800 : 500, fontSize: 11 }}>
                {item.title}
              </Typography>
              {active && <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: 'primary.main' }} />}
            </Stack>
          );
        })}
      </Stack>
    </Box>
  );
}
