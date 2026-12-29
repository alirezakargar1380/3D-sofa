'use client';

import Link from 'next/link';
import { m } from 'framer-motion';
import { Box, Button, Card, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { products } from 'src/data/products';
import { fToman } from 'src/utils/format-number';
import { useCart } from 'src/contexts/cart-context';

import Image from 'src/components/image';
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';
import { MotionViewport, varFade } from 'src/components/animate';

// ----------------------------------------------------------------------

const stats = [
  { value: '۲۵ هزار+', label: 'خانه خوشحال' },
  { value: '۱۰ سال', label: 'گارانتی' },
  { value: '۴.۹', label: 'امتیاز مشتریان' },
];

export default function HomeHero() {
  const featured = products[0];
  const { addItem } = useCart();

  return (
    // <MotionViewport>
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 4, md: 6 },
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1.15fr' },
        }}
      >
        <m.div variants={varFade().inUp}>
          <Stack spacing={3} alignItems="flex-start">
            <Label color="primary">— کالکشن جدید ۱۴۰۵</Label>
            <Typography variant="h1" sx={{ fontSize: { xs: 34, sm: 44, md: 56 }, lineHeight: 1.35 }}>
              در آسایش فرو برو،
              <br />
              ساخته‌شده برای خانه
            </Typography>
            <Typography color="text.secondary" sx={{ fontSize: 17, maxWidth: 480 }}>
              مبلمان دست‌ساز با پارچه‌های باکیفیت و طراحی ماندگار؛ سفارشی ساخته می‌شود و تا در
              خانه‌تان تحویل داده می‌شود.
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
              <Button
                component={Link}
                href={paths.shop}
                variant="contained"
                color="primary"
                size="large"
                endIcon={<Iconify icon="solar:arrow-left-linear" width={19} />}
              >
                خرید مبل
              </Button>
              <Button component={Link} href={paths.shop} variant="outlined" color="inherit" size="large">
                مشاهده کالکشن‌ها
              </Button>
            </Stack>
            <Stack direction="row" spacing={{ xs: 3, md: 5 }} sx={{ pt: 1 }}>
              {stats.map((stat) => (
                <Box key={stat.label}>
                  <Typography variant="h5">{stat.value}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Stack>
        </m.div>

        <m.div variants={varFade().inUp}>
          <Box sx={{ position: 'relative' }}>
            <Image src={featured.image} alt={featured.name} ratio="4/3" priority sx={{ borderRadius: 5 }} />
            <Card
              sx={{
                position: 'absolute',
                bottom: 18,
                insetInlineStart: 18,
                p: 2,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                borderRadius: 4,
                boxShadow: '0 18px 36px -14px rgba(43,33,24,.3)',
              }}
            >
              <Box
                component={Link}
                href={paths.product.details(featured.slug)}
                sx={{ color: 'inherit', textDecoration: 'none' }}
              >
                <Typography variant="subtitle2">{featured.name}</Typography>
                <Typography variant="subtitle1" color="primary.main">
                  {fToman(featured.price)}
                </Typography>
              </Box>
              <Button variant="contained" color="primary" size="small" onClick={() => addItem(featured)}>
                خرید کنید
              </Button>
            </Card>
          </Box>
        </m.div>
      </Box>
    // </MotionViewport>
  );
}
