'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Badge,
  Box,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import useBoolean from 'src/hooks/use-boolean';
import { useCart } from 'src/contexts/cart-context';

import Iconify from 'src/components/iconify';

import { navItems } from './config-navigation';

export function Logo() {
  return (
    <Typography
      component={Link}
      href={paths.home}
      sx={{
        fontFamily: "Georgia, 'Times New Roman', serif",
        fontSize: 30,
        letterSpacing: '0.14em',
        color: 'text.primary',
        textDecoration: 'none',
        lineHeight: 1,
      }}
    >
      NESTA
    </Typography>
  );
}

export default function Header() {
  const pathname = usePathname();
  const drawer = useBoolean();
  const { count } = useCart();

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <Box component="header" sx={{ position: 'sticky', top: 0, zIndex: 1100 }}>
      <Box sx={{ bgcolor: 'grey.900', color: 'common.white', textAlign: 'center', py: 0.75 }}>
        <Typography variant="caption" sx={{ fontWeight: 600 }}>
          ارسال رایگان برای سفارش‌های بالای ۲۰ میلیون تومان
        </Typography>
      </Box>

      <Box
        sx={{
          bgcolor: 'rgba(247,242,234,0.92)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="xl">
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ height: 72 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <IconButton onClick={drawer.onTrue} sx={{ display: { md: 'none' } }} aria-label="منو">
                <Iconify icon="solar:hamburger-menu-linear" />
              </IconButton>
              <Logo />
            </Stack>

            <Stack direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
              {navItems.map((item, index) => (
                <Typography
                  key={index}
                  component={Link}
                  href={item.path}
                  variant="subtitle2"
                  sx={{
                    color: isActive(item.path) ? 'primary.main' : 'text.primary',
                    textDecoration: 'none',
                    pb: 0.5,
                    borderBottom: '2px solid',
                    borderColor: isActive(item.path) ? 'primary.main' : 'transparent',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {item.title}
                </Typography>
              ))}
            </Stack>

            <Stack direction="row" spacing={0.5}>
              <IconButton aria-label="جستجو">
                <Iconify icon="solar:magnifer-linear" />
              </IconButton>
              <IconButton aria-label="حساب کاربری" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                <Iconify icon="solar:user-circle-linear" />
              </IconButton>
              <IconButton component={Link} href={paths.cart} aria-label="سبد خرید">
                <Badge badgeContent={count} color="primary">
                  <Iconify icon="solar:bag-3-linear" />
                </Badge>
              </IconButton>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Drawer anchor="right" open={drawer.value} onClose={drawer.onFalse}>
        <Box sx={{ width: 280, p: 3 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
            <Logo />
            <IconButton onClick={drawer.onFalse} aria-label="بستن">
              <Iconify icon="solar:close-circle-linear" />
            </IconButton>
          </Stack>
          <List>
            {navItems.map((item) => (
              <ListItemButton
                key={item.path}
                component={Link}
                href={item.path}
                onClick={drawer.onFalse}
                selected={isActive(item.path)}
                sx={{ borderRadius: 2, mb: 0.5 }}
              >
                <ListItemText primary={item.title} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}
