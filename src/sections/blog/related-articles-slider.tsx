'use client';

import { Box } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import type { BlogPost } from 'src/types/blog';

import BlogCard from 'src/components/blog-card';

import 'swiper/css';
import 'swiper/css/pagination';

export default function RelatedArticlesSlider({ posts }: { posts: BlogPost[] }) {
  return (
    <Box dir="rtl" sx={{ '& .swiper': { pb: 6 }, '& .swiper-slide': { height: 'auto' } }}>
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={24}
        slidesPerView={1.08}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          600: { slidesPerView: 2.08 },
          1100: { slidesPerView: 3 },
        }}
      >
        {posts.map((post) => (
          <SwiperSlide key={post.id}>
            <BlogCard post={post} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
