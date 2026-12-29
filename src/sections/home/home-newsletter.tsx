'use client';

import { useState, type FormEvent } from 'react';
import { Alert, Box, Button, Snackbar, Stack, TextField, Typography } from '@mui/material';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

export default function HomeNewsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (email.trim()) {
      setDone(true);
      setEmail('');
    }
  };

  return (
    <Box
      id="newsletter"
      sx={{
        scrollMarginTop: 120,
        bgcolor: 'secondary.lighter',
        borderRadius: 2,
        px: { xs: 3, md: 6 },
        py: { xs: 5, md: 6 },
        textAlign: 'center',
      }}
    >
      <Stack alignItems="center" spacing={2}>
        <Box
          sx={{
            width: 64, height: 64, display: 'grid', placeItems: 'center',
            borderRadius: '50%', bgcolor: 'common.white', color: 'secondary.dark',
          }}
        >
          <Iconify icon="solar:letter-linear" width={30} />
        </Box>
        <Typography variant="h4" sx={{ fontSize: { xs: 22, md: 28 } }}>
          عضو خبرنامه نستا شوید
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 520 }}>
          از کالکشن‌های جدید، تخفیف‌های ویژه و مقاله‌های دکوراسیون زودتر از همه باخبر شوید.
        </Typography>
        <Box
          component="form"
          onSubmit={onSubmit}
          sx={{
            display: 'flex', gap: 1.5, width: 1, maxWidth: 520,
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <TextField
            fullWidth
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ایمیل شما"
            sx={{ bgcolor: 'common.white', borderRadius: 2, '& fieldset': { border: 'none' } }}
          />
          <Button type="submit" variant="contained" color="primary" size="large" sx={{ whiteSpace: 'nowrap', px: 4 }}>
            عضویت
          </Button>
        </Box>
      </Stack>

      <Snackbar open={done} autoHideDuration={4000} onClose={() => setDone(false)}>
        <Alert severity="success" variant="filled" onClose={() => setDone(false)} sx={{ borderRadius: 2 }}>
          عضویت شما در خبرنامه نستا ثبت شد
        </Alert>
      </Snackbar>
    </Box>
  );
}
