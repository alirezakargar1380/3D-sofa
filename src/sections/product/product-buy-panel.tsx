'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Box, Button, Divider, IconButton, Rating, Stack, Typography } from '@mui/material';

import type { Product } from 'src/types/product';
import { paths } from 'src/routes/paths';
import { fNumber, fToman } from 'src/utils/format-number';
import { useCart } from 'src/contexts/cart-context';

import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

const trustRows = [
  { icon: 'solar:delivery-linear', text: 'ارسال رایگان به سراسر کشور' },
  { icon: 'solar:shield-check-linear', text: '۱۰ سال گارانتی اسکلت و دوخت' },
  { icon: 'solar:undo-left-round-linear', text: '۳۰ روز ضمانت بازگشت کالا' },
  { icon: 'solar:calendar-linear', text: 'تحویل: ۷ تا ۱۰ روز کاری' },
];

export default function ProductBuyPanel({ product }: { product: Product }) {
  const router = useRouter();
  const { addItem } = useCart();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState(product.sizes[Math.min(1, product.sizes.length - 1)]);
  const [quantity, setQuantity] = useState(1);

  const add = () =>
    addItem(product, {
      color: product.colors[colorIndex],
      colorName: product.colorNames[colorIndex],
      size,
      quantity,
    });

  return (
    <Stack spacing={2.5}>
      <Box>
        <Label color="secondary">{product.category}</Label>
        <Typography variant="h3" sx={{ fontSize: { xs: 26, md: 34 }, mt: 1.5 }}>
          {product.name}
        </Typography>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" dir="ltr" />
          <Typography variant="body2" color="text.secondary">
            {fNumber(product.rating)} ({fNumber(product.reviews)} دیدگاه)
          </Typography>
        </Stack>
      </Box>

      <Stack direction="row" alignItems="baseline" spacing={1.5}>
        <Typography variant="h4" color="primary.main" sx={{ fontSize: { xs: 24, md: 30 } }}>
          {fToman(product.price)}
        </Typography>
        {product.oldPrice && (
          <Typography color="text.secondary" sx={{ textDecoration: 'line-through' }}>
            {fNumber(product.oldPrice)}
          </Typography>
        )}
      </Stack>

      <Typography color="text.secondary" sx={{ lineHeight: 2 }}>
        {product.description}
      </Typography>

      <Divider />

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          رنگ پارچه: {product.colorNames[colorIndex]}
        </Typography>
        <Stack direction="row" spacing={1.5}>
          {product.colors.map((color, index) => (
            <Box
              key={color}
              component="button"
              type="button"
              aria-label={product.colorNames[index]}
              onClick={() => setColorIndex(index)}
              sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                cursor: 'pointer',
                bgcolor: color,
                border: '2px solid',
                borderColor: colorIndex === index ? 'primary.main' : 'divider',
                outline: colorIndex === index ? '2px solid rgba(184,92,56,.35)' : 'none',
                outlineOffset: 2,
                transition: 'all .2s ease',
              }}
            />
          ))}
        </Stack>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          سایز
        </Typography>
        <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
          {product.sizes.map((item) => (
            <Button
              key={item}
              variant={size === item ? 'contained' : 'outlined'}
              color={size === item ? 'primary' : 'inherit'}
              onClick={() => setSize(item)}
              sx={{ borderRadius: 999, px: 3 }}
            >
              {item}
            </Button>
          ))}
        </Stack>
      </Box>

      <Stack direction="row" spacing={2} alignItems="center">
        <Stack
          direction="row"
          alignItems="center"
          sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 999, px: 0.5 }}
        >
          <IconButton aria-label="افزایش تعداد" onClick={() => setQuantity((q) => q + 1)}>
            <Iconify icon="solar:add-circle-linear" />
          </IconButton>
          <Typography variant="subtitle1" sx={{ minWidth: 32, textAlign: 'center' }}>
            {fNumber(quantity)}
          </Typography>
          <IconButton
            aria-label="کاهش تعداد"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            disabled={quantity <= 1}
          >
            <Iconify icon="solar:minus-circle-linear" />
          </IconButton>
        </Stack>
        <Typography variant="body2" color="success.main" sx={{ fontWeight: 700 }}>
          موجود در انبار
        </Typography>
      </Stack>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button
          variant="contained"
          color="primary"
          size="large"
          fullWidth
          onClick={add}
          startIcon={<Iconify icon="solar:bag-3-linear" width={20} />}
        >
          افزودن به سبد خرید
        </Button>
        <Button
          variant="outlined"
          color="inherit"
          size="large"
          fullWidth
          onClick={() => {
            add();
            router.push(paths.cart);
          }}
        >
          خرید فوری
        </Button>
      </Stack>

      <Stack spacing={1.25} sx={{ bgcolor: 'background.neutral', borderRadius: 4, p: 2.5 }}>
        {trustRows.map((row) => (
          <Stack key={row.text} direction="row" alignItems="center" spacing={1.5}>
            <Iconify icon={row.icon} width={22} sx={{ color: 'primary.main' }} />
            <Typography variant="body2">{row.text}</Typography>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}
