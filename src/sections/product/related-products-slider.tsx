'use client';

import { Box } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import type { Product } from 'src/types/product';
import { paths } from 'src/routes/paths';

import ProductCard from 'src/components/product-card';
import SectionHeading from 'src/components/section-heading';

import 'swiper/css';
import 'swiper/css/pagination';

// ----------------------------------------------------------------------

export default function RelatedProductsSlider({ products }: { products: Product[] }) {
  return (
    <Box>
      <SectionHeading title="محصولات مرتبط" subtitle="شاید این‌ها را هم بپسندید" viewAllHref={paths.shop} />
      <Box dir="rtl" sx={{ '& .swiper': { pb: 6 }, '& .swiper-slide': { height: 'auto' } }}>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1.08}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{ 600: { slidesPerView: 2.08 }, 1100: { slidesPerView: 4 } }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}
