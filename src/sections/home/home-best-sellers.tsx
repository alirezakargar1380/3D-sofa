'use client';

import { Box } from '@mui/material';

import { paths } from 'src/routes/paths';
import { products } from 'src/data/products';

import ProductCard from 'src/components/product-card';
import SectionHeading from 'src/components/section-heading';

// ----------------------------------------------------------------------

export default function HomeBestSellers() {
  return (
    <Box id="best-sellers" sx={{ scrollMarginTop: 120 }}>
      <SectionHeading
        title="پرفروش‌ترین‌ها"
        subtitle="محبوب‌ترین مبل‌های نستا از نگاه مشتریان"
        viewAllHref={paths.shop}
      />
      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
        }}
      >
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Box>
    </Box>
  );
}
