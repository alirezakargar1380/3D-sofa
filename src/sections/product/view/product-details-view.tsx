'use client';

import Link from 'next/link';
import { Box, Breadcrumbs, Button, Container, Stack, Typography } from '@mui/material';

import type { Product } from 'src/types/product';
import { paths } from 'src/routes/paths';
import { getRelatedProducts } from 'src/data/products';
import { fToman } from 'src/utils/format-number';
import { useCart } from 'src/contexts/cart-context';

import Iconify from 'src/components/iconify';

import ProductTabs from '../product-tabs';
import ProductGallery from '../product-gallery';
import ProductBuyPanel from '../product-buy-panel';
import RelatedProductsSlider from '../related-products-slider';

// ----------------------------------------------------------------------

export default function ProductDetailsView({ product }: { product: Product }) {
  const { addItem } = useCart();

  console.log(product)

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 12, md: 6 } }}>
      <Breadcrumbs
        separator={<Iconify icon="solar:alt-arrow-left-linear" width={16} />}
        sx={{ mb: { xs: 3, md: 4 } }}
      >
        <Typography component={Link} href={paths.home} variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none' }}>
          خانه
        </Typography>
        <Typography component={Link} href={paths.shop} variant="body2" sx={{ color: 'text.secondary', textDecoration: 'none' }}>
          فروشگاه
        </Typography>
        <Typography variant="body2" color="primary.main" sx={{ fontWeight: 700 }}>
          {product.name}
        </Typography>
      </Breadcrumbs>

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 4, md: 6 },
          gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
          alignItems: 'start',
        }}
      >
        <ProductGallery product={product} />
        <ProductBuyPanel product={product} />
      </Box>

      <Box sx={{ mt: { xs: 6, md: 8 } }}>
        <ProductTabs product={product} />
      </Box>

      <Box sx={{ mt: { xs: 6, md: 10 } }}>
        <RelatedProductsSlider products={getRelatedProducts(product)} />
      </Box>

      {/* Mobile sticky add-to-cart bar */}
      <Box
        sx={{
          display: { xs: 'block', md: 'none' },
          position: 'fixed',
          bottom: 64,
          insetInline: 0,
          zIndex: 1090,
          bgcolor: 'rgba(255,255,255,.97)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid',
          borderColor: 'divider',
          px: 2,
          py: 1.5,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Box sx={{ flexShrink: 0 }}>
            <Typography variant="caption" color="text.secondary">
              {product.name}
            </Typography>
            <Typography variant="subtitle1" color="primary.main">
              {fToman(product.price)}
            </Typography>
          </Box>
          <Button
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            onClick={() => addItem(product)}
            startIcon={<Iconify icon="solar:bag-3-linear" width={20} />}
          >
            افزودن به سبد
          </Button>
        </Stack>
      </Box>
    </Container>
  );
}
