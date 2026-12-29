'use client';

import { useRef, useState } from 'react';
import { Box, IconButton, Stack } from '@mui/material';
import { Swiper, SwiperSlide, type SwiperClass } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import type { Product } from 'src/types/product';

import Image from 'src/components/image';
import Label from 'src/components/label';
import Iconify from 'src/components/iconify';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// ----------------------------------------------------------------------

export default function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const [liked, setLiked] = useState(false);
  const swiperRef = useRef<SwiperClass | null>(null);

  const goTo = (index: number) => {
    setActive(index);
    swiperRef.current?.slideTo(index);
  };

  return (
    <Box sx={{ minWidth: 0, width: 1 }}>
      <Box
        dir="rtl"
        sx={{
          position: 'relative',
          width: 1,
          minWidth: 0,
          overflow: 'hidden',
          borderRadius: 2.5,
          '& .swiper': { width: 1, height: 'auto' },
          '& .swiper-slide': { height: 'auto', boxSizing: 'border-box' },
        }}
      >
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => setActive(swiper.activeIndex)}
        >
          {product.gallery.map((src, index) => (
            <SwiperSlide key={index}>
              <Image src={src} alt={`${product.name} - تصویر ${index + 1}`} ratio="4/3" priority={index === 0} />
            </SwiperSlide>
          ))}
        </Swiper>

        {product.badge && (
          <Label color="primary" variant="filled" sx={{ position: 'absolute', top: 16, insetInlineStart: 16, zIndex: 2 }}>
            {product.badge}
          </Label>
        )}
        <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 12, insetInlineEnd: 12, zIndex: 2 }}>
          <IconButton
            aria-label="افزودن به علاقه‌مندی‌ها"
            onClick={() => setLiked((prev) => !prev)}
            sx={{ bgcolor: 'rgba(255,255,255,.92)', '&:hover': { bgcolor: 'common.white' } }}
          >
            <Iconify
              icon={liked ? 'solar:heart-bold' : 'solar:heart-linear'}
              sx={{ color: liked ? 'error.main' : 'text.primary' }}
            />
          </IconButton>
          <IconButton
            aria-label="اشتراک‌گذاری"
            onClick={() => navigator.clipboard?.writeText(window.location.href).catch(() => undefined)}
            sx={{ bgcolor: 'rgba(255,255,255,.92)', '&:hover': { bgcolor: 'common.white' } }}
          >
            <Iconify icon="solar:share-linear" />
          </IconButton>
        </Stack>
      </Box>

      <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
        {product.gallery.map((src, index) => (
          <Box
            key={index}
            component="button"
            type="button"
            aria-label={`تصویر ${index + 1}`}
            onClick={() => goTo(index)}
            sx={{
              width: 84,
              p: 0,
              cursor: 'pointer',
              borderRadius: 2,
              overflow: 'hidden',
              border: '2px solid',
              borderColor: active === index ? 'primary.main' : 'transparent',
              opacity: active === index ? 1 : 0.65,
              transition: 'all .25s ease',
              '&:hover': { opacity: 1 },
            }}
          >
            <Image src={src} alt="" ratio="4/3" />
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
