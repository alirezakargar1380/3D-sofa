'use client';

import Link from 'next/link';
import { m } from 'framer-motion';
import { Avatar, Box, Button, Card, Divider, Rating, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { products } from 'src/data/products';
import { fToman } from 'src/utils/format-number';
import { useCart } from 'src/contexts/cart-context';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import { MotionViewport, varFade } from 'src/components/animate';

// ----------------------------------------------------------------------

const stats = [
  { value: '۲۵ هزار+', label: 'خانه خوشحال' },
  { value: '۱۰ سال', label: 'گارانتی' },
  { value: '۴.۹', label: 'امتیاز مشتریان', star: true },
];

const trustItems = [
  { icon: 'solar:delivery-bold-duotone', title: 'ارسال رایگان', caption: 'به سراسر کشور' },
  { icon: 'solar:shield-check-bold-duotone', title: '۱۰ سال گارانتی', caption: 'پشتیبانی واقعی' },
  { icon: 'solar:refresh-circle-bold-duotone', title: '۳۰ روز بازگشت', caption: 'بدون قید و شرط' },
  { icon: 'solar:sofa-bold-duotone', title: 'ساخت سفارشی', caption: 'انتخاب پارچه و رنگ' },
];

const swatches = ['#EFE6D8', '#B85C38', '#7D8F69', '#26324B'];
const avatarColors = ['#B85C38', '#7D8F69', '#8A6D4F', '#26324B', '#D98B63'];

export default function HomeHero() {
  const featured = products[0];
  const { addItem } = useCart();

  return (
    <MotionViewport>
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 5, md: 7 },
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: '1.05fr 1fr' },
        }}
      >
        {/* Text column (RTL start = right) */}
        <m.div variants={varFade().inUp}>
          <Stack spacing={3} alignItems="flex-start">
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{
                px: 2,
                py: 0.75,
                borderRadius: 999,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
              }}
            >
              <Iconify icon="solar:stars-bold-duotone" width={18} sx={{ color: 'primary.main' }} />
              <Typography variant="subtitle2">کالکشن جدید ۱۴۰۵</Typography>
            </Stack>

            <Typography
              variant="h1"
              sx={{ fontSize: { xs: 36, sm: 48, md: 62 }, lineHeight: 1.3, fontWeight: 800 }}
            >
              در{' '}
              <Box component="span" sx={{ color: 'primary.main', position: 'relative' }}>
                آسایش
                <Box
                  component="svg"
                  viewBox="0 0 120 12"
                  preserveAspectRatio="none"
                  sx={{ position: 'absolute', insetInlineStart: 0, bottom: -4, width: 1, height: 10 }}
                >
                  <path
                    d="M2 9 Q 60 1 118 7"
                    fill="none"
                    stroke="#B85C38"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </Box>
              </Box>{' '}
              فرو برو،
              <br />
              ساخته‌شده برای <Box component="span" sx={{ color: 'primary.main' }}>خانه</Box>
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: 17, lineHeight: 2, maxWidth: 520 }}>
              مبل‌هایی با طراحی ماندگار، پارچه‌های بافت‌دار باکیفیت و ساخت سفارشی؛ جایی برای
              آرامش، دورهمی و زندگی روزمره شما.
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
              <Button
                component={Link}
                href={paths.shop}
                variant="outlined"
                color="inherit"
                size="large"
                endIcon={<Iconify icon="solar:arrow-left-linear" width={19} />}
              >
                مشاهده کالکشن‌ها
              </Button>
            </Stack>

            <Stack
              direction="row"
              spacing={{ xs: 2.5, md: 4 }}
              divider={<Divider orientation="vertical" flexItem />}
              sx={{ pt: 1 }}
            >
              {stats.map((stat) => (
                <Box key={stat.label}>
                  <Stack direction="row" alignItems="center" spacing={0.75}>
                    {stat.star && (
                      <Iconify icon="solar:star-bold" width={20} sx={{ color: 'warning.main' }} />
                    )}
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>
                      {stat.value}
                    </Typography>
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Stack direction="row" alignItems="center" spacing={2}>
              <Stack direction="row" sx={{ '& > *': { marginInlineStart: '-10px' } }}>
                {avatarColors.map((color, index) => (
                  <Avatar
                    key={color}
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: color,
                      border: '2px solid #F7F2EA',
                      fontSize: 14,
                      zIndex: avatarColors.length - index,
                    }}
                  >
                    {['س', 'ع', 'م', 'ن', 'ر'][index]}
                  </Avatar>
                ))}
              </Stack>
              <Box>
                <Rating value={5} readOnly size="small" />
                <Typography variant="caption" color="text.secondary" display="block">
                  بیش از ۱۲٬۰۰۰ دیدگاه از مشتریان نستا
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </m.div>

        {/* Arch image column */}
        <m.div variants={varFade().inUp}>
          <Box sx={{ position: 'relative', px: { xs: 1, md: 2 } }}>
            {/* offset arch outline + dots */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                transform: 'translate(-14px, -14px)',
                border: '1.5px solid',
                borderColor: 'primary.light',
                borderRadius: '999px 999px 16px 16px',
                pointerEvents: 'none',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                top: -18,
                insetInlineEnd: -6,
                width: 110,
                height: 70,
                backgroundImage: 'radial-gradient(#D98B63 1.6px, transparent 1.6px)',
                backgroundSize: '14px 14px',
                opacity: 0.55,
                pointerEvents: 'none',
              }}
            />

            <Image
              src={featured.image}
              alt={featured.name}
              ratio="4/4.4"
              priority
              sx={{ borderRadius: '999px 999px 16px 16px' }}
            />

            {/* circular badge */}
            <Box
              sx={{
                position: 'absolute',
                top: 26,
                insetInlineStart: { xs: 0, md: -18 },
                width: 104,
                height: 104,
                borderRadius: '50%',
                bgcolor: 'grey.900',
                color: 'common.white',
                display: { xs: 'none', sm: 'flex' },
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 0.25,
                textAlign: 'center',
                boxShadow: '0 16px 32px -12px rgba(43,33,24,.45)',
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                ساخت سفارشی
              </Typography>
              <Iconify icon="solar:stars-bold-duotone" width={18} sx={{ color: 'primary.light' }} />
              <Typography variant="caption" sx={{ fontWeight: 700 }}>
                ارسال رایگان
              </Typography>
            </Box>

            {/* swatches card */}
            <Card
              sx={{
                position: 'absolute',
                top: { xs: 16, md: 84 },
                insetInlineEnd: { xs: 0, md: -34 },
                p: 2,
                borderRadius: 2,
                boxShadow: '0 18px 36px -14px rgba(43,33,24,.3)',
              }}
            >
              <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
                رنگ دلخواهت را انتخاب کن
              </Typography>
              <Stack direction="row" spacing={1}>
                {swatches.map((color) => (
                  <Box
                    key={color}
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      bgcolor: color,
                      border: '2px solid #FFFFFF',
                      boxShadow: '0 2px 8px rgba(43,33,24,.25)',
                    }}
                  />
                ))}
              </Stack>
            </Card>

            {/* product card */}
            <Card
              sx={{
                position: 'absolute',
                bottom: 22,
                insetInlineStart: { xs: 8, md: -30 },
                p: 1.75,
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                borderRadius: 2,
                boxShadow: '0 18px 36px -14px rgba(43,33,24,.3)',
              }}
            >
              <Image
                src={featured.image}
                alt={featured.name}
                ratio="1/1"
                sx={{ width: 76, flexShrink: 0, borderRadius: 1.5 }}
              />
              <Box>
                <Typography
                  component={Link}
                  href={paths.product.details(featured.slug)}
                  variant="subtitle2"
                  sx={{ color: 'inherit', textDecoration: 'none', display: 'block' }}
                >
                  {featured.name}
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                  {fToman(featured.price)}
                </Typography>
                {featured.oldPrice && (
                  <Typography
                    variant="caption"
                    color="text.disabled"
                    sx={{ textDecoration: 'line-through', display: 'block' }}
                  >
                    {fToman(featured.oldPrice)}
                  </Typography>
                )}
                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  onClick={() => addItem(featured)}
                  sx={{ mt: 0.75, minHeight: 34 }}
                >
                  خرید کنید
                </Button>
              </Box>
            </Card>
          </Box>
        </m.div>
      </Box>

      {/* trust strip */}
      <m.div variants={varFade().inUp}>
        <Card
          sx={{
            mt: { xs: 5, md: 7 },
            px: { xs: 2.5, md: 4 },
            py: 2.5,
            borderRadius: 2,
            display: 'grid',
            gap: 2.5,
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
          }}
        >
          {trustItems.map((item) => (
            <Stack key={item.title} direction="row" alignItems="center" spacing={1.75}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  flexShrink: 0,
                  borderRadius: '50%',
                  bgcolor: 'primary.lighter',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Iconify icon={item.icon} width={24} sx={{ color: 'primary.main' }} />
              </Box>
              <Box>
                <Typography variant="subtitle2">{item.title}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {item.caption}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Card>
      </m.div>
    </MotionViewport>
  );
}
