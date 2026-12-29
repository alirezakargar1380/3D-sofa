'use client';

import { Box, Stack, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const features = [
  { icon: 'solar:delivery-linear', title: 'ارسال رایگان', text: 'برای سفارش‌های بالای ۲۰ میلیون تومان' },
  { icon: 'solar:shield-check-linear', title: '۱۰ سال گارانتی', text: 'ضمانت اسکلت و دوخت همه مبل‌ها' },
  { icon: 'solar:undo-left-round-linear', title: '۳۰ روز بازگشت', text: 'بدون قید و شرط، با خیال راحت' },
  { icon: 'solar:sofa-linear', title: 'ساخت سفارشی', text: 'پارچه و ابعاد دلخواه شما' },
];

export default function HomeWhyNesta() {
  return (
    <Box
      id="why-nesta"
      sx={{
        scrollMarginTop: 120,
        bgcolor: 'grey.900',
        color: 'common.white',
        borderRadius: 2,
        px: { xs: 3, md: 6 },
        py: { xs: 5, md: 7 },
      }}
    >
      <Typography variant="h3" align="center" sx={{ fontSize: { xs: 24, md: 30 }, mb: 1 }}>
        چرا نستا؟
      </Typography>
      <Typography align="center" sx={{ color: 'grey.400', mb: { xs: 4, md: 5 } }}>
        از انتخاب پارچه تا تحویل در خانه، کنار شما هستیم
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: { xs: 4, md: 3 },
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
        }}
      >
        {features.map((feature) => (
          <Stack key={feature.title} alignItems="center" spacing={1.25} sx={{ textAlign: 'center' }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                display: 'grid',
                placeItems: 'center',
                borderRadius: '50%',
                bgcolor: 'rgba(184,92,56,.18)',
                color: 'primary.light',
              }}
            >
              <Iconify icon={feature.icon} width={30} />
            </Box>
            <Typography variant="subtitle1">{feature.title}</Typography>
            <Typography variant="body2" sx={{ color: 'grey.400', maxWidth: 220 }}>
              {feature.text}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
