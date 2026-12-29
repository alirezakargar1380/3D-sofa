'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import {
  Alert, Box, Button, Card, Container, Dialog, DialogActions, DialogContent,
  DialogTitle, Divider, IconButton, Stack, TextField, Typography,
} from '@mui/material';

import { paths } from 'src/routes/paths';
import { fNumber, fToman } from 'src/utils/format-number';
import { useCart } from 'src/contexts/cart-context';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import SectionHeading from 'src/components/section-heading';

// ----------------------------------------------------------------------

const DEMO_DISCOUNT_CODE = 'NESTA10';
const DEMO_DISCOUNT_RATE = 0.1;

export default function CartView() {
  const { items, subtotal, removeItem, setQuantity, clear } = useCart();
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  const [codeError, setCodeError] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const discount = applied ? Math.round(subtotal * DEMO_DISCOUNT_RATE) : 0;
  const payable = subtotal - discount;

  const applyCode = (event: FormEvent) => {
    event.preventDefault();
    if (code.trim().toUpperCase() === DEMO_DISCOUNT_CODE) {
      setApplied(true);
      setCodeError(false);
    } else {
      setApplied(false);
      setCodeError(true);
    }
  };

  if (!items.length) {
    return (
      <Container maxWidth="md" sx={{ pt: { xs: 6, md: 10 }, pb: 8, textAlign: 'center' }}>
        <Stack alignItems="center" spacing={2.5}>
          <Box
            sx={{
              width: 96, height: 96, display: 'grid', placeItems: 'center',
              borderRadius: '50%', bgcolor: 'primary.lighter', color: 'primary.main',
            }}
          >
            <Iconify icon="solar:bag-3-linear" width={44} />
          </Box>
          <Typography variant="h4">سبد خرید شما خالی است</Typography>
          <Typography color="text.secondary">
            هنوز مبلی انتخاب نکرده‌اید؛ سری به فروشگاه بزنید و مبل دلخواهتان را پیدا کنید.
          </Typography>
          <Button
            component={Link}
            href={paths.shop}
            variant="contained"
            color="primary"
            size="large"
            endIcon={<Iconify icon="solar:arrow-left-linear" width={19} />}
          >
            مشاهده فروشگاه
          </Button>
        </Stack>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 4, md: 6 } }}>
      <SectionHeading title="سبد خرید" subtitle="مبل‌های انتخابی شما" />

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 4, md: 5 },
          gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' },
          alignItems: 'start',
        }}
      >
        <Stack spacing={2.5}>
          {items.map((item) => (
            <Card key={item.key} sx={{ p: { xs: 2, md: 2.5 } }}>
              <Stack direction="row" spacing={2.5}>
                <Box
                  component={Link}
                  href={paths.product.details(item.slug)}
                  sx={{ width: { xs: 104, md: 140 }, flexShrink: 0, borderRadius: 3, overflow: 'hidden' }}
                >
                  <Image src={item.image} alt={item.name} ratio="4/3" />
                </Box>
                <Stack spacing={0.75} sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
                    <Typography
                      variant="subtitle1"
                      component={Link}
                      href={paths.product.details(item.slug)}
                      sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
                    >
                      {item.name}
                    </Typography>
                    <IconButton
                      aria-label="حذف از سبد"
                      size="small"
                      onClick={() => removeItem(item.key)}
                      sx={{ color: 'error.main' }}
                    >
                      <Iconify icon="solar:trash-bin-trash-linear" width={20} />
                    </IconButton>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    {item.fabric} · {item.colorName} · {item.size}
                  </Typography>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    flexWrap="wrap"
                    useFlexGap
                    spacing={1.5}
                    sx={{ mt: 'auto', pt: 1 }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 999, px: 0.5 }}
                    >
                      <IconButton aria-label="افزایش تعداد" size="small" onClick={() => setQuantity(item.key, item.quantity + 1)}>
                        <Iconify icon="solar:add-circle-linear" width={20} />
                      </IconButton>
                      <Typography variant="subtitle2" sx={{ minWidth: 28, textAlign: 'center' }}>
                        {fNumber(item.quantity)}
                      </Typography>
                      <IconButton aria-label="کاهش تعداد" size="small" onClick={() => setQuantity(item.key, item.quantity - 1)}>
                        <Iconify icon="solar:minus-circle-linear" width={20} />
                      </IconButton>
                    </Stack>
                    <Typography variant="subtitle1" color="primary.main">
                      {fToman(item.price * item.quantity)}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            </Card>
          ))}

          <Button color="inherit" onClick={clear} sx={{ alignSelf: 'flex-start' }}>
            خالی کردن سبد خرید
          </Button>
        </Stack>

        <Card sx={{ p: { xs: 2.5, md: 3.5 }, position: { md: 'sticky' }, top: { md: 128 } }}>
          <Typography variant="h6" sx={{ mb: 2.5 }}>
            خلاصه سفارش
          </Typography>

          <Box component="form" onSubmit={applyCode} sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
            <TextField
              fullWidth
              size="small"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="کد تخفیف"
              error={codeError}
              helperText={codeError ? 'کد تخفیف معتبر نیست' : applied ? 'کد تخفیف اعمال شد' : ' '}
            />
            <Button type="submit" variant="outlined" color="primary" sx={{ whiteSpace: 'nowrap', height: 40 }}>
              اعمال
            </Button>
          </Box>

          <Stack spacing={1.75}>
            <Stack direction="row" justifyContent="space-between">
              <Typography color="text.secondary">جمع کالاها</Typography>
              <Typography variant="subtitle2">{fToman(subtotal)}</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between">
              <Typography color="text.secondary">هزینه ارسال</Typography>
              <Typography variant="subtitle2" color="success.main">
                رایگان
              </Typography>
            </Stack>
            {discount > 0 && (
              <Stack direction="row" justifyContent="space-between">
                <Typography color="text.secondary">تخفیف (۱۰٪)</Typography>
                <Typography variant="subtitle2" color="error.main">
                  {fToman(discount)}-
                </Typography>
              </Stack>
            )}
            <Divider />
            <Stack direction="row" justifyContent="space-between" alignItems="baseline">
              <Typography variant="subtitle1">مبلغ قابل پرداخت</Typography>
              <Typography variant="h6" color="primary.main">
                {fToman(payable)}
              </Typography>
            </Stack>
          </Stack>

          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            onClick={() => setCheckoutOpen(true)}
            sx={{ mt: 3 }}
            endIcon={<Iconify icon="solar:arrow-left-linear" width={19} />}
          >
            ادامه و پرداخت
          </Button>
          <Button component={Link} href={paths.shop} color="inherit" fullWidth sx={{ mt: 1 }}>
            ادامه خرید
          </Button>
        </Card>
      </Box>

      <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>پرداخت آنلاین</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ borderRadius: 3 }}>
            درگاه پرداخت در فاز بعدی به سایت اضافه می‌شود. مبلغ قابل پرداخت شما {fToman(payable)} است.
          </Alert>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setCheckoutOpen(false)} variant="contained" color="primary">
            متوجه شدم
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
