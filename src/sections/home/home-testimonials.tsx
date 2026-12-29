'use client';

import { Avatar, Box, Card, Rating, Stack, Typography } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import Iconify from 'src/components/iconify';
import SectionHeading from 'src/components/section-heading';

import 'swiper/css';
import 'swiper/css/pagination';

// ----------------------------------------------------------------------

const testimonials = [
  {
    name: 'مریم احمدی', city: 'تهران', rating: 5,
    text: 'مبل میلانو رو سه ماهه خریدیم و هنوز هر مهمونی که میاد ازش تعریف می‌کنه. کیفیت پارچه بوکله‌اش فوق‌العاده‌ست.',
  },
  {
    name: 'رضا کریمی', city: 'اصفهان', rating: 5,
    text: 'سفارش سفارشی با ابعاد خاص دادم، دقیقاً سر وقت تحویل دادن. پشتیبانی‌شون هم خیلی پیگیر و خوش‌برخورد بود.',
  },
  {
    name: 'سارا محمدی', city: 'شیراز', rating: 4.5,
    text: 'مبل ال روما برای خانواده ما عالیه. شزلونش شده جای ثابت من برای کتاب خوندن و چای خوردن.',
  },
  {
    name: 'علی رضایی', city: 'مشهد', rating: 5,
    text: 'قبل از خرید از وبلاگشون راهنمای پارچه رو خوندم و با خیال راحت انتخاب کردم. مبل دقیقاً همون چیزی بود که می‌خواستم.',
  },
  {
    name: 'نگار موسوی', city: 'کرج', rating: 4.5,
    text: 'بسته‌بندی و حمل خیلی تمیز انجام شد، حتی برای چیدمان هم راهنمایی‌مون کردن. حتماً دوباره از نستا خرید می‌کنم.',
  },
];

export default function HomeTestimonials() {
  return (
    <Box>
      <SectionHeading title="حرف‌های مشتریان" subtitle="۲۵ هزار خانه به نستا اعتماد کرده‌اند" align="center" />
      <Box dir="rtl" sx={{ '& .swiper': { pb: 6 }, '& .swiper-slide': { height: 'auto' } }}>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1.08}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{ 600: { slidesPerView: 2.08 }, 1100: { slidesPerView: 3 } }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.name}>
              <Card sx={{ height: 1, p: 3.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Iconify icon="solar:chat-round-quote-linear" width={32} sx={{ color: 'primary.main' }} />
                <Typography color="text.secondary" sx={{ lineHeight: 2, flexGrow: 1 }}>
                  {item.text}
                </Typography>
                <Rating value={item.rating} precision={0.5} readOnly size="small" dir="ltr" sx={{ alignSelf: 'flex-start' }} />
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Avatar src="/assets/images/placeholder.webp" alt={item.name} sx={{ width: 48, height: 48 }} />
                  <Box>
                    <Typography variant="subtitle2">{item.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.city}
                    </Typography>
                  </Box>
                </Stack>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}
