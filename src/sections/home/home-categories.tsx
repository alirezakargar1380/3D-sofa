'use client';

import Link from 'next/link';
import { m } from 'framer-motion';
import { Box, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import Image from 'src/components/image';
import SectionHeading from 'src/components/section-heading';
import { MotionViewport, varFade } from 'src/components/animate';

// ----------------------------------------------------------------------

const categories = [
  { title: 'مدرن', subtitle: 'خطوط ساده و مینیمال' },
  { title: 'کلاسیک', subtitle: 'شکوه و لمسه‌کاری دستی' },
  { title: 'ال', subtitle: 'برای دورهمی‌های خانوادگی' },
  { title: 'راحتی', subtitle: 'نرم، دنج و صمیمی' },
];

export default function HomeCategories() {
  return (
    <Box id="categories" sx={{ scrollMarginTop: 120 }}>
      <SectionHeading title="خرید بر اساس سبک" subtitle="سبک مورد علاقه‌تان را انتخاب کنید" viewAllHref={paths.shop} />
      {/* <MotionViewport> */}
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          }}
        >
          {categories.map((category) => (
            <m.div key={category.title} variants={varFade().inUp}>
              <Box
                component={Link}
                href={`${paths.shop}?category=${encodeURIComponent(category.title)}`}
                sx={{
                  position: 'relative',
                  display: 'block',
                  borderRadius: 2.5,
                  overflow: 'hidden',
                  textDecoration: 'none',
                  '&:hover img': { transform: 'scale(1.06)' },
                  '& img': { transition: 'transform .7s cubic-bezier(.22,1,.36,1)' },
                }}
              >
                <Image src="/assets/images/placeholder.webp" alt={category.title} ratio="4/3" />
                <Box
                  sx={{
                    position: 'absolute',
                    insetInline: 0,
                    bottom: 0,
                    p: 2.25,
                    background: 'linear-gradient(to top, rgba(43,33,24,.72), transparent)',
                    color: 'common.white',
                  }}
                >
                  <Typography variant="h6">{category.title}</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.85 }}>
                    {category.subtitle}
                  </Typography>
                </Box>
              </Box>
            </m.div>
          ))}
        </Box>
      {/* </MotionViewport> */}
    </Box>
  );
}
