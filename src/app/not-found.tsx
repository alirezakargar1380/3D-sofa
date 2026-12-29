'use client';

import Link from 'next/link';
import { Button, Container, Stack, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: 14, textAlign: 'center' }}>
      <Stack spacing={2} alignItems="center">
        <Typography variant="h1" color="primary.main">
          ۴۰۴
        </Typography>
        <Typography variant="h5">صفحه‌ای که دنبالش هستید پیدا نشد</Typography>
        <Typography color="text.secondary">ممکن است آدرس اشتباه باشد یا صفحه حذف شده باشد.</Typography>
        <Button component={Link} href={paths.home} variant="contained" color="primary" size="large">
          بازگشت به خانه
        </Button>
      </Stack>
    </Container>
  );
}
