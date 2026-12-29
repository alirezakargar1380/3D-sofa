'use client';

import { useMemo, useState } from 'react';
import {
  Box, Chip, Container, FormControl, InputLabel, MenuItem, Select, Stack, Typography,
} from '@mui/material';

import { productCategories, products } from 'src/data/products';
import { fNumber } from 'src/utils/format-number';

import ProductCard from 'src/components/product-card';
import SectionHeading from 'src/components/section-heading';

// ----------------------------------------------------------------------

const sortOptions = [
  { value: 'popular', label: 'پرفروش‌ترین' },
  { value: 'price-asc', label: 'ارزان‌ترین' },
  { value: 'price-desc', label: 'گران‌ترین' },
  { value: 'rating', label: 'بیشترین امتیاز' },
];

export default function ShopView({ initialCategory = 'همه' }: { initialCategory?: string }) {
  const [category, setCategory] = useState(
    productCategories.includes(initialCategory) ? initialCategory : 'همه'
  );
  const [sort, setSort] = useState('popular');

  const visible = useMemo(() => {
    const filtered =
      category === 'همه' ? [...products] : products.filter((p) => p.category === category);
    switch (sort) {
      case 'price-asc':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return filtered.sort((a, b) => b.price - a.price);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      default:
        return filtered.sort((a, b) => b.reviews - a.reviews);
    }
  }, [category, sort]);

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 4, md: 6 }, pb: { xs: 4, md: 6 } }}>
      <SectionHeading
        title="فروشگاه نستا"
        subtitle="همه مبل‌ها با پارچه و ابعاد دلخواه شما ساخته می‌شوند"
        align="center"
      />

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        alignItems={{ xs: 'stretch', md: 'center' }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {productCategories.map((item) => (
            <Chip
              key={item}
              label={item}
              clickable
              color={category === item ? 'primary' : 'default'}
              variant={category === item ? 'filled' : 'outlined'}
              onClick={() => setCategory(item)}
              sx={{ px: 1, fontWeight: 700 }}
            />
          ))}
        </Stack>
        <FormControl size="small" sx={{ minWidth: 200, bgcolor: 'common.white', borderRadius: 2 }}>
          <InputLabel>مرتب‌سازی</InputLabel>
          <Select value={sort} label="مرتب‌سازی" onChange={(event) => setSort(event.target.value)}>
            {sortOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {fNumber(visible.length)} محصول
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        }}
      >
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Box>
    </Container>
  );
}
