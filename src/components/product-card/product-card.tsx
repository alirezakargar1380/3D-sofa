'use client';

import Link from 'next/link';
import { Box, Button, Card, Rating, Stack, Typography } from '@mui/material';

import type { Product } from 'src/types/product';
import { fNumber, fToman } from 'src/utils/format-number';

import { paths } from 'src/routes/paths';
import { useCart } from 'src/contexts/cart-context';

import Image from 'src/components/image';
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const href = paths.product.details(product.slug);
  return (
    <Card
      sx={{
        height: 1,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'transform .4s ease, box-shadow .4s ease',
        '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 22px 40px -18px rgba(43,33,24,.25)' },
        '&:hover img': { transform: 'scale(1.05)' },
        '& img': { transition: 'transform .7s cubic-bezier(.22,1,.36,1)' },
      }}
    >
      <Box component={Link} href={href} sx={{ position: 'relative', display: 'block' }}>
        <Image src={product.image} alt={product.name} ratio="4/3" />
        {product.badge && (
          <Label color="primary" variant="filled" sx={{ position: 'absolute', top: 12, insetInlineStart: 12 }}>
            {product.badge}
          </Label>
        )}
      </Box>

      <Stack spacing={0.75} sx={{ p: 2.25, flexGrow: 1 }}>
        <Typography variant="subtitle1" component={Link} href={href} sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>{product.name}</Typography>
        <Typography variant="caption" color="text.secondary">
          {product.fabric}
        </Typography>
        <Stack direction="row" alignItems="center" spacing={0.75}>
          <Rating value={product.rating} precision={0.1} readOnly size="small" dir="ltr" />
          <Typography variant="caption" color="text.secondary">
            ({fNumber(product.reviews)} دیدگاه)
          </Typography>
        </Stack>
        <Stack direction="row" spacing={0.75} sx={{ pt: 0.5 }}>
          {product.colors.map((color) => (
            <Box
              key={color}
              sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: color, border: '1px solid', borderColor: 'divider' }}
            />
          ))}
        </Stack>

        <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mt: 'auto', pt: 1.5 }}>
          <Typography variant="subtitle1" color="primary.main">
            {fToman(product.price)}
          </Typography>
          {product.oldPrice && (
            <Typography variant="caption" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
              {fNumber(product.oldPrice)}
            </Typography>
          )}
        </Stack>
        <Button variant="contained" color="primary" fullWidth onClick={() => addItem(product)} startIcon={<Iconify icon="solar:bag-3-linear" width={19} />}>
          افزودن به سبد
        </Button>
      </Stack>
    </Card>
  );
}
