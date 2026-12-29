'use client';

import Link from 'next/link';
import { Box, Button, Container, Divider, IconButton, Stack, TextField, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

import { Logo } from './header';

const columns = [
  { title: 'دسترسی سریع', links: ['خانه', 'فروشگاه', 'وبلاگ', 'درباره ما'] },
  { title: 'خدمات مشتریان', links: ['پیگیری سفارش', 'شرایط بازگشت کالا', 'گارانتی محصولات', 'سؤالات متداول'] },
  { title: 'تماس با ما', links: ['۰۲۱-۹۱۰۰۹۱۰۰', 'info@nesta.ir', 'تهران، خیابان ولیعصر، مجتمع مبلمان نستا'] },
];

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'grey.900', color: 'grey.200', mt: 10, pb: { xs: 12, md: 0 } }}>
      <Container maxWidth="xl" sx={{ py: { xs: 6, md: 8 } }}>
        <Box
          sx={{
            display: 'grid',
            gap: 5,
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: '1.4fr 1fr 1fr 1.2fr 1.6fr' },
          }}
        >
          <Stack spacing={2} alignItems="flex-start">
            <Box sx={{ '& a': { color: '#fff !important' } }}>
              <Logo />
            </Box>
            <Typography variant="body2" sx={{ color: 'grey.400' }}>
              نستا؛ انتخابی برای خانه‌های گرم، مینیمال و ماندگار. مبلمان دست‌ساز با پارچه‌های باکیفیت و طراحی ماندگار.
            </Typography>
            <Stack direction="row" spacing={1}>
              {['mdi:instagram', 'mdi:pinterest', 'mdi:telegram', 'mdi:whatsapp'].map((icon) => (
                <IconButton key={icon} sx={{ color: 'grey.300', border: '1px solid', borderColor: 'grey.700' }} aria-label={icon}>
                  <Iconify icon={icon} width={19} />
                </IconButton>
              ))}
            </Stack>
          </Stack>

          {columns.map((column) => (
            <Stack key={column.title} spacing={1.5}>
              <Typography variant="subtitle1" sx={{ color: 'common.white' }}>
                {column.title}
              </Typography>
              {column.links.map((link) => (
                <Typography
                  key={link}
                  component={Link}
                  href="#"
                  variant="body2"
                  sx={{ color: 'grey.400', textDecoration: 'none', '&:hover': { color: 'primary.light' } }}
                >
                  {link}
                </Typography>
              ))}
            </Stack>
          ))}

          <Stack spacing={2}>
            <Typography variant="subtitle1" sx={{ color: 'common.white' }}>
              خبرنامه نستا
            </Typography>
            <Typography variant="body2" sx={{ color: 'grey.400' }}>
              برای دریافت تخفیف‌ها و مقاله‌های جدید عضو شوید.
            </Typography>
            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                placeholder="ایمیل شما"
                sx={{
                  flexGrow: 1,
                  '& .MuiOutlinedInput-root': { bgcolor: 'grey.800', color: 'common.white', borderRadius: 999 },
                  '& input::placeholder': { color: 'grey.500', opacity: 1 },
                }}
              />
              <Button variant="contained" color="primary">
                عضویت
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: 'grey.800', my: 4 }} />
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          spacing={1}
          sx={{ color: 'grey.500' }}
        >
          <Typography variant="caption">© ۱۴۰۵ نستا — تمامی حقوق محفوظ است.</Typography>
          <Typography variant="caption">حریم خصوصی · قوانین و مقررات</Typography>
        </Stack>
      </Container>
    </Box>
  );
}
